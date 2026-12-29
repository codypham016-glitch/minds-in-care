# Minds in Care website

A plain website: no build step, and it works without a database. An optional free database runs the
benefits dashboard (see "Benefits and the admin dashboard"). It is hosted on GitHub Pages: every change saved to the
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
| `storiesOpen` | Opens the caregiver stories form. Leave `false` until it has been reviewed (see "Caregiver stories") |
| `formEndpoint` | Address from a form service such as Formspree. Until this is set, forms tell visitors that nothing was sent |
| `siteUrl` | Your final web address, used for the QR code on printed guides |
| `supabaseUrl`, `supabaseKey` | The optional database. Use only the publishable (or anon) key |
| `partners` | Organizations with a formal agreement. Leave empty until then |
| `leaders` | Founder, adviser and others who have agreed to be listed. `link` takes a LinkedIn address |
| `team` | Leadership roles. A role shows as "Open position" until you add someone to its `people` list |

## Connecting the forms
1. Create an account at formspree.io with the inbox that should receive messages, and make one form there.
2. Copy its address (it looks like `https://formspree.io/f/abcdwxyz`) into `formEndpoint`.
3. On the live site, send one test through each form: Partnerships, Partner With Minds in Care, Get Involved, Contact, and Suggest a listing.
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

## Benefits and the admin dashboard

The Benefits section is drawn by `benefits.js` from `data/benefits.js`. The rules at the top of that file explain every field. In short:

- List only offers and products you have confirmed. No samples, and no partner without a dated agreement.
- An offer shows only while its status is `active` and its last day has not passed. After 120 days it says "Due for a recheck".
- A product's price is hidden 45 days after it was checked. Products run from lowest to highest price. Affiliate and sponsored items get a label and never move up.
- Use a logo or product picture only with permission. Without one, an icon is shown.

**The dashboard** is at `/admin.html`. It is not linked from the site. The database is a free Supabase project named `minds-in-care`, and steps 2 and 5 below are done for it. The full list is here in case the project ever has to be set up again.

1. Create a free project at supabase.com.
2. In the SQL editor, run `supabase/schema.sql`, then `supabase/seed.sql`, which copies in the listings already on the site, then `supabase/stories.sql` for caregiver stories.
3. Under Authentication, turn off new sign-ups. Then add your own user with a strong password.
4. Run the last line of `schema.sql` with that user's email address to make the login an administrator.
5. Put the project address and the **publishable** key in `data/config.js`. Never use a `secret` or `service_role` key: this repository is public.

From then on the site reads offers and products from the database. If the database cannot be reached, it shows `data/benefits.js` instead, so when you take down a listing that is also in that file, take it out there too. Supabase pauses free projects after about a week with little activity. Business requests still arrive by email through Formspree while it is paused.

| Table | Holds | Who can read it |
| --- | --- | --- |
| `partnership_applications` | What businesses send through the form | Administrators |
| `business_partners` | Businesses, contact details, agreement date | Administrators. Visitors see active partners without contact details |
| `offers` | Discounts, how to redeem them, last day | Administrators. Visitors see active, in-date offers |
| `products` | Products, price, date checked | Administrators. Visitors see active products |
| `affiliate_links`, `sponsored_placements` | Paid relationships. An active one adds the label | Administrators |
| `caregiver_stories` | Stories sent through the Caregiver stories form | Administrators. Visitors see published stories, without private fields |
| `admins` | Which logins are administrators | Each user sees only their own row |

The access rules are in the database itself, not only in the page. If you change `schema.sql`, test that a signed-out visitor still cannot read applications.
After editing `data/benefits.js`, run `node tools/build-seed.js` to refresh `seed.sql`.

## Caregiver stories

The `#stories` page shows stories that caregivers chose to share. It is drawn by `stories.js`, and the rules are in `supabase/stories.sql`.

- A new story is saved in the database only, never emailed, and starts as Pending. Nothing is published by itself.
- Review stories in the dashboard's **Caregiver stories** tab. You can edit the text to take out identifying details, then choose **Publish**, **Reject** or **Delete**.
- A story signed "anonymously" never shows a name, even if one was typed.
- The "How Minds in Care helped" part is shown only when the writer filled it in and you tick **Show the part about how Minds in Care helped**. That section stays hidden until at least one is shown. Never add sample or made-up stories.
- The form asks people to confirm they are 13 or older, to agree to publishing, and to leave out full names. It shows the 988 line.
- The form stays closed until `storiesOpen` is `true` in `data/config.js`. Before switching it on, run `supabase/stories.sql` once in the Supabase SQL editor, and have an adult advisor review the form and privacy plan, as the site promises for caregiver answers.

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

## Feedback and visitor quotes

`feedback.js` adds three things. Nothing a visitor sends is ever posted on the site.

- **Was this helpful?** Every Resource Hub listing has Yes and No buttons. Choosing one opens a short optional comment box,
  and nothing is sent until the visitor presses Send. The message arrives through `formEndpoint` with the line
  `form: Listing feedback`, plus the listing's name, `helpful: Yes` or `No`, and any comment.
- **Rate Minds in Care.** A 1 to 5 star box sits above the footer on every page (the footer link "Rate this website" jumps to it).
  It arrives as `form: Website rating` with `stars: 4 of 5` and any comment.
  A small "Rate this site" button in the bottom left corner opens the same rating in a panel. It steps aside while the
  box above the footer is on screen, disappears once someone has rated, and "Not now" hides it for 30 days on that device.
  Each rating says which one it came from (`where`).
- **What visitors say.** A home page section that stays hidden until you add a quote to `testimonials` in `data/config.js`.
  Add only words a real person sent you, with their permission to show them, and never write or reword one yourself.

Both kinds of feedback use the same Formspree form as the other forms, so they count toward its monthly message limit.
In Formspree you can filter or sort submissions by the `form` line.

## Symptom searches and the not-a-diagnosis notice

Minds in Care does not diagnose. When someone searches with everyday symptom words (such as "memory loss", "shaking hands"
or "seizures") in the directory search, the A to Z search or the assistant, the site shows condition pages that mention
those words, listed A to Z, under "Pages that may be helpful to read". A bold navy notice always sits above them: this is
not a diagnosis, only a doctor can diagnose, and call 911 for sudden face drooping, arm weakness, trouble speaking or a
first seizure. The notice text is `DX` near the top of `app.js`. A shorter notice sits under each search box in `index.html`
(class `dx-mini`), and the "Not diagnosed yet?" page (`#not-diagnosed`) explains how to get checked. The words that count
as symptoms are `SYMPT` in `app.js`.

## Finding your way

The home page's first band, "Where would you like to go?", links every main part of the site in plain words (the `quick`
list in `index.html`). The Conditions menu starts with "Not diagnosed yet?", and the Resource Hub menu includes
"Caregiver stories" (menus are `MENUS` in `app.js`). Keep these in step when a main page is added.
