
import React from 'react';
import { AppState, Style, Role, Language } from '../types';

interface SidebarProps {
  config: AppState;
  onChange: (updates: Partial<AppState>) => void;
  onAnalyze: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ config, onChange, onAnalyze }) => {
  return (
    <div className="flex flex-col gap-6 no-print">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Language Selection */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Language</label>
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            {Object.values(Language).map((lang) => (
              <button
                key={lang}
                onClick={() => onChange({ language: lang })}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  config.language === lang 
                    ? 'bg-white text-indigo-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Perspective Select */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Narrative Persona</label>
          <select
            value={config.role}
            onChange={(e) => onChange({ role: e.target.value as Role })}
            className="w-full bg-slate-100 border-none rounded-2xl py-2.5 px-4 text-xs font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer appearance-none"
          >
            {Object.values(Role).map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Style Chips */}
      <div className="space-y-3">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Story Mode</label>
        <div className="flex flex-wrap gap-2">
          {Object.values(Style).map((style) => (
            <button
              key={style}
              onClick={() => onChange({ style })}
              className={`px-4 py-2 text-xs font-bold rounded-full border transition-all ${
                config.style === style 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={onAnalyze}
          disabled={config.isAnalyzing || !config.code.trim()}
          className="w-full relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className="relative w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-black transition-all disabled:opacity-50 flex items-center justify-center gap-3">
            {config.isAnalyzing ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <span className="text-sm uppercase tracking-widest">Compose Story</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </>
            )}
          </div>
        </button>
      </div>

      {/* Trust Badge */}
      <div className="mt-2 p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
        <div className="w-10 h-10 bg-white rounded-xl border border-slate-100 flex items-center justify-center shadow-sm shrink-0">
          <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div>
          <h4 className="text-[10px] font-black text-slate-800 uppercase">Privacy First</h4>
          <p className="text-[9px] text-slate-400 font-bold leading-tight">Your source code logic is interpreted deterministically in-browser.</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
