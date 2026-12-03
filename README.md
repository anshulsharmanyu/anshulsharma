# Anshul Sharma — Portfolio

A fast, no-build static site. All content lives in **`content.js`**; everything else is layout.

```
index.html          page shell
content.js          ← your content (edit this)
assets/style.css    design
assets/app.js       renders tabs from content.js
assets/fonts/       bundled fonts (no external requests)
.nojekyll           tells GitHub Pages to serve files as-is
```

## Contact form (one-time setup, free)

The **Get in touch** button opens a form that emails messages to you through [Web3Forms](https://web3forms.com) (free: 250 messages/month). Your email address never appears on the site.

1. Go to https://web3forms.com, enter the email that should receive messages, and submit. Your access key arrives by email.
2. Paste the key into `content.js` → `contact.web3formsKey: "…"` and commit.

The key is designed to be public, so it's fine in the repo. Until a key is added, the form says it isn't connected yet.

## Preview locally

Just double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Edit content

Open `content.js`. Every tab is one block in the `tabs` list.

**Add an item** (paper, article, judging role…) to an existing tab:

```js
{ title: "Judge, HackMIT 2026", meta: "MIT", date: "2026", url: "https://hackmit.org" },
```

Optional fields: `description` (a sentence under the title) and `tag` (a small label like "Invited" or "Best paper").

**Add a new tab**: copy any block, change `id` (used in the URL, e.g. `#talks`) and `label`, and choose a `type`:

| type       | use for                                  |
|------------|------------------------------------------|
| `about`    | intro text, headline stats, skill groups |
| `timeline` | jobs, degrees (title, org, dates, bullet points) |
| `list`     | papers, articles, talks, awards, memberships — anything with an optional link |
| `cards`    | events as cards with auto-totalled stats (used for Judging & Mentorship) |

**Hackathon judging entry** (in the `judging` tab ("Judging & Mentorship")):

```js
{ event: "Event name", year: "2026", organizer: "Organizer", role: "Judge", location: "New York, NY",
  teams: 40, tracks: ["AI / ML", "Healthcare"], note: "Judged the AI track finals.", url: "https://…" },
```

The counters above the cards (events judged, total teams, years active) update automatically. The Judging & Mentorship tab appears as soon as it has at least one entry.

Tabs with no items are hidden automatically. The **Articles** and **Memberships** tabs are already set up with commented examples. Fill them in and they appear.

## Interactive bits

- **Hero "embedding field"**: drifting points; the cursor acts as a query and links to its nearest neighbours (a small nod to retrieval / RAG). On touch screens a probe moves on its own. It pauses when scrolled out of view and stays still for visitors who prefer reduced motion.
- Sliding tab indicator, arrow-key navigation between tabs, and linkable URLs per tab (e.g. `/#judging`).
- Count-up stats and fade-in sections on scroll.
- Live skills filter in the About tab.

## Deploy free on GitHub Pages (≈5 minutes)

1. Create a free GitHub account if you don't have one.
2. Create a new **public** repository named **`<your-username>.github.io`** (for example `anshulsharma.github.io`).
   This gives you the clean URL `https://<your-username>.github.io`.
3. Upload this folder's contents to the repo (the **Add file → Upload files** button works; drag everything in, including the `assets` folder and `.nojekyll`).
4. Go to **Settings → Pages**, set **Source: Deploy from a branch**, **Branch: `main` / root**, and save.
5. After a minute or so the site is live at `https://<your-username>.github.io`.

To update later, edit `content.js` directly on GitHub (pencil icon → Commit). The site redeploys automatically.

### Custom domain (optional, ~$10–15/yr for the domain only)
Buy a domain (e.g. `anshulsharma.ai`), then in **Settings → Pages → Custom domain** enter it and follow GitHub's DNS instructions. Hosting stays free and HTTPS is automatic.

### Alternatives (also free)
Cloudflare Pages or Netlify: connect the repo, leave the build command empty, set the output directory to `/`.
