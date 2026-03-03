README AWS S3

Bienvenue dans l'univers AWS ! C'est un excellent choix pour héberger un portfolio Angular 20. La méthode **S3 (Simple Storage Service)** est la plus efficace : c'est rapide, très peu coûteux et extrêmement fiable.

Voici ton guide étape par étape avec les termes de l'interface AWS en anglais.

---

## Étape 1 : Créer le "Bucket" (Le réservoir)

1. Connecte-toi à ta console **AWS Management Console**.
2. Cherche **S3** dans la barre de recherche en haut.
3. Clique sur le bouton orange **Create bucket**.
4. **Bucket name** : Donne un nom unique (ex: `franklin-portfolio-2026`).
5. **AWS Region** : Choisis une région proche de toi ou de tes visiteurs (ex: `us-east-1` ou `eu-west-3`).
6. **Object Ownership** : Laisse sur **ACLs disabled (recommended)**.
7. **Block Public Access settings for this bucket** :
* **Décoche** la case "Block *all* public access".
* Coche la case de confirmation en dessous indiquant que tu comprends que le bucket sera public. (C'est nécessaire pour que le monde entier voie ton site !).


8. Clique sur **Create bucket** en bas de page.

---

## Étape 2 : Activer l'hébergement statique

Maintenant que le dossier existe, disons à AWS qu'il doit se comporter comme un site web.

1. Clique sur le nom de ton bucket fraîchement créé.
2. Va dans l'onglet **Properties**.
3. Fais défiler tout en bas jusqu'à **Static website hosting** et clique sur **Edit**.
4. Sélectionne **Enable**.
5. **Index document** : Tape `index.html`.
6. **Error document** : Tape aussi `index.html` (C'est une astuce pour Angular : si quelqu'un rafraîchit une page comme `/about`, S3 le renverra vers l'index qui gérera la route).
7. Clique sur **Save changes**.

---

## Étape 3 : Autoriser la lecture publique (Bucket Policy)

Par sécurité, AWS bloque l'accès par défaut. Ajoutons une règle pour autoriser tout le monde à "lire" tes fichiers.

1. Va dans l'onglet **Permissions**.
2. Descends jusqu'à **Bucket policy** et clique sur **Edit**.
3. Copie et colle le code JSON suivant (Remplace bien `NOM-DE-TON-BUCKET` par le nom que tu as choisi à l'étape 1) :

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::NOM-DE-TON-BUCKET/*"
        }
    ]
}

```

4. Clique sur **Save changes**.

---

## Étape 4 : Téléverser tes fichiers Angular

C'est le moment d'envoyer ton travail !

1. Va dans l'onglet **Objects**.
2. Clique sur **Upload**.
3. Ouvre ton dossier local : `dist\Meet Franklin\browser`.
4. **Important** : Sélectionne tous les fichiers *à l'intérieur* du dossier `browser` (le index.html, les fichiers .js, les assets) et glisse-les dans la zone AWS.
5. Clique sur le bouton orange **Upload**.

---

## Étape 5 : Tester ton Portfolio

1. Retourne dans l'onglet **Properties**.
2. Va tout en bas dans la section **Static website hosting**.
3. Tu y trouveras un lien nommé **Bucket website endpoint**.
4. Clique dessus... **Ton portfolio est en ligne !** 🚀

---

### Résumé des termes clés (Tags AWS)

| Terme Anglais | Signification |
| --- | --- |
| **Bucket** | Le conteneur de tes fichiers. |
| **Object** | Un fichier individuel (image, js, html). |
| **Endpoint** | L'URL publique de ton site. |
| **Policy** | La règle de sécurité qui autorise l'accès. |

**C'est génial, ton site est en ligne ! Veux-tu que je t'explique comment lier un nom de domaine personnalisé (ex: .com ou .fr) à ce lien S3 via Route 53 ?**
