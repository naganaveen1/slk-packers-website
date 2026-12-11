import React from 'react';
import { Package, ClipboardList, Truck, Home, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SERVICES_LIST, BUSINESS_INFO } from '../data/businessInfo';

const SERVICE_ICONS = {
  packing: Package,
  loading: ClipboardList,
  transportation: Truck,
  unloading: Home,
};

export default function Services() {
  return (
    <section id="services" className="py-14 sm:py-18 lg:py-20 bg-[#F6F9FE] relative overflow-hidden">
      {/* Subtle geometric background accent */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#E6EEFB] to-transparent opacity-70 rounded-bl-full"
        aria-hidden="true"
      />

      <div className="slk-container relative z-10">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Complete Moving Solutions Under One Roof"
          subtitle="Professional support for your relocation needs."
        />

        {/* 4 Service Cards Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((service) => {
            const IconComponent = SERVICE_ICONS[service.id] || Package;
            return (
              <article
                key={service.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_28px_rgba(7,29,73,0.06)] border border-slate-100 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(7,29,73,0.12)]"
              >
                {/* Card Top Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Floating Circular Icon Badge */}
                <div className="relative z-10 -mt-7 mx-auto w-14 h-14 rounded-full bg-white shadow-[0_6px_18px_rgba(7,29,73,0.12)] border border-slate-100 flex items-center justify-center text-[#071D49] group-hover:text-[#E51E26] transition-colors">
                  <IconComponent className="w-6 h-6 stroke-[2]" />
                </div>

                {/* Card Content */}
                <div className="px-6 pt-3 pb-6 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#071D49] tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#34415B] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Centered Red Accent Pill */}
                  <div className="w-12 h-[3px] rounded-full bg-[#E51E26] mx-auto mt-5" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Wide Feature Banner Panel */}
        <div className="mt-9 sm:mt-11 rounded-2xl overflow-hidden bg-white shadow-[0_12px_36px_rgba(7,29,73,0.09)] border border-slate-100 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Moving Team Image with angled edge */}
          <div className="lg:col-span-6 relative h-[230px] sm:h-[260px] lg:h-[280px] overflow-hidden">
            <img
              src="/images/team-wrapping-sofa.jpg"
              alt="Movers carefully wrapping household sofa in protective stretch film"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            {/* Angled Red Diagonal Border on Desktop */}
            <div
              className="hidden lg:block absolute top-0 right-0 bottom-0 w-10 pointer-events-none"
              aria-hidden="true"
            >
              <svg viewBox="0 0 40 300" preserveAspectRatio="none" className="w-full h-full">
                <polygon points="32,0 40,0 8,300 0,300" fill="#E51E26" />
                <polygon points="40,0 40,300 8,300" fill="#F8FAFD" />
              </svg>
            </div>
          </div>

          {/* Right Brand Callout */}
          <div className="lg:col-span-6 relative p-6 pb-12 sm:p-8 lg:px-10 lg:py-7 bg-gradient-to-br from-[#F8FAFD] to-[#EFF4FC] flex flex-col justify-center overflow-hidden">
            {/* Subtle House Silhouette */}
            <div
              className="pointer-events-none absolute right-6 top-6 opacity-[0.06] text-[#071D49]"
              aria-hidden="true"
            >
              <Home className="w-36 h-36" />
            </div>

            {/* Bottom-right Navy & Red Ribbon */}
            <div
              className="pointer-events-none absolute bottom-0 right-0 w-36 h-10 sm:w-52 sm:h-14"
              aria-hidden="true"
            >
              <svg viewBox="0 0 220 60" className="w-full h-full" preserveAspectRatio="none">
                <path d="M0 60 Q120 50 220 0 L220 16 Q130 56 32 60 Z" fill="#E51E26" />
                <path d="M32 60 Q130 56 220 16 L220 60 Z" fill="#071D49" />
              </svg>
            </div>

            <div className="relative z-10 max-w-lg">
              <span className="inline-block bg-[#071D49] text-white text-xs font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full">
                {BUSINESS_INFO.name.toUpperCase()}
              </span>

              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#071D49] leading-tight">
                Your Trusted Moving Partner
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#34415B] leading-relaxed">
                Whether it&apos;s your home, office or valuable goods, we handle packing, loading,
                transportation and unloading with utmost care and professionalism.
              </p>

              <div className="mt-6">
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E51E26] hover:bg-[#C8161E] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-[0_8px_20px_rgba(229,30,38,0.28)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49]"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
