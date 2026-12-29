# Ben Jacobstein Photography: project rules for Claude Code

Read HANDOFF.md first in any new session if it exists. It holds the full context, the current state, and the task list. It is a local-only file (listed in .gitignore, never pushed to GitHub), so it may not exist on other machines or in a fresh clone.

## What this is
Ben Jacobstein's freelance photography portfolio: sports, news, portraits and graduation, weddings, and events, based in Athens and Atlanta, GA.
The site is static HTML, CSS and vanilla JS with no build step, hosted on GitHub Pages. Keep it that way unless Ben asks for a framework.
Audience: people hiring a photographer (athletes and teams, grads, event hosts, editors).
Its job: show the work fast, then get them to the "Book a shoot" form.

## Hard rules
- **Every photo on this site must be Ben's own work.** Never add stock, AI-generated or public-domain photos (Wikimedia, Openverse, Unsplash, etc.) to galleries, hero or covers, even if a design skill offers to fetch "real photos." Use placeholders until Ben supplies images.
- **Never invent facts:** no prices, clients, testimonials, awards, addresses, phone numbers or stats. Ask Ben. Prices currently read "Rates on request" on purpose.
- **No University of Georgia or Georgia Athletics logos or wordmarks.** Mentioning his yearbook role in text is fine.
- Gallery content lives in `assets/js/photos.js`. Photos go in `assets/img/<category>/`. Keep alt text meaningful.
- Keep pages fast: images around 2000px on the long edge, JPEG quality about 80, `loading="lazy"` below the fold.
- Keep accessibility: visible focus, `prefers-reduced-motion` respected, color contrast AA, keyboard-usable lightbox.
- Before calling a visual change done, check it in a real browser at 1440px and 390px widths (Playwright MCP).

## Design system (keep unless Ben asks to change it)
- Colors: graphite `#24272c` (background), slate `#2f333a` (panels), bone `#ece8e1` (text), ash `#a3a7ae` (muted), amber `#e9a83a` (accent, like stadium lights at a night game).
- Type: Big Shoulders Display 800 (headings, athletic-signage feel) and Instrument Sans (body), loaded from Google Fonts.
- Motion: one hero load sequence only, plus the lightbox. No scroll-triggered fade-ins on every section.
- Continuity with Ben's old Adobe Portfolio site: dark background, condensed all-caps name, big sports hero image.

## Commands
- Preview: `python3 -m http.server 8000`, then open http://localhost:8000
- Deploy: push to `main` and GitHub Pages serves the repo root (`.nojekyll` is present).
