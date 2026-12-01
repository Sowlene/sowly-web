# SOWLY — Édition Noël 2026

Site vitrine éditorial pour le projet indépendant de correspondance postale SOWLY. Le site est généré en HTML statique avec Astro. Les inscriptions restent entièrement gérées par le formulaire Tally existant; aucune adresse ni réponse n’est stockée par le site.

## Prérequis

- Node.js 24 (version utilisée par l’action de déploiement Astro)
- npm

## Installer et lancer le site

```sh
npm install
npm run dev
```

Le serveur local affiche une adresse de prévisualisation dans le terminal. Pour créer et prévisualiser la version de production :

```sh
npm run build
npm run preview
```

## Modifier le contenu

- Informations propres à l’édition, parcours, étapes et FAQ : `src/data/edition.ts`
- État du formulaire (`upcoming`, `open`, `full`, `closed`) : `registrationStatus` dans `src/data/edition.ts`
- Structure de la page : `src/pages/index.astro`
- Composants et styles : `src/components/` et `src/styles/global.css`
- Illustrations : `public/images/`

Pour une prochaine édition, mettre à jour le fichier de contenu, les images et les conditions applicables. Avant chaque publication, vérifier la date, le formulaire Tally et `registrationStatus`. Le site n’affiche aucun compteur de places restantes.

## Déploiement GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque mise à jour de la branche `main`. Dans **Settings → Pages**, choisir **GitHub Actions** comme source de publication. Astro adapte le chemin de base au nom du dépôt dans l’environnement GitHub Actions.

Pour l’édition Noël 2026, les inscriptions sont ouvertes jusqu’au 14 décembre 2026 à 9 h, heure suisse (CET, UTC+1), ou jusqu’à l’attribution des 20 places si elle intervient plus tôt. Les 20 premières inscriptions complètes et conformes reçues sont retenues, dans l’ordre d’arrivée. Garder `registrationStatus` à `open` tant que Tally accepte les inscriptions; lorsque les 20 places sont attribuées, fermer Tally et passer l’état à `full`. À la date limite, fermer Tally et passer l’état à `closed` si toutes les places n’ont pas été attribuées. Le nombre brut de réponses Tally n’étant pas nécessairement le nombre d’inscriptions complètes et conformes, ne pas configurer une limite brute de 20 réponses. Le suivi du nombre d’inscriptions conformes et la fermeture anticipée restent manuels dans Tally.

Le dépôt est prévu pour être public et ne doit contenir aucune réponse Tally, adresse de participant, clé ou donnée privée.

## Données personnelles

Le site ne comporte aucun formulaire et ne stocke aucune donnée d’inscription. Le formulaire Tally est l’unique point de collecte. Les réponses servent à organiser la participation, communiquer avec les participants et acheminer les cartes. Les adresses ne sont jamais communiquées aux autres participants.

Supprimer les réponses dans l’espace Tally après l’envoi postal prévu par le parcours concerné, au plus tard dans les deux mois qui suivent cet envoi. Pour demander l’accès, une correction ou la suppression de sa réponse, la personne peut répondre à l’email de validation ou d’instruction envoyé par Solène. Tally conserve les réponses supprimées dans la corbeille pendant 90 jours, où elles peuvent être restaurées, et indique effacer définitivement les copies de sauvegarde dans les 90 jours suivant la suppression. GitHub Pages indique consigner l’adresse IP des visiteurs à des fins de sécurité : https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages .

Sources opérationnelles Tally : [paramètres du formulaire](https://tally.so/help/form-settings), [gestion des réponses](https://tally.so/help/form-submissions), [données et suppression](https://tally.so/help/gdpr).

## Structure

```text
src/
  components/   Composants de page réutilisables
  data/         Contenu de l’édition et parcours
  layouts/      Structure HTML commune et métadonnées
  pages/        Pages du site
  styles/       Styles globaux et responsive
public/
  images/       Illustrations SOWLY
.github/workflows/
  deploy.yml    Génération et publication GitHub Pages
```
