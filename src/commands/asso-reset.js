const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('asso-reset')
    .setDescription('[ADMIN] Retire un joueur de l\'association (licence, stats, exploitation)')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addStringOption(o => o.setName('id').setDescription('ID Discord du joueur').setRequired(true)),

  async execute(interaction) {
    const uid = interaction.options.getString('id').trim();
    const r = await require('../farm/association').resetJoueur(interaction.client, uid);
    await interaction.reply({ flags: 64, allowedMentions: { parse: [] },
      content: '♻️ <@' + uid + '> remis à zéro · licence : ' + (r.licence ? 'supprimée' : 'aucune') + ' · exploitation Association : ' + (r.exploitation ? 'retiré' : 'non membre') });
  },
};
