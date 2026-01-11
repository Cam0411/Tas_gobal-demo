
import React from 'react';

interface ProblemCardProps {
  content: string;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ content }) => {
  return (
    <div className="bg-[#11131f] border border-white/5 p-8 rounded-[2rem] flex flex-col items-start gap-6 hover:border-[#ff003c]/40 transition-all duration-500 group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-red-600/10 transition-colors"></div>
      
      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center group-hover:bg-[#ff003c] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
      
      <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium group-hover:text-gray-100 transition-colors relative z-10">
        {content}
      </p>
      
      <div className="mt-auto pt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className="text-[#ff003c] text-[10px] font-black uppercase tracking-widest italic">Chúng tôi giải quyết điều này</span>
        <div className="flex-1 h-px bg-gradient-to-r from-[#ff003c]/40 to-transparent"></div>
      </div>
    </div>
  );
};

export default ProblemCard;
