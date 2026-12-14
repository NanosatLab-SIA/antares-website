# ANTARES Research Group — website

Static website (HTML, CSS, JavaScript, no framework) of the ANTARES group, School of Aerospace Engineering, Sapienza University of Rome.
The site is in English only.

It is based on the **Academic Group Website Template** (MIT license, https://github.com/kunheek/group.github.io; license in `LICENSE-template-MIT`), adapted with:

- **Quicksand** (headings) and **Source Sans 3** (body text) fonts, as on Prof. Nascetti's website;
- colours from the ANTARES logo: midnight blue `#0B3A5E`/`#032D49`, "space" blue `#1A73A8`, and the orbit red `#C00014` used only as a thin rule above the footer;
- **Auto / Light / Dark** theme with a button in the top bar. The default is **Auto**, which follows the operating system. The visitor's choice is saved in the browser. There is a single site: the colours of both themes are CSS variables in `css/main.css`.

## Viewing it locally

The pages load their content from JSON files, so they must be opened through a web server, not by double-clicking the files:

```bash
cd antares-site
python3 -m http.server 8000
# then open http://localhost:8000
```

## Where the content lives

| What | File |
|---|---|
| Settings (LinkedIn, e-mail, address, TODOs visible yes/no) | `js/config.js` |
| Projects and individual project pages | `data/projects.json` (page: `pages/project.html?id=aphrodite`, etc.) |
| Laboratories (list and a page for each, with gallery) | `data/facilities.json` (page: `pages/facility.html?id=pleiades-lab`, `nanosatlab`, `ground-station`) |
| People | `data/people.json` |
| Selected publications | `data/publications.json` (format: see "Publications" below) |
| Missions (flight heritage) | `data/heritage.json` |
| Highlighted milestones on the Home page | `data/highlights.json` (news goes on LinkedIn) |
| Text of Home, Research, Facilities, Join us | directly in the `.html` files |
| Colours and fonts | `css/main.css` (variables at the top of the file) |

To add a project, just add an entry to `data/projects.json`: it appears in the list automatically and gets its own page at `project.html?id=<id>`.

## Publications

To update the publications page, replace `data/publications.json` with a new file in this format:

```json
{
  "_readme": "Free note on where the list comes from (not shown on the site).",
  "fullLists": [
    { "label": "ORCID · Augusto Nascetti", "url": "https://orcid.org/0000-0001-8138-7494" }
  ],
  "areas": [
    {
      "title": "Sensors & Microelectronics",
      "items": [
        {
          "title": "Paper title",
          "authors": "A. Author, B. Author, C. Author",
          "venue": "Journal or conference, vol. 1, no. 2, pp. 3–4, 2026.",
          "doi": "10.xxxx/xxxxx"
        }
      ]
    }
  ]
}
```

- `areas`: one entry per category, shown in this order. `title` is the category heading.
- `items`: the papers in that category, shown in this order (we use newest first).
- `doi`: just the identifier, without `https://doi.org/`. Use `""` if there is none.
- `url` (optional): link shown as "Scopus" when there is no DOI.
- `fullLists`: the links in the "Full lists" box on the right.

## E-mail addresses

E-mail addresses (`js/config.js`, `data/people.json`) are stored base64-encoded with a `b64:` prefix, so they are not in plain text in the repository. The site decodes them when it shows the page (`window.ui.email` in `js/data-manager.js`). To encode a new address:

```
printf '%s' 'name.surname@uniroma1.it' | base64
```

and write it as `"email": "b64:<result>"`. Base64 is not encryption: anyone can decode it. It only keeps the addresses away from bots that scan code for e-mail addresses.

## TODO: what we need from you

Everything that is missing is marked with `TODO`:

- in the JSON files and in `js/config.js`, as values starting with `TODO`;
- in the HTML files, as `<!-- TODO … -->` comments or `[TODO: …]` text.

As long as `js/config.js` has `showTodos: true`, every TODO appears on the pages as a yellow label, so you can see what is missing. Before going live, set `showTodos: false`: any remaining labels will be hidden.

To find them all:

```bash
grep -rn "TODO" --include=*.html --include=*.json --include=*.js .
```

The main ones:

1. **Contacts**: URL of the LinkedIn page (`js/config.js`). Address and e-mail are already filled in.
2. **Images**: all files in `assets/images/` are labelled placeholders. They must be replaced with real photos **using the same file name**, following the dimensions shown in the image, and only with the necessary rights and permissions (people, ESA/NASA photos with credits).
3. **ANTARES logo**: the top bar needs a version without the circular lettering, which is unreadable at 40 px.
4. **Logos**: project and laboratory logos are already in place, in `assets/images/logos/`. Still to do:
   - `eu-funded.png`, the official "Funded by the European Union" emblem for ALCYONE, to be downloaded from the European Commission website.
5. **Projects**: list of APHRODITE biomarkers (if publishable), periods and agreement numbers, partners, status of PLEIADES, BESIDES and WEAR-ME!, specific contribution of the Sapienza unit to ALCYONE, BOREALIS, BESIDES and WEAR-ME!, publications, funding acknowledgement statements required by ASI and the EU (for the EU, also the emblem and grant number).
6. **People**: group members, roles, photos (with consent), alumni.
7. **Selected publications**: verified entries only, with DOI.
8. **Laboratories**: main photos and galleries (`assets/images/facilities/*-gallery-*.jpg`, with captions in `data/facilities.json`), list of equipment, related projects.
9. **Ground station**: confirm what is operational before publishing technical details.
10. **Join us**: thesis proposals, PhD calls, contact person for Erasmus and visiting researchers.
11. **Footer**: check with the School whether the Sapienza logo or institutional wording is required.

## Publishing

Copy the folder as it is to the root of the site's domain (https://antares.scuolaingegneriaerospaziale.it/). `robots.txt` and `sitemap.xml` only work at the root of the domain.

Before going live, set `showTodos: false` in `js/config.js`, so search engines do not index the yellow TODO labels.

## Search engines

- `robots.txt`: lets every search engine index the whole site. It blocks crawlers that collect content to train AI models and some SEO crawlers that only add traffic. It is a request, not a lock: spam bots ignore it.
- `sitemap.xml`: the list of pages, one per project and per laboratory included.
- In the `<head>` of each page, between `<!-- SEO:start -->` and `<!-- SEO:end -->`: canonical address, preview tags for social networks (Open Graph), `noindex` on the 404 page, and the group's data for search engines (JSON-LD) on the home page.

All of this is generated by a script from `siteUrl` in `js/config.js` and from the data files. Run it again after changing the domain, after adding or removing a project or a laboratory, or after changing a page title or description:

```
python3 tools/seo.py
```

After going live, register the site in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters) (Bing also serves DuckDuckGo and Yahoo) and submit `https://antares.scuolaingegneriaerospaziale.it/sitemap.xml` in both.