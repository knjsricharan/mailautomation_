// ====== CONFIGURABLE CONSTANTS ======

// Column mapping (1-based index)
const COL_TEAM_NAME    = 1;   // A: TEAM_NAME
const COL_TEAM_ID      = 42;  // AP: TEAM_ID
const COL_LEADER_NAME  = 9;   // I: LEADER_NAME
const COL_LEADER_EMAIL = 11;  // K: LEADER_EMAIL
const COL_MAIL_SENT    = 43;  // AQ: MAIL_SENT

// Static info / links (replace with real values when deploying)
const link1    = "https://example.com/payment";
const link2 = "https://example.com/hackerrank";
const link3      = "https://example.com/rules";

const contact1Name   = "Organizer One";
const contact1Phone  = "0000000000";
const contact2Name   = "Organizer Two";
const contact2Phone  = "0000000000";

const officialEmail  = "contact@example.com";
const websiteUrl     = "https://example.com";

// ====== MAIN TRIGGER FUNCTION (MANUAL TYPING) ======

function onEdit(e) {
  const sheet = e.source.getActiveSheet();
  const row = e.range.getRow();

  // Read values from the edited row
  const teamName    = sheet.getRange(row, COL_TEAM_NAME).getValue();
  const teamId      = sheet.getRange(row, COL_TEAM_ID).getValue();
  const leaderName  = sheet.getRange(row, COL_LEADER_NAME).getValue();
  const leaderEmail = sheet.getRange(row, COL_LEADER_EMAIL).getValue();
  const mailSentVal = sheet.getRange(row, COL_MAIL_SENT).getValue();

  // If already sent once, don't send again
  if (mailSentVal === "YES") {
    Logger.log("Mail already sent for row: " + row);
    return;
  }

  // Basic validation
  if (!leaderEmail || !teamId) {
    Logger.log("Missing leaderEmail or teamId for row: " + row);
    return;
  }

  const subject = `Hackathon – Team Shortlisted (Team: ${teamName})`;

  const body = `
Dear Team Lead,

Greetings from the Hackathon Help Desk.

We are pleased to inform you that your team has been shortlisted in Round 1 of the Hackathon. Congratulations! You are now eligible to proceed to the final rounds on the day of the event.

Steps to Confirm Your Participation
Kindly complete the following steps:

Team Code/ID: **${teamId}** (please keep this for future reference)

Registration Fee Payment:
${link1}

HackerRank Registration (Team Lead mandatory):
${link2}

Note: Payment is kindly requested within 3 days from the time this email is received to ensure timely confirmation of your registration.

Important Dates
Last date for Round 1 registration formalities:
20 February 2026, 11:59 PM IST

Hackathon Guidelines
The complete Rules & Guidelines document is available here:
${link3}

All team members are requested to review it carefully. Adherence to the guidelines is appreciated to ensure a smooth and enjoyable experience during the event.

Important Contacts
${contact1Name} – ${contact1Phone}
${contact2Name} – ${contact2Phone}

For any assistance or clarifications, please feel free to reach out to the contacts above.

We wish you the very best and look forward to an exciting Hackathon.

Best regards,
Hackathon Organizing Team
${officialEmail} | ${websiteUrl}
`;

  MailApp.sendEmail({
    to: leaderEmail,
    subject: subject,
    body: body
  });

  // Mark as sent so future edits do NOT resend
  sheet.getRange(row, COL_MAIL_SENT).setValue("YES");
}
