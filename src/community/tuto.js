// Panneau « tuto » : publié (ou mis à jour) par le bot actuel, bouton géré dans index.js (id : tuto_compris).
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { panneau } = require('../core/embed-format');

const TUTO_CHANNEL_ID = process.env.TUTO_CHANNEL_ID || '1572771732949962834';

const DESCRIPTION = `Ce tuto t'explique comment fonctionne le serveur. Prends 5 minutes pour le lire, ça t'évitera bien des soucis.

👉 **Pour commencer : 🚜・fs25-hub**
Tu y trouveras toutes les informations du serveur.

━━━━━━━━━━━━━━

🟢 **HUB « LE COIN DES COPAINS »**
Ton point de départ, tu y trouveras :

• La liste de toutes les exploitations
• Le règlement du serveur
• Le Google Drive des mods hors ModHub, à installer dans ton dossier mods
• La liste des mods à jour
• Le mot de passe du serveur
• La date en jeu et les informations de la carte

💡 Installe bien tous les mods de la liste avant ta première connexion, sinon tu ne pourras pas rejoindre la partie.

━━━━━━━━━━━━━━

🌾 **HUB DES EXPLOITANTS**

**Exploitation**
Une fois ta ferme créée en jeu, c'est ici que tu te l'appropries pour la relier à ton compte Discord.

**Succès**
Des succès passifs : tu les gagnes simplement en jouant (hectares labourés, litres de lait, bottes pressées…).

**Activités**
Ce que tu as le droit de faire sur ta ferme. Tu choisis :
• 1 activité principale (cultures, vigne, verger ou serre)
• 1 activité d'élevage

⚠️ Pas deux activités principales : impossible de faire des céréales et des betteraves rouges.

**Industrie**
Le prix à payer pour placer des usines, niveau par niveau. Réfléchis bien avant de poser une usine : c'est un vrai investissement.

━━━━━━━━━━━━━━

🤝 **HUB COMMERCE & CONTRATS**

**Contrats**
Tu demandes à un joueur de réaliser un travail précis, à un moment précis.
Ex : « Je cherche quelqu'un pour labourer mon champ n°16 »

**Besoins**
Pour commander des ressources.
Ex : « Je cherche 20 balles de paille »

**Marché**
Tu y postes ce que tu vends, et à quel prix.

**Boutique**
Échange tes points Discord contre de l'argent en jeu.

━━━━━━━━━━━━━━

💚 **L'esprit du serveur**
Chaque ferme a besoin des autres : partage, entraide et réalisme.
Une question ? Ouvre un ticket 🎫

Bon jeu à tous ! 🚜`;

const payload = () => panneau({
  embeds: [{ title: '👋 BIENVENUE SUR LE SERVEUR FS25 !', description: DESCRIPTION, color: 0x2ECC71 }],
  components: [new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('tuto_compris').setLabel('✅ J\'ai lu et compris le fonctionnement du serveur').setStyle(ButtonStyle.Success))],
});

// Met à jour le panneau du bot s'il existe, sinon le poste. Les messages d'un ancien compte ne sont pas touchés.
async function publier(client) {
  const channel = client.channels.cache.get(TUTO_CHANNEL_ID) || await client.channels.fetch(TUTO_CHANNEL_ID).catch(() => null);
  if (!channel) return console.error('⚠️ tuto : salon introuvable (' + TUTO_CHANNEL_ID + ')');
  const existant = [...(await channel.messages.fetch({ limit: 50 }).catch(() => new Map())).values()]
    .find(m => m.author.id === client.user.id && m.components.some(r => r.components.some(b => b.customId === 'tuto_compris')));
  if (existant) await existant.edit(payload()).catch(console.error);
  else await channel.send(payload()).catch(console.error);
}

module.exports = { publier };
