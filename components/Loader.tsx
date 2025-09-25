import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
      <p className="text-lg text-gray-300 font-semibold">Generating your vision...</p>
      <p className="text-sm text-gray-400">The Nano Banana is folding reality.</p>
    </div>
  );
};
