const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

function createWorkspace(storage = new Map()) {
  let reloads = 0;
  const context = vm.createContext({
    window: { addEventListener() {} },
    document: { getElementById() { return null; } },
    history: { pushState() {} },
    location: { reload() { reloads += 1; } },
    localStorage: {
      getItem(key) { return storage.has(key) ? storage.get(key) : null; },
      setItem(key, value) { storage.set(key, String(value)); },
      removeItem(key) { storage.delete(key); },
    },
    URL,
  });
  vm.runInContext(source, context);
  return { context, storage, reloads: () => reloads };
}

test('fresh workspace ignores legacy CRM keys and starts without contacts or accounts', () => {
  const { context, storage } = createWorkspace(new Map([
    ['crm_biz', JSON.stringify([{ name: 'Fictional legacy contact' }])],
    ['crm_netlify_accounts', JSON.stringify([{ name: 'Fictional legacy account' }])],
  ]));
  context.loadLocal();
  assert.equal(context.businesses.length, 0);
  assert.equal(context.netlifyAccounts.length, 0);
  assert.equal(context.settings.defaultPrice, 0);
  context.businesses.push(context.makeBiz({ name: 'Example Studio' }));
  context.saveData();
  assert.equal(JSON.parse(storage.get('crm_local_v1_biz'))[0].name, 'Example Studio');
  assert.equal(JSON.parse(storage.get('crm_biz'))[0].name, 'Fictional legacy contact');
});

test('original opening-hours parser handles time ranges, closed and 24-hour days', () => {
  const { context } = createWorkspace();
  const parsed = context.parseWorkingHours('Monday9 am–6 pm | TuesdayClosed | WednesdayOpen 24 hours');
  assert.equal(parsed.monday.ranges[0].start, '09:00');
  assert.equal(parsed.monday.ranges[0].end, '18:00');
  assert.equal(parsed.tuesday.isClosed, true);
  assert.equal(parsed.wednesday.is24Hours, true);
});

test('spreadsheet row parsing preserves ratings, phone, hours and address', () => {
  const { context } = createWorkspace();
  const row = fs.readFileSync(path.join(__dirname, '..', 'examples', 'fictional-businesses.tsv'), 'utf8').split('\n')[0];
  const contact = context.parseSheetRow(row);
  assert.equal(contact.name, 'Example Dental Studio');
  assert.equal(contact.phone, '0000000000');
  assert.equal(contact.reviewCount, '24');
  assert.equal(contact.rating, 4.6);
  assert.equal(contact.workingHoursParsed.monday.ranges[0].end, '18:00');
  assert.equal(contact.address, 'Sample District, Unit A');
});

test('import validation rejects duplicate IDs and invalid markup IDs, and sanitises links', () => {
  const { context } = createWorkspace();
  const contact = context.makeBiz({ name: 'Fictional Contact', googleMapsUrl: 'https://maps.google.com/' });
  const cleaned = context.safeBackupContacts([contact])[0];
  assert.equal(cleaned.name, contact.name);
  assert.equal(cleaned.googleMapsUrl, 'https://maps.google.com/');
  assert.throws(() => context.safeBackupContacts([contact, contact]), /repeated/);
  assert.throws(() => context.safeBackupContacts([{ ...contact, id: 'x" onclick="bad' }]), /invalid/i);
  assert.equal(context.safeMapUrl('javascript:alert(1)'), '');
  assert.match(context.esc('"<test>&\''), /&quot;&lt;test&gt;&amp;&#39;/);
});

test('date validation, midnight follow-up scheduling and spreadsheet formula safety', () => {
  const { context } = createWorkspace();
  assert.equal(context.validDay('2026-02-30'), false);
  assert.equal(context.validDay('2024-02-29'), true);
  context.settings.dueHour = 0;
  context.settings.dueMin = 0;
  const contact = context.makeBiz({ name: 'Example Follow-up' });
  context.setAutoDue(contact, 'interested');
  assert.equal(new Date(contact.dueDate).getHours(), 0);
  assert.equal(new Date(contact.dueDate).getMinutes(), 0);
  assert.equal(context.csvCell('=1+1'), '"\'=1+1"');
  assert.equal(context.csvCell('Example, Inc.'), '"Example, Inc."');
});

test('choosing a status in the edit form does not change the saved contact before Save', () => {
  const { context } = createWorkspace();
  const contact = context.makeBiz({ name: 'Example Draft' });
  contact.status = 'interested';
  context.businesses = [contact];
  context.currentId = contact.id;
  context.editStatusDraft = contact.status;
  const pills = ['interested', 'rejected'].map(statusKey => ({
    dataset: { statusKey },
    active: false,
    classList: { toggle(_, active) { this.owner.active = active; } },
  }));
  pills.forEach(pill => { pill.classList.owner = pill; });
  context.document.getElementById = () => ({ querySelectorAll() { return pills; } });
  context.editPickStatus('rejected');
  assert.equal(contact.status, 'interested');
  assert.equal(context.editStatusDraft, 'rejected');
  assert.equal(pills[1].active, true);
});

test('full backup restores contacts, status, templates, tracker and credit accounts together', () => {
  const first = createWorkspace();
  const { context } = first;
  const contact = context.makeBiz({ name: 'Fictional Backup Contact' });
  contact.status = 'cs_review';
  const backup = {
    version: 8,
    businesses: [contact],
    settings: { ...context.settings, defaultPrice: 500, customStatuses: [{ key: 'cs_review', label: 'Review', color: '#123456', autoDays: 1 }] },
    statusOrder: ['cs_review', 'new'],
    tmplEdits: { firstContact: { en: 'Fictional outreach example' } },
    callTracker: { '2025-06-01': 2 },
    netlifyAccounts: [{ id: 'demo', name: 'Example credits', credits: 25, maxCredits: 50, startDate: '2025-06-01', cycleDays: 30, nextReset: '2025-07-01' }],
    netlifyActiveId: 'demo',
  };
  context.restoreBackup(backup);
  assert.equal(first.reloads(), 1);
  const saved = createWorkspace(first.storage).context;
  saved.loadLocal();
  assert.equal(saved.businesses[0].name, contact.name);
  assert.equal(saved.businesses[0].status, 'cs_review');
  assert.equal(saved.settings.defaultPrice, 500);
  assert.equal(saved.statusOrder[0], 'cs_review');
  assert.equal(saved.tmplEdits.firstContact.en, 'Fictional outreach example');
  assert.equal(saved.callTracker['2025-06-01'], 2);
  assert.equal(saved.netlifyAccounts[0].credits, 25);
  assert.equal(saved.netlifyActiveId, 'demo');
  const before = new Map(first.storage);
  assert.throws(() => saved.restoreBackup({ ...backup, businesses: [contact, contact] }));
  assert.throws(() => saved.restoreBackup({ ...backup, version: 999 }), /version/i);
  assert.deepEqual(first.storage, before);
});

test('legacy version 7 contact backup restores locally without replacing settings', () => {
  const { context, storage, reloads } = createWorkspace();
  context.settings.defaultPrice = 900;
  context.saveSettings();
  const previous = storage.get('crm_local_v1_settings');
  context.restoreBackup({ version: 7, businesses: [context.makeBiz({ name: 'Legacy example' })] });
  assert.equal(context.businesses[0].name, 'Legacy example');
  assert.equal(storage.get('crm_local_v1_settings'), previous);
  assert.equal(reloads(), 0);
});
