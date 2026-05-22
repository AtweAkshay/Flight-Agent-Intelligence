export interface Flight {
    id: string;
    airline: string;
    flightNumber: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    price: number;
}

export const FLIGHTS: Flight[] = [
    {
        id: '1',
        airline: 'TechAir',
        flightNumber: 'TA101',
        origin: 'NYC',
        destination: 'LON',
        departureTime: '2023-11-15T08:00:00',
        arrivalTime: '2023-11-15T20:00:00',
        duration: '7h 00m',
        price: 450,
    },
    {
        id: '2',
        airline: 'SkyHigh',
        flightNumber: 'SH202',
        origin: 'NYC',
        destination: 'PAR',
        departureTime: '2023-11-16T10:00:00',
        arrivalTime: '2023-11-16T23:00:00',
        duration: '8h 00m',
        price: 550,
    },
    {
        id: '3',
        airline: 'Oceanic',
        flightNumber: 'OC815',
        origin: 'LAX',
        destination: 'SYD',
        departureTime: '2023-12-01T22:00:00',
        arrivalTime: '2023-12-03T06:00:00',
        duration: '14h 00m',
        price: 1200,
    },
    {
        id: '4',
        airline: 'British Airways',
        flightNumber: 'BA112',
        origin: 'LON',
        destination: 'NYC',
        departureTime: '2023-11-20T14:00:00',
        arrivalTime: '2023-11-20T17:00:00',
        duration: '8h 00m',
        price: 600,
    },
    {
        id: '5',
        airline: 'Air France',
        flightNumber: 'AF333',
        origin: 'PAR',
        destination: 'ROM',
        departureTime: '2023-11-18T09:00:00',
        arrivalTime: '2023-11-18T11:00:00',
        duration: '2h 00m',
        price: 150,
    },
    {
        id: '6',
        airline: 'Lufthansa',
        flightNumber: 'LH444',
        origin: 'BER',
        destination: 'TOK',
        departureTime: '2023-11-25T13:00:00',
        arrivalTime: '2023-11-26T08:00:00',
        duration: '11h 00m',
        price: 900,
    },
    {
        id: '7',
        airline: 'Emirates',
        flightNumber: 'EK999',
        origin: 'DXB',
        destination: 'NYC',
        departureTime: '2023-12-05T02:00:00',
        arrivalTime: '2023-12-05T08:00:00',
        duration: '14h 00m',
        price: 1100,
    }
];

export const AIRPORTS: Record<string, string> = {
    'new york': 'NYC',
    'nyc': 'NYC',
    'london': 'LON',
    'paris': 'PAR',
    'los angeles': 'LAX',
    'sydney': 'SYD',
    'rome': 'ROM',
    'berlin': 'BER',
    'tokyo': 'TOK',
    'dubai': 'DXB',
};
