require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once('ready', () => {
  console.log(`Connecté en tant que ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'hello') {
    await interaction.reply('Hello there! 👋');
  }
});

client.on('guildMemberAdd', member => {
  const channel = member.guild.channels.cache.get('1492619429274718238')

  if (!channel) return;

  channel.send(`🏴‍☠️ Bienvenue sur le navire ${member} ! Amuse-toi bien !`);
});

client.on('guildMemberRemove', member => {
  const channel = member.guild.channels.cache.get('1492619699186303087')

  if (!channel) return;
  
  channel.send(`🌊 **${member.user.username}** a plongé dans l'eau... 🏳️`);
});

client.login(process.env.TOKEN);