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
python3 -m http.server 8000
```

The site is plain HTML, CSS, and JavaScript with no build step. The root `index.html` takes visitors to `pages/home/`. Site sections live under `pages/`, and shared styles, images, and downloads live under `assets/`.

## Publishing and maintenance

Publish the repository root with GitHub Pages. The `CNAME` file specifies `iveltruckworks.com`, and `.nojekyll` keeps the site static. Site navigation and asset paths are relative, so local and repository-subpath previews work.

Update the files under `assets/` when brand artwork changes. The guide previews and downloads those same files. When a new PDF edition is ready, update the download link at the end of the [online guide](pages/style-guide/index.html#style-guide). Add new public pages to [sitemap.xml](sitemap.xml) and update the relevant links in [llms.txt](llms.txt).
