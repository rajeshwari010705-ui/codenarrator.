
import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden no-print">
      {/* Dot Grid Layer */}
      <div className="absolute inset-0 dot-grid"></div>
      
      {/* Animated Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/30 rounded-full blur-[100px] animate-blob"></div>
      <div className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] bg-purple-200/30 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[30%] h-[30%] bg-blue-200/30 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
      
      {/* Subtle linear gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-gray-50/80"></div>
    </div>
  );
};

export default AnimatedBackground;
