import React from 'react';
import logoImg from '../assets/wealthroots-logo-final.jpeg';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
}

const Logo: React.FC<LogoProps> = ({ 
  className = "", 
  showText = false, 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-32',
    xl: 'h-48',
    hero: 'h-64'
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <img 
        src={logoImg} 
        alt="WealthRoots Logo" 
        className={`${sizeClasses[size]} w-auto object-contain`}
        style={{ 
          backgroundColor: 'transparent',
          background: 'transparent',
          border: 'none',
          boxShadow: 'none',
          outline: 'none'
        }}
      />
      {showText && (
        <span className="font-serif font-bold text-[#482E87] tracking-tighter text-2xl">
          WealthRoots
        </span>
      )}
    </div>
  );
};

export default Logo;
