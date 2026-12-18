# Praxis Mück-Spengler – Website

Static rebuild of https://praxis-mueck-spengler.de with [Hugo](https://gohugo.io) (no theme, no JavaScript framework).

```sh
hugo server        # local preview at http://localhost:1313
hugo --minify      # build into public/ (upload this folder)
```

## Where things live

| What | Where |
|---|---|
| Page texts | `content/*.md` (front matter: `title`, `quote` = text in the grey lotus block, optional `image`) |
| Name, tagline, contact details, menus | `hugo.toml` |
| Layout (header, navigation, footer) | `layouts/` |
| Styles | `assets/css/main.css` |
| Photos (auto-resized on build) | `assets/images/` |
| Fonts, lotus SVG | `static/` |

Shortcodes for content: `{{< cards >}}` (one entry per line), `{{< accordion >}}` with
`{{< accordion-item "Titel" >}}…{{< /accordion-item >}}`, and `{{< contact >}}`.

Old CMS URLs (`/de/p/*.html`) redirect to the new ones via `aliases` in the front matter.
