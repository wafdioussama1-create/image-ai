
import React from 'react';
import type { ToolTab } from '../types';
import { ToolTab as ToolTabEnum } from '../types';

interface CanvasProps {
  isLoading: boolean;
  error: string | null;
  generatedImages: string[];
  sourceImage: string | null;
  editedImage: { url: string; text: string; } | null;
  activeTab: ToolTab;
}

const LoadingState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
    <svg className="animate-spin h-10 w-10 text-teal-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <h3 className="text-lg font-semibold text-slate-300">Your vision is materializing...</h3>
    <p>The AI is conjuring pixels. This might take a moment.</p>
  </div>
);

const WelcomeState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 p-8">
     <div className="w-24 h-24 mb-6 bg-slate-800 rounded-full flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-teal-500">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.158 0a.079.079 0 1 1-.158 0 .079.079 0 0 1 .158 0Z" />
        </svg>
     </div>
    <h2 className="text-2xl font-bold text-slate-300">Gemini Image Studio</h2>
    <p className="mt-2 max-w-md">Your creative canvas awaits. Use the controls on the left to generate a new image or edit an existing one.</p>
  </div>
);


const Canvas: React.FC<CanvasProps> = ({
  isLoading,
  error,
  generatedImages,
  sourceImage,
  editedImage,
  activeTab,
}) => {
  const isGenerateTab = activeTab === ToolTabEnum.Generate;
  let content;

  if (isLoading) {
    content = <LoadingState />;
  } else if (error) {
    content = (
      <div className="flex items-center justify-center h-full text-center text-red-400 p-4">
        <div>
          <h3 className="text-lg font-bold">An Error Occurred</h3>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  } else if (isGenerateTab) {
    if (generatedImages.length > 0) {
      content = (
        <div className="p-4 h-full w-full flex items-center justify-center">
          <img src={generatedImages[0]} alt="Generated content" className="max-h-full max-w-full object-contain rounded-lg shadow-lg" />
        </div>
      );
    } else {
      content = <WelcomeState />;
    }
  } else { // Edit Tab
    const displayImage = editedImage?.url || sourceImage;
    if (displayImage) {
      content = (
        <div className="p-4 h-full w-full flex flex-col items-center justify-center gap-4">
          <img src={displayImage} alt={editedImage ? "Edited content" : "Source image"} className="max-h-[80%] max-w-full object-contain rounded-lg shadow-lg" />
          {editedImage?.text && <p className="text-sm text-slate-300 bg-slate-900/50 p-3 rounded-lg max-w-xl text-center">{editedImage.text}</p>}
        </div>
      );
    } else {
       content = (
         <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
            </svg>
            <h3 className="text-lg text-slate-300">Upload an image to start editing</h3>
            <p>Use the panel on the left to select your image file.</p>
        </div>
       );
    }
  }

  return (
    <div className="flex-1 bg-slate-900/50 rounded-lg shadow-inner flex items-center justify-center h-full">
      {content}
    </div>
  );
};

export default Canvas;
