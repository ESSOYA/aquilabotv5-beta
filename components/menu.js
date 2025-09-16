


// const fs = require('fs');
// const CREATOR_CONTACT = 'https://wa.me/+24166813542';
// const GROUP_INVITE = 'https://chat.whatsapp.com/HJpP3DYiaSD1NCryGN0KO5?mode=ems_copy_t';
// const PREFIX = '.';
// const MENU_IMAGE_PATH = './images/menu.jpg';
// const MENU_VIDEO_PATH = './videos/menu.mp4';
// const CREATOR_JID = '24166813542@s.whatsapp.net';

// function generateMenuText(isOwner = false) {
//     let menu = `
// ╔════════════════════════════════╗
// ║ 💻🌌  AQUILA BOT - MENU  🌌💻 ║
// ╚════════════════════════════════╝

// ✨ Créé par Essoya le prince myènè
// 🤖 Assistant intelligent WhatsApp

// ───────── ⚙️ Commandes Générales ─────────
// ${PREFIX}help       🔹 Afficher ce menu
// ${PREFIX}menu       🔹 Menu animé / GIF
// ${PREFIX}info       🔹 Infos sur le bot
// ${PREFIX}alive      🔹 Vérifier si le bot est en ligne
// ${PREFIX}creator    🔹 Contact créateur

// ───────── 🖼️ Commandes Multimédia ─────────
// ${PREFIX}sticker    🔹 Image/vidéo → sticker
// ${PREFIX}image      🔹 Sticker → image
// ${PREFIX}video      🔹 Sticker animé → vidéo
// ${PREFIX}download   🔹 Télécharger un statut
// ${PREFIX}yt <url>   🔹 Télécharger vidéo YouTube
// ${PREFIX}gimage <req> 🔹 Rechercher image Google

// ───────── 🔍 Commandes de Recherche ────────
// ${PREFIX}find <req> 🔹 Rechercher infos sur Google

// ───────── 😄 Reactions ─────────
// ${PREFIX}react <emoji> 🔹 Réagir avec un emoji (ex: .react 👍)

// ───────── 🎵 Reactions Audio ─────────
// ${PREFIX}laugh     🔹 Envoyer audio rire
// ${PREFIX}cry       🔹 Envoyer audio pleurs
// ${PREFIX}applaud   🔹 Envoyer audio applaudissements
// // Ajoutez plus si nécessaire

// ───────── 🛡️ Reactions Stickers ─────────
// ${PREFIX}dorian  🔹 Envoyer sticker pouce en l'air
// ${PREFIX}gloglo       🔹 Envoyer sticker rire
// ${PREFIX}zi       🔹 Envoyer sticker triste
// // Ajoutez plus si nécessaire

// ───────── 👥 Gestion de Groupe (Admins - Indisponible pour l'instant) ───
// ${PREFIX}join <lien>       🔹 Rejoindre un groupe
// ${PREFIX}promote @user     🔹 Promouvoir membre
// ${PREFIX}demote @user      🔹 Rétrograder admin
// ${PREFIX}kick @user        🔹 Retirer membre
// ${PREFIX}add <numéro>      🔹 Ajouter membre
// ${PREFIX}tagall [msg]      🔹 Mentionner tous
// ${PREFIX}hidetag [msg]     🔹 Mention discrète
// ${PREFIX}kickall           🔹 Retirer tous non-admins

// ───────── 💬 Mode IA ─────────
// Posez vos questions ou envoyez une note vocale pour réponse intelligente.  
// Utilisez le préfixe "." pour les commandes.  

// ───────── 🌐 Liens utiles ─────────
// 📞 Contact : ${CREATOR_CONTACT}  
// 👥 Rejoindre le groupe : ${GROUP_INVITE}
// `;

//     if (isOwner) {
//         menu += `
// ───────── 🔒 Commandes Propriétaire (Cachées) ─────────
// ${PREFIX}restart    🔹 Redémarrer le bot
// ${PREFIX}update     🔹 Mettre à jour le code
// ${PREFIX}broadcast  🔹 Envoyer message à tous
// // Ajoutez d'autres commandes owner-only
// `;
//     }

//     menu += `
// ═══════════════════════════════════════
// 🚀 Amusez-vous avec Aquila Bot !
//     `;
//     return menu;
// }

// async function showMenuImage(sock, sender) {
//     const isOwner = sender === CREATOR_JID;
//     const menuText = generateMenuText(isOwner);
//     try {
//         const imageBuffer = fs.readFileSync(MENU_IMAGE_PATH);
//         await sock.sendMessage(sender, { image: imageBuffer, caption: menuText });
//     } catch (err) {
//         console.error('Erreur chargement image menu :', err.message);
//         await sock.sendMessage(sender, { text: menuText + '\n⚠️ Image du menu non chargée.' });
//     }
// }

// async function showMenuVideo(sock, sender) {
//     const isOwner = sender === CREATOR_JID;
//     const menuText = generateMenuText(isOwner);
//     try {
//         const videoBuffer = fs.readFileSync(MENU_VIDEO_PATH);
//         await sock.sendMessage(sender, { video: videoBuffer, gifPlayback: true, caption: menuText });
//     } catch (err) {
//         console.error('Erreur chargement GIF menu :', err.message);
//         await sock.sendMessage(sender, { text: menuText + '\n⚠️ GIF du menu non chargé.' });
//     }
// }

