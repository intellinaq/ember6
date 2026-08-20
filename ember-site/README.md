# EMBER — Website Starter

A 17-page static website for EMBER (Home, About, Programs index, and all 14
program pages). No build tools, no framework, no backend — just HTML, CSS,
and a little JavaScript. You can edit any page by opening it in a text
editor and changing the words between the tags.

## What's in here

```
index.html          → Home page
about.html           → About page
programs/index.html  → "All Programs" overview
programs/*.html      → The 14 individual program pages
css/style.css        → All design/colors/fonts in one file
js/main.js           → Mobile menu button + the popup forms
images/logo-mark.jpg → Your logo (header, footer, favicon)
images/logo-full.jpg → Your full logo lockup (not used on a page yet —
                        handy if you want it somewhere larger later)
```

## About the photos

Every photo on the site is a real, freely-licensed photo pulled from
Unsplash (people at worship, small groups, volunteering, etc.), hotlinked
directly from Unsplash's servers — nothing is stored in this folder. That
keeps the download small and the site fast, but it does mean:

- These are **placeholder** photos to get the site looking finished
  immediately. Swap them for real photos of your own community as soon as
  you have them — that will do more for how the site feels than anything
  else here.
- To swap a photo: open the relevant `.html` file, find the `<img src="...">`
  tag, and replace the link with a path to your own photo (e.g.
  `images/team-photo.jpg`, after you've added that file to the `images`
  folder and uploaded it to GitHub).

## About the language switcher

The globe/language button in the header instantly switches the site between
English, 中文, Español, Français, Italiano, and 日本語 — no page reload,
and your choice is remembered (`localStorage`) as you browse.

**What's translated right now:** the header, footer, language switcher
itself, the "Ask for Prayer" / "Start Exploring" popups, and the entire
Home and About pages — fully, in all 6 languages.

**What's still English-only:** the 14 individual program pages (their
names, descriptions, topic lists) and the other 12 programs' popup forms.
That's a lot of additional content (roughly 1,000+ more short strings) —
very doable as a fast follow, just say the word and I'll translate the
rest using the same system.

All translation strings live in `js/i18n-data.js` as one flat object per
language (`EMBER_I18N.en`, `EMBER_I18N.zh`, etc.). To add or edit any
translation, open that file and edit the relevant key. To translate a new
element on a page, give it `data-i18n="your_key"` in the HTML and add
`your_key` to each language's object in `i18n-data.js`.

## About the hover effects

On Home ("The Big Idea" and "Next Steps" sections) and About ("The EMBER
Framework" and "What We Believe" sections), hovering over any card gives a
subtle 3D tilt (it follows your cursor) plus a small glowing ember shape
that flickers in at the edge of the card. This is pure CSS + a little JS
in `js/main.js` — no images or animation libraries involved. It's
automatically disabled for anyone with "reduce motion" turned on in their
system settings, and on small/touch screens where hover doesn't apply.

## About the popup forms

**Every CTA button on every one of the 14 program pages** now opens its
own tailored popup (e.g. "Find Your People" on the Groups page, "Give
With Purpose" on the Impact Fund page) — 14 different forms, each asking
a question relevant to that program. The header's "Ask for Prayer" button
opens the Prayer popup from anywhere on the site.

Right now, submitting any of these forms just shows a "thanks" message —
it doesn't actually send the information anywhere yet, because a plain
HTML/CSS/JS site has no server to receive it. To make it real:

1. Sign up for [Formspree](https://formspree.io) (free tier available) and
   create a form — it'll give you an endpoint URL and your submissions
   will show up as emails.
2. In `js/main.js`, find the `form.addEventListener('submit', ...)` block
   near the bottom, and swap the "show success message" logic for a
   `fetch()` call to your Formspree URL. Formspree's own setup guide shows
   the exact code to paste in.

I'm happy to wire this up for you when you're ready — just ask.

## Preview it on your own computer (optional)

Double-clicking `index.html` will mostly work, but the navigation menu is
built to work from a real web address (like Cloudflare gives you), so a
couple of things won't look right until it's deployed. If you want to
preview locally first and you're comfortable with one command:

1. Install [VS Code](https://code.visualstudio.com/)
2. Open this folder in VS Code
3. Install the "Live Server" extension
4. Right-click `index.html` → "Open with Live Server"

Otherwise, skip straight to deploying — it's just as easy and you'll see it
exactly as visitors will.

## Step 1 — Put this on GitHub

1. Go to [github.com](https://github.com) and create a free account if you
   don't have one.
2. Click the **+** in the top right → **New repository**.
3. Name it something like `ember-website`. Keep it **Public**. Don't add a
   README (you already have one). Click **Create repository**.
4. On the next page, click **uploading an existing file**.
5. Drag this entire folder's contents into the browser window (all the
   files and the `css`, `js`, and `programs` folders together).
6. Scroll down, click **Commit changes**.

Your code is now on GitHub.

## Step 2 — Deploy it with Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com) and sign up
   (free).
2. Click **Create a project** → **Connect to Git**.
3. Choose your `ember-website` repository and click **Begin setup**.
4. On the build settings screen:
   - **Build command:** leave blank
   - **Build output directory:** `/`
5. Click **Save and Deploy**.

In about a minute, Cloudflare gives you a live link like
`ember-website.pages.dev` — that's your real website, live on the internet.

## Step 3 — Add your own domain (optional)

1. In your Cloudflare Pages project, go to **Custom domains** → **Set up a
   domain**.
2. If you already own a domain, follow the prompt to point it here. If you
   don't have one yet, you can buy one directly through Cloudflare
   (Domain Registration) or any registrar like Namecheap — then connect it
   the same way.

## Making changes later

Any time you want to edit text: open the file on GitHub (click the pencil
icon), make your change, and click **Commit changes**. Cloudflare
automatically redeploys the site within a minute or two — no extra steps.

## What's not built yet (on purpose — kept for a fast v1)

- **Forms** (prayer requests, contact) — the "Ask for Prayer" and "Give"
  buttons currently link to placeholder anchors. Easiest next step: sign up
  for [Formspree](https://formspree.io) (free) and swap the button's `href`
  for a real form action — I can wire this up for you when you're ready.
- **Giving/donations** — link the "Give With Purpose" button on
  `programs/impact-fund.html` to a Stripe Payment Link, PayPal.me, or
  Tithe.ly page once you've picked a provider.
- **Real photos** — the design is currently text/typography-led on purpose
  (no placeholder stock photos), so it's ready to drop real photography
  into whenever you have it, without anything looking half-finished.
- **Blog/Stories content management** — `programs/stories.html` is a
  landing page for the concept; actual story posts would need either
  hand-written HTML pages per story, or a simple CMS like Decap CMS if you
  want to publish without editing code.
