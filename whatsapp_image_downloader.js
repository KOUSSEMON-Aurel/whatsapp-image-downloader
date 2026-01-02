/**
 * Script de téléchargement d'images WhatsApp Web - Version Corrigée
 * 
 * Structure HTML ciblée:
 * ._ak72 (conteneur principal)
 *   ._ak8n (conteneur image avec background-image: url("blob:..."))
 *   ._ak8l (conteneur infos)
 *     ._ak8q > span[title] (nom du produit)
 *     ._ak8k > span (prix)
 */

(async function () {
    console.log("🚀 Analyse des images WhatsApp...");

    // Nettoyer le nom de fichier
    function nettoyerNom(nom) {
        return nom
            .replace(/[<>:"/\\|?*\n\r\t]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .substring(0, 120);
    }

    // Collecter toutes les images des catalogues produits
    const imagesATelecharger = [];
    const urlsVues = new Set();

    // Trouver tous les conteneurs de produits ._ak72
    document.querySelectorAll('._ak72').forEach(conteneur => {
        // Chercher l'image blob dans ._ak8n
        const imageDiv = conteneur.querySelector('._ak8n div[style*="background-image"]');
        if (!imageDiv) return;

        const style = imageDiv.getAttribute('style') || '';
        const match = style.match(/url\(["']?(blob:[^"')]+)["']?\)/);
        if (!match) return;

        const blobUrl = match[1];
        if (urlsVues.has(blobUrl)) return;
        urlsVues.add(blobUrl);

        // Récupérer le nom depuis ._ak8q span[title]
        let nom = "";
        const spanNom = conteneur.querySelector('._ak8q span[title]');
        if (spanNom) {
            nom = spanNom.getAttribute('title') || spanNom.textContent.trim();
        }

        // Récupérer le prix depuis ._ak8k span
        let prix = "";
        const spansPrix = conteneur.querySelectorAll('._ak8k span');
        spansPrix.forEach(span => {
            const texte = span.textContent.trim();
            if (texte && texte.length > 2 && !prix) {
                prix = texte;
            }
        });

        // Construire le nom complet
        let nomComplet = "";
        if (nom) {
            nomComplet = nom;
            if (prix) {
                nomComplet += " - " + prix;
            }
        } else if (prix) {
            nomComplet = prix;
        } else {
            nomComplet = "Image_" + (imagesATelecharger.length + 1);
        }

        imagesATelecharger.push({
            blobUrl: blobUrl,
            nom: nettoyerNom(nomComplet)
        });
    });

    console.log(`📷 ${imagesATelecharger.length} images de produits trouvées.`);

    if (imagesATelecharger.length === 0) {
        console.log("❌ Aucune image trouvée. Vérifie que tu es sur un catalogue WhatsApp.");
        return;
    }

    // Afficher les images trouvées
    console.log("\n📋 Images détectées:");
    imagesATelecharger.forEach((img, i) => {
        console.log(`  ${i + 1}. ${img.nom}`);
    });

    // Confirmation
    const confirmer = confirm(
        `${imagesATelecharger.length} images trouvées.\n\n` +
        `Autoriser les téléchargements multiples quand demandé.\n\n` +
        `Cliquer OK pour télécharger.`
    );

    if (!confirmer) {
        console.log("❌ Annulé.");
        return;
    }

    console.log("\n📥 Téléchargement...\n");

    // Gérer les noms en double
    const nomsUtilises = new Map();

    let succes = 0;
    let erreurs = 0;

    for (let i = 0; i < imagesATelecharger.length; i++) {
        const img = imagesATelecharger[i];

        // Éviter les doublons de noms
        let nomBase = img.nom;
        let compteur = nomsUtilises.get(nomBase.toLowerCase()) || 0;
        let nomFichier = compteur > 0 ? `${nomBase} (${compteur})` : nomBase;
        nomsUtilises.set(nomBase.toLowerCase(), compteur + 1);
        nomFichier += ".jpg";

        try {
            console.log(`📥 ${i + 1}/${imagesATelecharger.length}: ${nomFichier}`);

            const response = await fetch(img.blobUrl);
            const blob = await response.blob();

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = nomFichier;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();

            setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 100);

            succes++;
            console.log(`   ✅ OK`);

        } catch (err) {
            console.error(`   ❌ Erreur: ${err.message}`);
            erreurs++;
        }

        // Délai entre téléchargements
        if (i < imagesATelecharger.length - 1) {
            await new Promise(r => setTimeout(r, 1500));
        }
    }

    console.log(`\n${'='.repeat(40)}`);
    console.log(`🎉 TERMINÉ!`);
    console.log(`   ✅ ${succes} images téléchargées`);
    if (erreurs > 0) console.log(`   ⚠️ ${erreurs} erreurs`);
    console.log(`${'='.repeat(40)}`);

})();
