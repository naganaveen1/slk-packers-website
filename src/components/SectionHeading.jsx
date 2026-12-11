import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  titleColor = 'navy',
  eyebrowLines = true,
  titleLines = false,
  className = '',
}) {
  const isCenter = align === 'center';
  const headingColorClass = titleColor === 'red' ? 'text-[#E51E26]' : 'text-[#071D49]';

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-4xl' : 'text-left'} ${className}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-2 sm:gap-3 mb-2 ${
            isCenter ? 'justify-center' : 'justify-start'
          }`}
        >
          {eyebrowLines && (
            <span className="h-[2px] w-6 min-[375px]:w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#E51E26] rounded-full shrink-0" />
          )}
          <span className="text-[11px] min-[375px]:text-xs sm:text-sm font-extrabold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#E51E26]">
            {eyebrow}
          </span>
          {eyebrowLines && (
            <span className="h-[2px] w-6 min-[375px]:w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#E51E26] rounded-full shrink-0" />
          )}
        </div>
      )}

      {titleLines && isCenter ? (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <span className="hidden sm:block h-[2px] w-16 md:w-28 bg-gradient-to-r from-transparent to-[#E51E26] rounded-full" />
          <h2
            className={`text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold leading-tight tracking-tight ${headingColorClass}`}
          >
            {title}
          </h2>
          <span className="hidden sm:block h-[2px] w-16 md:w-28 bg-gradient-to-l from-transparent to-[#E51E26] rounded-full" />
        </div>
      ) : (
        <h2
          className={`text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold leading-tight tracking-tight ${headingColorClass}`}
        >
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="mt-2 text-sm sm:text-base lg:text-[17px] text-[#34415B] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
