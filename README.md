# Ivel Truckworks

Ivel Truckworks is a custom truck project in Dexter, Iowa. Project LOWMOWR follows Green Bean from the drive home through the work in the shop.

This repository contains the public website, the online Style Guide, and the downloadable brand assets.

## Site and downloads

| Public page | Contents |
| --- | --- |
| [Home](https://iveltruckworks.com/) | Project LOWMOWR, classic truck work, and build inquiries. |
| [Contact](https://iveltruckworks.com/contact/) | Classic truck build inquiries and the planning process. |
| [Socials](https://iveltruckworks.com/socials/) | [Instagram @iveltruckworks](https://www.instagram.com/iveltruckworks/) and [TikTok @ivel.truckworks](https://www.tiktok.com/@ivel.truckworks). |
| [Style Guide](https://iveltruckworks.com/style-guide/) | Logos, wordmarks, usage, typography, palette, production, photography and voice, social branding, and mockups. |
| [Style Guide PDF](assets/downloads/Ivel-Truckworks-Style-Guide-Edition-01.pdf) | Edition 01, dated December 24, 2026. |

The [shield logos](assets/images/brand/logos/) and [wordmarks](assets/images/brand/wordmarks/) are available in SVG, PNG, and JPG. The guide previews and downloads those same files.

## Local preview

Run this from the repository root, then open <http://localhost:8000/>:

```sh
python3 scripts/build_site.py _site
python3 -m http.server 8000 --directory _site
```

Use a fresh output directory for each build. The build refuses to overwrite an existing one.

- `pages/home/`, `pages/socials/`, and `pages/style-guide/` contain the source HTML.
- `assets/` contains shared CSS, JavaScript, images, and the PDF.
- [`scripts/build_site.py`](scripts/build_site.py) stages the public site. It serves Home at `/`, publishes directory-style routes such as `/style-guide/logos/`, and generates redirects for the previous `/pages/…` URLs. The repository’s root `index.html` is a source preview entry point. The build replaces it with the actual homepage.

## Publishing

The repository’s Pages source is **GitHub Actions**, with **iveltruckworks.com** as its custom domain. Keep that setting for clean routes. The [Pages workflow](.github/workflows/static.yml) publishes the generated artifact after a push to `main`.

1. Build and review the site locally.
2. Commit the intended changes and push them to `main`.
3. In **Actions**, check that **Deploy static site to GitHub Pages** succeeded. To redeploy the existing commit without a push, select that workflow, click **Run workflow**, and choose `main`.
4. Verify the live homepage, Socials, and Style Guide. Use a logo or wordmark download and the PDF download to check that they save the selected files.

## Build inquiry delivery

The static Contact page posts inquiries to Formspree using the public endpoint in the Contact source. Visitors submit from the page and see confirmation when Formspree accepts the request.

1. In Formspree, manage the inbox and notification address for the build inquiry form. Keep account credentials and the notification email there.
2. If the form changes, update `data-endpoint` in [the Contact source](pages/contact/index.html) with the new public endpoint. Submission is disabled while that setting is empty.
3. Send a test inquiry after publishing. Check that the confirmation appears and that the email reaches your inbox.

[Formspree HTML form setup](https://help.formspree.io/articles/building-your-form/building-an-html-form/)

## Updating the guide

- Keep one copy of each approved asset under `assets/` so previews and downloads stay in sync.
- Update the relevant online chapter when a brand rule changes. When a new PDF edition is ready, update the file and download link on the [guide home](pages/style-guide/index.html#style-guide).
- Add new public routes to [sitemap.xml](sitemap.xml) and, where appropriate, [llms.txt](llms.txt). Set canonical and social preview metadata to the clean public URL. Keep design previews out of the sitemap.
