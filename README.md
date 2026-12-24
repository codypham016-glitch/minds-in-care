# Minds in Care website

A plain website: no build step, no database, no accounts. It is hosted on GitHub Pages: every change saved to the
`main` branch goes live within a few minutes. The same folder also works on any other static host.

The address is `mindsincare.org`, registered at Porkbun. Its DNS records there point to `codypham016-glitch.github.io`,
and the `CNAME` file here tells GitHub Pages which domain to use, so keep that file. If the address ever changes, update
`CNAME`, `siteUrl` in `data/config.js`, `SITE` in `tools/build-pages.js`, the canonical link in `index.html` and the
partnership PDF, then rebuild the reading pages.

## Settings
Open `data/config.js` to change:

| Setting | What it does |
| --- | --- |
| `contactEmail` | Public address shown on the Contact page |
| `formEndpoint` | Address from a form service such as Formspree. Until this is set, forms tell visitors that nothing was sent |
| `siteUrl` | Your final web address, used for the QR code on printed guides |
| `partners` | Organizations with a formal agreement. Leave empty until then |
| `leaders` | Founder, adviser and others who have agreed to be listed. `link` takes a LinkedIn address |
| `team` | Leadership roles. A role shows as "Open position" until you add someone to its `people` list |

## Connecting the forms
1. Create an account at formspree.io with the inbox that should receive messages, and make one form there.
2. Copy its address (it looks like `https://formspree.io/f/abcdwxyz`) into `formEndpoint`.
3. On the live site, send one test through each form: Partnerships, Get Involved, Contact, and Suggest a listing.
   Each message includes a `form` line saying which one it came from.

Check Formspree's current monthly message limit for your plan. Forms send only from the live website, not from the Claude preview.

## Where things are
- `data/resources.js`: the directory. Copy an entry, change the text, give it a new `id`. The list at the top of the file explains each field. It appears in search, filters, the guided finder, and the financial and local pages automatically.
- `data/conditions.js`: the first four condition pages and the four starter guides.
- `print/partnership-overview.html`: source of the one-page partnership PDF in `assets/`. After editing it, print it to PDF again.
- `index.html`: homepage, caregiver, initiatives, partnership, about and other page text.
- `styles.css`: colors are at the top (`--navy`, `--deep`, `--vio`, `--lav`, `--pink`).
- `app.js`: search, filters, finder, forms and page switching.
- `assets/logo.svg`, `assets/logo-light.svg`: your logo as scalable artwork, for white and dark backgrounds.

## Keeping listings accurate
Details were gathered in December 2026 from information the organizations and public directories publish online.
Open each link and call each number before launch. Update `CHECKED` in `data/resources.js` after a full review,
or add `ck:"March 2027"` to a single entry. Have a health professional read the condition pages before launch.

## Adding a condition
Copy a block in `data/conditions-more.js` and give it a new web name (such as `"narcolepsy"`) and a matching `key`.

## Version 2: what was added

- `data/conditions-more.js` holds 40 more condition pages, the condition groups used in the menus, and the glossary (`TERMS`).
  - `lay` picks the page shape: `action` (emergency steps first), `answers` (questions and answers), `family` (tabs for each age).
  - `g` is the group, `aka` lists other names people search for, `res` lists the organizations by their `id` in `data/resources.js`.
  - `mp` and `src` are the pages the text was written from. Check them when you review or update a page.
- A new condition added there appears by itself in the A to Z, search, the assistant, the filters and the printable sheets.
- To feature a condition in the Conditions menu, edit the `m-top` line in `app.js`.
- The home page picker is the `PICK` list in `app.js`. The caregiver checklist is `TODO` and the brain tour is `TOUR`.

## One page per condition for QR codes

Every condition also has a starting page at `#start-` plus its web name, such as `#start-parkinsons`. It gathers the condition guide, caregiver help, local organizations, financial help and appointment questions. The QR code on each printed guide opens the matching page. It builds itself from the condition and listing data, so there is nothing extra to maintain.

## Programs and their labels

The five program areas are listed under "Our programs at a glance" on the initiatives page in `index.html`. Each has a label: `st open` (Open now), `st dev` (In development) or `st plan` (Planned). Volunteer roles on the Get Involved page use the same labels. When a program starts, change its label in both places, then update the matching reply in `ANSWERS` in `app.js` and the overview in `print/partnership-overview.html`.

Do not collect Caregiver Voices answers until an adult advisor has reviewed the questions and the privacy plan.

## Reading pages for search engines and AI tools

`conditions/`, `resources.html`, `about.html` and the other pages listed in `site-map.html` are plain copies of the main site. They let search engines and AI tools read content that `app.js` normally draws. Do not edit them by hand. After any content change, run `node tools/build-pages.js`, which rebuilds them and `sitemap.xml`. Their extra styles are in `pages.css`.

## The assistant

It is a matching tool, not generative AI. It compares the visitor's words with the pages, listings and glossary on this site, so it needs no account, key or fee. Short answers about the organization are in the `ANSWERS` list in `app.js`; keep them true to the pages they link to.

When the site has no answer, the assistant offers "Search the web". Only after the visitor chooses it does the question go to Wikipedia's free public search, with a MedlinePlus link beside the result. Crisis, emergency and medical-advice questions are never sent. Its emergency, crisis and "no medical advice" replies are in the `RX` list and the `reply` function in `app.js`. Test those replies again if you change them.

## Pictures and animation

`visuals.js` holds every icon and moving picture. They are drawn in code from the logo's shapes, with no photos.

- Icon: `<i class="ic" data-ic="pin"></i>` (names are in `ICONS`)
- Picture: `<div class="art" data-scene="map"></div>` (names are in `SCENES`)
- The movements are in the last part of `styles.css`.

Animations stay still for visitors whose device asks for reduced motion. Anyone can stop them with "Pause animations" in the footer.

## After changing a file

In `index.html`, change the number after `?v=` (search for `?v=`) so visitors get the new version straight away.
