
import React, { useState, useCallback, useRef } from 'react';
import { 
  Difficulty, 
  Style, 
  Role, 
  Language, 
  AppState, 
  CodeAnalysis 
} from './types';
import { deterministicParse } from './services/parser';
import { getAnalysis, generateTTS, decodeAudioData } from './services/gemini';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import Dashboard from './components/Dashboard';
import AnimatedBackground from './components/AnimatedBackground';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    code: 'score = 85\nif score >= 90:\n    print("Grade A")\nelif score >= 80:\n    print("Grade B")\nelse:\n    print("Keep studying!")',
    style: Style.KIDS,
    role: Role.TEACHER,
    language: Language.ENGLISH,
    analysis: null,
    isAnalyzing: false,
    error: null
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const handleAnalyze = async () => {
    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));
    try {
      const metadata = deterministicParse(state.code);
      const result = await getAnalysis(
        state.code, 
        metadata, 
        state.style, 
        state.role, 
        state.language
      );
      setState(prev => ({ ...prev, analysis: result, isAnalyzing: false }));
    } catch (err: any) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isAnalyzing: false, 
        error: "Failed to analyze code. Please check your connection or try again." 
      }));
    }
  };

  const handleSpeak = async () => {
    if (!state.analysis || isPlaying) return;
    setIsPlaying(true);
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const audioBufferData = await generateTTS(state.analysis.story);
      const audioBuffer = await decodeAudioData(audioBufferData, ctx);
      
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.onended = () => setIsPlaying(false);
      source.start();
    } catch (err) {
      console.error(err);
      setIsPlaying(false);
    }
  };

  const exportPDF = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center">
      <AnimatedBackground />
      
      {/* Top Header Navigation */}
      <header className="w-full max-w-7xl px-6 py-4 flex justify-between items-center no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">CodeNarrator</h1>
            <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Logic into Narrative</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleSpeak}
            disabled={!state.analysis || isPlaying}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-2xl transition-all glass ${
              isPlaying ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600 hover:scale-105'
            } disabled:opacity-40`}
          >
            {isPlaying ? (
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              </span>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
                Listen
              </>
            )}
          </button>
          <button 
            onClick={exportPDF}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-2xl hover:bg-slate-800 hover:scale-105 transition-all shadow-xl shadow-slate-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print PDF
          </button>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <div className="w-full max-w-7xl px-6 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        
        {/* Left Side: Editor & Configuration */}
        <div className="lg:col-span-5 space-y-6 no-print">
          <div className="glass rounded-[2rem] p-6 shadow-2xl shadow-slate-200/50">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center justify-between">
              <span>Code Studio</span>
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
            </h2>
            <Editor 
              value={state.code} 
              onChange={(code) => setState(prev => ({ ...prev, code }))} 
            />
            <div className="mt-6">
              <Sidebar 
                config={state} 
                onChange={(updates) => setState(prev => ({ ...prev, ...updates }))}
                onAnalyze={handleAnalyze}
              />
            </div>
          </div>
        </div>

        {/* Right Side: Analysis Dashboard */}
        <div className="lg:col-span-7 space-y-6">
          {state.isAnalyzing ? (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center space-y-6 bg-white/40 backdrop-blur-xl rounded-[2.5rem] border border-dashed border-indigo-200">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-bold text-slate-800">Reading the Lines...</h3>
                <p className="text-sm text-slate-500 mt-1">Our AI is translating logic into your story.</p>
              </div>
            </div>
          ) : state.error ? (
            <div className="p-8 bg-red-50 rounded-[2rem] border border-red-100 text-red-600 flex flex-col items-center gap-4 text-center">
              <div className="p-3 bg-red-100 rounded-2xl">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">Analysis Interrupted</h3>
                <p className="text-sm opacity-80 mt-1">{state.error}</p>
              </div>
              <button onClick={handleAnalyze} className="mt-2 px-6 py-2 bg-red-600 text-white font-bold rounded-xl text-sm hover:bg-red-700 transition-all">Retry Analysis</button>
            </div>
          ) : state.analysis ? (
            <Dashboard analysis={state.analysis} language={state.language} />
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 text-center bg-white/40 backdrop-blur-xl rounded-[2.5rem] border border-slate-200 border-dashed">
              <div className="p-6 bg-indigo-50 rounded-[2rem] mb-6">
                <svg className="w-12 h-12 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 2v6h6" />
                </svg>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-800">Your Story Starts Here</h3>
              <p className="text-slate-500 max-w-sm mt-3 leading-relaxed">
                Configure your preferred language and style, then hit analyze to transform your code into a narrative masterpiece.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
