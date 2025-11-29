import { IMDbot } from './src/imdbot';

async function test() {
    const bot = new IMDbot();

    console.log('Searching for "The Matrix"...');
    const searchResults = await bot.search('The Matrix');
    console.log('Search Results:', searchResults.length);

    if (searchResults.length > 0) {
        const firstResult = searchResults[0];
        console.log('First Result:', firstResult['#TITLE'], firstResult['#IMDB_ID']);

        console.log(`Getting details for ${firstResult['#IMDB_ID']}...`);
        const details = await bot.getDetails(firstResult['#IMDB_ID']);
        console.log('Details Title:', details.short.name);
        console.log('Details Description:', details.short.description);
    }
}

test().catch(console.error);
