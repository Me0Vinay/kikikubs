# KikiKubs website

A 27-page static website, ready to publish from `docs/` on GitHub Pages. The finished site needs no Node packages, build server, database or paid form service.

## Preview

Open `docs/index.html` directly in a browser, or run `python -m http.server 4173 --directory docs` and visit http://localhost:4173.

## Publish on GitHub Pages

1. Create a GitHub repository and upload `docs/` with its contents, including `.nojekyll` and `CNAME`. You can also keep this README and `build.py` in the repository root. Do not upload the `~` folder; it is unrelated to the website. The raw `custom work` folder is not needed for hosting.
2. In repository **Settings → Pages**, choose **Deploy from a branch**, your branch (usually `main`), and **/docs**. Save.
3. Verify ownership of `kikikubs.com` in your account's Pages settings. Set the repository's custom domain to `kikikubs.com` before pointing its DNS to GitHub.
4. At your domain provider, configure the apex (`@`) with the four GitHub Pages A records below. Set `www` as a CNAME to **YOUR-GITHUB-USERNAME.github.io**, without a repository path. Preserve unrelated email and verification records.

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-GITHUB-USERNAME.github.io |

5. Once GitHub reports the DNS check and certificate are ready, enable **Enforce HTTPS**. DNS propagation and certificate issuance may take time.

Reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

If uploading the contents of `docs/` directly to the repository root instead, select **/(root)** as the publishing folder.

## Edit content

- Generated page copy lives in `build.py`; edit it and run `python build.py` to regenerate HTML. Install Pillow with `python -m pip install Pillow` if rebuilding images.
- The original image folder is used locally by the build. Keep it locally for future rebuilds. Images are converted to two WebP sizes, with lazy loading below the hero.
- Layout and colours: `docs/assets/style.css`.
- Navigation, portfolio filters and enquiry behaviour: `docs/assets/site.js`.
- Contact details: update `PHONE` and `EMAIL` in `build.py`, plus the recipients in `docs/assets/site.js`. The displayed phone text in the template and contact page also needs changing if you change the number.
- To regenerate an edited source photo, remove its two corresponding generated WebP files before rebuilding; existing image files are cached.
- Direct HTML edits work, but a later build will overwrite them.

## Enquiries

The quote form validates required fields and opens a prefilled WhatsApp message or email. The visitor must review and send it. It does not silently submit, upload artwork, store leads or send automated email. Visitors attach their reference images inside WhatsApp or their email app. No message was sent during development.

## Search launch checklist

- Canonical URLs, unique titles/descriptions, social cards, image alt text, Organization/Article structured data, `robots.txt` and `sitemap.xml` are included.
- After publishing, verify the domain in Google Search Console and submit `https://kikikubs.com/sitemap.xml`.
- Add your accurate business address and business profile when ready. Do not invent reviews, certifications, prices or production promises.
- Check the public live site on your phone, including contact links, images and navigation.
- Add original project case studies and useful guides as you complete more work. SEO setup makes pages discoverable; it does not promise rankings or immediate indexing.

## Project content

The portfolio uses the supplied images. Descriptive project names are editorial labels, not client endorsements. Project boards are identified separately from product views. Review client display rights and the final commercial details before launch.

## Verification

Run `python validate.py` to check internal page and image links, headings, metadata, JSON-LD and sitemap coverage. Run `node --check docs/assets/site.js` to check JavaScript syntax.

## Workshop and motion

The homepage and `how-we-make-plush.html` explain the six-stage creation process. Edit this content in `workshop.py`. Product view buttons use existing front, side and back images; the hover is a CSS perspective effect, not a downloadable 3D model. Motion respects reduced-motion preferences, has pause controls, and pointer tilt is limited to fine-pointer devices. Run `node test-interactions.cjs` for interaction logic checks.
