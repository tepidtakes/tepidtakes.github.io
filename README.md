# jacksonfranklin site

Personal site: About, Experience, Pitches, Projects. Plain HTML/CSS/JS, no build step, hosted free on GitHub Pages.

## Editing content

**Everything lives in `assets/content.js`.** You shouldn't need to touch any other file.

- Text in `[[double brackets]]` shows up highlighted as a placeholder. Replace it and drop the brackets.
- A link left as `""` shows as a greyed-out button until you fill it in.
- Newest items go first in each list.
- To link a pitch or project to a job or club, put that experience's `id` in its `from` list. It then shows up as a chip under that experience automatically.
- When everything is real, set `showSampleNotice: false`.

### Adding files (résumé, models, decks, write-ups)

1. Drop the file in `assets/files/` (e.g. `assets/files/larkspur-model.xlsx`).
2. Point to it in `content.js`, e.g. `files: { model: "assets/files/larkspur-model.xlsx", ... }`.
3. Résumé tip: when you update it, bump a version on the link (`Jackson-Franklin-Resume.pdf?v=2027-01`) so people don't get a cached old copy.

### Adding a pitch

Copy one of the existing pitch blocks, give it a new unique `id` (lowercase, dashes, no spaces), and edit. Its page lives at `yoursite.com/#pitch-<id>`.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Put it on GitHub Pages

1. Create a repo named `tepidtakes.github.io`.
2. Push these files to the `main` branch.
3. Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. It's live at `https://tepidtakes.github.io` within a minute or two.

## Custom domain (after the Student Pack unlocks)

1. Register `jacksonfranklin.me` free through the Student Pack (Namecheap, nc.me).
2. Repo → Settings → Pages → Custom domain → enter `jacksonfranklin.me`. GitHub adds a `CNAME` file.
3. At the registrar, add these DNS records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `tepidtakes.github.io`
4. Once the check passes, tick **Enforce HTTPS**.

## Email (Zoho Mail Forever Free)

Add these at the registrar alongside the records above. They don't conflict with the website records. Use the exact values Zoho shows you, which depend on your region:

- `TXT` for verification (Zoho gives you the value)
- `MX` records: `mx.zoho.com` (10), `mx2.zoho.com` (20), `mx3.zoho.com` (50)
- `TXT` SPF: `v=spf1 include:zohomail.com ~all`
- `TXT` DKIM (Zoho generates it)
- `TXT` DMARC on `_dmarc`: `v=DMARC1; p=none; rua=mailto:hello@jacksonfranklin.me`

Then set `email` in `content.js` to your new address.
