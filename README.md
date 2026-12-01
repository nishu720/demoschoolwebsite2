# Vasavi Central School — Website Redesign Concept

Ready for direct deployment on **GitHub Pages** (static HTML, CSS, and JavaScript with `.nojekyll` included).

## Files
- `index.html` — One-page responsive school website (unchanged template)
- `styles.css` — Responsive styling and layout
- `script.js` — Mobile navigation, current year, and contact form `mailto:` preparation
- `.nojekyll` — Disables Jekyll processing on GitHub Pages for faster, cleaner static hosting
- `.gitignore` — Keeps OS/editor temporary files out of the repository

## Deploy to a New GitHub Repository (GitHub Pages)
1. Create a new public repository on GitHub.
2. Click **Add file → Upload files** and upload all files from this folder directly into the repository root (`index.html`, `styles.css`, `script.js`, `.nojekyll`, `.gitignore`, `README.md`), then click **Commit changes**.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, and click **Save**.
5. Wait 1–2 minutes and open your live URL at `https://<your-username>.github.io/<your-repo-name>/`.

## Original Project Notes
```text
VASAVI CENTRAL SCHOOL - REDESIGN CONCEPT

Files:
- index.html: one-page responsive school website with sections for the original site's main pages
- styles.css: responsive styling and layout
- script.js: mobile navigation, current year and contact form validation/mailto preparation

How to run:
1. Extract the ZIP file.
2. Open index.html in a modern browser.
3. Internet access is required for the Google Fonts and original school image URLs.

Important:
- This is an independent redesign concept, not deployed to vcskrn.org.
- Images are loaded from the original school's public WordPress media URLs and therefore require internet access.
- Contact form is a frontend demonstration. It opens the visitor's email application; it does not connect to a backend or store submissions.
- The map uses an address search, not a verified exact pin.
- The original source has inconsistent class-range information; the displayed VI-VIII range is marked for school confirmation.
- Confirm current admissions, office hours, official email, facilities and all institutional details with the school before publishing.
- The mandatory disclosure PDF is linked directly from the school's website.
```
