import React, { useState } from 'react';
import { Header } from './components/Header';
import { TrendSelector } from './components/TrendSelector';
import { ImageDisplay } from './components/ImageDisplay';
import { ImageUploader } from './components/ImageUploader';
import { generateImageFromTrend } from './services/geminiService';
import { TRENDS } from './constants';
import type { Trend } from './types';

interface UserImage {
  base64: string;
  mimeType: string;
  dataUrl: string;
}

const App: React.FC = () => {
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userImage, setUserImage] = useState<UserImage | null>(null);

  const handleImageUpload = ({ base64, mimeType }: { base64: string; mimeType: string }) => {
    setUserImage({ base64, mimeType, dataUrl: `data:${mimeType};base64,${base64}` });
    setGeneratedImage(null); // Clear previous generation
    setError(null);
  };

  const handleImageRemove = () => {
    setUserImage(null);
  };

  const handleGenerateImage = async () => {
    if (!userImage || !selectedTrend) {
      setError("Please upload an image and select a trend before generating.");
      return;
    }

    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    try {
      const imageUrl = await generateImageFromTrend(
        userImage.base64,
        userImage.mimeType,
        selectedTrend.prompt
      );
      setGeneratedImage(imageUrl);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Generation failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const canGenerate = !!userImage && !!selectedTrend && !isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 md:p-8">
       <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" 
        style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')"}}
      ></div>
      <main className="container mx-auto flex flex-col items-center space-y-8 z-10 w-full">
        <Header />
        
        <div className="w-full max-w-md flex flex-col items-center space-y-6">
          <ImageUploader
            uploadedImage={userImage?.dataUrl ?? null}
            isLoading={isLoading}
            onImageUpload={handleImageUpload}
            onImageRemove={handleImageRemove}
          />

          <TrendSelector
            trends={TRENDS}
            selectedTrend={selectedTrend}
            onSelectTrend={setSelectedTrend}
            isLoading={isLoading}
          />
          
          <button
            onClick={handleGenerateImage}
            disabled={!canGenerate}
            className="w-full inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 border border-transparent rounded-md shadow-lg hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-gray-900 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:bg-gray-700 disabled:from-gray-700"
          >
            {isLoading ? 'Generating...' : 'Generate Image'}
          </button>
        </div>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative max-w-md w-full" role="alert">
            <strong className="font-bold">Oops! </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        <ImageDisplay
          imageUrl={generatedImage}
          isLoading={isLoading}
          selectedTrend={selectedTrend}
          hasUploadedImage={!!userImage}
        />
      </main>
    </div>
  );
};

export default App;
