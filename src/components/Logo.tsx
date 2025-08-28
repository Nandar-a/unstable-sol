import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
    xl: 'text-6xl'
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className={`${sizeClasses[size]} rounded-full bg-yellow-400 flex items-center justify-center shadow-lg`}>
        <span className={`${textSizeClasses[size]} font-black text-black tracking-tight`}>
          UST
        </span>
      </div>
      <div className="text-center">
        <span className="text-xl md:text-2xl font-black text-white tracking-tight">
          unstable SOL
        </span>
      </div>
    </div>
  );
};

export default Logo;
