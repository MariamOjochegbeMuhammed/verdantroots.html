# Verdant Roots Initiative Website

A complete responsive public website for Verdant Roots Initiative.

## Run locally

Use any static web server:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Included pages

- Homepage
- About Us
- What We Do
- Our Projects
- Our Impact
- Donate
- Get Involved
- Contact
- Privacy Policy
- Terms & Conditions

## Demo behavior

Newsletter, contact, and involvement forms validate in the browser and show confirmation feedback. The donation flow is a clearly labeled demo and does not process payments. Project filtering is functional.

## Production requirements

Before public launch, connect secure server-side services for authentication, database storage, payments, email, spam protection, file uploads, and administrative content management. Paystack/Stripe credentials, PostgreSQL, and a transactional email provider are required for live operations.
