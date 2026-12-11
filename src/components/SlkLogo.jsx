import React from 'react';

/**
 * Vector SVG brand mark for SLK Packers and Movers.
 * Supports "light" (white navbar) and "dark" (deep navy footer) variants.
 */
export default function SlkLogo({ variant = 'light', className = '' }) {
  const isDark = variant === 'dark';
  const primaryText = isDark ? '#FFFFFF' : '#071D49';
  const dividerColor = isDark ? 'rgba(255,255,255,0.45)' : '#071D49';
  const windowFill = isDark ? '#FFFFFF' : '#071D49';
  const lineFill = isDark ? 'rgba(255,255,255,0.45)' : '#071D49';

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="flex items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
        {/* Emblem + SLK Wordmark */}
        <div className="relative flex flex-col items-center">
          <svg
            viewBox="0 0 112 56"
            className="w-[66px] min-[375px]:w-[78px] sm:w-[96px] h-auto"
            aria-hidden="true"
          >
            {/* Red Roofline */}
            <path
              d="M16 19 L56 3 L92 18"
              fill="none"
              stroke="#E51E26"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 4-pane window under roof peak */}
            <g fill={windowFill}>
              <rect x="50" y="9.5" width="4" height="4" rx="0.4" />
              <rect x="55.6" y="9.5" width="4" height="4" rx="0.4" />
              <rect x="50" y="15" width="4" height="4" rx="0.4" />
              <rect x="55.6" y="15" width="4" height="4" rx="0.4" />
            </g>
            {/* Left Red Motion Arc */}
            <path
              d="M18 22 C6 30, 6 44, 22 48"
              fill="none"
              stroke="#E51E26"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Bold Italic SLK */}
            <text
              x="58"
              y="45"
              textAnchor="middle"
              fill={primaryText}
              fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
              fontWeight="800"
              fontStyle="italic"
              fontSize="27"
              letterSpacing="-1"
            >
              SLK
            </text>
            {/* Bottom Swoosh */}
            <path
              d="M24 49 C48 52, 78 51, 102 45"
              fill="none"
              stroke="#E51E26"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Vertical Divider */}
        <div
          className="w-[1.5px] h-8 min-[375px]:h-9 sm:h-11 rounded-full shrink-0"
          style={{ backgroundColor: dividerColor }}
        />

        {/* PACKERS AND MOVERS stacked */}
        <div className="flex flex-col leading-none">
          <span
            className="text-[9.5px] min-[375px]:text-[11px] sm:text-[13px] font-extrabold italic tracking-wide uppercase"
            style={{ color: primaryText }}
          >
            PACKERS AND
          </span>
          <span className="text-[16px] min-[375px]:text-[18.5px] sm:text-[23px] font-extrabold italic tracking-tight uppercase text-[#E51E26] mt-0.5">
            MOVERS
          </span>
        </div>
      </div>

      {/* Moving With Trust Tagline */}
      <div className="flex items-center gap-1.5 min-[375px]:gap-2 mt-0.5 pl-0.5 min-[375px]:pl-1">
        <span className="h-[1.25px] flex-1 max-w-[26px] min-[375px]:max-w-[34px] sm:max-w-[38px]" style={{ backgroundColor: lineFill }} />
        <span
          className="text-[9px] min-[375px]:text-[10px] sm:text-[11px] font-semibold italic tracking-wide whitespace-nowrap"
          style={{ color: primaryText }}
        >
          Moving With Trust
        </span>
        <span className="h-[1.25px] flex-1 max-w-[26px] min-[375px]:max-w-[34px] sm:max-w-[38px]" style={{ backgroundColor: lineFill }} />
      </div>
    </div>
  );
}
