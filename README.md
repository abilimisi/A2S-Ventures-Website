# A2S Ventures Pvt. Ltd. Website – Modified Multi-Page Structure

This version was reorganized from the supplied project.

## Main pages
- `index.html` – homepage overview
- `services.html` – all five A2S divisions
- `projects.html` – selected work
- `about.html` – concise company page
- `contact.html` – separate enquiry page
- `technology.html`, `real-estate.html`, `business-solutions.html`, `industrial-solutions.html`, `events.html` – concise division pages

## Service pages
Individual service pages are inside `services/`. Every service card links to its own page.

## Project pages
Project details are inside `projects/`. The current project visuals are development illustrations/placeholders and can be replaced with approved screenshots.

## Images
Generated editable SVG illustrations are inside `assets/images/services/`, `assets/images/divisions/`, and `assets/images/projects/`. Replace them with final photos/screenshots later without changing page structure.

## CSS
- `assets/css/style.css` – existing global/home styles
- `assets/css/pages.css` – Services, Projects, About, Contact
- `assets/css/division.css` – all main division pages
- `assets/css/service-detail.css` – all individual service pages
- `assets/css/project-detail.css` – project details

## Mobile
All new layouts include responsive breakpoints for tablet and phone sizes, with single-column service cards and full-width CTAs on small screens.

## Before production
Replace placeholder social links, verify public project/client claims, replace generated illustrations with approved assets as desired, and connect the contact/newsletter forms to a real backend/email/CRM endpoint.


## A2S Ventures Pvt. Ltd. Rebrand

The website has been rebranded from A2S Solutions to **A2S Ventures Pvt. Ltd.**

The supplied A2S Ventures logo is now used for:
- Navbar branding
- Footer branding
- Image alternative text and page metadata

The new brand line used on the homepage is:
**Connecting Ideas. Building Ventures. Creating Impact.**

## Important: Website Enquiry Form Setup

The enquiry forms are now ready for a real submission endpoint, but no receiving email
has been hard-coded because the official A2S Ventures business email was not provided.

### Easiest setup — Formspree

1. Create a Formspree form using the email address where A2S Ventures should receive website leads.
2. Formspree will provide an endpoint similar to:

   https://formspree.io/f/xxxxxxxx

3. Open:

   assets/js/script.js

4. Find:

   const CONTACT_FORM_ENDPOINT = '';

5. Paste the endpoint:

   const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxxx';

6. Save and publish the website.

After this, when a visitor submits the requirement form, the submission is sent through
the configured endpoint and reaches the email account connected to that form.

The website also sends the selected area of interest and source page with each enquiry.

### Alternative

If A2S Ventures later has its own backend/CRM API, replace CONTACT_FORM_ENDPOINT with
that endpoint and adjust the request format if required.

### Before Production Launch

Replace the placeholder phone number with the official A2S Ventures business number.
Review Privacy Policy and Terms with the final legal/business details.
