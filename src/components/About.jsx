import React from 'react';
import { ShieldCheck, Package, Truck, Headphones, ArrowRight, Home } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ABOUT_FEATURES } from '../data/businessInfo';

const FEATURE_ICONS = {
  'safe-handling': ShieldCheck,
  'careful-packing': Package,
  'reliable-transportation': Truck,
  'customer-support': Headphones,
};

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white relative overflow-hidden">
      {/* Faint decorative house silhouette on far right */}
      <div
        className="pointer-events-none hidden lg:block absolute right-0 top-12 text-[#EFF4FC]"
        aria-hidden="true"
      >
        <Home className="w-64 h-64 opacity-80" />
      </div>

      <div className="slk-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Image with Organic Curved Red Edge Accent matching 03-about.png */}
          <div className="lg:col-span-6">
            <div className="relative pr-3 pb-1.5 sm:pr-4 sm:pb-2">
              {/* Top-left subtle red triangle corner accent */}
              <div
                className="pointer-events-none absolute -top-1 -left-1 w-24 h-16 z-0 rounded-tl-3xl overflow-hidden"
                aria-hidden="true"
              >
                <svg viewBox="0 0 100 70" className="w-full h-full">
                  <path d="M0 0 L80 0 Q20 12 0 60 Z" fill="#E51E26" />
                </svg>
              </div>
              {/* Right / bottom-right sweeping red crescent edge */}
              <div
                className="pointer-events-none absolute top-3 right-0 bottom-0 left-10 rounded-[28px] bg-[#E51E26]"
                aria-hidden="true"
              />
              <div className="relative z-10 rounded-[24px] overflow-hidden bg-white shadow-[0_14px_38px_rgba(7,29,73,0.12)] aspect-[4/2.9]">
                <img
                  src="/images/about-boxes-room.jpg"
                  alt="Neatly packed cardboard moving boxes and stretch-wrapped sofa inside a bright modern living room"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="ABOUT SLK PACKERS & MOVERS"
              title="Your Trusted Moving Partner"
              align="left"
            />

            <p className="mt-4 text-base sm:text-[17px] text-[#34415B] leading-relaxed">
              SLK Packers and Movers provides packing, loading, transportation and unloading support
              for household and office relocation. Our focus is on careful handling, organized
              packing and helping customers through their moving process.
            </p>

            <div className="mt-6 sm:mt-7">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E51E26] hover:bg-[#C8161E] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-[0_8px_22px_rgba(229,30,38,0.28)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Light Blue Feature Strip */}
        <div className="mt-10 sm:mt-14 bg-[#EFF4FC] rounded-2xl border border-[#DCE6F7] px-3 py-5 sm:px-8 sm:py-7 shadow-xs">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-5 lg:gap-0 lg:divide-x lg:divide-[#CBD8EE]">
            {ABOUT_FEATURES.map((item) => {
              const IconComponent = FEATURE_ICONS[item.id] || ShieldCheck;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center text-center px-1.5 sm:px-6"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#071D49] text-white shadow-xs flex items-center justify-center mb-2.5 sm:mb-3">
                    <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
                  </div>
                  <h3 className="text-[13px] min-[375px]:text-sm sm:text-base lg:text-[17px] font-extrabold text-[#071D49] leading-snug">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
