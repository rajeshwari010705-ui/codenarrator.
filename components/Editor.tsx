
import React from 'react';

interface EditorProps {
  value: string;
  onChange: (val: string) => void;
}

const Editor: React.FC<EditorProps> = ({ value, onChange }) => {
  return (
    <div className="relative flex bg-[#0f172a] rounded-[1.5rem] overflow-hidden shadow-2xl border border-white/5 group ring-1 ring-slate-800">
      <div className="w-10 bg-[#1e293b]/50 text-slate-500 py-6 flex flex-col items-center border-r border-white/5 select-none shrink-0">
        {value.split('\n').map((_, i) => (
          <span key={i} className="text-[10px] leading-7 h-7 font-mono opacity-50">{i + 1}</span>
        ))}
      </div>
      <div className="relative flex-1">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="w-full bg-transparent text-slate-200 p-6 leading-7 h-[300px] outline-none resize-none code-font text-sm md:text-base placeholder-slate-600 custom-scrollbar scroll-smooth"
          placeholder="# Type your logic here..."
        />
        <div className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-600 pointer-events-none group-hover:opacity-100 opacity-0 transition-opacity">
          PYTHON / JS / C / JAVA
        </div>
      </div>
    </div>
  );
};

export default Editor;
