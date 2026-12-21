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
| Settings (site address, LinkedIn, e-mail, address, theme) | `js/config.js` |
| Projects and individual project pages | `data/projects.json` (page: `pages/project.html?id=aphrodite`, etc.) |
| Laboratories (list and a page for each, with gallery) | `data/facilities.json` (page: `pages/facility.html?id=pleiades-lab`, `nanosatlab`, `ground-station`) |
| People | `data/people.json` |
| Selected publications | `data/publications.json` (format: see "Publications" below) |
| Missions (flight heritage) | `data/heritage.json` |
| Highlighted milestones on the Home page | `data/highlights.json` (news goes on LinkedIn) |
| Text of Home, Research, Facilities, Join us | directly in the `.html` files |
| Colours and fonts | `css/main.css` (variables at the top of the file) |
| Videos (MP4) of projects and laboratories | `assets/videos/projects/`, `assets/videos/facilities/` (see "Videos" below) |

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

## Videos

Project and laboratory pages can show an MP4 video instead of a photo, both at the top of the page and in the gallery.

1. Put the file in `assets/videos/projects/` (projects) or `assets/videos/facilities/` (laboratories). Name it like the matching image: `<id>.mp4` for the main video, `<id>-gallery-<n>.mp4` for the gallery.
2. In `data/projects.json` or `data/facilities.json`:
   - **Main video**: add `"video": "assets/videos/projects/<id>.mp4"` to the project. It replaces `image` at the top of the page; keep `image` anyway, as it is used if `video` is removed. `"videoPoster"` (optional) is a still image shown before the video starts; if it is empty, the browser shows the first frame.
   - **Gallery**: use an item like `{ "video": "assets/videos/projects/<id>-gallery-1.mp4", "poster": "", "autoplay": false, "alt": "Short description" }` in place of `{ "image": ..., "alt": ... }`. Photos and videos can be mixed.

The video is shown with play controls. By default it does not start by itself. To make it start on its own, add `"videoAutoplay": true` (main video) or `"autoplay": true` (gallery item). An autoplaying video is **muted and loops**, because browsers block autoplay with sound; visitors can still pause it or turn the sound on with the controls. Visitors whose system asks for reduced motion get the normal player, without autoplay.

Use MP4 with H.264 video and AAC audio (plays in every browser), at most 1920 px wide, and keep files small: a few tens of MB at most. GitHub refuses files over 100 MB. To compress a video with [ffmpeg](https://ffmpeg.org/):

```
ffmpeg -i original.mp4 -c:v libx264 -crf 26 -preset slow -vf "scale='min(1920,iw)':-2" -c:a aac -b:a 128k -movflags +faststart aphrodite.mp4
```

(`-movflags +faststart` lets the video start playing before it has fully downloaded. Add `-an` instead of the audio options to remove the sound.)

## E-mail addresses

E-mail addresses (`js/config.js`, `data/people.json`) are stored base64-encoded with a `b64:` prefix, so they are not in plain text in the repository. The site decodes them when it shows the page (`window.ui.email` in `js/data-manager.js`). To encode a new address:

```
printf '%s' 'name.surname@uniroma1.it' | base64
```

and write it as `"email": "b64:<result>"`. Base64 is not encryption: anyone can decode it. It only keeps the addresses away from bots that scan code for e-mail addresses.

## What is still missing

Everything that still has to be filled in or replaced (texts, photos, logos, checks) is listed in [TODO.md](TODO.md), with the file and field where each item goes. Nothing in that list is shown on the site: empty values are simply left out of the pages.

## Publishing

Copy the folder as it is to the root of the site's domain (https://antares.scuolaingegneriaerospaziale.it/). `robots.txt` and `sitemap.xml` only work at the root of the domain.

Before going live, check [TODO.md](TODO.md).

## Search engines

- `robots.txt`: lets every search engine index the whole site. It blocks crawlers that collect content to train AI models and some SEO crawlers that only add traffic. It is a request, not a lock: spam bots ignore it.
- `sitemap.xml`: the list of pages, one per project and per laboratory included.
- In the `<head>` of each page, between `<!-- SEO:start -->` and `<!-- SEO:end -->`: canonical address, preview tags for social networks (Open Graph), `noindex` on the 404 page, and the group's data for search engines (JSON-LD) on the home page.

All of this is generated by a script from `siteUrl` in `js/config.js` and from the data files. Run it again after changing the domain, after adding or removing a project or a laboratory, or after changing a page title or description:

```
python3 tools/seo.py
```

After going live, register the site in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters) (Bing also serves DuckDuckGo and Yahoo) and submit `https://antares.scuolaingegneriaerospaziale.it/sitemap.xml` in both.