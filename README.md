# Ivel Truckworks

Ivel Truckworks is a custom truck project in Dexter, Iowa. Project LOWMOWR follows Green Bean from the drive home through the work in the shop.

This repository contains the static site for [iveltruckworks.com](https://iveltruckworks.com/), the online brand standards, and the official artwork downloads.

## Site and downloads

| Section | What’s there |
| --- | --- |
| [Home](pages/home/index.html) | The shop website’s coming-soon page. |
| [Socials](pages/socials/index.html) | [Instagram](https://www.instagram.com/iveltruckworks/) and [TikTok](https://www.tiktok.com/@ivel.truckworks). |
| [Style Guide](pages/style-guide/index.html) | Logos, wordmarks, typography, palette, production standards, and application examples. |
| [Style Guide PDF](assets/downloads/Ivel-Truckworks-Style-Guide-Edition-01.pdf) | Edition 01, dated December 24, 2026. |
| [Shield logos](assets/images/brand/logos/) and [wordmarks](assets/images/brand/wordmarks/) | SVG, PNG, and JPG exports used by the site and available for download. |

## Local preview

Run this from the repository root and open <http://localhost:8000/>:

```sh
python3 scripts/build_site.py _site
python3 -m http.server 8000 --directory _site
```

The site uses plain HTML, CSS, and JavaScript. Edit source pages under `pages/` and shared files under `assets/`. The Python staging step generates the production routes in a new output directory. Use an unused directory name when rebuilding to avoid overwriting an existing preview.

## Publishing and maintenance

Set **Settings → Pages → Source** to **GitHub Actions**. The [Pages workflow](.github/workflows/static.yml) builds and publishes only the generated site on pushes to `main`. It serves Home at `/`, Socials at `/socials/`, and guide chapters at URLs such as `/style-guide/logos/`. Previous `/pages/…` URLs redirect to their replacements. Keep `iveltruckworks.com` set as the custom domain in the Pages settings.

Update the files under `assets/` when brand artwork changes. The guide previews and downloads those same files. When a new PDF edition is ready, update the download link at the end of the [online guide](pages/style-guide/index.html#style-guide). Add new public pages to [sitemap.xml](sitemap.xml) and update the relevant links in [llms.txt](llms.txt).
