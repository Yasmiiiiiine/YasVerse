<div align="center">

<img src="og-image.jpg" alt="YasVerse — l’univers numérique de Yasmine" width="640" />

# YasVerse

**Portfolio numérique de Rabia Yasmine** — étudiante en 3ᵉ année LMD Informatique à l’Université Akli Mohand Oulhadj (Bouira, Algérie).

[![Site en ligne](https://img.shields.io/badge/Site%20en%20ligne-yas--verse.vercel.app-c96388?style=flat-square&logo=vercel&logoColor=white)](https://yas-verse.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Yasmiiiiiine-302531?style=flat-square&logo=github&logoColor=white)](https://github.com/Yasmiiiiiine)
[![Langues](https://img.shields.io/badge/Langues-FR%20%7C%20EN-a6486c?style=flat-square)](https://yas-verse.vercel.app/)
[![Déploiement](https://img.shields.io/badge/H%C3%A9bergement-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](vercel.json)

[Visiter le portfolio](https://yas-verse.vercel.app/) · [Me contacter](mailto:yasminerabia006@gmail.com) · [Profil GitHub](https://github.com/Yasmiiiiiine)

</div>

---

## Aperçu

**YasVerse** est un site portfolio statique conçu en HTML, CSS et JavaScript natifs (sans framework ni étape de build). Il présente mon profil, mon parcours de formation, mes stages, mes projets principaux et mes mini-projets techniques dans une interface bilingue (**français / anglais**) et bi-thème (**clair / sombre**).

## Projets présentés

| # | Projet | Domaine & technologies | Ressources |
| :-: | --- | --- | --- |
| **01** | **CyberShield AI** | Cybersécurité · FastAPI · Python — analyse de risque d’URL, d’e-mails et de mots de passe | [Démo en ligne ↗](https://cyber-shield-ai-inky-alpha.vercel.app/) |
| **02** | **Challenge Windows** | TryHackMe *Blueprint Box* · Lab contrôlé — **5 / 5 étapes validées** (`RCE → Admin`, `+60 pts`, terminal assaini & défenses) | [Rapport PDF ↗](projetfinale.pdf) |
| **03** | **Compus Travail** | Plateforme emploi & stages · profils vérifiés par QR code (avec Khobizi Ibtessam) | [Démo en ligne ↗](https://campus-travail.vercel.app/) · [Vidéo](Campus-Travail-Demo.mp4) |
| **04** | **Outil Correcteur EU** | Stage SPA URBAB (Bouira) · JavaScript, Go, SheetJS, tri topologique — logiciel Windows hors ligne | [Logiciel (.zip)](correcteur-eu-win32-x64.zip) · [Rapport PDF ↗](rapport-correcteur-eu.pdf) |

## Mini-projets

| # | Mini-projet | Points clés | Preuves intégrées |
| :-: | --- | --- | --- |
| **01** | **CampusIndex** | Arbre B+ en C++17 (insertions, recherches, suppressions, plages, TSV) | Auto-test validé (`5 000 ops`) · `0,296 ms` / 2 000 plages (`28×` vs hash) · 3 graphiques (`campusindex-*.png`) |
| **02** | **Concurrence & Threads** | Réservation de billets en C / Pthreads (`codefaux.c` vs `codevrai.c`) | `33 → 0` surréservation · `870 / 870` logs · `125,23 ms` en `rwlock_t` (`−12,6 %` vs tourniquet) · [Rapport PDF ↗](rapport-concurrence.pdf) |

## Fonctionnalités du site

- **Sans dépendance de build** : HTML5, CSS3 et JavaScript vanilla pour un chargement rapide.
- **Bilingue FR / EN** : traduction dynamique côté client et adaptation des nombres (`ui.js`).
- **Mode clair / sombre** : préférence mémorisée dans `localStorage` sans flash au chargement (`theme-init.js`).
- **Identité visuelle soignée** : typographies *Cormorant Garamond* + *Plus Jakarta Sans*, animations SVG, shader WebGL (`shader.js`), partage du portfolio au clic sur la photo.
- **Sécurité & SEO** : en-têtes HTTP stricts dans `vercel.json` (CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`), métadonnées Open Graph / Twitter Card, JSON-LD `Person`, `robots.txt` et `sitemap.xml`.

## Lancer en local

```sh
git clone https://github.com/Yasmiiiiiine/YasVerse.git
cd YasVerse
python3 -m http.server 4173
```

Ouvrir ensuite [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Déploiement

Le dépôt est configuré pour un déploiement statique automatique sur **Vercel** depuis la branche `main` (aucune commande de build requise). Les règles de cache et les en-têtes de sécurité sont définis dans [`vercel.json`](vercel.json).

## Structure principale

```text
YasVerse/
├── index.html                  # Structure et contenu du portfolio
├── style.css                   # Charte visuelle, responsive et thèmes clair/sombre
├── theme-init.js               # Initialisation du thème sans clignotement
├── ui.js                       # Bascule FR/EN, mode sombre et interactions UI
├── script.js                   # Menu mobile, animations et partage au clic sur le portrait
├── shader.js                   # Effet visuel WebGL (héros et contact)
├── vercel.json                 # En-têtes de sécurité et règles de cache
├── campusindex-*.png           # Graphiques de benchmarks CampusIndex
├── concurrence-*.png           # Graphiques comparatifs Concurrence & Threads
├── Campus-Travail-Demo.mp4     # Vidéo de démonstration Compus Travail
├── correcteur-eu-win32-x64.zip # Archive Windows d’Outil Correcteur EU
├── *.pdf                       # Rapports techniques et de formation
├── robots.txt · sitemap.xml    # Référencement
└── favicon.* · og-image.jpg    # Icônes et aperçu social
```

---

<div align="center">

Conçu par **Rabia Yasmine** · [yasminerabia006@gmail.com](mailto:yasminerabia006@gmail.com)

</div>
