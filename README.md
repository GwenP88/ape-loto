# Affiche du Super Loto – APE

Affiche web interactive indiquant l'avancement des préparatifs du loto, avec export PNG pour WhatsApp.

- **Affiche publique** : https://gwenp88.github.io/ape-loto/
- **Gestion** : https://gwenp88.github.io/ape-loto/gestion.html

## Modifier et publier

1. Ouvrir la page de gestion et modifier les champs : l'aperçu se met à jour immédiatement.
   - **Avancement** : lots et encarts obtenus, objectifs.
   - **Style de l'affiche** : Néon, Or et nuit, Violet festif, Galaxie, Pop BD, Rétro 80-90, Montagne, École ou Clair.
   - **Événement** : titre, sous-titre (dans le ticket), date du loto, date limite, lieu.
2. Coller son jeton GitHub, puis cliquer sur **Enregistrer et publier**.
3. Le lien public est à jour après 1 à 2 minutes.

**Brouillon** conserve les modifications sur l'appareil utilisé, sans rien publier. **Revenir à la version publiée** abandonne les modifications en cours. La ligne en bas du bloc Publication indique l'état : modifications en attente, confirmation ou erreur.

Les pourcentages, le décompte et les messages de fin de collecte (« dernière ligne droite » à partir de 15 jours, « dernier jour », « merci ») sont automatiques, à l'heure de Paris.

## Télécharger l'affiche

Le bouton **Télécharger** de la gestion, ou l'icône sous l'affiche publique, crée un PNG de 1080 × 1440 px à partager sur WhatsApp. Depuis la gestion, l'image contient les modifications en cours, même non publiées. Si le téléchargement ne démarre pas dans le navigateur intégré de WhatsApp, ouvrir la page dans Safari ou Chrome.

## Configurer (une seule fois)

### Déploiement

Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
Avec un compte GitHub gratuit, le dépôt doit être public. Ensuite, chaque push sur `main`, y compris une publication depuis la gestion, redéploie le site. La branche `main` doit accepter les commits directs.

Si le dépôt change de propriétaire ou de nom, adapter `src/config.js`.

### Accès à la gestion

Les droits sont contrôlés par GitHub : sans jeton valide, la page de gestion ne peut rien publier.

Dans le compte **propriétaire du dépôt**, ouvrir https://github.com/settings/personal-access-tokens/new :

- Expiration : après la date du loto
- Repository access : **Only select repositories → ape-loto**
- Permissions → Repository permissions → **Contents : Read and write**

Garder le jeton dans un gestionnaire de mots de passe : la page ne le conserve pas. Il se révoque dans les paramètres GitHub. Il donne le droit d'écriture sur tout le dépôt : un jeton par personne, uniquement pour des personnes de confiance.

## Données

Tout est dans `public/data/affiche.json`. Le logo (image encodée en base64), le nom de l'association, le message de mobilisation et le texte du voyage n'apparaissent pas dans la gestion : ils se modifient directement dans ce fichier.

**Ce fichier est public, ainsi que son historique.** L'affiche ne montre que les pourcentages, mais les nombres saisis y sont lisibles. Ne jamais y ajouter de coordonnées ou d'informations internes.

## Développement

Node.js 24 recommandé.

```bash
npm install
npm run dev      # affiche : / — gestion : /gestion.html
npm run build
npm run preview
```

Le bouton **Enregistrer et publier** agit sur le vrai dépôt, même en développement.

| Où | Quoi |
|---|---|
| `src/public.jsx`, `src/gestion.jsx` | Les deux pages, indépendantes |
| `src/components/Affiche.jsx` | Composition de l'affiche |
| `src/components/CompteARebours.jsx` | Décompte et ses messages |
| `src/components/Decor.jsx`, `Motifs.jsx` | Boules, confettis et fonds des styles |
| `src/lib/themes.js` | Couleurs et options des neuf styles |
| `src/lib/gestion.js` | Brouillon, validation et publication |
| `src/lib/exporter.js` | Export PNG |
