const { REST, Routes } = require('discord.js');
require('dotenv').config();

const commands = [
  require('./commands/expulsion').data.toJSON(),
  require('./commands/banid').data.toJSON(),
  require('./commands/sanction').data.toJSON(),
  require('./commands/bouton').data.toJSON(),
  require('./commands/bouton-info').data.toJSON(),
  require('./commands/hub-unifie').data.toJSON(),
  require('./commands/analyse').data.toJSON(),
  require('./commands/anniversaire').data.toJSON(),
  require('./commands/verifier').data.toJSON(),
  require('./commands/sync-db').data.toJSON(),
  require('./commands/contrat').data.toJSON(),
  require('./commands/maintenance').data.toJSON(),
  require('./commands/niveau').data.toJSON(),
  require('./commands/classement').data.toJSON(),
  require('./commands/xp-admin').data.toJSON(),
  require('./commands/boutique-admin').data.toJSON(),
  require('./commands/asso-reset').data.toJSON(),
  require('./commands/salons-fermes').data.toJSON(),
  require('./commands/purge').data.toJSON(),
  require('./commands/purge').dataStart.toJSON(),
  require('./commands/purge').dataEnd.toJSON(),
  require('./commands/invite').data.toJSON(),
  require('./commands/succes').data.toJSON(),
  require('./commands/succes-maj').data.toJSON(),
  require('./commands/fs25').data.toJSON(),
  require('./commands/ventes').data.toJSON(),
  require('./commands/tirage-au-sort').data.toJSON(),
];

const rest = new REST().setToken(process.env.DISCORD_TOKEN);

(async () => {
  console.log('📡 Enregistrement de ' + commands.length + ' commandes...');
  await rest.put(
    Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
    { body: commands }
  );
  console.log('✅ Commandes enregistrées : ' + commands.map(c => '/' + c.name).join(' '));
})();
