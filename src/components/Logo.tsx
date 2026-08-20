import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showText?: boolean;
  textColor?: string;
  className?: string;
}

/**
 * Exact Mobilo RDC App Icon matching IMG_2584.PNG
 */
export const MobiloIconMark: React.FC<{ sizeClass?: string; className?: string }> = ({
  sizeClass = 'w-9 h-9',
  className = '',
}) => {
  return (
    <div
      className={`${sizeClass} rounded-[22%] shadow-md shadow-[#16A34A]/25 flex items-center justify-center shrink-0 overflow-hidden relative ${className}`}
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        <defs>
          {/* Main Icon Background Gradient */}
          <linearGradient id="mobiloBgGrad" x1="200" y1="0" x2="200" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="50%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>

          {/* Radial Top Glow for authentic iOS icon depth */}
          <radialGradient id="mobiloGlow" cx="200" cy="80" r="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#15803D" stopOpacity="0" />
          </radialGradient>

          {/* Subtle Horizontal Hatch Pattern for the organic texture */}
          <pattern id="hatchTexture" width="400" height="7" patternUnits="userSpaceOnUse">
            <line x1="0" y1="2" x2="400" y2="2" stroke="black" strokeWidth="1.4" opacity="0.15" />
            <line x1="0" y1="5.5" x2="400" y2="5.5" stroke="black" strokeWidth="0.8" opacity="0.1" />
          </pattern>

          {/* Mask for Left Stroke Texture */}
          <mask id="leftStrokeMask">
            <path
              d="M 196 122 C 146 128 126 182 126 276"
              stroke="white"
              strokeWidth="36"
              strokeLinecap="round"
            />
          </mask>

          {/* Mask for Right Stroke Texture */}
          <mask id="rightStrokeMask">
            <path
              d="M 270 128 C 270 220 252 274 204 282"
              stroke="white"
              strokeWidth="36"
              strokeLinecap="round"
            />
          </mask>
        </defs>

        {/* Squircle App Icon Background */}
        <rect width="400" height="400" rx="90" fill="url(#mobiloBgGrad)" />
        <rect width="400" height="400" rx="90" fill="url(#mobiloGlow)" />

        {/* --- LEFT STROKE (Pure White with subtle texture) --- */}
        <g>
          {/* Base stroke */}
          <path
            d="M 196 122 C 146 128 126 182 126 276"
            stroke="#FFFFFF"
            strokeWidth="36"
            strokeLinecap="round"
          />
          {/* Textured overlay */}
          <rect
            x="90"
            y="90"
            width="220"
            height="220"
            fill="url(#hatchTexture)"
            mask="url(#leftStrokeMask)"
          />
        </g>

        {/* --- RIGHT STROKE (Light Mint Green with subtle texture) --- */}
        <g>
          {/* Base stroke */}
          <path
            d="M 270 128 C 270 220 252 274 204 282"
            stroke="#A7F3D0"
            strokeWidth="36"
            strokeLinecap="round"
          />
          {/* Textured overlay */}
          <rect
            x="180"
            y="90"
            width="220"
            height="220"
            fill="url(#hatchTexture)"
            mask="url(#rightStrokeMask)"
          />
        </g>
      </svg>
    </div>
  );
};

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  textColor = '#0F172A',
  className = '',
}) => {
  const sizeMap = {
    sm: { icon: 'w-7 h-7', text: 'text-lg', sub: 'text-[9px]' },
    md: { icon: 'w-9 h-9', text: 'text-xl', sub: 'text-[10px]' },
    lg: { icon: 'w-12 h-12', text: 'text-2xl', sub: 'text-xs' },
    xl: { icon: 'w-16 h-16', text: 'text-3xl', sub: 'text-sm' },
    '2xl': { icon: 'w-20 h-20', text: 'text-4xl', sub: 'text-base' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Exact Mobilo App Icon */}
      <MobiloIconMark sizeClass={currentSize.icon} />

      {showText && (
        <div className="flex flex-col text-left">
          <span
            className={`font-['Archivo_Narrow'] ${currentSize.text} font-black tracking-tight leading-none`}
            style={{ color: textColor }}
          >
            Mobilo RDC
          </span>
          <span className={`${currentSize.sub} text-[#64748B] font-semibold hidden sm:inline-block`}>
            Location d'équipements & BTP
          </span>
        </div>
      )}
    </div>
  );
};
