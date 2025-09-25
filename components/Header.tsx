import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-10">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600">
        Nano Trend Generator
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
        Powered by Gemini's <span className="font-semibold text-yellow-300">Nano Banana</span> technology. Select a style and instantly generate a unique visual concept.
      </p>
    </header>
  );
};
