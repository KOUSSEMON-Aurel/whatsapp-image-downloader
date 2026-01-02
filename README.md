# WhatsApp Image Downloader 📥

Script JavaScript pour télécharger les images des catalogues produits sur WhatsApp Web avec leurs noms et prix.

## 🚀 Utilisation

1. **Ouvre WhatsApp Web** dans ton navigateur
2. **Va sur une conversation** contenant des images de produits (catalogue)
3. **Fais défiler** pour charger toutes les images
4. **Ouvre la console** du navigateur (`F12` → onglet `Console`)
5. **Copie-colle** le contenu de `whatsapp_image_downloader.js`
6. **Appuie sur Entrée**
7. **Confirme** le téléchargement dans la popup
8. **Autorise** les téléchargements multiples quand le navigateur te le demande

## 📁 Structure des fichiers téléchargés

Les images sont téléchargées avec le format :
```
Nom du produit - Prix.jpg
```

Exemple :
```
Bralette point demi bride - 5500 à 7000 Fcfa selon la taille.jpg
Ensemble chemise + jupe - 20 à 25 mille FCFA.jpg
```

## ⚙️ Fonctionnalités

- ✅ Détection automatique des images blob
- ✅ Extraction du nom du produit depuis les spans
- ✅ Extraction du prix
- ✅ Gestion des doublons de noms
- ✅ Délai entre les téléchargements pour éviter le lag
- ✅ Confirmation avant téléchargement

## 🛠️ Structure HTML ciblée

Le script cible la structure suivante de WhatsApp Web :

```
._ak72 (conteneur principal du produit)
  ._ak8n (conteneur de l'image blob)
  ._ak8l (conteneur des informations)
    ._ak8q > span[title] (nom du produit)
    ._ak8k > span (prix)
```

## ⚠️ Notes

- Les images blob ne sont disponibles que si elles sont visibles/chargées dans la conversation
- Fais défiler la conversation pour charger toutes les images avant d'exécuter le script
- Le script ne fonctionne qu'avec les catalogues produits WhatsApp Business

## 📜 Licence

MIT License - Libre d'utilisation
