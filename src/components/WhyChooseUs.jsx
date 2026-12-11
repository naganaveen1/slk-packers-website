import React from 'react';
import { ShieldCheck, Package, Truck, Headphones, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { WHY_CHOOSE_BENEFITS } from '../data/businessInfo';

const BENEFIT_ICONS = {
  'careful-handling': ShieldCheck,
  'organized-packing': Package,
  'reliable-transportation': Truck,
  'customer-support': Headphones,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-[#F8FAFE] pt-16 sm:pt-20">
      <div className="slk-container pb-14 sm:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Asymmetric Feature Image with Curved Right Red Edge matching 04-why-choose-us.png */}
          <div className="lg:col-span-5">
            <div className="relative pr-3 pb-1.5 sm:pr-4 sm:pb-2">
              <div
                className="pointer-events-none absolute top-2 right-0 bottom-0 left-12 rounded-[28px] bg-[#E51E26]"
                aria-hidden="true"
              />
              <div className="relative z-10 rounded-[24px] overflow-hidden bg-white shadow-[0_14px_38px_rgba(7,29,73,0.12)] aspect-[4/3] sm:aspect-[4/3.6]">
                <img
                  src="/images/service-loading.jpg"
                  alt="Movers carefully loading packed boxes into moving truck"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Heading + 2x2 Benefit Cards */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="WHY CHOOSE SLK"
              title="Moving Made Easier, Every Step of the Way"
              subtitle="We put your belongings and convenience first."
              align="left"
            />

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {WHY_CHOOSE_BENEFITS.map((benefit) => {
                const IconComponent = BENEFIT_ICONS[benefit.id] || ShieldCheck;
                return (
                  <div
                    key={benefit.id}
                    className="bg-white rounded-2xl p-5 shadow-[0_6px_24px_rgba(7,29,73,0.06)] border border-slate-100 flex items-start gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(7,29,73,0.1)]"
                  >
                    <div className="flex flex-col items-center shrink-0 pt-0.5">
                      <IconComponent className="w-8 h-8 text-[#071D49] stroke-[2]" />
                      <span className="w-8 h-[2.5px] rounded-full bg-[#E51E26] mt-2.5" />
                    </div>

                    <div>
                      <h3 className="text-base sm:text-[17px] font-extrabold text-[#071D49] leading-snug">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#34415B] leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Red Contact CTA Strip */}
      <div className="bg-[#E51E26] text-white border-b-4 border-[#071D49]">
        <div className="slk-container py-6 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
            <div className="w-12 h-12 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block w-px h-10 bg-white/35" aria-hidden="true" />
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                Need Help? Get in Touch Today!
              </h3>
              <p className="text-sm text-white/90 mt-0.5">
                Let us make your move simple and stress-free.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EFF4FC] text-[#E51E26] font-extrabold text-sm sm:text-base px-7 py-3 rounded-full shadow-md transition-all duration-200 hover:-translate-y-0.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
