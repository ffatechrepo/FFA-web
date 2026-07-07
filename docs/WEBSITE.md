# FRACTALs-FOLKs & ARTs — Website Guide

Simple reference for viewing, updating, and maintaining the website.

**Live site:** [www.fractalsfolksarts.com](https://www.fractalsfolksarts.com)

---

## What this website is

A static HTML website (no database on the server). Pages open directly in the browser. Course listings, the contact form, and some sections are powered by small JavaScript files in the project folder.

---

## Pages

| Page | File | What it shows |
|------|------|----------------|
| Home | `index.html` | Hero, course highlights, philosophy, contact CTA |
| About Us | `about.html` | Hub linking to sub-pages below |
| Our Story | `about/story.html` | Studio origin story |
| Who We Are | `about/organization.html` | Identity and pillars |
| Meet the Educator | `about/artists-educators.html` | Educator profile |
| Mission | `about/mission.html` | Mission statement |
| Vision | `about/vision.html` | Vision statement |
| Studio | `about/studio.html` | Studio photos and space |
| Courses | `courses.html` | Course catalogue hub (4 categories) |
| Course category | `courses/category.html` | Courses in one category |
| Course detail | `courses/detail.html` | Single course information |
| Events | `events.html` | Photo gallery of events |
| Blog | `blog.html` | Blog (placeholder — posts coming soon) |
| Artist of the Week | `artist-of-the-week.html` | Featured student artists |
| Contact | `contact.html` | Phone, email, address, enquiry form |

Navigation (header menu) is the same on every page: **Home · About Us · Courses · Events · Blog · Contact**.

---

## Project folder (main files)

```
fractals-folks-arts/
├── index.html              Home page
├── about.html              About hub
├── courses.html            Courses hub
├── events.html             Events gallery
├── blog.html               Blog
├── contact.html            Contact + enquiry form
├── artist-of-the-week.html Featured artists
├── styles.css              All site styling
├── main.js                 Shared behaviour (menu, form, carousel)
├── courses-data.js         Course catalogue data
├── courses.js              Renders course pages
├── FFA-Database.js         Copy of course data (contact form uses this)
├── enquiry-form-config.js  Hidden Google Form field IDs
├── assets/                 Images, icons, favicon
├── about/                  About sub-pages
├── courses/                Category + detail page shells
├── google-apps-script/     Enquiry email + spreadsheet sync
└── docs/                   Documentation (this file)
```

---

## View the website on your computer

1. Open the project folder.
2. Double-click `index.html`, **or**
3. From the folder in a terminal:

```powershell
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

> Using a local server (option 3) is better when testing course pages and the contact form.

---

## Common updates

### Change course information

Edit **`courses-data.js`** (and keep **`FFA-Database.js`** in sync if the contact form course list should match).

- **Categories** — name, summary, illustration image
- **Courses** — name, age group, duration, description, carousel images

After saving, refresh the browser. Course hub, category, detail, and contact form dropdown all read from this file.

### Add or change Artist of the Week

1. Add the student photo to **`assets/`** (e.g. `artist-of-the-week-5.jpg`).
2. Edit **`assets/artist-of-the-week.json`** — add or update an entry in the `artists` array (name, discipline, week label, image path, quote, educator).
3. Refresh **`artist-of-the-week.html`**.

### Update event photos

Edit **`events.html`** — each photo is an `<article class="event-card">` block with an image path and caption.

### Update text on a fixed page

Open the matching `.html` file and edit the text inside the `<main>` section. Do not remove shared header/footer blocks unless you know what you are changing.

### Change colours or layout

Edit **`styles.css`**. Brand colours are defined at the top in `:root { ... }`.

### Add a blog post (future)

`blog.html` is ready for posts. Options:

- Add static pages under a `blog/` folder, or
- Add a data file + script to list posts on `blog.html` (similar to courses).

---

## Contact form & enquiries

### How it works

```
Visitor fills form on contact.html
        ↓
Google Form (hidden backend)
        ↓
FFA-Database spreadsheet (new row)
        ↓
Email notification to your inbox
```

The form on the website posts to a **Google Form**. Responses are stored in the **FFA-Database** Google Sheet.

### Where enquiries appear

- **Spreadsheet:** [FFA-Database](https://docs.google.com/spreadsheets/d/1_p3UAce4BED4759mpYqzgJrDJHfcCz8O59vVTA2C0y0/edit)
- **Email:** addresses listed in Apps Script (see below)

### Email notifications

Script file: **`google-apps-script/enquiry-sync/Code.gs`**

1. Open FFA-Database → **Extensions → Apps Script**
2. Paste / update `Code.gs` → **Save**
3. Edit notification recipients near the top:

```javascript
NOTIFICATION: {
  enabled: true,
  recipients: ['fractalsfolksarts@gmail.com'],
  subjectPrefix: '[FFA Enquiry] '
}
```

4. Run **`authorizeMailAccess()`** → allow permissions when prompted
5. Run **`setupEnquiryPipeline()`** once (installs the form trigger)
6. Run **`testEnquiryNotification()`** to send a test email

**Quick alternative (no script):** In the Google Form editor → **Responses** → **⋮** → **Get email notifications for new responses**.

### Setup helper script

From the project root:

```powershell
powershell -File scripts/setup-enquiry-pipeline.ps1
```

This opens the form and spreadsheet and prints step-by-step instructions.

---

## Publishing changes to the live site

The site is static HTML. To go live:

1. Save your edited files.
2. Upload / deploy the changed files to your web host (same files that are in this folder).
3. Open [www.fractalsfolksarts.com](https://www.fractalsfolksarts.com) and hard-refresh (`Ctrl+F5`) to confirm.

If you use Git hosting (e.g. GitHub Pages, Netlify), push changes to the connected branch and wait for the deploy to finish.

> **Tip:** After changing `courses-data.js` or `styles.css`, some browsers cache old files. Use a hard refresh or add `?v=2` to script URLs in HTML if needed.

---

## Contact details on the site

These appear in the footer and contact page. Update in **`contact.html`** and the footer block of each page (or search the project for the text):

| | |
|--|--|
| Email | fractalsfolksarts@gmail.com |
| Phone | +91-8438804147, +91-7338884147 |
| Address | No: 4, Aksh Garden, DABC Main Road, Polacheri, Chennai - 600127 |
| Instagram | [@fractalsfolksarts](https://www.instagram.com/fractalsfolksarts) |

---

## Need help?

| Task | File or doc |
|------|-------------|
| Business plan & investor deck | `docs/BUSINESS-PLAN.md`, `docs/README.md` |
| Enquiry pipeline setup | `scripts/setup-enquiry-pipeline.ps1` |
| Form field IDs | `scripts/fetch-google-form-entries.ps1` |
| Apps Script source | `google-apps-script/enquiry-sync/Code.gs` |

---

*Last updated: June 2026*
