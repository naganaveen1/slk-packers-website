import React from 'react';
import { Phone, ClipboardCheck, Package, Truck, Home, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import WhatsAppBanner from './WhatsAppBanner';
import { PROCESS_STEPS } from '../data/businessInfo';

const STEP_ICONS = {
  '01': Phone,
  '02': ClipboardCheck,
  '03': Package,
  '04': Truck,
  '05': Home,
};

export default function Process() {
  return (
    <section
      id="process"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#EAF1FC] via-[#F7FAFF] to-white relative overflow-hidden"
    >
      {/* Atmospheric Blue-Tinted Truck & Skyline Backdrop matching 05-process.png */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/images/hero-truck.jpg"
          alt=""
          className="w-full h-full object-cover object-[85%_42%] opacity-25 saturate-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #EFF5FE 0%, rgba(239,245,254,0.82) 48%, rgba(239,245,254,0.38) 100%), linear-gradient(180deg, rgba(239,245,254,0.3) 0%, rgba(247,250,255,0.75) 75%, #F7FAFF 100%)',
          }}
        />
      </div>

      <div className="slk-container relative z-10">
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="Your Move, Made Simple"
          subtitle="A clear process from first call to delivery."
        />

        {/* Desktop Horizontal 5-Step Connected Timeline / Mobile Vertical Timeline */}
        <div className="mt-11 sm:mt-14 relative">
          <ol className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative">
            {PROCESS_STEPS.map((item, idx) => {
              const IconComponent = STEP_ICONS[item.step] || Package;
              const isLast = idx === PROCESS_STEPS.length - 1;

              return (
                <li
                  key={item.step}
                  className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-0 text-left md:text-center"
                >
                  {/* Mobile vertical connector line */}
                  {!isLast && (
                    <span
                      className="md:hidden absolute left-9 sm:left-11 top-18 sm:top-22 bottom-[-2rem] w-[2px] bg-[#CBD8EE]"
                      aria-hidden="true"
                    />
                  )}

                  {/* Desktop horizontal arrow connector to next step */}
                  {!isLast && (
                    <div
                      className="hidden md:flex items-center justify-center absolute top-12 left-[calc(50%+3.6rem)] right-[calc(-50%+3.6rem)] z-0 text-[#071D49]"
                      aria-hidden="true"
                    >
                      <div className="w-full h-[1.5px] bg-[#071D49]/65" />
                      <ArrowRight className="w-4 h-4 -ml-1.5 shrink-0 text-[#071D49]" />
                    </div>
                  )}

                  {/* Double-ring circular icon badge + red step number */}
                  <div className="relative z-10 shrink-0 md:mb-5">
                    <div className="w-18 h-18 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-full p-1 sm:p-1.5 border-2 border-[#E51E26]/80 bg-white shadow-[0_10px_28px_rgba(7,29,73,0.12)]">
                      <div className="w-full h-full rounded-full bg-[#071D49] flex items-center justify-center text-white">
                        <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 stroke-[1.8]" />
                      </div>
                    </div>

                    <span className="absolute -top-0.5 -left-0.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#E51E26] text-white text-[11px] sm:text-xs font-extrabold flex items-center justify-center border-2 border-white shadow-sm">
                      {item.step}
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div className="pt-1 md:pt-0 md:px-2">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#071D49] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#34415B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom WhatsApp Assistance Banner */}
        <WhatsAppBanner
          variant="solid-red"
          title="Need Assistance? Chat with us on WhatsApp!"
          subtitle="Get instant support for your moving needs."
          message="Hello SLK Packers and Movers, I would like to discuss my moving process and get an estimate."
        />
      </div>
    </section>
  );
}
