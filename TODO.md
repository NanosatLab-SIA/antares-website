# TODO

What is still missing on the website, and where to fix it.

Nothing in this list appears on the site: empty values are simply not shown. When you fill something in, remove its line here. Values in `data/*.json` are in English. After changing a project or laboratory, or a page title or description, run `python3 tools/seo.py` (see README.md).

## Whole site

- [ ] **LinkedIn**: URL of the ANTARES LinkedIn page, in `js/config.js` → `linkedin`. Until it is set, the LinkedIn links in the footer and the "More news on LinkedIn" button on the home page are not shown.
- [ ] **Logo in the top bar**: a version of the ANTARES logo without the circular lettering, which is unreadable at 44 px. Replace `assets/logos/antares-logo.webp` (used in the header of every page) or add a new file and update the `<img class="logo-img">` in each HTML page.
- [ ] **Footer**: check with the School whether the Sapienza logo or institutional wording is required. The footer is in every HTML page (`index.html`, `404.html`, `pages/*.html`).

## Placeholder images

These files are placeholders with the word "PLACEHOLDER" written on them, and they are shown on the site. Replace each one with a real photo **with the same file name** and the size written on the placeholder, only with the right to use it (photos of people need their consent; ESA/NASA photos need the credit).

- [ ] Projects (cover photos): `assets/images/projects/aphrodite.jpg`, `assets/images/projects/alcyone.jpg`, `assets/images/projects/borealis.jpg`, `assets/images/projects/astrobio-cubesat.jpg`, `assets/images/projects/pleiades.jpg`, `assets/images/projects/besides.jpg`, `assets/images/projects/wear-me.jpg`.
- [ ] APHRODITE gallery: `assets/images/projects/aphrodite-gallery-1.jpg`, `assets/images/projects/aphrodite-gallery-2.jpg`, `assets/images/projects/aphrodite-gallery-3.jpg`.
- [ ] Laboratories (cover photos): `assets/images/facilities/pleiades-lab.jpg`, `assets/images/facilities/nanosatlab.jpg`. The SIA Ground Station has no cover photo: add one and set `image` in `data/facilities.json`.
- [ ] Laboratory galleries: `assets/images/facilities/pleiades-lab-gallery-1…4.jpg`, `nanosatlab-gallery-1…4.jpg`, `ground-station-gallery-1…4.jpg`.
- [ ] People: every member except the group leader uses `assets/images/people/person-placeholder.jpg`. Add a square photo (600×600) for each person, with consent, and set `image` in `data/people.json`.
- [ ] **EU emblem** for ALCYONE: `assets/images/logos/eu-funded.png` must be the official "Funded by the European Union" emblem, downloaded from the European Commission website.

## Projects: `data/projects.json`

Shown on `pages/projects.html` and on each project page (`pages/project.html?id=<id>`). For list fields, add items to the list.

### APHRODITE

- [ ] **Main video** (`assets/videos/projects/aphrodite.mp4`, autoplay on): optional still image for `videoPoster`, shown while the video loads.
- [ ] `partners`: other partners.
- [ ] `period`: project start and end.
- [ ] `agreement`: ASI agreement number.
- [ ] `imageCaption`: caption and photo credit (e.g. ESA/NASA).
- [ ] `overview`: list of the specific biomarkers, if it can be published.
- [ ] `results`: summary of the analysis of the flight data, once the results are public.
- [ ] `timeline`: add the entry "flight hardware delivered and integrated" with its year.
- [ ] `timeline`: add the entry "project start" with its year.
- [ ] `publications`: publications related to APHRODITE (authors, title, venue, year, DOI).
- [ ] `acknowledgement`: funding acknowledgement in the wording required by ASI.
- [ ] `links.website`: project website.
- [ ] `links.news`: ASI or ESA news link.

### ALCYONE

- [ ] `partners`: complete partner list.
- [ ] `period`: project start and end.
- [ ] `agreement`: grant agreement number (required in EU acknowledgements).
- [ ] `imageCaption`: caption and photo credit.
- [ ] `contribution`: confirm the specific contribution of the Sapienza unit (e.g. platform design, integrated photosensors, electronics, supervision software, breadboard integration).
- [ ] `timeline`: add the entry "project start" with its year.
- [ ] `publications`: publications related to ALCYONE.
- [ ] `acknowledgement`: EU funding acknowledgement with grant agreement number and EU emblem.
- [ ] `links.cordis`: CORDIS page.

### BOREALIS

