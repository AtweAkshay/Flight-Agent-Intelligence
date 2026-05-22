import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { FlightCard } from './components/FlightCard';
import { searchFlights } from './lib/searchLogic';
import { Flight } from './lib/flightData';
import { Plane } from 'lucide-react';

function App() {
  const [results, setResults] = useState<Flight[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (query: string) => {
    setIsLoading(true);
    // Simulate network delay for "AI" effect
    setTimeout(() => {
      const flights = searchFlights(query);
      setResults(flights);
      setHasSearched(true);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-sans selection:bg-blue-200">
      <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col items-center min-h-[60vh] justify-center transition-all duration-500" style={{ minHeight: hasSearched ? 'auto' : '80vh', paddingTop: hasSearched ? '2rem' : '10vh' }}>

        <div className={`text-center mb-10 transition-all duration-500 ${hasSearched ? 'mb-8' : 'mb-12'}`}>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Plane className="w-10 h-10 text-blue-600 dark:text-blue-400 -rotate-45" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            FlightBot
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            Your AI-powered travel companion. Just ask where you want to go.
          </p>
        </div>

        <div className="w-full max-w-2xl z-10">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

      </div>

      {hasSearched && (
        <div className="max-w-4xl mx-auto px-4 pb-20 animate-fade-in-up">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              {results?.length ? `Found ${results.length} flights` : 'No flights found'}
            </h2>
          </div>

          <div className="grid gap-4">
            {results && results.map(flight => (
              <FlightCard key={flight.id} flight={flight} />
            ))}

            {results && results.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <p className="text-gray-500 mb-2">No flights matched your specific criteria.</p>
                <p className="text-sm text-gray-400">Try searching for "Flights to Paris" or "From NYC to London"</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
