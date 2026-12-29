# Ben Jacobstein Photography

Static portfolio site: plain HTML, CSS and a little JavaScript, no build step. It's hosted free on GitHub Pages.

## Pages
- `index.html`: home (hero photo, gallery picker, credentials, inquiry prompt)
- `sports.html`, `news.html`, `portraits.html`, `weddings.html`, `events.html`: galleries with a full-screen viewer (arrow keys and swipe work)
- `services.html`: what's included for each kind of shoot, plus how booking works
- `about.html`, `contact.html` (inquiry form), `404.html`

## First things to change
1. **Your email:** open `assets/js/site.js` and set `CONTACT_EMAIL` on line 2. Every email link and the contact form use it.
2. **Photos:** replace the placeholder JPEGs and keep the same file names, or add new ones and list them in `assets/js/photos.js`.
   - Galleries: `assets/img/sports/`, `assets/img/portraits/`, `assets/img/events/`
   - Home and about images: `assets/img/site/hero.jpg` (landscape, about 2400px wide), `cover-sports.jpg`, `cover-news.jpg` (landscape 3:2), `cover-portraits.jpg`, `cover-weddings.jpg`, `cover-events.jpg` (portrait 4:5), `about.jpg` (a photo of you, portrait 4:5)
   - Export at about 2000px on the long edge, JPEG quality around 80, so pages load fast on phones.
   - Fill in each photo's `alt` text in `photos.js`. It helps Google Images send people to your site.
3. **Prices (optional):** in `services.html`, change "Rates on request" to something like "From $150".
4. **Contact form that sends to your inbox (optional):** create a free form at formspree.io and paste its ID into `FORMSPREE_ID` in `site.js`. Until then, the form opens the visitor's email app with their inquiry filled in.

## Publish on GitHub Pages
1. Create a new public repo on github.com, for example `ben-jacobstein-photo`.
2. From this folder:
   ```
   git remote add origin https://github.com/YOUR-USERNAME/ben-jacobstein-photo.git
   git push -u origin main
   ```
3. On GitHub, open the repo and go to **Settings → Pages**. Under "Build and deployment," pick **Deploy from a branch**, then select `main` and `/ (root)`. The site goes live at `https://YOUR-USERNAME.github.io/ben-jacobstein-photo/` in a minute or two.
4. **Custom domain (optional):** buy one (for example benjacobstein.com), enter it under Settings → Pages → Custom domain, and add the DNS records GitHub shows you.

## Editing with Claude Code
Open this folder in Claude Code and ask for changes in plain English, for example: "add these 12 photos from ~/Pictures/exports to the sports gallery with alt text" or "add a Birding gallery page."

To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.
