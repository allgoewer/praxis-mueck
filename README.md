# Praxis Mück – Website

Static rebuild of https://praxis-mueck-spengler.de with [Hugo](https://gohugo.io) (no theme, no JavaScript framework).

Preview: **https://llgoewer.de/praxis-mueck/** (GitHub Pages, rebuilt on every push to `main` by
`.github/workflows/pages.yml`; marked `noindex`).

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

## Flyer

A5 flyer (front and back) in the same design: `flyer/flyer.html`, rendered to `flyer/flyer-a5.pdf`.
After changing texts on the website, update the flyer by hand and re-render:

```sh
cd flyer && chromium --headless --no-pdf-header-footer --allow-file-access-from-files \
  --print-to-pdf=flyer-a5.pdf flyer.html
```

The PDF has no bleed; for a print shop, ask about their bleed requirements (usually 3 mm).

## Open legal to-dos

Before uploading the new site:

- [ ] **Data processing agreement (Art. 28 GDPR)** with Softwareentwicklung Spengler, which runs the servers
  (Hetzner Cloud, Helsinki) for the website and the Zimbra mailbox. It must also cover Hetzner as a
  sub-processor. The privacy policy says this agreement exists.
- [ ] **Server logs:** nginx access and error logs on `89.167.11.54` must be deleted after at most
  14 days (e.g. logrotate `daily` + `rotate 14`), as stated in `content/datenschutz.md`. If logging
  is switched off entirely instead, change the "Serverdaten" section back to "no logfiles".
- [ ] **Supervisory authority in `content/impressum.md`:** confirm the wording
  "Landratsamt Günzburg – Gesundheitsamt".
- [ ] **Legal basis for health data** (Art. 9 GDPR, contact section of the privacy policy): have a
  lawyer check it if possible, since the legal position is unsettled.
- [ ] **Email authentication:** praxis-mueck-spengler.de has no SPF, DKIM or DMARC records, so anyone
  can send email that appears to come from it. Add at least `v=spf1 mx ~all` and a DMARC record
  (`_dmarc`: `v=DMARC1; p=none; rua=mailto:info@praxis-mueck-spengler.de`), plus DKIM from Zimbra.
- [ ] **Ownership:** clarify who controls the domain, DNS (Hetzner), the servers and the mailbox. If the
  hosting relationship changes, update the "Hosting und E-Mail" section and the data processing
  agreement.

After a change of name, address or hosting, update `content/impressum.md`, `content/datenschutz.md`
and `[params.contact]` in `hugo.toml`, and the "Stand" date at the end of the privacy policy.
