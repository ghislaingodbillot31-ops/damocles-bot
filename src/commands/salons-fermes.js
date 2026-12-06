const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('salons-fermes')
    .setDescription('[ADMIN] Crée un salon privé pour chaque ferme du jeu qui n\'en a pas')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    const st = require('../farm/fs25-succes').getStatus();
    if (!st) return interaction.reply({ content: '⏳ Pas encore de données du serveur FS25.', flags: 64 });
    await interaction.deferReply({ flags: 64 });
    const crees = await require('../farm/salon-exploitation').creerPourFermes(interaction.client, st);
    await interaction.editReply(crees.length ? '✅ Salons créés : ' + crees.join(', ') + '\nChoisis le gérant avec **👑 Administrateur** dans chaque salon.' : 'ℹ️ Toutes les fermes ont déjà leur exploitation.');
  },
};
