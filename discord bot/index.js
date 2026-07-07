const { Client, Intents } = require('discord.js');

const client = new Client({
  intents: [
    Intents.FLAGS.GUILDS,
    Intents.FLAGS.GUILD_MESSAGES,
    Intents.FLAGS.MESSAGE_CONTENT
  ]
});

client.on('messageCreate', (message) => {
    if(message.author.bot) return; // Ignore messages from bots
    if(message.content.startsWith('create')) {
        const url = message.content.split('create ')[1]; // Get the URL from the message
        message.reply({ content: `Here is your short link: ${url}` });
    }
    console.log(`Received message: ${message.content}`);
    // You can add more logic here to handle the message
});

client.login('MTUxOTU4Mjk0NTkyNzYyNjg2Mw.GUnT6M.xJawZWBFYPXxihHgXdhPyBQHNW-SXEy7rHkfv8');

client.on("interactionCreate",(interaction)=>{
    console.log(interaction);
    if(interaction.isCommand()){
        if(interaction.commandName === "ping"){
            interaction.reply({content: "Pong!"});
        }
    }
}); 