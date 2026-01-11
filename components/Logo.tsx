
import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex flex-col items-start leading-none group cursor-pointer">
      <div className="relative overflow-hidden">
        <span className="text-2xl md:text-3xl font-black tracking-tighter text-white group-hover:text-[#ff003c] transition-colors duration-500 flex items-center gap-1 italic">
          TAS<span className="text-[#ff003c] group-hover:text-white transition-colors duration-500">GLOBAL</span>
        </span>
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ff003c] transform -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
      </div>
      <span className="text-[9px] md:text-[10px] tracking-[0.4em] font-black text-gray-500 uppercase mt-1 transition-all group-hover:tracking-[0.5em] group-hover:text-gray-300">
        AI-DRIVEN GROWTH
      </span>
    </div>
  );
};

export default Logo;
