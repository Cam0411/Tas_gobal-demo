
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  animated?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  animated = false
}) => {
  const baseStyles = "px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-[#ff003c] text-white hover:bg-[#e60036] shadow-lg shadow-[#ff003c]/20",
    secondary: "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
    outline: "border-2 border-[#ff003c] text-[#ff003c] hover:bg-[#ff003c] hover:text-white"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className} ${animated ? 'animate-pulse-red' : ''}`}
    >
      {children}
    </button>
  );
};

export default Button;
