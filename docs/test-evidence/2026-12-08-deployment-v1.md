# Deployment v1 and live checks (8 December 2026)

- **URL:** https://nurzhan.freedev.app
- **Commit deployed:** [[FILL: commit ID]]
- **Method:** FileZilla FTP (`ftpupload.net`) into `htdocs`. Uploaded the contents of `site/`
  including `.htaccess`; deleted the host's default `index2.html`.
- **Tested by:** the author, in a desktop browser

| Test | Check | Result | Screenshot |
|---|---|---|---|
| TC-26 | `http://nurzhan.freedev.app` switches to `https://`, valid certificate | Pass | [[FILL]] |
| TC-22 | `https://nurzhan.freedev.app/no-such-page` shows the custom 404 page | Pass | [[FILL]] |
| TC-16 (live) | Contact form → Outlook → message to nurzhanabdyk@gmail.com | Open: not received in Gmail inbox or spam (D-07) | [[FILL]] |

## D-07: form message not received

The site does not send email; the form only opens the visitor's email app with a prepared
message (design decision DD-02). Possible causes in the email apps:

1. The message stayed in the Outlook Outbox or Drafts (not sent, or no account configured).
2. Outlook is signed in to the same Gmail account, so Gmail shows a message to yourself only
   under Sent / All Mail.

Next: check Outlook "Sent Items" and Gmail "All Mail"; retest from a different account
(e.g. a friend's phone). Record the result here and in the report.

## Still to test on the live site

TC-17 network and storage, TC-18 keyboard, TC-27 every page and asset, TC-28 browsers,
TC-29 Lighthouse, TC-31 Kazakh letters, TC-33 user test, security headers in DevTools.
