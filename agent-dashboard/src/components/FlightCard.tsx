import React from 'react';
import { Plane, Clock, Calendar } from 'lucide-react';
import { Flight } from '../lib/flightData';

interface FlightCardProps {
    flight: Flight;
}

export function FlightCard({ flight }: FlightCardProps) {
    const formatTime = (isoString: string) => {
        return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (isoString: string) => {
        return new Date(isoString).toLocaleDateString([], { month: 'short', day: 'numeric' });
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{flight.airline}</h3>
                    <p className="text-sm text-gray-500">{flight.flightNumber}</p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">${flight.price}</p>
                    <p className="text-xs text-gray-500">per person</p>
                </div>
            </div>

            <div className="flex items-center justify-between relative py-4">
                {/* Origin */}
                <div className="text-center w-1/4">
                    <p className="text-2xl font-mono font-bold text-gray-800 dark:text-gray-200">{flight.origin}</p>
                    <p className="text-sm text-gray-500">{formatTime(flight.departureTime)}</p>
                </div>

                {/* Flight Path Visual */}
                <div className="flex-1 flex flex-col items-center px-4 relative">
                    <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                        <Clock className="w-3 h-3" />
                        <span>{flight.duration}</span>
                    </div>
                    <div className="w-full h-[2px] bg-gray-200 dark:bg-gray-600 relative flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Plane className="w-5 h-5 text-blue-500 rotate-90" />
                        </div>
                        <div className="w-2 h-2 rounded-full bg-gray-400 absolute left-0" />
                        <div className="w-2 h-2 rounded-full bg-gray-400 absolute right-0" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(flight.departureTime)}</p>
                </div>

                {/* Destination */}
                <div className="text-center w-1/4">
                    <p className="text-2xl font-mono font-bold text-gray-800 dark:text-gray-200">{flight.destination}</p>
                    <p className="text-sm text-gray-500">{formatTime(flight.arrivalTime)}</p>
                </div>
            </div>
        </div>
    );
}