// module.exports = { showMenuImage, showMenuVideo };





const fs = require('fs');
const CREATOR_CONTACT = 'https://wa.me/+24166813542';
const GROUP_INVITE = 'https://chat.whatsapp.com/HJpP3DYiaSD1NCryGN0KO5?mode=ems_copy_t';
const PREFIX = '.';
const MENU_IMAGE_PATH = './images/menu.jpg';
const MENU_VIDEO_PATH = './videos/menu.mp4';
const CREATOR_JID = '24166813542@s.whatsapp.net';

function generateMenuText(isOwner = false) {
    let menu = `
╔════════════════════════════════╗
║ 💻🌌  AQUILA BOT - MENU  🌌💻 ║
╚════════════════════════════════╝

✨ Créé par Essoya le prince myènè
🤖 Assistant intelligent WhatsApp

───────── ⚙️ Commandes Générales ─────────
${PREFIX}help       🔹 Afficher ce menu
${PREFIX}menu       🔹 Menu animé / GIF
${PREFIX}info       🔹 Infos sur le bot
${PREFIX}alive      🔹 Vérifier si le bot est en ligne
${PREFIX}creator    🔹 Contact créateur

───────── 🖼️ Commandes Multimédia ─────────
${PREFIX}sticker    🔹 Image/vidéo → sticker
${PREFIX}image      🔹 Sticker → image
${PREFIX}video      🔹 Sticker animé → vidéo
${PREFIX}download   🔹 Télécharger un statut
${PREFIX}yt <url>   🔹 Télécharger vidéo YouTube
${PREFIX}gimage <req> 🔹 Rechercher image Google
${PREFIX}reverse     🔹 Recherche d'image inversée

───────── 🔍 Commandes de Recherche ────────
${PREFIX}find <req> 🔹 Rechercher infos sur Google

───────── 🛍️ Commandes Catalogue ─────────
${PREFIX}catalogue  🔹 Afficher le catalogue des produits
${PREFIX}produit1   🔹 Détails sur Azeva
${PREFIX}produit2   🔹 Détails sur Oreniga
${PREFIX}produit3   🔹 Détails sur Alissa CV-Letters
${PREFIX}produit4   🔹 Détails sur Alissa School
${PREFIX}produit5   🔹 Détails sur Décodeur64

───────── 😄 Réactions ─────────
${PREFIX}react <emoji> 🔹 Réagir avec un emoji (ex: .react 👍)

───────── 🎵 Réactions Audio ─────────
${PREFIX}laugh     🔹 Envoyer audio rire
${PREFIX}cry       🔹 Envoyer audio pleurs
${PREFIX}applaud   🔹 Envoyer audio applaudissements

───────── 🛡️ Réactions Stickers ─────────
${PREFIX}dorian    🔹 Envoyer sticker pouce en l'air
${PREFIX}gloglo    🔹 Envoyer sticker rire
${PREFIX}zi        🔹 Envoyer sticker triste

───────── 👥 Gestion de Groupe (Admins) ─────────
${PREFIX}join <lien>       🔹 Rejoindre un groupe
${PREFIX}promote @user     🔹 Promouvoir membre
${PREFIX}demote @user      🔹 Rétrograder admin
${PREFIX}kick @user        🔹 Retirer membre
${PREFIX}add <numéro>      🔹 Ajouter membre
${PREFIX}tagall [msg]      🔹 Mentionner tous
${PREFIX}hidetag [msg]     🔹 Mention discrète
${PREFIX}kickall           🔹 Retirer tous non-admins

───────── 💬 Mode IA ─────────
Posez vos questions ou envoyez une note vocale pour réponse intelligente.  
Utilisez le préfixe "." pour les commandes.  

───────── 🌐 Liens utiles ─────────
📞 Contact : ${CREATOR_CONTACT}  
👥 Rejoindre le groupe : ${GROUP_INVITE}
`;

    if (isOwner) {
        menu += `
───────── 🔒 Commandes Propriétaire ─────────
${PREFIX}restart    🔹 Redémarrer le bot
${PREFIX}update     🔹 Mettre à jour le code
${PREFIX}broadcast  🔹 Envoyer message à tous
`;
    }

    menu += `
═══════════════════════════════════════
🚀 Amusez-vous avec Aquila Bot !
    `;
    return menu;
}

async function showMenuImage(sock, sender) {
    const isOwner = sender === CREATOR_JID;
    const menuText = generateMenuText(isOwner);
    try {
        const imageBuffer = fs.readFileSync(MENU_IMAGE_PATH);
        await sock.sendMessage(sender, { image: imageBuffer, caption: menuText });
    } catch (err) {
        console.error('Erreur chargement image menu :', err.message);
        await sock.sendMessage(sender, { text: menuText + '\n⚠️ Image du menu non chargée.' });
    }
}

async function showMenuVideo(sock, sender) {
    const isOwner = sender === CREATOR_JID;
    const menuText = generateMenuText(isOwner);
    try {
        const videoBuffer = fs.readFileSync(MENU_VIDEO_PATH);
        await sock.sendMessage(sender, { video: videoBuffer, gifPlayback: true, caption: menuText });
    } catch (err) {
        console.error('Erreur chargement GIF menu :', err.message);
        await sock.sendMessage(sender, { text: menuText + '\n⚠️ GIF du menu non chargé.' });
    }
}

module.exports = { showMenuImage, showMenuVideo };