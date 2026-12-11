import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, ChevronRight } from 'lucide-react';
import SlkLogo from './SlkLogo';
import { BUSINESS_INFO, NAV_ITEMS, SERVICES_LIST, buildWhatsAppUrl } from '../data/businessInfo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071D49] text-white relative overflow-hidden">
      {/* Top red hairline */}
      <div className="h-[3px] w-full bg-[#E51E26]" aria-hidden="true" />

      {/* Dedicated Top Scenic Banner Band (keeps truck cleanly ABOVE the 4 columns matching 08-footer.png) */}
      <div className="relative pt-10 pb-8 lg:pt-12 lg:pb-12">
        <div
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[56%] overflow-hidden"
          aria-hidden="true"
        >
          <img
            src="/images/hero-truck.jpg"
            alt=""
            className="w-full h-full object-cover object-[76%_44%] opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #071D49 0%, rgba(7,29,73,0.78) 22%, rgba(7,29,73,0.12) 55%, rgba(7,29,73,0.22) 100%), linear-gradient(180deg, rgba(7,29,73,0.25) 0%, rgba(7,29,73,0.08) 65%, #071D49 100%)',
            }}
          />
        </div>

        <div className="slk-container relative z-10">
          <SlkLogo variant="dark" />
        </div>
      </div>

      {/* 4-Column Footer Content on solid #071D49 for clean legibility */}
      <div className="slk-container relative z-10 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-6">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-3 lg:pr-4">
            <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-sm">
              Your trusted partner for safe, reliable and hassle-free relocation services. We
              handle your belongings with care and professionalism.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/95">
              <span className="w-2 h-2 rounded-full bg-[#E51E26]" />
              <span>Contact Person: {BUSINESS_INFO.contactPerson}</span>
            </div>
          </div>

          {/* Mobile 2-column compact row for Quick Links & Our Services; transparent on >= sm */}
          <div className="grid grid-cols-2 gap-6 sm:contents border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0">
            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 lg:border-l lg:border-white/15 lg:pl-6">
              <h3 className="text-base sm:text-lg font-extrabold text-white">Quick Links</h3>
              <span className="block w-10 h-[3px] bg-[#E51E26] rounded-full mt-2 mb-4" />
              <ul className="space-y-2.5 text-sm text-white/85">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-center gap-2 hover:text-white transition-colors group"
                    >
                      <ChevronRight className="w-4 h-4 text-[#E51E26] transition-transform group-hover:translate-x-0.5 shrink-0" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-6">
              <h3 className="text-base sm:text-lg font-extrabold text-white">Our Services</h3>
              <span className="block w-10 h-[3px] bg-[#E51E26] rounded-full mt-2 mb-4" />
              <ul className="space-y-2.5 text-sm text-white/85">
                {SERVICES_LIST.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors group"
                    >
                      <ChevronRight className="w-4 h-4 text-[#E51E26] transition-transform group-hover:translate-x-0.5 shrink-0" />
                      <span>{service.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact */}
          <div className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-6">
            <h3 className="text-lg font-extrabold text-white">Contact</h3>
            <span className="block w-10 h-[3px] bg-[#E51E26] rounded-full mt-2 mb-4" />
            <ul className="space-y-3.5 text-sm text-white/90">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-[#E51E26] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5 fill-current" />
                  </span>
                  <span className="font-semibold">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-[#E51E26] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  </span>
                  <span className="font-semibold">{BUSINESS_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-[#E51E26] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[12.5px] min-[375px]:text-[13px] sm:text-sm break-words">{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-[#E51E26] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <address className="not-italic leading-relaxed text-white/85">
                  {BUSINESS_INFO.addressShort}
                </address>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Red Horizontal Separator Line */}
      <div className="slk-container">
        <div className="h-[2px] w-full bg-[#E51E26]" aria-hidden="true" />
      </div>

      {/* Bottom Copyright Bar */}
      <div className="slk-container relative pt-5 pb-20 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-white/85">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-center sm:text-left">
          <span>{`© ${currentYear} ${BUSINESS_INFO.name}. All Rights Reserved.`}</span>
          <span className="hidden sm:inline text-white/35">|</span>
          <span className="italic font-semibold text-white">{BUSINESS_INFO.tagline}</span>
        </div>

        {/* Bottom-right decorative diagonal stripes matching 08-footer.png */}
        <div
          className="pointer-events-none hidden sm:flex items-center gap-2 pr-14"
          aria-hidden="true"
        >
          <span className="w-5 h-7 bg-[#12326E] -skew-x-[28deg]" />
          <span className="w-5 h-7 bg-[#E51E26] -skew-x-[28deg]" />
          <span className="w-8 h-7 bg-[#E51E26] -skew-x-[28deg]" />
        </div>
      </div>
    </footer>
  );
}
