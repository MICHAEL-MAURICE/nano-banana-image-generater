import React from 'react';
import type { Trend } from '../types';
import { Loader } from './Loader';

interface ImageDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  selectedTrend: Trend | null;
  hasUploadedImage: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, isLoading, selectedTrend, hasUploadedImage }) => {
  const downloadFileName = selectedTrend 
    ? `${selectedTrend.name.toLowerCase().replace(/\s+/g, '-')}-trend.png` 
    : 'generated-image.png';

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }

    if (imageUrl && selectedTrend) {
      return (
        <div className="flex flex-col items-center">
          <img 
            src={imageUrl} 
            alt={selectedTrend.name} 
            className="rounded-lg shadow-lg max-w-full max-h-[400px] object-contain animate-fade-in"
          />
          <a
            href={imageUrl}
            download={downloadFileName}
            className="inline-flex items-center justify-center px-6 py-3 mt-6 text-base font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-500 border border-transparent rounded-md shadow-sm hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-gray-900 transition-transform transform hover:scale-105"
          >
            <svg className="w-5 h-5 mr-3 -ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download Image
          </a>
        </div>
      );
    }

    return (
      <div className="text-center text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-white">Your generated image will appear here</h3>
        <p className="mt-1 text-sm">
          {hasUploadedImage ? 'Now select a visual trend and click Generate!' : 'Upload an image and select a trend to begin.'}
        </p>
      </div>
    );
  };

  return (
    <div className="w-full lg:w-2/3 xl:w-1/2 p-8 bg-gray-800/50 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 flex items-center justify-center min-h-[512px] transition-all duration-300">
      {renderContent()}
    </div>
  );
};
