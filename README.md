# Hackathon Email Automation (Google Sheets + Apps Script)

This project automates confirmation emails for hackathon teams using **Google Sheets** and **Google Apps Script**.

## Features

- Sends an email to the **Team Lead** when a row in the Sheet is created or updated.  
- Injects the team’s **Team Code/ID** into a predefined email template.  
- Uses a `MAIL_SENT` flag column so each team receives the email only once, even if the row is edited later.
- if you wish to send again, you may clear the `MAIL_SENT` flag column.

## Prerequisites

- Google account with access to:
  - Google Sheets  
  - Google Apps Script  
- A Sheet with at least these columns (1-based indices shown for the default setup):
  - `TEAM_NAME` – column A (1)  
  - `TEAM_ID` – column AP (42)  
  - `LEADER_NAME` – column I (9)  
  - `LEADER_EMAIL` – column K (11)  
  - `MAIL_SENT` – flag column, e.g. AQ (43)

## Setup

1. Open the target Google Sheet.  
2. Navigate to **Extensions → Apps Script**.  
3. Paste the script from this repository into the editor and save.  
4. Update the configuration section at the top of the script:
   - Column indices if your Sheet layout differs.  
   - `link1`, `link2`, `link3`.  
   - Contact names, phone numbers, official email, and website URL.  
5. Open **Triggers** (clock icon) and create a new trigger:
   - Function: `onEdit`  
   - Event source: `From spreadsheet`  
   - Event type: `On edit`  
   - Authorize the script when prompted.[web:62]

## How it Works

- Every time a row is edited, the script:
  - Reads `TEAM_NAME`, `TEAM_ID`, `LEADER_NAME`, and `LEADER_EMAIL`.  
  - Checks the `MAIL_SENT` column.  
  - If `MAIL_SENT` is not `"YES"`, it sends the confirmation email and writes `"YES"` to that cell.  
  - If `MAIL_SENT` is already `"YES"`, the script skips sending to avoid duplicates.[web:64][web:67]

## Notes

- Emails are sent from the Google account that owns the Sheet/script.  
- For real event data, organizers can copy this script to their own Sheet so sensitive information remains within their account.
