# CRM Local

CRM Local is a contact and follow-up manager adapted from the original CRM Pro dashboard. It helps small teams organise business leads, track deal progress, schedule follow-ups and reuse outreach messages. Everything is stored on the user's own device, with a fresh, empty workspace on first launch.

Its spreadsheet importer reduces manual data entry. Paste business rows directly from Google Sheets or another spreadsheet, and the script extracts the name, phone number, address, rating, review count, opening hours and Maps link into separate contact fields. It parses raw opening-hours text into a weekly schedule, previews the imported records and skips duplicate businesses.

![CRM Local dashboard with fictional contacts](docs/dashboard.png)

[Try the spreadsheet importer](#import-multiple-contacts) · [Get started](#getting-started) · [Back up your data](#back-up-your-data)

## Spend less time entering contact details

### Paste an entire spreadsheet row, not ten individual fields

The original bulk importer recognises tab-separated business rows from an existing spreadsheet, separates each supported field, previews the contact cards and converts raw hours into a weekly opening schedule. This turns a business list into an organised workspace while skipping duplicate names or phone numbers.

![Original spreadsheet importer preview: structured names, phone numbers, addresses, ratings and hours](docs/spreadsheet-import.png)

### Continue from first outreach to follow-up

![Contact details with status progression, follow-up controls, notes and contact actions](docs/contact-detail.png)

Open an imported contact to review its business information, update its outreach stage, set a follow-up and store interaction notes. The home dashboard highlights due and overdue contacts, while the call tracker and pipeline summaries show recorded progress. Reusable English and Bahasa Malaysia templates support manual outreach; the local assistant searches and summarises saved contacts using rules.

### Feature overview

| Feature | Description |
| --- | --- |
| Pipeline | Track leads through customisable statuses, estimate the value of active deals and view closed deals. |
| Follow-ups | Set due dates and automatic status-based delays, with daily and overdue filters. |
| Contact profiles | Store business details, opening hours, notes, deal amounts and an activity history. |
| Call workflow | Record an interaction and select the outcome to move a business through the pipeline. |
| Templates | Copy and customise reusable English and Bahasa Malaysia outreach messages. |
| Local assistant | Use supported keywords to find contacts and review follow-up and pipeline summaries. The built-in assistant uses local rules and searches. |
| Manual credit tracker | Keep track of user-entered Netlify credit amounts and renewal dates within the dashboard. |
| Appearance and settings | Customise colours, opacity, status order and follow-up timing. |

The contact-level **Message** and **Call (+1)** actions open WhatsApp for the saved number. Call also records an interaction in the tracker. Messages and calls are completed by the user. The credit tracker is a manual budget tool and requires no Netlify account credentials. Follow-up dates use your device's local time, and deal amounts are displayed in Malaysian ringgit (RM).

## Getting started

You need [Python 3](https://www.python.org/downloads/) and a modern web browser. No cloud account, API key or extra Python package is required.

1. On GitHub, click **Code → Download ZIP**. Extract the downloaded ZIP and open the extracted project folder.
2. Install Python from the link above. On Windows, select **Add Python to PATH** if the installer offers it.
3. On Windows, double-click `Start CRM Local.cmd`. The CRM should open in your browser. Keep the terminal window open while you use it.
4. Alternatively, open a terminal in the extracted folder (the folder containing `app.py`). On Windows, click File Explorer's address bar, type `cmd` and press Enter. On macOS or Linux, use `cd` to navigate to the folder. Then run:

   ```sh
   python app.py --open
   ```

   Use `python3` on macOS or Linux, or `py -3` on Windows, if your system uses a different Python command.

5. If your browser does not open, visit [http://127.0.0.1:3050](http://127.0.0.1:3050). You will see the empty CRM dashboard. Press **Ctrl+C** in the terminal to stop the app. To use it again, repeat step 3 or 4 and open the same browser address.

If port 3050 is already in use, run `python app.py --port 3051 --open`. Use the same port each time to open the same saved browser workspace.

## Try a fictional example

1. Click **+ Add** at the top of Home. Under **Add Single Business**, enter `Example Design Studio` in the business-name field. Enter `Sample District` for the address, then select **Add Business**.
2. Open the new contact on Home. Choose **Interested** in the status strip. The CRM records the status transition and schedules a follow-up using the configured delay.
3. Enter a note, such as `Discussed a follow-up meeting`, and select **Save Note**. Use **Edit** and **Save Changes** to update the contact's details, deal price or follow-up date.
4. Return to **Home**. Use the search box, status filters, **Due Today** and **Overdue** cards to find relevant contacts. Open **Stats** to see the call activity tracker.
5. Open a contact and select the message-template icon to browse English and Bahasa Malaysia message templates. The nearby local assistant helps you search or summarise saved contacts.

## Import multiple contacts

Prepare your spreadsheet using the following column order. You can leave optional cells empty. The three flags are supported for compatibility with the original spreadsheet format.

| Column | Example |
| --- | --- |
| Name | Example Dental Studio |
| Flag 1, Flag 2, Flag 3 | FALSE, FALSE, FALSE |
| Phone | Leave blank or enter the business's number |
| Hours | Monday9 am–6 pm \| TuesdayClosed |
| Address | Sample District |
| Reviews | 24 |
| Rating | 4.6 |
| Maps URL | Leave blank or use the Google Maps link |

1. Open `examples/fictional-businesses.tsv` in a text editor or spreadsheet program, or download the [three fictional example rows](examples/fictional-businesses.tsv). Copy the rows, with their tab-separated columns.
2. In CRM Local, select **+ Add** and paste the rows under **Bulk Import — Paste Full Rows**. Review the preview.
3. Click **Import All**. The original importer skips existing duplicate names or phone numbers. Your new contacts appear on Home, with their parsed hours and other details.

## Back up your data

Open the gear icon (**Settings**) and select **Backup**. Use **Export CSV** for a spreadsheet of your businesses or **Backup JSON** for a complete local workspace backup, including contacts, settings, custom statuses, edited templates, call counts and manual credit accounts. Save the downloaded file outside the project folder. Select **Restore JSON** and paste the contents of a saved backup to recover your workspace. The app validates the backup before replacing the saved data. An older version 7 backup restores the business records only.

Contacts and settings are kept in unencrypted browser storage for this local address. Use the same browser profile and port to reopen them. Clearing site data or browsing privately can remove your records. Backups and exports contain the information you entered, so keep them in a private location. The app starts with no personal contacts and makes no automatic network requests to cloud services.

## Implementation and verification

- The original HTML and CSS retain the mobile-friendly dashboard, contact cards, follow-up indicators, detail views, status management, tracker and message-template sheets.
- The original JavaScript handles spreadsheet parsing, duplicate checks, opening-hours calculations, status transitions and the manual workflow. The local release removes cloud synchronisation and automated bot actions, validates backups and escapes user-entered data.
- A separate local storage namespace keeps contacts and settings isolated from a previous CRM installation. Local assets are served by Python on the loopback interface. The server exposes only the dashboard files and sample data.
- The supplied example data and screenshots are fictional. The project requires no access to the author's original CRM or cloud accounts.

### Run the checks

From the project folder, run the Python tests for the local server. For JavaScript checks, install [Node.js](https://nodejs.org/) version 22 or newer and run the second command. No npm installation is needed.

```sh
python -m unittest discover -s tests -p "test_*.py" -v
node --test tests/app.test.cjs
```

The tests cover local workspace isolation, opening-hours parsing, spreadsheet rows, validated backup and recovery, follow-up timing, CSV handling and local server file access. The complete contact-management workflow was also exercised in a browser using fictional data.
