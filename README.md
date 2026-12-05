# Site 6 — Salon de coiffure & beauté : Maison Éclat (démo)

Outil : prompt maître. Entreprise fictive, Riviera 2, Cocody, Abidjan.
Palette « luxe doux » : bordeaux `#5b1424`, nuit `#1c0d10`, doré `#cfa968`, ivoire `#f7f1e8`, beige `#e9dccb`.
Référence d'ambiance : giellygreen.co.uk (rien n'en est copié).

## Lancer en local

```
cd site
npm install
npm run dev        # http://localhost:4390
```

Ou depuis l'appli : aperçu `site-salon` (.claude/launch.json).
Build statique (pour Vercel à la demande) : `npm run build` → `site/dist/`.

## Adapter à un client (1 à 2 h)

1. Modifier **`site/src/config.js`** uniquement : nom, enseigne de la façade, couleurs, numéro WhatsApp, adresse, prestations (4 catégories), avis, horaires, créneaux.
2. Remplacer les photos dans `site/public/images/` (mêmes noms, ou changer les chemins dans config.js).

## Ce que contient la page

- **Hero, moment signature** : la façade du salon se dessine au trait doré (0 → 1,8 s), la photo monte dans l'arche, l'enseigne « MAISON ÉCLAT » reste comme un écrin, puis le titre monte ligne par ligne avec un reflet doré.
- Bandeau défilant des spécialités.
- **Prestations** en 4 onglets (tresses & coiffure afro, soins & cheveux naturels, ongles, visage & maquillage), durée + « Sur devis », bouton « Réserver » qui remplit le formulaire.
- La maison : texte, photos en parallaxe, cachet tournant, compteurs.
- Le rituel en 4 temps (icônes dessinées au scroll).
- Galerie en 3 colonnes à vitesses différentes, cadres en arche.
- Avis en carrousel automatique (Préc. | Suiv.).
- **Rendez-vous** : prestation, jour (8 prochains jours ouverts), heure, prénom → message WhatsApp composé en direct dans un aperçu de conversation.
- Infos pratiques : horaires avec « Ouvert maintenant », adresse, façade dessinée au scroll.
- Footer, badge « Site de démonstration » (nav mobile + coin bas-gauche desktop), barre « Prendre rendez-vous » sur mobile.

Contrôles faits : 360 → 1440 px sans débordement, aucune erreur console, aucun prix chiffré, badge démo visible, prefers-reduced-motion respecté (parallaxes et compteurs coupés).

## Captures

`node outils/capture.mjs http://localhost:4390 "salon de coiffure/captures/brut" outils/vues-salon.json` (serveur lancé avant, depuis le dossier `10 SITES INTERNET`).
Les 7 captures du programme + 8 extras sont dans `captures/brut/`.

Crédits photos : `site/CREDITS.md`.
# salon
