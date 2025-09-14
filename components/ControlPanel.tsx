
import React from 'react';
import type { AspectRatio } from '../types';
import { ToolTab } from '../types';
import MagicWandIcon from './icons/MagicWandIcon';
import PencilIcon from './icons/PencilIcon';

interface ControlPanelProps {
  activeTab: ToolTab;
  setActiveTab: (tab: ToolTab) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  handleGenerate: () => void;
  handleEdit: () => void;
  handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isLoading: boolean;
  sourceImageFileName: string | null;
}

const aspectRatios: AspectRatio[] = ["1:1", "3:4", "4:3", "9:16", "16:9"];

const ControlPanel: React.FC<ControlPanelProps> = ({
  activeTab,
  setActiveTab,
  prompt,
  setPrompt,
  aspectRatio,
  setAspectRatio,
  handleGenerate,
  handleEdit,
  handleImageUpload,
  isLoading,
  sourceImageFileName,
}) => {
  const isGenerateTab = activeTab === ToolTab.Generate;

  const TabButton = ({
    tab,
    label,
    icon,
  }: {
    tab: ToolTab;
    label: string;
    icon: React.ReactNode;
  }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-teal-500 ${
        activeTab === tab
          ? 'bg-slate-700 text-teal-300'
          : 'bg-slate-800 text-slate-400 hover:bg-slate-700/50 hover:text-slate-300'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="w-full max-w-md bg-slate-800 rounded-lg shadow-2xl flex flex-col h-full">
      <div className="flex border-b border-slate-700">
        <TabButton tab={ToolTab.Generate} label="Generate" icon={<MagicWandIcon className="h-5 w-5" />} />
        <TabButton tab={ToolTab.Edit} label="Edit" icon={<PencilIcon className="h-5 w-5" />} />
      </div>

      <div className="p-6 flex-grow flex flex-col gap-6">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
            {isGenerateTab ? 'Describe the image you want to create' : 'Describe the changes you want to make'}
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={isGenerateTab ? "e.g., A futuristic city skyline at sunset, cyberpunk style" : "e.g., Add a futuristic helmet to the person"}
            className="w-full h-32 p-3 bg-slate-900 border border-slate-700 rounded-md resize-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
          />
        </div>

        {isGenerateTab && (
          <div>
            <label htmlFor="aspect-ratio" className="block text-sm font-medium text-slate-300 mb-2">
              Aspect Ratio
            </label>
            <select
              id="aspect-ratio"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
            >
              {aspectRatios.map(ratio => (
                <option key={ratio} value={ratio}>{ratio}</option>
              ))}
            </select>
          </div>
        )}

        {!isGenerateTab && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Source Image
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-700 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-slate-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-slate-400">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-slate-800 rounded-md font-medium text-teal-400 hover:text-teal-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-slate-800 focus-within:ring-teal-500">
                    <span>Upload a file</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageUpload} accept="image/*" />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
                 {sourceImageFileName && <p className="text-xs text-teal-400 mt-2 truncate">{sourceImageFileName}</p>}
              </div>
            </div>
          </div>
        )}

      </div>
      
      <div className="p-6 border-t border-slate-700">
        <button
          onClick={isGenerateTab ? handleGenerate : handleEdit}
          disabled={isLoading || !prompt}
          className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white font-bold py-3 px-4 rounded-md hover:bg-teal-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : isGenerateTab ? (
             <MagicWandIcon className="h-5 w-5" />
          ) : (
            <PencilIcon className="h-5 w-5" />
          )}
          {isLoading ? 'Processing...' : isGenerateTab ? 'Generate' : 'Apply Edit'}
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
