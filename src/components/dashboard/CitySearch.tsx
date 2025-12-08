import React, { useState, useEffect, useRef } from 'react';
import { searchCity, CityResult } from '../../lib/geocoding';

interface CitySearchProps {
    onSelect: (city: CityResult) => void;
    currentCity: string;
}

export const CitySearch: React.FC<CitySearchProps> = ({ onSelect, currentCity }) => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<CityResult[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.length >= 2) {
                setLoading(true);
                const cities = await searchCity(query);
                setResults(cities);
                setLoading(false);
                setIsOpen(true);
            } else {
                setResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    // Close on click outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={wrapperRef}>
            <input
                type="text"
                placeholder={currentCity || "Search City or Locality..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => query.length >= 2 && setIsOpen(true)}
                className="bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 text-xs text-gray-900 dark:text-zinc-300 rounded px-3 py-1.5 outline-none focus:border-green-500 w-48 placeholder-gray-400 dark:placeholder-zinc-500 shadow-sm dark:shadow-none"
            />

            {isOpen && (
                <div className="absolute top-full right-0 mt-1 w-64 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded shadow-xl z-50 max-h-60 overflow-y-auto">
                    {loading ? (
                        <div className="p-2 text-xs text-gray-500 dark:text-zinc-500">Searching...</div>
                    ) : results.length > 0 ? (
                        results.map((city, index) => (
                            <button
                                key={`${city.lat}-${city.lon}-${index}`}
                                onClick={() => {
                                    onSelect(city);
                                    setQuery("");
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-3 py-2 text-xs text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 border-b border-gray-100 dark:border-zinc-800 last:border-0"
                            >
                                <div className="font-bold text-green-600 dark:text-green-400">{city.name}</div>
                                <div className="text-gray-500 dark:text-zinc-500 truncate">{city.displayName}</div>
                            </button>
                        ))
                    ) : (
                        <div className="p-2 text-xs text-gray-500 dark:text-zinc-500">No results found</div>
                    )}
                </div>
            )}
        </div>
    );
};
