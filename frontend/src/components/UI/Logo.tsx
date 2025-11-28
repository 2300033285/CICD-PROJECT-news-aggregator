import React from 'react';
import { Zap } from 'lucide-react';

interface LogoProps {
  size?: 'small' | 'default' | 'large';
  showTagline?: boolean;
  variant?: 'horizontal' | 'stacked';
  textColor?: 'dark' | 'light';
}

const Logo: React.FC<LogoProps> = ({ 
  size = 'default', 
  showTagline = false, 
  variant = 'horizontal', 
  textColor = 'dark' 
}) => {
  const sizeClasses = {
    small: 'h-5 w-5',
    default: 'h-6 w-6',
    large: 'h-8 w-8',
  };

  const textSizeClasses = {
    small: 'text-lg',
    default: 'text-xl',
    large: 'text-2xl',
  };

  const taglineSizeClasses = {
    small: 'text-xs',
    default: 'text-sm',
    large: 'text-base',
  };

  const textColorClass = textColor === 'dark' ? 'text-slate-900' : 'text-white';
  const taglineColorClass = textColor === 'dark' ? 'text-slate-600' : 'text-slate-300';

  if (variant === 'stacked') {
    return (
      <div className="flex flex-col items-center space-y-1">
        <div className="flex items-center space-x-2">
          <Zap className={`${sizeClasses[size]} text-orange-500 fill-orange-500`} />
        </div>
        <div className="text-center">
          <h1 className={`font-bold ${textSizeClasses[size]} ${textColorClass} tracking-tight`}>
            Nova<span className="text-orange-500">Feed</span>
          </h1>
          {showTagline && (
            <p className={`${taglineSizeClasses[size]} ${taglineColorClass} mt-1 font-medium`}>
              News that Sparks Insight
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center space-x-2">
        <Zap className={`${sizeClasses[size]} text-orange-500 fill-orange-500`} />
        <h1 className={`font-bold ${textSizeClasses[size]} ${textColorClass} tracking-tight`}>
          Nova<span className="text-orange-500">Feed</span>
        </h1>
      </div>
      {showTagline && (
        <p className={`${taglineSizeClasses[size]} ${taglineColorClass} font-medium ml-8`}>
          News that Sparks Insight
        </p>
      )}
    </div>
  );
};

export default Logo;