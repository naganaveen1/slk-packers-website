import React from 'react';
import { Phone, MessageCircle, Package, Truck, Home, ClipboardList } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_LIST, buildWhatsAppUrl } from '../data/businessInfo';

const HERO_SERVICE_ICONS = {
  packing: Package,
  loading: ClipboardList,
  transportation: Truck,
  unloading: Home,
};

export default function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-b from-[#F2F6FC] to-[#F6F9FE] pb-10 sm:pb-12">
      {/* Main Hero Banner */}
      <div className="relative overflow-hidden bg-white">
        {/* Top-left & bottom-right geometric brand corner ribbons matching 01-homepage.png */}
        <div
          className="pointer-events-none absolute top-0 left-0 w-14 h-14 sm:w-28 sm:h-28 lg:w-32 lg:h-32 z-20"
          aria-hidden="true"
        >
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <polygon points="0,0 74,0 0,74" fill="#071D49" />
            <polygon points="74,0 102,0 0,102 0,74" fill="#E51E26" />
          </svg>
        </div>

        <div
          className="pointer-events-none hidden md:block absolute bottom-0 right-0 w-40 h-24 z-20"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 100" className="w-full h-full">
            <polygon points="40,100 160,10 160,40 74,100" fill="#E51E26" />
            <polygon points="74,100 160,40 160,100" fill="#071D49" />
          </svg>
        </div>

        {/* Desktop Background Truck Visual — shifted right so SLK logo on truck box stays crisp */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[64%] z-0" aria-hidden="true">
          <img
            src="/images/hero-truck.jpg"
            alt=""
            className="w-full h-full object-cover object-[78%_48%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(94deg, #FFFFFF 0%, rgba(255,255,255,0.92) 14%, rgba(255,255,255,0.45) 30%, rgba(255,255,255,0) 46%)',
            }}
          />
        </div>

        <div className="slk-container relative z-10 pt-11 pb-12 sm:pt-18 sm:pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-6 items-center">
            {/* Left Text Column */}
            <div className="lg:col-span-6 max-w-xl">
              <h1 className="text-[1.75rem] min-[375px]:text-[2rem] sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#071D49] leading-[1.14] tracking-tight">
                Safe &amp; Reliable Relocation Services
              </h1>

              <div className="mt-2.5 sm:mt-3 inline-block">
                <p className="text-lg min-[375px]:text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold text-[#E51E26] leading-snug">
                  Moving Made Easy with SLK
                </p>
                <div className="h-[3px] w-44 sm:w-72 mt-1.5 rounded-full bg-gradient-to-r from-[#E51E26] via-[#E51E26]/70 to-transparent" />
              </div>

              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] text-[#34415B] leading-relaxed max-w-md">
                We make your move easy, secure and stress-free with our professional packing and
                moving services.
              </p>

              {/* Hero CTA Buttons */}
              <div className="mt-6 sm:mt-7 grid grid-cols-1 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#E51E26] hover:bg-[#C8161E] text-white font-bold text-sm sm:text-base px-5 sm:px-7 py-3.5 rounded-full shadow-[0_8px_22px_rgba(229,30,38,0.34)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0" />
                  <span>Call: {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello SLK Packers and Movers, I would like to enquire about relocation services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#229F4A] hover:bg-[#1B843D] text-white font-bold text-sm sm:text-base px-5 sm:px-7 py-3.5 rounded-full shadow-[0_8px_22px_rgba(34,159,74,0.3)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Mobile / Tablet Dedicated Truck Image */}
            <div className="lg:hidden">
              <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(7,29,73,0.14)] border border-slate-200 aspect-[16/10]">
                <img
                  src="/images/hero-truck.jpg"
                  alt="SLK Packers and Movers white moving truck on city highway"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal 4-Service Highlight Strip matching 01-homepage.png */}
      <div className="slk-container relative z-20 -mt-5 sm:-mt-8 lg:-mt-9">
        <div className="bg-white rounded-2xl shadow-[0_10px_35px_rgba(7,29,73,0.08)] border border-slate-200/80 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {SERVICES_LIST.map((service) => {
              const IconComponent = HERO_SERVICE_ICONS[service.id] || Package;
              return (
                <a
                  key={service.id}
                  href="#services"
                  className="group flex flex-col min-[390px]:flex-row items-center justify-center gap-2 min-[390px]:gap-3 px-3 py-4 sm:px-4 sm:py-6 hover:bg-[#EFF4FC]/60 transition-colors duration-200 text-center min-[390px]:text-left border-b border-slate-200 [&:nth-child(odd)]:border-r [&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
                >
                  <IconComponent className="w-7 h-7 sm:w-9 sm:h-9 text-[#071D49] stroke-[2] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span className="text-[14px] min-[375px]:text-[15px] sm:text-[19px] font-extrabold text-[#071D49] tracking-tight">
                    {service.title}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
