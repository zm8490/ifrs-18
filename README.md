# IFRS 18 transition helper (practice site)

A small website to help a Pakistani finance team move from **IAS 1** to **IFRS 18
Presentation and Disclosure in Financial Statements**. It has four pages:

| Page | Address | What it does |
|---|---|---|
| Home | `/` | What IFRS 18 is, plus four key facts (issued, effective date, what it replaces, how it is applied) |
| What changes | `/changes` | The five main changes, in plain words |
| Your dates | `/dates` | Pick your year-end month; see your first IFRS 18 year and the comparative year to restate |
| Checklist | `/checklist` | Eight transition tasks to tick, with a completed count |

This is a practice site, not professional advice.

**Privacy:** there is no database, no sign-in and no secrets. Nothing is sent anywhere.
Checklist ticks are saved only in the browser of whoever is using the site (its
"localStorage"), so each person sees only their own ticks.

## Sources

Every fact comes from the IFRS Foundation's own IFRS 18 pages, and each page of the site names
the source beside the fact:

- [IFRS 18 standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/)
- [Primary Financial Statements project page](https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/)
- [IFRS 18 supporting material](https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html)
- [Project Summary, April 2024 (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf)
- [IFRS 18 on one page (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf)

The site does not say when IFRS 18 is adopted in Pakistan. Check SECP and ICAP for that.

## How to run it on your computer

You need [Node.js](https://nodejs.org) installed (the "LTS" version is fine).

1. Open a terminal in this folder. In GitHub Desktop: **Repository → Open in Command Prompt**
   (or PowerShell).
2. Install the building blocks (needed once, and again after updates):

   ```
   npm install
   ```

3. Start the site:

   ```
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the terminal to stop it.

Two checks you can run before publishing:

```
npm run lint
npm run build
```

Both should finish without errors.

## How to change the colours

All colours live in **one file**: `app/globals.css`, at the top, in the block that starts with
`:root {`. Each line has a plain name and a comment, for example:

```css
--brand: #0b5d3b;   /* main dark green: header, footer, buttons, headings */
--on-brand: #ffffff; /* text that sits on top of the green (white) */
```

Change the hex code (such as `#0b5d3b`) to any colour you like and save the file. If the site is
running, the page updates by itself. No other file contains a colour, so this one edit changes
the whole site.

## How to change the wording

- Home page facts: `app/page.tsx` (the `FACTS` list at the top)
- The five changes: `app/changes/page.tsx` (the `CHANGES` list at the top)
- Checklist tasks: `app/checklist/Checklist.tsx` (the `TASKS` list at the top)
- Footer text: `app/layout.tsx`
- Source links: `app/sources.ts`

## Publishing

1. In GitHub Desktop, commit the changes and push them to GitHub. The `node_modules` and `.next`
   folders are deliberately left out (see `.gitignore`).
2. On [Vercel](https://vercel.com), choose **Add New → Project**, import this GitHub repository,
   and keep the default settings (Vercel recognises Next.js). No environment variables are needed.
