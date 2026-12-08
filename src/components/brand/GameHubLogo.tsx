import React from 'react';

export type LogoVariant = 'horizontal' | 'stacked' | 'icon' | 'light' | 'mono';

interface GameHubLogoProps {
  variant?: LogoVariant;
  className?: string;
  showTagline?: boolean;
}

export function GameHubShieldMark({
  variant = 'horizontal',
  size = 36,
}: {
  variant?: LogoVariant;
  size?: number;
}) {
  const isMono = variant === 'mono';
  const isLight = variant === 'light';

  const leftFill = isMono ? 'currentColor' : '#20372A';
  const rightFill = isMono ? 'currentColor' : '#172A20';
  const strokeColor = isMono ? 'currentColor' : '#2DAE6D';
  const parentFill = isMono ? '#111C16' : '#E7BD70';
  const childFill = isMono ? '#111C16' : isLight ? '#F4F8F5' : '#E9F1EB';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16 2L28 6.5V15.2C28 22.4 22.9 28.1 16 30C9.1 28.1 4 22.4 4 15.2V6.5L16 2Z"
        fill={leftFill}
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {!isMono && (
        <path
          d="M16 3.5V28.3C22 26.6 26.5 21.6 26.5 15.2V7.5L16 3.5Z"
          fill={rightFill}
        />
      )}
      <circle cx="16" cy="11.2" r="2.5" fill={parentFill} />
      <path
        d="M11.8 18.2C11.8 16.1 13.7 14.6 16 14.6C18.3 14.6 20.2 16.1 20.2 18.2V19H11.8V18.2Z"
        fill={parentFill}
      />
      <circle cx="10.8" cy="16.4" r="1.9" fill={childFill} />
      <path
        d="M7.9 21.8C7.9 20.2 9.2 19.1 10.8 19.1C12.4 19.1 13.7 20.2 13.7 21.8V22.5H7.9V21.8Z"
        fill={childFill}
      />
      <circle cx="21.2" cy="16.4" r="1.9" fill={childFill} />
      <path
        d="M18.3 21.8C18.3 20.2 19.6 19.1 21.2 19.1C22.8 19.1 24.1 20.2 24.1 21.8V22.5H18.3V21.8Z"
        fill={childFill}
      />
    </svg>
  );
}

export const GameHubLogo: React.FC<GameHubLogoProps> = ({
  variant = 'horizontal',
  className = '',
  showTagline = false,
}) => {
  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <GameHubShieldMark variant="icon" size={36} />
      </span>
    );
  }

  const textColor = variant === 'light' ? 'text-[#101A14]' : 'text-[#F4F8F5]';
  const accentColor =
    variant === 'mono'
      ? 'text-current'
      : variant === 'light'
        ? 'text-[#1A7A49]'
        : 'text-[#2DAE6D]';

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-2 ${className}`}>
        <GameHubShieldMark variant={variant} size={44} />
        <span className={`text-xl font-bold tracking-tight whitespace-nowrap ${textColor}`}>
          Game<span className={accentColor}>Hub</span>
        </span>
        {showTagline && (
          <span className="text-xs text-[#C5D6CB] whitespace-nowrap">
            Their world. Your peace of mind.
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <GameHubShieldMark variant={variant} size={34} />
      <span className="flex flex-col">
        <span className={`text-xl font-bold tracking-tight leading-none whitespace-nowrap ${textColor}`}>
          Game<span className={accentColor}>Hub</span>
        </span>
        {showTagline && (
          <span className="text-xs text-[#C5D6CB] mt-1 whitespace-nowrap">
            Their world. Your peace of mind.
          </span>
        )}
      </span>
    </span>
  );
};
