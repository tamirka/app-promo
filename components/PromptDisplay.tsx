import React, { useState, useEffect } from 'react';
import { SparklesIcon, CopyIcon, CheckIcon, LoadingSpinner, VideoIcon, DownloadIcon } from './Icons';

interface ResultDisplayProps {
  prompt: string;
  isLoadingPrompt: boolean;
  isGeneratingVideo: boolean;
  videoLoadingMessage: string;
  videoUrl: string | null;
  onGenerateVideo: () => void;
  videoError: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ 
  prompt, 
  isLoadingPrompt, 
  isGeneratingVideo, 
  videoLoadingMessage, 
  videoUrl, 
  onGenerateVideo, 
  videoError 
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setCopied(true);
    }
  };
  
  return (
    <div className="relative flex flex-col w-full h-full min-h-[300px] bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
      <h2 className="flex items-center text-lg font-semibold text-gray-100 mb-4">
        <SparklesIcon className="w-6 h-6 text-amber-400" />
        <span className="ml-2">Generated Result</span>
      </h2>
      
      {/* Prompt Text Area */}
      <div className="relative">
        <div className="flex-grow font-mono text-sm leading-relaxed text-amber-300 whitespace-pre-wrap bg-gray-900/80 p-4 rounded-md overflow-y-auto min-h-[100px] border border-gray-700">
          {isLoadingPrompt ? (
              <div className="flex items-center justify-center h-full text-gray-400">
                  <span className="italic">Generating your cinematic prompt...</span>
              </div>
          ) : (
              prompt || <span className="italic text-gray-400">Your generated prompt will appear here...</span>
          )}
        </div>
        {prompt && !isLoadingPrompt && (
          <button
            onClick={handleCopy}
            className={`absolute top-3 right-3 flex items-center px-3 py-2 text-xs font-semibold rounded-md transition-all duration-200 ${
              copied
                ? 'bg-green-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
            aria-label={copied ? 'Copied' : 'Copy prompt'}
          >
            {copied ? <CheckIcon className="w-4 h-4 mr-1.5" /> : <CopyIcon className="w-4 h-4 mr-1.5" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        )}
      </div>

      {/* Video Section */}
      {prompt && !isLoadingPrompt && (
        <div className="mt-6 flex-grow flex flex-col justify-center">
          {!videoUrl && !isGeneratingVideo && !videoError && (
            <button
              onClick={onGenerateVideo}
              className="w-full flex items-center justify-center text-lg font-semibold px-6 py-4 rounded-lg transition-all duration-300 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/20"
            >
              <VideoIcon className="w-6 h-6 mr-3" />
              Generate Video from Prompt
            </button>
          )}

          {isGeneratingVideo && (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-900/50 rounded-lg border border-gray-700">
                <LoadingSpinner className="w-10 h-10 mb-4 text-amber-400"/>
                <p className="text-lg font-semibold text-gray-200">Creating your video...</p>
                <p className="text-gray-400 mt-2 animate-pulse transition-opacity duration-500">{videoLoadingMessage}</p>
            </div>
          )}
          
          {videoError && !isGeneratingVideo && (
            <div className="text-red-400 text-sm mt-4 text-center p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
                <p className="font-semibold mb-1">Video Generation Failed</p>
                <p>{videoError}</p>
            </div>
          )}

          {videoUrl && (
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-100">Generated Video</h3>
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden border border-gray-700">
                    <video src={videoUrl} controls autoPlay muted loop className="w-full h-full object-contain">
                        Your browser does not support the video tag.
                    </video>
                </div>
                <a
                    href={videoUrl}
                    download="app-promo-video.mp4"
                    className="w-full flex items-center justify-center text-lg font-semibold px-6 py-3 rounded-lg transition-colors duration-300 bg-gray-700 hover:bg-gray-600 text-white"
                >
                    <DownloadIcon className="w-5 h-5 mr-3" />
                    Download Video
                </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;