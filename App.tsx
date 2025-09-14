
import React, { useState, useCallback } from 'react';
import ControlPanel from './components/ControlPanel';
import Canvas from './components/Canvas';
import type { AspectRatio } from './types';
import { ToolTab } from './types';
import { generateImageService, editImageService } from './services/geminiService';

const fileToBase64 = (file: File): Promise<{base64: string, mimeType: string}> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve({ base64: reader.result as string, mimeType: file.type });
    reader.onerror = error => reject(error);
  });
};


function App() {
  const [activeTab, setActiveTab] = useState<ToolTab>(ToolTab.Generate);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Generate state
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  // Edit state
  const [sourceImage, setSourceImage] = useState<{base64: string; mimeType: string;} | null>(null);
  const [sourceImageFileName, setSourceImageFileName] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<{url: string, text: string} | null>(null);

  const handleTabChange = (tab: ToolTab) => {
    setActiveTab(tab);
    setError(null);
    // Do not clear prompt
  };

  const handleImageUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        setIsLoading(true);
        setError(null);
        setEditedImage(null);
        const { base64, mimeType } = await fileToBase64(file);
        setSourceImage({ base64, mimeType });
        setSourceImageFileName(file.name);
      } catch (err) {
        setError("Failed to load image. Please try another file.");
        setSourceImage(null);
        setSourceImageFileName(null);
      } finally {
        setIsLoading(false);
      }
    }
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);
    try {
      const images = await generateImageService(prompt, aspectRatio);
      setGeneratedImages(images);
    } catch (err) {
      const error = err as Error;
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, aspectRatio]);

  const handleEdit = useCallback(async () => {
    if (!prompt || !sourceImage) {
        if (!sourceImage) setError("Please upload an image to edit.");
        return;
    };
    setIsLoading(true);
    setError(null);
    setEditedImage(null);
    try {
      const result = await editImageService(prompt, sourceImage.base64, sourceImage.mimeType);
      setEditedImage({url: result.imageUrl, text: result.text});
    } catch (err) {
      const error = err as Error;
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, sourceImage]);

  return (
    <div className="flex h-screen w-screen bg-slate-900 font-sans p-4 gap-4">
      <header className="absolute top-4 left-4 text-lg font-bold text-slate-300">
          Gemini Image Studio
      </header>
      <main className="flex w-full h-full pt-10">
        <div className="w-[448px] flex-shrink-0 h-full">
            <ControlPanel
                activeTab={activeTab}
                setActiveTab={handleTabChange}
                prompt={prompt}
                setPrompt={setPrompt}
                aspectRatio={aspectRatio}
                setAspectRatio={setAspectRatio}
                handleGenerate={handleGenerate}
                handleEdit={handleEdit}
                handleImageUpload={handleImageUpload}
                isLoading={isLoading}
                sourceImageFileName={sourceImageFileName}
            />
        </div>
        <div className="flex-1 ml-4 h-full">
            <Canvas
                isLoading={isLoading}
                error={error}
                generatedImages={generatedImages}
                sourceImage={sourceImage?.base64 || null}
                editedImage={editedImage}
                activeTab={activeTab}
            />
        </div>
      </main>
    </div>
  );
}

export default App;
