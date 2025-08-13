import React, { useState, useCallback, useEffect, useRef } from 'react';
import type { PromptOptions } from './types';
import { DEVICE_OPTIONS, ANIMATION_OPTIONS, SCENE_OPTIONS, MOOD_OPTIONS } from './constants';
import { generateVideoPrompt, generateVideo } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import OptionSelector from './components/OptionSelector';
import ResultDisplay from './components/PromptDisplay';
import { SparklesIcon, LoadingSpinner } from './components/Icons';
import Header from './components/Header';
import {
  FeaturesSection,
  LiveDemoSection,
  ShowcaseSection,
  UseCasesSection,
  TestimonialsSection,
  FinalCTA,
  Footer,
} from './components/LandingSections';

const HeroHeader = () => (
    <header className="text-center my-8 md:my-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-50">
          Your App. <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Cinematized.</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-300">
          Upload a UI, pick a vibe — and get a cinematic AI prompt for your next app promo video.
        </p>
  </header>
);

const App: React.FC = () => {
  const wizardRef = useRef<HTMLDivElement>(null);

  const handleTryClick = () => {
    wizardRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [options, setOptions] = useState<PromptOptions>({
    device: DEVICE_OPTIONS[0],
    animation: ANIMATION_OPTIONS[0],
    scene: SCENE_OPTIONS[0],
    mood: MOOD_OPTIONS[0],
  });
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [isGeneratingVideo, setIsGeneratingVideo] = useState<boolean>(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [videoLoadingMessage, setVideoLoadingMessage] = useState<string>('');

  const VIDEO_LOADING_MESSAGES = [
    "Generating video... this can take a few minutes.",
    "Warming up the digital cameras...",
    "Setting the scene and lighting...",
    "Compositing UI layers and effects...",
    "Rendering high-fidelity frames...",
    "Adding cinematic motion and flair...",
    "Polishing the final cut, almost there...",
  ];

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;
    if (isGeneratingVideo) {
      let i = 0;
      setVideoLoadingMessage(VIDEO_LOADING_MESSAGES[0]);
      intervalId = setInterval(() => {
        i = (i + 1) % VIDEO_LOADING_MESSAGES.length;
        setVideoLoadingMessage(VIDEO_LOADING_MESSAGES[i]);
      }, 5000);
    }
    return () => {
        if (intervalId) {
            clearInterval(intervalId);
        }
    };
  }, [isGeneratingVideo]);

  const handleImageUpload = useCallback((file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
    setError(null);
  }, []);

  const handleOptionChange = (field: keyof PromptOptions) => (value: string) => {
    setOptions(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerateClick = async () => {
    if (!imageFile) {
      setError("Please upload an image first.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedPrompt('');
    
    setVideoUrl(null);
    setVideoError(null);
    setIsGeneratingVideo(false);

    try {
      const prompt = await generateVideoPrompt(imageFile, options);
      setGeneratedPrompt(prompt);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!generatedPrompt || !imageFile) {
        setVideoError("Cannot generate video without a prompt and an image.");
        return;
    }
    
    setIsGeneratingVideo(true);
    setVideoError(null);
    
    try {
        const url = await generateVideo(generatedPrompt, imageFile);
        setVideoUrl(url);
    } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : "An unknown video generation error occurred.";
        setVideoError(errorMessage);
        console.error(err);
    } finally {
        setIsGeneratingVideo(false);
    }
  };

  return (
    <div className="w-full bg-gray-900 text-gray-200">
      <Header onTryClick={handleTryClick} />

      <div id="wizard" ref={wizardRef} className="relative container mx-auto px-4 pt-8 pb-16">
        <div className="absolute inset-x-0 top-0 -z-0 h-[800px] w-full pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] bg-amber-500/10 blur-[150px] rounded-full"></div>
        </div>

        <div className="relative z-10">
          <HeroHeader />
          <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
            {/* Left Column: Controls */}
            <div className="bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 space-y-6 flex flex-col">
              <h2 className="text-xl font-semibold text-gray-100">1. Upload Your UI</h2>
              <ImageUploader onImageUpload={handleImageUpload} previewUrl={previewUrl} />
              
              <h2 className="text-xl font-semibold text-gray-100 pt-4">2. Customize Your Scene</h2>
              <OptionSelector label="Device Type" value={options.device} options={DEVICE_OPTIONS} onChange={handleOptionChange('device')} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>} />
              <OptionSelector label="Animation Style" value={options.animation} options={ANIMATION_OPTIONS} onChange={handleOptionChange('animation')} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 11.5V14m0-2.5v-6a2.5 2.5 0 115 0v6a2.5 2.5 0 10-5 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a2.5 2.5 0 115 0v3a2.5 2.5 0 11-5 0v-3z" /></svg>} />
              <OptionSelector label="Background Scene" value={options.scene} options={SCENE_OPTIONS} onChange={handleOptionChange('scene')} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} />
              <OptionSelector label="Mood & Style" value={options.mood} options={MOOD_OPTIONS} onChange={handleOptionChange('mood')} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
              
              <div className="pt-4">
                <button
                  onClick={handleGenerateClick}
                  disabled={!imageFile || isLoading}
                  className="w-full flex items-center justify-center text-lg font-semibold px-6 py-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/20 disabled:shadow-none"
                >
                  {isLoading ? (
                    <>
                      <LoadingSpinner className="w-6 h-6 mr-3" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="w-6 h-6 mr-3" />
                      Generate Prompt
                    </>
                  )}
                </button>
                {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}
              </div>
            </div>

            {/* Right Column: Output */}
            <div className="flex">
              <ResultDisplay 
                prompt={generatedPrompt} 
                isLoadingPrompt={isLoading}
                isGeneratingVideo={isGeneratingVideo}
                videoLoadingMessage={videoLoadingMessage}
                videoUrl={videoUrl}
                onGenerateVideo={handleGenerateVideo}
                videoError={videoError}
              />
            </div>
          </main>
        </div>
      </div>

      <FeaturesSection />
      <LiveDemoSection />
      <ShowcaseSection />
      <UseCasesSection />
      <TestimonialsSection />
      <FinalCTA onTryClick={handleTryClick} />
      <Footer />
    </div>
  );
};

export default App;