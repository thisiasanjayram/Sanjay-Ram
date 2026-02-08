
import React, { useState, useRef } from 'react';
import { Button } from './ui/Button';
import { AVATAR_STYLES } from '../constants';
import { AppStatus, GeneratedAvatar, AvatarStyle } from '../types';
import { generateAvatar } from '../services/geminiService';

export const AvatarEditor: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [selectedStyle, setSelectedStyle] = useState<AvatarStyle>(AVATAR_STYLES[0]);
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSourceImage(reader.result as string);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!sourceImage) return;
    
    setStatus(AppStatus.GENERATING);
    setError(null);
    
    try {
      const result = await generateAvatar(sourceImage, selectedStyle.prompt, customPrompt);
      setGeneratedImage(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred while generating your avatar.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `feelsapp-avatar-${selectedStyle.id}-${Date.now()}.png`;
    link.click();
  };

  const reset = () => {
    setSourceImage(null);
    setGeneratedImage(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side: Upload & Selection */}
        <div className="space-y-8">
          <section className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-indigo-400">1.</span> Upload Photo
            </h2>
            
            <div 
              onClick={() => !sourceImage && fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-xl transition-all duration-300 flex flex-col items-center justify-center p-8 cursor-pointer
                ${sourceImage ? 'border-indigo-500 bg-indigo-500/5' : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800'}
              `}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange}
              />
              
              {sourceImage ? (
                <div className="relative group">
                  <img 
                    src={sourceImage} 
                    alt="Source" 
                    className="w-48 h-48 object-cover rounded-lg shadow-xl"
                  />
                  <button 
                    onClick={(e) => { e.stopPropagation(); reset(); }}
                    className="absolute -top-3 -right-3 w-8 h-8 bg-rose-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <p className="text-slate-300 font-medium">Click to upload your portrait</p>
                  <p className="text-slate-500 text-sm mt-1">Clear facial photos work best</p>
                </>
              )}
            </div>
          </section>

          <section className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-indigo-400">2.</span> Choose Style
            </h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {AVATAR_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style)}
                  className={`p-4 rounded-xl border transition-all text-left group
                    ${selectedStyle.id === style.id 
                      ? 'border-indigo-500 bg-indigo-500/10' 
                      : 'border-slate-700 bg-slate-800/50 hover:border-slate-500'}
                  `}
                >
                  <span className="text-2xl mb-2 block">{style.icon}</span>
                  <p className={`font-semibold text-sm ${selectedStyle.id === style.id ? 'text-indigo-300' : 'text-slate-200'}`}>
                    {style.name}
                  </p>
                  <p className="text-[10px] text-slate-500 leading-tight mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {style.description}
                  </p>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-indigo-400">3.</span> Extra Details (Optional)
            </h2>
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g. wearing sunglasses, wearing a red hat, smiling, etc."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
              rows={3}
            />
          </section>

          <div className="pt-4">
            <Button 
              className="w-full h-14 text-lg" 
              onClick={handleGenerate}
              isLoading={status === AppStatus.GENERATING}
              disabled={!sourceImage}
            >
              Generate My Avatar
            </Button>
            {error && <p className="mt-4 text-rose-400 text-sm text-center">{error}</p>}
          </div>
        </div>

        {/* Right Side: Result Area */}
        <div className="sticky top-24">
          <div className="bg-slate-800/30 rounded-3xl border border-slate-700/50 p-8 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-20">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[120px]"></div>
            </div>

            {status === AppStatus.GENERATING ? (
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 mb-6 relative">
                  <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-t-indigo-500 rounded-full animate-spin"></div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Creating Magic...</h3>
                <p className="text-slate-400 max-w-xs">
                  Gemini is carefully crafting your {selectedStyle.name} avatar based on your photo.
                </p>
              </div>
            ) : generatedImage ? (
              <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
                <div className="relative group mb-8">
                  <img 
                    src={generatedImage} 
                    alt="Generated Avatar" 
                    className="w-72 h-72 sm:w-80 sm:h-80 object-cover rounded-3xl shadow-2xl border-4 border-white/10"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-end justify-center p-6">
                    <p className="text-white text-sm font-medium">Style: {selectedStyle.name}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button variant="primary" onClick={handleDownload}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Save Avatar
                  </Button>
                  <Button variant="secondary" onClick={() => setGeneratedImage(null)}>
                    Try Another Style
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                  🎨
                </div>
                <h3 className="text-xl font-bold text-slate-300 mb-2">Ready to Create</h3>
                <p className="text-slate-500 max-w-xs mx-auto">
                  Upload a photo and select a style on the left to see your avatar appear here.
                </p>
              </div>
            )}
          </div>
          
          <div className="mt-8 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">Pro Tip</p>
              <p className="text-xs text-slate-400">Use a photo with good lighting and a simple background for the most detailed results.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
