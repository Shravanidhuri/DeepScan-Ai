// Updated geminiService.ts to include proper error handling for API responses.

const fetchData = async (url) => {
    try {
        const response = await fetch(url);
        // Check for HTTP response status
        if (!response.ok) {
            throw new Error(`Error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API request failed:', error);
        throw error; // Re-throw the error for further handling if necessary
    }
};

export { fetchData };