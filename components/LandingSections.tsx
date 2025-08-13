import React, { useState, useEffect } from 'react';
import { PlayIcon } from './Icons';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-100 tracking-tight">
    {children}
  </h2>
);

const SectionSubtitle = ({ children }: { children: React.ReactNode }) => (
    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400 text-center">
        {children}
    </p>
);

export const FeaturesSection = () => {
    const features = [
        {
            title: "Turn Static into Story",
            description: "Elevate app UI into cinematic narratives that capture attention and imagination.",
        },
        {
            title: "Creative Control",
            description: "Choose mood, motion, background, and device to perfectly match your brand's aesthetic.",
        },
        {
            title: "Works with All AI Video Tools",
            description: "Supports Runway, Sora, Pika, and others. Just copy, paste, and generate.",
        }
    ];

    return (
        <section id="features" className="py-20 sm:py-28">
            <div className="container mx-auto px-4">
                 <SectionTitle>A New Dimension for Your UI</SectionTitle>
                 <SectionSubtitle>Go beyond static images. Create mesmerizing video content that showcases your app in its best light.</SectionSubtitle>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <div key={feature.title} className="bg-gray-800/60 p-8 rounded-2xl border border-gray-700/50 shadow-lg hover:border-amber-600/70 hover:shadow-amber-500/10 transition-all duration-300">
                            <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                            <p className="mt-2 text-gray-400">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


export const LiveDemoSection = () => {
  const [animatedPrompt, setAnimatedPrompt] = useState('');
  const fullPrompt = `Cinematic 4K video, a minimalist sleek tablet with the app UI on screen, floating in an abstract gradient background. The camera performs a gentle orbit right, with subtle parallax on the UI elements. Soft, professional lighting highlights the device's clean lines. Mood is futuristic & techy.`;

  useEffect(() => {
    setAnimatedPrompt('');
    let i = 0;
    const intervalId = setInterval(() => {
      setAnimatedPrompt(fullPrompt.substring(0, i));
      i++;
      if (i > fullPrompt.length) {
        clearInterval(intervalId);
      }
    }, 25);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section id="demo" className="py-20 sm:py-28 bg-gray-800/70">
      <div className="container mx-auto px-4">
        <SectionTitle>See it in Action</SectionTitle>
        <SectionSubtitle>Watch how simple choices transform into a detailed, ready-to-use prompt for any AI video generator.</SectionSubtitle>
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
          {/* Fake Controls */}
          <div className="opacity-60 space-y-4">
              <h3 className="text-lg font-semibold text-gray-200">1. Customize Your Scene (Example)</h3>
              <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Device Type</label>
                  <div className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg">Sleek Tablet</div>
              </div>
              <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Animation Style</label>
                  <div className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg">Gentle Orbit</div>
              </div>
              <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Background Scene</label>
                  <div className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg">Abstract Gradient</div>
              </div>
              <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">Mood & Style</label>
                  <div className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg">Futuristic & Techy</div>
              </div>
          </div>
          {/* Animated Output */}
          <div className="flex flex-col">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">2. Get Your Animated Prompt</h3>
              <div className="flex-grow font-mono text-sm leading-relaxed text-amber-300 whitespace-pre-wrap bg-gray-900/80 p-4 rounded-md min-h-[150px] border border-gray-700">
                  {animatedPrompt}<span className="animate-pulse">_</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">This is a simulated demo to showcase prompt generation.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ShowcaseCard = ({ img, tool, toolColor }: { img: string, tool: string, toolColor: string }) => (
    <div className="group relative overflow-hidden rounded-xl border border-gray-700/50">
        <img src={img} alt={`Showcase video made with ${tool}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <PlayIcon className="w-16 h-16 text-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110" />
        </div>
        <div className="absolute bottom-4 left-4">
            <span className={`bg-${toolColor}-500/20 text-${toolColor}-300 text-xs font-bold px-3 py-1 rounded-full border border-${toolColor}-400`}>Made with {tool}</span>
        </div>
    </div>
);


export const ShowcaseSection = () => (
    <section id="showcase" className="py-20 sm:py-28">
        <div className="container mx-auto px-4">
            <SectionTitle>Made with the Wizard</SectionTitle>
            <SectionSubtitle>See what's possible when you combine your UI with cinematic AI prompts. The results speak for themselves.</SectionSubtitle>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ShowcaseCard img="https://images.unsplash.com/photo-1620712943543-959636834a5f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600" tool="Pika" toolColor="green" />
                <ShowcaseCard img="https://images.unsplash.com/photo-1555774698-0b77e0abfe79?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600" tool="Runway" toolColor="purple" />
                <ShowcaseCard img="https://images.unsplash.com/photo-1526402282288-705002b0d75a?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600" tool="Sora" toolColor="blue" />
            </div>
        </div>
    </section>
);

export const UseCasesSection = () => {
    const useCases = [
        { title: "App Promo Videos", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg> },
        { title: "Product Launches", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> },
        { title: "UI/UX Portfolios", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
        { title: "Kickstarter Teasers", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg> },
    ];

    return (
        <section id="use-cases" className="py-20 sm:py-28 bg-gray-800/70">
            <div className="container mx-auto px-4">
                <SectionTitle>Endless Creative Possibilities</SectionTitle>
                <SectionSubtitle>From marketing campaigns to portfolio showcases, the Wizard is your secret weapon for creating high-impact visuals.</SectionSubtitle>
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {useCases.map(({ title, icon }) => (
                        <div key={title} className="bg-gray-800/60 p-8 rounded-2xl border border-gray-700/50 text-center flex flex-col items-center">
                            <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4 border border-amber-500/20">{icon}</div>
                            <h3 className="text-xl font-semibold text-white">{title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const TestimonialsSection = () => {
    const testimonials = [
        { name: "Sarah L.", handle: "@sara_dev", text: "Used this for a launch video — insanely fast! The prompts were more creative than what I could come up with in hours.", avatar: "https://i.pravatar.cc/48?u=1" },
        { name: "Alex C.", handle: "@alexcodes", text: "It generated better promos than my motion designer. The level of detail in the prompts is just incredible.", avatar: "https://i.pravatar.cc/48?u=2" },
        { name: "Mia K.", handle: "@mia_creates", text: "A total game-changer for my UI/UX portfolio. My case studies have never looked so good. 10/10 recommend.", avatar: "https://i.pravatar.cc/48?u=3" }
    ];

    return (
        <section id="testimonials" className="py-20 sm:py-28">
            <div className="container mx-auto px-4">
                <SectionTitle>Loved by Creators and Developers</SectionTitle>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map(t => (
                        <div key={t.name} className="bg-gray-800/60 p-6 rounded-2xl border border-gray-700/50 shadow-lg">
                            <div className="flex items-center mb-4">
                                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                                <div className="ml-4">
                                    <p className="font-semibold text-white">{t.name}</p>
                                    <p className="text-sm text-gray-400">{t.handle}</p>
                                </div>
                            </div>
                            <p className="text-gray-300">"{t.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const FinalCTA = ({ onTryClick }: { onTryClick: () => void }) => (
    <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Show Your App Like Never Before.
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
                Upload your first screenshot and get a cinematic prompt in seconds. No signup required.
            </p>
            <div className="mt-8">
                <button
                    onClick={onTryClick}
                    className="text-lg font-semibold px-8 py-4 rounded-lg transition-all duration-300 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/20"
                >
                    Try the Wizard
                </button>
            </div>
        </div>
    </section>
);

export const Footer = () => (
    <footer className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-8 flex flex-col sm:flex-row justify-between items-center">
            <div className="text-center sm:text-left mb-4 sm:mb-0">
                <p className="text-lg font-bold text-gray-200">App Promo Prompt Wizard</p>
                <p className="text-sm text-gray-400">Turn your UI into story.</p>
            </div>
            <div className="flex space-x-6 text-gray-400">
                <a href="#" className="hover:text-amber-400 transition-colors">About</a>
                <a href="#" className="hover:text-amber-400 transition-colors">Contact</a>
                <a href="#" className="hover:text-amber-400 transition-colors">Twitter</a>
                <a href="#" className="hover:text-amber-400 transition-colors">Docs</a>
            </div>
        </div>
    </footer>
);