# Site web Hallcon (hall-con.com)

Version statique du site hall-con.com, prête pour **GitHub Pages**.
Elle reprend à l'identique le site WordPress réalisé par Digital Vision : mêmes pages, mêmes adresses, mêmes textes en allemand et en français.

## Organisation des fichiers

| Dossier / fichier | Contenu |
|---|---|
| `index.html` | Page d'accueil allemande (langue par défaut) |
| `fr/` | Toutes les pages en français (`/fr/…`) |
| `kontakt/`, `referenzen/`, `hallenbau/`, `uber-uns/`… | Pages allemandes |
| `halle/…`, `fr/hall/…` | Fiches des types de halls (DE / FR) |
| `reference/…`, `fr/reference/…` | Fiches des références (DE / FR) |
| `wp-content/uploads/` | Photos et vidéos |
| `wp-content/themes/hallcon/` | Design : CSS, polices, icônes, scripts |
| `404.html` | Page « introuvable » |
| `CNAME` | Nom de domaine utilisé par GitHub Pages (`hall-con.com`) |
| `sitemap.xml`, `robots.txt` | Pour Google |

Les dossiers gardent les noms `wp-content/…` pour que les adresses des images restent identiques à l'ancien site (meilleur pour le référencement).

## Modifier un texte

Chaque page est un fichier `index.html` dans son dossier. Sur GitHub : ouvrir le fichier → icône crayon → modifier le texte → « Commit changes ». Le site est mis à jour en 1 à 2 minutes.

## Formulaire de contact

Les formulaires (pages Kontakt / Contactez-nous et Brochure) envoie les messages par e-mail via **Web3Forms** (gratuit).
La clé Web3Forms est déjà intégrée dans les 4 pages qui ont un formulaire (Kontakt, Contactez-nous, et les 2 pages Brochure). Les messages arrivent sur l'adresse e-mail configurée dans le compte Web3Forms.

## Ce qui a changé par rapport à l'ancien site

- Polices : DIN Next (payante) → **Barlow** (gratuite, licence OFL) ; Montserrat hébergée sur le site (plus d'appel à Google Fonts).
- Font Awesome Pro (payant) retiré, il n'était pas utilisé visuellement.
- Cartes : plugin WordPress remplacé par Leaflet + OpenStreetMap.
- Formulaire : WPForms remplacé par Web3Forms.
- Google Analytics et le lien « Paramètres de cookies » retirés → plus besoin de bannière cookies.
- Lien « Réalisé par DigitalVision » retiré.
- Photos et vidéos recompressées (les vidéos sont muettes sur le site, la piste son a été retirée).
- Les anciennes adresses (anciens noms de pages) redirigent vers les bonnes pages.
