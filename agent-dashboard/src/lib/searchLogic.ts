import { FLIGHTS, AIRPORTS, Flight } from './flightData';

export interface SearchParams {
    origin?: string;
    destination?: string;
    maxPrice?: number;
}

export function parsePrompt(prompt: string): SearchParams {
    const lower = prompt.toLowerCase();
    const params: SearchParams = {};

    // Extract Destination (simple "to X" logic)
    // Look for "to [city]"
    const toMatch = lower.match(/\bto\s+([a-z\s]+?)(?=\s|$|under|for|from)/);
    if (toMatch && toMatch[1]) {
        const city = toMatch[1].trim();
        if (AIRPORTS[city]) params.destination = AIRPORTS[city];
    }

    // Extract Origin (simple "from Y" logic)
    const fromMatch = lower.match(/\bfrom\s+([a-z\s]+?)(?=\s|$|under|for|to)/);
    if (fromMatch && fromMatch[1]) {
        const city = fromMatch[1].trim();
        if (AIRPORTS[city]) params.origin = AIRPORTS[city];
    }

    // Extract Price (simple "under $Z" or "cheap" logic)
    const priceMatch = lower.match(/under\s?\$?(\d+)/);
    if (priceMatch && priceMatch[1]) {
        params.maxPrice = parseInt(priceMatch[1], 10);
    } else if (lower.includes('cheap')) {
        params.maxPrice = 500; // heuristic
    }

    return params;
}

export function searchFlights(prompt: string): Flight[] {
    const params = parsePrompt(prompt);

    return FLIGHTS.filter(flight => {
        let match = true;
        if (params.destination && flight.destination !== params.destination) match = false;
        if (params.origin && flight.origin !== params.origin) match = false;
        if (params.maxPrice && flight.price > params.maxPrice) match = false;
        return match;
    });
}
