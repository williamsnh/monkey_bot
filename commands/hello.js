const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hello')
    .setDescription('Réponds au hello'),

  async execute(interaction) {
    await interaction.reply('Hello there! 👋');
  }
};