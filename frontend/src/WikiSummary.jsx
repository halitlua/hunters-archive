import useWikiSummary from './hooks/useWikiSummary.js';

function WikiSummary() {
    const { summary: wikiSummary, loading: wikiLoading, error: wikiError } = useWikiSummary();
    
        return (
            
        <section>
            <h2>Wiki Summary</h2>
            <p>Welcome to the Bloodborne Wiki! This is your ultimate guide to the world of Bloodborne, where you can find detailed information about bosses, weapons, locations, and more. Explore the lore, strategies, and tips to enhance your gameplay experience.</p>
            {wikiLoading ? (
                <p>Loading summary...</p>
            ) : wikiError ? (
                <p>Error: {wikiError}</p>
            ) : (
                <p>Summary: {wikiSummary}</p>
            )}
            <a href="https://en.wikipedia.org/wiki/Bloodborne" target="_blank" rel="noopener noreferrer">Read more on Wikipedia</a>
        </section>
    );
}

export default WikiSummary;