# ☁️ SAUVEGARDE DRIVE POUR LES NULS (configuration admin, une seule fois)

Ce guide est pour **l'administrateur** (celle/celui qui possède le compte Google de l'association). Une fois terminé, les autres gestionnaires n'ont qu'à coller **l'adresse** et **la clé** dans l'application, onglet Données.

---

## Ce que ça fait

- L'application envoie sa sauvegarde complète (JSON) dans un **Google Sheet** de l'association.
- **Une ligne = une sauvegarde datée** (historique des 200 dernières : votre règle Version_Stable est respectée).
- Un clic sur « Sauvegarder sur le Drive » sauvegarde ; un clic sur « Charger depuis le Drive » restaure la dernière sauvegarde.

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

1. **Rangez la clé secrète dans le « tiroir » du projet** — elle ne se met plus dans le code :
   - Ouvrez **⚙️ Paramètres du projet** (dans le menu de gauche de l'éditeur Apps Script).
   - Descendez à la section **« Propriétés du script »** → cliquez **« Ajouter une propriété de script »**.
   - **Nom** : `CLE` — **Valeur** : votre clé (longue phrase de votre choix : au moins 20 caractères, lettres minuscules, tirets et quelques chiffres ; pas d'accents ni de symboles).
   - Notez-la : elle sera aussi à coller dans l'application (étape D-2).
   - 💡 Pour la changer plus tard (rotation de sécurité), modifiez simplement cette propriété : **le code n'a plus besoin d'être touché**.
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
   - cliquez **« Sauvegarder sur le Drive »** ;
   - retournez dans le Sheet : une ligne avec la date, le nombre d'enfants et la sauvegarde doit être apparue dans l'onglet « Sauvegardes ». 🎉

## ÉTAPE E — Donner accès aux autres gestionnaires

Partagez-leur simplement **l'adresse du script** et **la clé secrète** (par un canal privé : SMS, mail). Chacun les colle une fois dans l'onglet Données de son navigateur.

## Restaurer une sauvegarde

- **Dernière sauvegarde** : bouton « Charger depuis le Drive » dans l'application.
- **Une ancienne version** : ouvrez le Sheet, copiez la cellule « Sauvegarde (JSON) » de la ligne voulue, collez-la dans un fichier texte nommé `sauvegarde.json`, puis utilisez « Importer une sauvegarde (JSON) ».

## Si ça ne marche pas

| Symptôme | Cause probable | Solution |
|---|---|---|
| « Clé invalide » | La clé du script ≠ clé de l'app — ou propriété `CLE` absente/vide dans les Propriétés du script | Vérifiez qu'elles sont identiques (resp. étapes B-3 et D-2), et que la propriété `CLE` existe (⚙️ Paramètres du projet → Propriétés du script) |
| « Clé invalide » malgré une clé exacte | Plusieurs **projets** de script existent (un doublon créé un jour) — ou le code a été modifié sans redéploiement | script.google.com → « Mes projets » : supprimez les doublons ; puis Gérer les déploiements → ✏️ → **« Nouvelle version »** |
| « Document ... is missing » | L'ID du Sheet dans `SPREADSHEET_ID` contient une fin d'URL (ou le mauvais ID) | Ne gardez que la suite alphanumérique ; redéployez en « Nouvelle version » |
| « Impossible de joindre le Drive » | URL mal copiée ou déploiement refusé | L'URL doit finir par `/exec` ; refaites l'étape C |
| Rien dans le Sheet | Mauvais onglet, ou autorisation non accordée | Les sauvegardes vont dans l'onglet **« Sauvegardes »** du Sheet (créé par le script) ; sinon Extensions → Apps Script → Exécuter `doGet` → autoriser |
| « Réponse illisible du script » | Vous êtes sur l'URL de développement (`/dev`) | Utilisez l'URL `/exec` du déploiement |
| Éditeur Apps Script inutilisable depuis Firefox (« Impossible d'ouvrir le fichier », écran blanc, boucles de connexion) | Firefox bloque des cookies dont Google a besoin entre ses propres domaines | Faites toute la partie Google (Sheet, Apps Script, déploiements) avec **Chrome** ; l'application elle-même, elle, fonctionne dans n'importe quel navigateur |

## 🔑 Les 4 règles d'or (apprises à nos dépens)

1. **Modifier le code sans redéployer ne change RIEN.** Google exécute la version figée au moment du déploiement. Toute modification du code exige : Gérer les déploiements → ✏️ → « **Nouvelle version** ».
2. **Créer un « Nouveau déploiement » change l'URL.** L'application appelle UNE URL précise : si vous créez un nouveau déploiement, il faut mettre à jour l'URL dans l'application (Configuration de démarrage, onglet Données). En cas de doute : l'URL dans l'app doit toujours être celle du déploiement actif que vous venez de vérifier.
3. **Un « Nouveau projet » crée un pont PARALLÈLE invisible.** Si vous refaites la procédure, vérifiez d'abord « Mes projets » sur script.google.com : un doublon de projet génère une deuxième URL vivante que « Gérer les déploiements » du bon projet ne montre pas. Un seul projet, un seul déploiement, une seule URL.
4. **Le projet Apps Script est un FICHIER du Drive — ne jamais le supprimer.** (Variante B uniquement.) Il vit dans `Mon Drive → Apps Script`, sous le nom du projet, avec une icône spécifique. Supprimer ce fichier dans le Drive = supprimer le projet, son déploiement et son URL — sans aucun avertissement. Un grand ménage du Drive peut donc faire tomber le pont « comme par enchantement » : si l'affiche l'app « le script ne répond pas » et que « Mes projets » est vide, **commencez par la Corbeille du Drive** (les fichiers y survivent 30 jours : clic droit → Restaurer peut faire revivre l'URL d'origine, sans rien reconfigurer).

## 🪦 Le pont est mort ? (projet disparu — diagnostic et reconstitution)

Symptômes : l'app affiche « Configuration présente, mais le script ne répond pas », et/ou « Mes projets » sur script.google.com est vide.

1. **Collez l'URL `/exec` dans un onglet** : une page d'erreur Google (et pas du JSON `{"ok":true,...}`) confirme que l'URL est morte.
2. **Corbeille du Drive** (compte de l'association) : cherchez le fichier du projet (nom du projet, icône Apps Script). Présent ? → clic droit → **Restaurer**, puis testez l'ancienne URL dans l'app. Elle peut refonctionner telle quelle.
3. **Journal d'activité** : dans Drive, icône ⓘ « Détails » sur le dossier `Apps Script` ou sur « Mon Drive » → onglet **Activité** : vous verrez qui a supprimé quoi, et quand.
4. **Projet introuvable partout ?** Reconstituez en ~10 minutes — rien n'est perdu : les données sont dans le Sheet (jamais touchées), le code est dans le dépôt GitHub (`apps-script/Code.gs`, avec l'ID déjà inscrit). Suivez l'ÉTAPE B variante B + ÉTAPE C, puis collez la **nouvelle** URL dans l'app (Configuration de démarrage). Pensez à recréer la propriété `CLE` (Paramètres du projet → Propriétés du script) : c'est là que vit la clé.
5. Après reconstitution : un seul projet, un seul déploiement (règle d'or n°3), et un « Sauvegarder sur le Drive » de contrôle.

> 💡 Réflexe de prévention : le fichier du projet vit dans le Drive — prévenez les gestionnaires qui font le ménage de ne jamais toucher au dossier `Apps Script`.

## 🔁 Vous changez l'adresse de l'application ? (déménagement)

Les données (enfants, pointages **et configuration Drive**) vivent dans le navigateur, **attachées à l'adresse de la page**. Une nouvelle adresse = une mémoire vide. Sur la nouvelle adresse : bouton **« Charger depuis le Drive »** → tout revient (données + configuration). À faire par chaque gestionnaire, une fois.

## 🔐 Rappel sécurité honnête

- La clé secrète protège l'écriture dans le Sheet : personne ne peut ni lire vos données ni y écrire sans elle.
- L'URL `/exec` seule ne permet **pas** de consulter les sauvegardes (elle ne renvoie les données qu'à une demande signée avec la clé).
- Les données (prénoms, téléphones) résident chez Google, dans le compte de l'association — comme pour le dépôt mensuel du JSON, en mieux rangé.
- Si deux gestionnaires modifient l'application en même temps, **le dernier envoi remplace le premier** dans le Sheet (l'historique garde quand même les deux versions). Prévoyez de vous répartir les moments de saisie, ou désignez qui « clôture » la semaine.
