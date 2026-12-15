# Test cases (Acme Billing, a fake app for Clapper walkthroughs)

Live at https://tryclapper.github.io/workflows-test/ . Add `?login=1` to require a sign-in (test@acme.test /
acme-demo), and `&otp=1` for a one-time code step (246810). "Sign in with Acme ID" opens a pop-up.

| Page | Case | Expected |
|---|---|---|
| Settings → Recovery | normal walkthrough (retry window), sloppy menu links | found and recorded |
| Settings → Team | invite (form), Remove (a confirm dialog) | dialog asked / answered |
| Invoices → Export CSV | normal walkthrough, a download | found and recorded; download reported |
| Customers → Import customers | file upload | a file asked for |
| Reports → Generate report | the page freezes for 90 s | "the browser stopped responding" with Try again |
| Usage | the page loads for 45 s | "still loading" |
| Security check | a CAPTCHA-style check | a person is asked in the live view; clears when ticked |
| Partners | "Access denied / not supported" | blocked |
| ?login=1 (&otp=1) | sign-in, one-time code, pop-up sign-in | the person signs in through the live view |
