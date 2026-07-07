 const { REST } = require('@discordjs/rest');
 const { Routes } = require('discord-api-types/v10');

const commands = [
    {
        name: 'create',
        description: 'Creates a new short link',
    },
];

const rest = new REST({ version: '10' }).setToken('MTUxOTU4Mjk0NTkyNzYyNjg2Mw.GUnT6M.xJawZWBFYPXxihHgXdhPyBQHNW-SXEy7rHkfv8');

(async () => {
    try {
        console.log('Started refreshing application (/) commands.');
        await rest.put(
            Routes.applicationCommands('1519582945927626863'),
            { body: commands }
        );
        console.log('Successfully reloaded application (/) commands.');
    } catch (error) {
        console.error(error);
    }
})();