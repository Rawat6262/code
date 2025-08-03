let { Client, GatewayIntentBits } = require('discord.js')

let client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
client.on("messageCreate", (message) => {
    console.log(message.content)
        // message.reply({})
});
client.login("MTM0ODU3NzI5ODQ2NjczODIwOQ.GFX8HJ.PDIFkCWejcu33zQj7vXK2qBsMRbaALHDJx2IvM");