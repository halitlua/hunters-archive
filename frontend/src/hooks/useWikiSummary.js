import {useState, useEffect} from 'react';

function useWikiSummary() {
    // State variables
    const [summary, setSummary] = useState("Your summary here");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // API request
    useEffect(() => {
        async function fetchSummary() {
            try {
                setLoading(true);
                const response = await fetch("https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=true&explaintext=true&titles=Bloodborne&format=json&formatversion=2&origin=*");
                if(!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                const extract = data.query.pages[0].extract;
                setSummary(extract);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchSummary();
    }, []);

    return { summary, loading, error };
}

export default useWikiSummary;
