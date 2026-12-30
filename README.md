# MichaelRohan.com

A responsive four-page static portfolio website. No dependencies or build process.

## Pages

- `index.html`: professional résumé, networking, philosophy and blog sampler.
- `gruck.html`: Granite Ruck Club.
- `convivium.html`: The Convivium.
- `your-nonprofit-here.html`: volunteer fundraising.

## Preview

[GitHub Pages preview](https://derekverbrugge.github.io/MichaelRohan.com/)

Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000. The HTML pages also have static navigation fallbacks for file previews and when JavaScript is unavailable.

## Publishing and ownership

- Keep the domain at the chosen registrar (e.g., GoDaddy). The static site may be hosted independently via GitHub Pages or Cloudflare Pages.
- Connect the chosen host to this repository and publish the root directory of the main branch. No build command is needed.
- Attach the domain at the host, then follow that host's DNS instructions at the DNS provider. Preserve any unrelated records (especially email-related records). Verify HTTPS and both apex and www behavior.
- Canonical URLs, sitemap and social metadata assume https://michaelrohan.com/. Verify the domain before announcing launch.
- Transfer the repository to Michael's GitHub account if he wishes to control the source code; ensure the deployment provider and domain are also under appropriate ownership.

## Updating the site

- Header and footer fragments are in `header.html` and `footer.html`; the lightweight `assets/site.js` loads them and sets the current navigation state and year. Also update the fallback markup in each page when navigation changes.
- Each page has independent SEO metadata and structured data. Keep `sitemap.xml`, `robots.txt`, `llms.txt` and `llms-full.txt` in sync when publishing content.
- The blog sampler is within the résumé page at `#blog`. Add Michael's actual writing when he provides it.
- The live pages use the three original-photo assets from the initial portfolio commit (silver, showroom and discussion). Replace these with approved real photographs when available. The layout does not depend on transparent cutouts.

## Remaining client inputs

- Confirm the résumé wording, job titles, dates, revenue/valuation/fundraising claims and education details; current content is based on previously supplied copy.
- Review and expand GRUCK and Convivium narratives; confirm event and contact group details.
- Confirm the nonprofit copy, particularly the St. Jude fundraising distinction.
- Michael to schedule a photographer at the showroom and supply approved replacement photos; use original photos or manually background-removed versions only.
- Provide actual blog posts for publication; no invented articles have been added.
- Confirm photo publication permissions and domain settings.
