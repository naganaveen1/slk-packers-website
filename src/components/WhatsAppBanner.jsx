import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/businessInfo';

/**
 * Reusable WhatsApp CTA strip used at the bottom of Process, Gallery, and Contact sections.
 */
export default function WhatsAppBanner({
  variant = 'solid-red',
  title = 'Need Assistance? Chat with us on WhatsApp!',
  subtitle = 'Get instant support for your moving needs.',
  message = 'Hello SLK Packers and Movers, I need assistance with my relocation.',
}) {
  const isGradient = variant === 'gradient';

  return (
    <div className="relative mt-12 sm:mt-14">
      <div
        className={`relative overflow-hidden rounded-2xl px-5 py-5 sm:px-9 sm:py-6 text-white shadow-[0_12px_32px_rgba(7,29,73,0.14)] flex flex-col md:flex-row items-center justify-between gap-5 ${
          isGradient
            ? 'bg-gradient-to-r from-[#E51E26] via-[#8F1634] to-[#071D49]'
            : 'bg-[#E51E26]'
        }`}
      >
        {/* Subtle corner geometric accent */}
        <div
          className="pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-white/5"
          aria-hidden="true"
        />

        <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5 relative z-10">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/80 flex items-center justify-center shrink-0 bg-white/10">
            <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </div>
          <div className="hidden sm:block w-px h-11 bg-white/35" aria-hidden="true" />
          <div>
            <h3 className="text-lg sm:text-xl font-bold leading-snug text-white">{title}</h3>
            <p className="text-sm text-white/90 mt-0.5">{subtitle}</p>
          </div>
        </div>

        <a
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EFF4FC] text-[#071D49] font-bold text-sm sm:text-base px-6 py-3 rounded-full shadow-md transition-all duration-200 hover:-translate-y-0.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="w-6 h-6 rounded-full bg-[#229F4A] text-white flex items-center justify-center">
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
          </span>
          <span>Chat Now</span>
          <ArrowRight className="w-4 h-4 text-[#071D49]" />
        </a>
      </div>
    </div>
  );
}
