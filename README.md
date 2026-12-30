# Mubasher Mobile Repairs

<p align="center">
  <img src="docs/showcase/banner.svg" alt="Mubasher Mobile Repairs. A responsive repair services website." width="100%">
</p>

<p align="center">
  <strong>A website for a phone repair business, from the first look at its services through to the quote form.</strong><br>
  HTML · CSS · JavaScript · No build step
</p>

<p align="center"><a href="#site-tour">Site tour</a> · <a href="#run-locally">Run locally</a> · <a href="#project-files">Project files</a></p>

[![Homepage with the repair bench hero, blue call-to-action and top navigation](docs/showcase/01-home.webp)](docs/showcase/01-home.webp)

## Site tour

The homepage leads with the repair bench and a direct route to the service list. Repairs, upgrades and diagnostics each have their own card, so you can scan what the site covers before opening the enquiry section.

| 01 · Services | 02 · About |
| :---: | :---: |
| [![Repairs, upgrades and diagnostics cards](docs/showcase/02-services.webp)](docs/showcase/02-services.webp) | [![About section with workshop imagery and a contact button](docs/showcase/03-about.webp)](docs/showcase/03-about.webp) |
| Compare repair types and follow the quote buttons. | A closer look at the business profile and repair experience. |

### From a service to an enquiry

The enquiry screen collects contact details, the device type and model, and a description of the issue. The menu collapses on smaller screens, and the service buttons take visitors to the form without leaving the page.

[![The enquiry layout with contact information and device fields](docs/showcase/04-enquiry.webp)](docs/showcase/04-enquiry.webp)

<sub>Gallery images are portfolio captures of the website. They show its design, not a live booking system or verified service claims.</sub>

## Run locally

Serve the repository as a static site. No package install or build is needed.

```sh
python -m http.server 8000
```

Open <http://localhost:8000>. Some fonts and icons load from external sources. The repo does not include a booking backend.

## Project files

| File | Purpose |
| --- | --- |
| [`index.html`](index.html) | Landing page, service cards, business profile and enquiry form. |
| [`styles.css`](styles.css) | Dark theme, blue accents, responsive layouts and component styles. |
| [`script.js`](script.js) | Mobile navigation, page scrolling and enquiry interactions. |
| [`docs/showcase/`](docs/showcase/) | Banner and screenshots used on this page. |

## Licence

No repository-wide licence is provided. Public source does not grant general permission to reuse or redistribute this project.
