# Iz zanesljivih virov

Satirični spletni časopis, zgrajen z Vue in Vite. Članki so shranjeni kot Markdown datoteke; podatkovna baza in strežnik nista potrebna.

## Lokalni zagon

Potreben je Node.js 20.19+ ali 22.12+.

```sh
npm install
npm run dev
```

Za produkcijsko različico zaženite `npm run build`, za lokalni ogled te različice pa `npm run preview`.

## Nov članek

Dodajte datoteko `.md` v `src/articles`. Ime datoteke postane del povezave do članka, zato uporabite male črke in vezaje, na primer `nova-zgodba.md`. Začnite jo s temi podatki, nato dodajte besedilo v Markdownu:

```md
---
title: "Naslov zgodbe"
date: "2026-12-13"
description: "Kratek povzetek zgodbe."
author: "Uredništvo"
---

Besedilo članka.
```

Datum mora biti v obliki `YYYY-MM-DD` in v narekovajih. Članki so na naslovnici razvrščeni od najnovejšega; najnovejši je izpostavljen. Po spremembi datoteko shranite v repozitorij in znova objavite stran. Markdown je del izvorne kode in naj prihaja le od zaupanja vrednih urednikov.

Slike lahko dodate v `public/images` in jih v članku vključite z relativno povezavo, na primer `![Opis slike](./images/slika.png)`. Tako se pravilno prikažejo tudi na GitHub Pages.

## GitHub Pages

V repozitoriju pod **Settings → Pages → Build and deployment** izberite **GitHub Actions**. Priloženi postopek po spremembah na veji `main` zgradi in objavi stran. Če je privzeta veja drugačna, ustrezno spremenite `.github/workflows/deploy.yml`. Usmerjanje uporablja URL-je z `#`, da delujejo tudi neposredne povezave in osveževanje strani na GitHub Pages.
