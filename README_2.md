# WrenchMode Landing Page

A responsive single-page landing page for the WrenchMode Failure Analysis Engine.

## Run locally

Open `index.html` in a browser.

For a local development server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demo flow

1. User describes a failure in plain text.
2. Engine returns ranked likely causes with a quick check for each.
3. User clicks "Confirmed" on the cause that matches after running the quick check.
4. Corrective action is shown, with a Lockout/Tagout callout surfaced first when the confirmed cause requires isolation before physical work.
5. Email capture is offered at the bottom of the page — optional, never blocks the diagnostic flow above.

## Important

The troubleshooting output in the demo is intentionally mocked in front-end JavaScript.
Replace the `demoLibraries` logic with a call to your production Failure Analysis API — including the
`correctiveAction` and `requiresLoto` fields per cause, which the production API should also return.

The early-access email form currently displays a success message only.
Connect it to a service such as Supabase, Firebase, Mailchimp, ConvertKit, or your own backend before launch.
