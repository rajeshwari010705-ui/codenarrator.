
import React from 'react';
import { CodeAnalysis, Language } from '../types';

interface DashboardProps {
  analysis: CodeAnalysis;
  language: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ analysis, language }) => {
  const getDifficultyStyles = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Medium': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Hard': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Quick Overview Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass p-6 rounded-[2rem] flex flex-col justify-between group hover:border-indigo-200 transition-all">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">The Essence</span>
          <p className="mt-3 text-slate-700 font-bold text-lg leading-tight">"{analysis.summary}"</p>
        </div>
        <div className="flex gap-4">
          <div className={`flex-1 glass p-6 rounded-[2rem] flex flex-col justify-between border ${getDifficultyStyles(analysis.difficulty)}`}>
            <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-60">Difficulty</span>
            <span className="mt-3 text-xl font-black">{analysis.difficulty}</span>
          </div>
          <div className="flex-1 glass p-6 rounded-[2rem] flex flex-col justify-between">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Logic Flow</span>
            <span className="mt-3 text-xl font-black text-indigo-500">{analysis.visualLogic.length} Stages</span>
          </div>
        </div>
      </div>

      {/* Main Narrative Card */}
      <section className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-[2.5rem] blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
        <div className="relative glass p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-100/30 overflow-hidden">
          <div className="absolute top-[-2rem] right-[-2rem] w-32 h-32 bg-indigo-50 rounded-full blur-3xl"></div>
          
          <h3 className="text-sm font-black text-indigo-600 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
            <div className="w-6 h-0.5 bg-indigo-600"></div>
            The Narrative
          </h3>

          <div className="prose prose-slate max-w-none">
            <p className="text-xl md:text-2xl text-slate-800 leading-relaxed font-medium whitespace-pre-line italic font-serif">
              {analysis.story}
            </p>
          </div>
        </div>
      </section>

      {/* Visual Logic Cards */}
      <div className="space-y-4">
        <h3 className="px-6 text-xs font-black text-slate-400 uppercase tracking-widest">Logic Visualization</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {analysis.visualLogic.map((item, idx) => (
            <div key={idx} className="glass p-5 rounded-3xl group hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-4 shadow-sm ${
                item.type === 'storage' ? 'bg-blue-50 text-blue-600' :
                item.type === 'decision' ? 'bg-amber-50 text-amber-600' :
                item.type === 'loop' ? 'bg-purple-50 text-purple-600' : 'bg-emerald-50 text-emerald-600'
              }`}>
                {item.type === 'storage' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>}
                {item.type === 'decision' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>}
                {item.type === 'loop' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>}
                {item.type === 'output' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>}
              </div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.type}</h4>
              <p className="mt-1 text-sm text-slate-700 font-bold leading-snug">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Structured Analysis Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Failure Scenarios */}
        <div className="glass p-8 rounded-[2.5rem] bg-rose-50/20">
          <h4 className="flex items-center gap-2 text-rose-600 font-black uppercase text-xs tracking-widest mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            What if it fails?
          </h4>
          <p className="text-slate-700 text-sm leading-relaxed font-medium">
            {analysis.failureAnalysis}
          </p>
        </div>

        {/* Alternative Reality */}
        <div className="glass p-8 rounded-[2.5rem] bg-indigo-50/20">
          <h4 className="flex items-center gap-2 text-indigo-600 font-black uppercase text-xs tracking-widest mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Alternative Logic
          </h4>
          <p className="text-slate-700 text-sm leading-relaxed font-medium">
            {analysis.whatIf}
          </p>
        </div>
      </div>

      {/* Code Breakdown Table */}
      <div className="glass rounded-[2.5rem] overflow-hidden border border-slate-200">
        <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Execution Timeline</h3>
          <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[9px] font-black text-indigo-600 uppercase">Step-by-Step</span>
        </div>
        <div className="divide-y divide-slate-100">
          {analysis.lineByLine.map((item, idx) => (
            <div key={idx} className="group hover:bg-white transition-all flex flex-col md:flex-row">
              <div className="w-12 md:w-16 bg-slate-50/30 p-4 flex items-center justify-center font-black text-slate-300 text-xs border-r border-slate-100 group-hover:text-indigo-400">
                {String(item.line).padStart(2, '0')}
              </div>
              <div className="flex-1 md:flex-[0.4] p-4 bg-indigo-50/10 font-mono text-sm text-indigo-700 whitespace-pre">
                {item.code}
              </div>
              <div className="flex-1 p-4 text-sm text-slate-600 font-medium italic flex items-center group-hover:text-slate-900 transition-colors">
                {item.explanation}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
