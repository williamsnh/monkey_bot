require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});

// Chargement automatique des commandes depuis /commands
client.commands = new Collection();
const commandFiles = fs.readdirSync('./commands').filter(f => f.endsWith('.js'));
for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  client.commands.set(command.data.name, command);
}

client.once('ready', () => {
  console.log(`Connecté en tant que ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;
  const command = client.commands.get(interaction.commandName);
  if (!command) return;
  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    await interaction.reply({ content: '❌ Une erreur est survenue.', ephemeral: true });
  }
});

client.on('guildMemberAdd', member => {
  const channel = member.guild.channels.cache.get('1492619429274718238');
  if (!channel) return;
  channel.send(`🏴‍☠️ Bienvenue sur le navire ${member} ! Amuse-toi bien !`);
});

client.on('guildMemberRemove', member => {
  const channel = member.guild.channels.cache.get('1492619699186303087');
  if (!channel) return;
  channel.send(`🌊 **${member.user.username}** a plongé dans l'eau... 🏳️`);
});

client.login(process.env.TOKEN);