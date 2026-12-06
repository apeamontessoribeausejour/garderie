# ☁️ SAUVEGARDE DRIVE POUR LES NULS (configuration admin, une seule fois)

Ce guide est pour **l'administrateur** (celle/celui qui possède le compte Google de l'association). Une fois terminé, les autres gestionnaires n'ont qu'à coller **l'adresse** et **la clé** dans l'application, onglet Données.

---

## Ce que ça fait

- L'application envoie sa sauvegarde complète (JSON) dans un **Google Sheet** de l'association.
- **Une ligne = une sauvegarde datée** (historique des 200 dernières : votre règle Version_Stable est respectée).
- Un clic sur « Envoyer vers le Drive » sauvegarde ; un clic sur « Charger depuis le Drive » restaure la dernière sauvegarde.

## Ce qu'il ne faut PAS craindre

- **Rien à installer** sur un ordinateur. Tout se passe dans le navigateur, avec le compte Google de l'association.
- Le script ne peut pas être lu par les visiteurs du site : il vit sur les serveurs de Google, seul son *nom d'adresse* est public.

---

## ÉTAPE A — Créer le Google Sheet

1. Allez sur [sheets.google.com](https://sheets.google.com) avec le compte Google de l'association.
2. Cliquez sur **« + »** (Nouveau tableau). Nommez-le **« Sauvegardes Garderie APEAMR »**.
3. Ne remplissez rien : le script crée l'onglet tout seul.

## ÉTAPE B — Installer le script

### 🅰️ Variante A (normale) : depuis le Sheet

1. Dans le Sheet, menu **Extensions → Apps Script**.
2. Effacez le contenu de l'éditeur, puis copiez-collez **tout le contenu du fichier `apps-script/Code.gs`** de ce projet (laissez `SPREADSHEET_ID = ''` vide).
3. Passez directement au point 4 ci-dessous (⚠️ clé secrète).

### 🅱️ Variante B (secours) : si « Extensions → Apps Script » affiche
### « Impossible d'ouvrir le fichier pour le moment »

Ce message peut venir d'un pop-up bloqué, d'un mauvais compte Google actif, ou d'un compte d'éducation (Workspace) où Apps Script est restreint. La variante B contourne tout cela :

1. Vérifiez d'abord : pop-ups autorisés, et **le bon compte** (avatar en haut à droite = compte de l'association).
2. Ouvrez [script.google.com](https://script.google.com) **directement** (avec le compte Gmail de l'association, ou un compte Gmail personnel si le compte éducation bloque).
3. Cliquez **« + Nouveau projet »**.
4. Copiez-collez **tout le contenu du fichier `apps-script/Code.gs`**.
5. **Récupérez l'ID du Sheet** : ouvrez le Google Sheet créé à l'étape A ; dans sa barre d'adresse, copiez la longue suite de lettres/chiffres entre `/d/` et `/edit` (ex. `1AbC3fGhIjK...xyz`).
6. Collez-la dans le script, ligne `const SPREADSHEET_ID = '';` → entre les guillemets.
7. Nommez le projet « Pont Garderie ».

### Dans les deux variantes, ensuite :

1. **Modifiez la clé secrète** en haut du script :
   ```
   const CLE = 'APEAMR-GARDERIE-2025-CHANGEZ-MOI';
   ```
   Mettez une longue phrase secrète de votre choix (au moins 20 caractères). Notez-la : elle sera aussi à coller dans l'application.
2. Cliquez sur l'icône 💾 (Enregistrer).

> ⚠️ En variante B, le script n'est pas lié au Sheet : c'est **l'ID collé au point 6** qui fait le lien. Si vous collez un ID erroné, l'envoi échouera avec un message d'erreur — vérifiez la copie.

## ÉTAPE C — Publier (déployer)

1. Cliquez sur le bouton bleu **« Déployer → Nouveau déploiement »**.
2. Cliquez sur la roue dentée ⚙️ et choisissez **« Application Web »**.
3. Réglez :
   - **Description** : `Pont de sauvegarde garderie`
   - **Exécuter en tant que** : `Moi` (votre compte)
   - **Accès :** `Tout le monde` — oui, c'est normal : l'adresse doit être joignable depuis l'application. **Le script refuse toute demande qui ne présente pas la bonne clé secrète**, c'est elle la vraie serrure.
4. Cliquez **« Déployer »**. Google demande l'autorisation d'accéder à vos Sheets : **Autoriser** (c'est votre propre script, sur votre propre fichier).
5. Copiez **l'URL de l'application Web** qui se termine par `/exec`. C'est **l'adresse** à donner aux gestionnaires.

## ÉTAPE D — Tester

1. Ouvrez l'URL `/exec` dans un navigateur : vous devez voir `{"ok":true,"script":"garderie-apeamr",...}`. Si oui, le pont est vivant.
2. Dans l'application Garderie, onglet **Données → Sauvegarde Drive (Google Sheets)** :
   - collez **l'adresse** (étape C-5) et **la clé** (étape B-3) ;
   - cliquez **« Envoyer vers le Drive »** ;
   - retournez dans le Sheet : une ligne avec la date, le nombre d'enfants et la sauvegarde doit être apparue dans l'onglet « Sauvegardes ». 🎉

## ÉTAPE E — Donner accès aux autres gestionnaires

Partagez-leur simplement **l'adresse du script** et **la clé secrète** (par un canal privé : SMS, mail). Chacun les colle une fois dans l'onglet Données de son navigateur.

## Restaurer une sauvegarde

- **Dernière sauvegarde** : bouton « Charger depuis le Drive » dans l'application.
- **Une ancienne version** : ouvrez le Sheet, copiez la cellule « Sauvegarde (JSON) » de la ligne voulue, collez-la dans un fichier texte nommé `sauvegarde.json`, puis utilisez « Importer une sauvegarde (JSON) ».

## Si ça ne marche pas

| Symptôme | Cause probable | Solution |
|---|---|---|
| « Clé invalide » | La clé du script ≠ clé de l'app | Vérifiez qu'elles sont identiques (resp. étapes B-3 et D-2) |
| « Clé invalide » malgré une clé exacte | Plusieurs **projets** de script existent (un doublon créé un jour) — ou le code a été modifié sans redéploiement | script.google.com → « Mes projets » : supprimez les doublons ; puis Gérer les déploiements → ✏️ → **« Nouvelle version »** |
| « Document ... is missing » | L'ID du Sheet dans `SPREADSHEET_ID` contient une fin d'URL (ou le mauvais ID) | Ne gardez que la suite alphanumérique ; redéployez en « Nouvelle version » |
| « Impossible de joindre le Drive » | URL mal copiée ou déploiement refusé | L'URL doit finir par `/exec` ; refaites l'étape C |
| Rien dans le Sheet | Mauvais onglet, ou autorisation non accordée | Les sauvegardes vont dans l'onglet **« Sauvegardes »** du Sheet (créé par le script) ; sinon Extensions → Apps Script → Exécuter `doGet` → autoriser |
| « Réponse illisible du script » | Vous êtes sur l'URL de développement (`/dev`) | Utilisez l'URL `/exec` du déploiement |

## 🔑 Les 3 règles d'or (apprises à nos dépens)

1. **Modifier le code sans redéployer ne change RIEN.** Google exécute la version figée au moment du déploiement. Toute modification du code exige : Gérer les déploiements → ✏️ → « **Nouvelle version** ».
2. **Créer un « Nouveau déploiement » change l'URL.** L'application appelle UNE URL précise : si vous créez un nouveau déploiement, il faut mettre à jour l'URL dans l'application (Configuration de démarrage, onglet Données). En cas de doute : l'URL dans l'app doit toujours être celle du déploiement actif que vous venez de vérifier.
3. **Un « Nouveau projet » crée un pont PARALLÈLE invisible.** Si vous refaites la procédure, vérifiez d'abord « Mes projets » sur script.google.com : un doublon de projet génère une deuxième URL vivante que « Gérer les déploiements » du bon projet ne montre pas. Un seul projet, un seul déploiement, une seule URL.

## 🔁 Vous changez l'adresse de l'application ? (déménagement)

Les données (enfants, pointages **et configuration Drive**) vivent dans le navigateur, **attachées à l'adresse de la page**. Une nouvelle adresse = une mémoire vide. Sur la nouvelle adresse : bouton **« Charger depuis le Drive »** → tout revient (données + configuration). À faire par chaque gestionnaire, une fois.

## 🔐 Rappel sécurité honnête

- La clé secrète protège l'écriture dans le Sheet : personne ne peut ni lire vos données ni y écrire sans elle.
- L'URL `/exec` seule ne permet **pas** de consulter les sauvegardes (elle ne renvoie les données qu'à une demande signée avec la clé).
- Les données (prénoms, téléphones) résident chez Google, dans le compte de l'association — comme pour le dépôt mensuel du JSON, en mieux rangé.
- Si deux gestionnaires modifient l'application en même temps, **le dernier envoi remplace le premier** dans le Sheet (l'historique garde quand même les deux versions). Prévoyez de vous répartir les moments de saisie, ou désignez qui « clôture » la semaine.