- [ ] `lead`: Principal Investigator and lead institution.
- [ ] `period`: project start and end.
- [ ] `agreement`: ASI agreement number.
- [ ] `imageCaption`: caption and photo credit.
- [ ] `contribution`: confirm the specific contribution of the Sapienza unit (e.g. lab-on-chip payload, optical monitoring, electronics, automation, LabDos, payload–bus integration).
- [ ] `timeline`: add the entry "project start" with its year.
- [ ] `publications`: publications related to BOREALIS.
- [ ] `acknowledgement`: funding acknowledgement in the wording required by ASI.

### AstroBio CubeSat

- [ ] `lead`: Principal Investigator.
- [ ] `period`: project period.
- [ ] `imageCaption`: caption and photo credit.
- [ ] `results`: summary of in-orbit results, with references.
- [ ] `publications`: publications related to AstroBio CubeSat.

### PLEIADES

- [ ] `status` and `statusLabel`: ongoing or completed.
- [ ] `partners`: partners.
- [ ] `period`: project period.
- [ ] `imageCaption`: caption.
- [ ] `results`: main results, with references.
- [ ] `publications`: publications related to PLEIADES.
- [ ] `logo`: PLEIADES uses the PLEIADES Lab logo; replace if the project has its own logo.

### BESIDES

- [ ] `status` and `statusLabel`: ongoing or completed.
- [ ] `lead`: Principal Investigator.
- [ ] `partners`: partners.
- [ ] `period`: project period.
- [ ] `agreement`: ASI agreement number.
- [ ] `imageCaption`: caption.
- [ ] `contribution`: specific contribution of the Sapienza unit.
- [ ] `results`: main results.
- [ ] `publications`: publications related to BESIDES.

### WEAR-ME!

- [ ] `status` and `statusLabel`: ongoing or completed.
- [ ] `lead`: Principal Investigator.
- [ ] `partners`: partners.
- [ ] `period`: project period.
- [ ] `agreement`: ASI agreement number.
- [ ] `imageCaption`: caption.
- [ ] `contribution`: specific contribution of the Sapienza unit.
- [ ] `results`: main results.
- [ ] `publications`: publications related to WEAR-ME!.

### Earlier projects (`earlier`, bottom of the Projects page)

- [ ] **OTASENS**: `description`: short description.
- [ ] **DEMOTOX**: `description`: short description and role.
- [ ] **ADD-HEALTH**: `details`: funding and role; `description`: short description.
- [ ] **HASPIDE**: `details`: funding and role; `description`: short description.
- [ ] **Smart TLC plate**: `description`: short description.

## Laboratories: `data/facilities.json`

Shown on `pages/facilities.html` and on each laboratory page (`pages/facility.html?id=<id>`).

### PLEIADES Lab

- [ ] `imageCaption`: caption and photo credit.
- [ ] `equipment`: main equipment and instruments (e.g. controlled-contamination workbench, optical and electronic test set-ups).
- [ ] `relatedProjects`: add other projects developed in the lab.
- [ ] `gallery[].caption`: a caption for each of the 4 photos.

### NanoSatLab

- [ ] `imageCaption`: caption and photo credit.
- [ ] `equipment`: main equipment and instruments.
- [ ] `relatedProjects`: projects developed or tested in the lab (e.g. payloads and onboard electronics).
- [ ] `gallery[].caption`: a caption for each of the 4 photos.

### SIA Ground Station

- [ ] `equipment`: before publishing bands, antennas and equipment, confirm which systems are operational and which are still being installed or validated.
- [ ] `relatedProjects`: missions operated from the station.
- [ ] `gallery[].caption`: a caption for each of the 4 photos.

## People: `data/people.json`

- [ ] `interests`: research interests (or thesis topic) of Parsa Abbasrezaee, Lorenzo Thomas Contessa, Michela Cutigni, Lorenzo Nardi, Vahid Omrani, Emanuele Pagano, Giulia Petrucci, Elisa Rosella, Venkata Sai Siva Sankaram Emani, Francesco Maura, Zahra Mazidi, Sahiti Sriramoju, Lorenzo Tronci.
- [ ] **Alumni**: add former members (name, years, current position) as a group with `"title": "Alumni"`. Groups with no members are not shown.
- [ ] **Consent**: confirm that everyone agrees to have name, role and e-mail on the site. Zahra Mazidi's address is a personal Gmail account: consider an institutional one, or none.

## Join us: `pages/join.html`

- [ ] **Bachelor's theses** card: current bachelor's thesis proposals, or a link to them.
- [ ] **Master's theses** card: current master's thesis proposals, or a link to them.
- [ ] **Special master program theses** card: how to apply, contact person.
- [ ] **PhD** card: doctoral programmes and open calls.
- [ ] **Erasmus and visiting students** card: how to apply, contact person.

## Before going live

- [ ] Check that every page reads well with the values above still missing, or fill them in first.
- [ ] Register the site in Google Search Console and Bing Webmaster Tools and submit `sitemap.xml` (see README.md, "Search engines").
