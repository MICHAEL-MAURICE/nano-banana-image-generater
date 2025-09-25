import React, { useState, useRef, useEffect } from 'react';
import type { Trend } from '../types';

interface TrendSelectorProps {
  trends: Trend[];
  selectedTrend: Trend | null;
  onSelectTrend: (trend: Trend) => void;
  isLoading: boolean;
}

export const TrendSelector: React.FC<TrendSelectorProps> = ({
  trends,
  selectedTrend,
  onSelectTrend,
  isLoading,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [wrapperRef]);
  
  const handleSelect = (trend: Trend) => {
    onSelectTrend(trend);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading}
        className="relative w-full bg-gray-800 border border-gray-600 rounded-md shadow-sm pl-4 pr-10 py-3 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center">
          {selectedTrend ? (
            <>
              <img src={selectedTrend.thumbnail} alt="" className="h-8 w-8 flex-shrink-0 rounded-full" />
              <span className="ml-3 block truncate font-semibold text-lg">{selectedTrend.name}</span>
            </>
          ) : (
            <span className="ml-3 block truncate text-gray-400 text-lg">Select a trend...</span>
          )}
        </span>
        <span className="ml-3 absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <ul
          className="absolute z-10 mt-1 w-full bg-gray-800 shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm"
          role="listbox"
        >
          {trends.map((trend) => (
            <li
              key={trend.id}
              onClick={() => handleSelect(trend)}
              className="text-gray-100 cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-cyan-600/50"
              role="option"
              aria-selected={selectedTrend?.id === trend.id}
            >
              <div className="flex items-center">
                <img src={trend.thumbnail} alt="" className="h-8 w-8 flex-shrink-0 rounded-full" />
                <span className="font-semibold text-lg ml-3 block truncate">{trend.name}</span>
              </div>
              {selectedTrend?.id === trend.id && (
                <span className="text-cyan-400 absolute inset-y-0 right-0 flex items-center pr-4">
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
