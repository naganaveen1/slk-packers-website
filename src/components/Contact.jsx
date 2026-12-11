import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  User,
  Navigation,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import WhatsAppBanner from './WhatsAppBanner';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessInfo';

const INITIAL_FORM = {
  name: '',
  phone: '',
  movingFrom: '',
  movingTo: '',
  message: '',
};

function validateIndianMobile(rawPhone) {
  const digits = rawPhone.replace(/[\s\-()]/g, '');
  const normalized = digits.replace(/^(?:\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(normalized);
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const validateField = (name, value) => {
    const trimmed = value.trim();
    if (name === 'name') {
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
    }
    if (name === 'phone') {
      if (!trimmed) return 'Please enter your mobile number.';
      if (!validateIndianMobile(trimmed)) {
        return 'Enter a valid 10-digit Indian mobile number (e.g., 9347227499).';
      }
    }
    if (name === 'movingFrom' && !trimmed) {
      return 'Please enter the pickup location.';
    }
    if (name === 'movingTo' && !trimmed) {
      return 'Please enter the destination location.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField('name', formData.name),
      phone: validateField('phone', formData.phone),
      movingFrom: validateField('movingFrom', formData.movingFrom),
      movingTo: validateField('movingTo', formData.movingTo),
    };

    const hasErrors = Object.values(nextErrors).some(Boolean);
    setErrors(nextErrors);

    if (hasErrors) {
      return;
    }

    const lines = [
      'Hello SLK Packers and Movers, I would like to request a moving enquiry:',
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Moving From: ${formData.movingFrom.trim()}`,
      `Moving To: ${formData.movingTo.trim()}`,
    ];

    if (formData.message.trim()) {
      lines.push(`Message: ${formData.message.trim()}`);
    }

    const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#F4F8FE] to-white relative overflow-hidden"
    >
      <div className="slk-container relative z-10">
        <SectionHeading
          eyebrow="CONTACT US"
          title="Let's Plan Your Next Move"
          subtitle="Get in touch with our team for your relocation enquiry."
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* LEFT COLUMN — Deep Navy Contact Details + Crisp Vijayawada Map Card */}
          <div className="lg:col-span-5 bg-[#071D49] text-white rounded-2xl p-4 min-[375px]:p-6 sm:p-8 relative overflow-hidden shadow-[0_16px_40px_rgba(7,29,73,0.2)] flex flex-col justify-between">
            {/* Subtle Truck Background Accent */}
            <div
              className="pointer-events-none absolute top-4 right-0 w-64 h-44 opacity-15"
              aria-hidden="true"
            >
              <img
                src="/images/hero-truck.jpg"
                alt=""
                className="w-full h-full object-cover object-right grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071D49] via-[#071D49]/60 to-transparent" />
            </div>

            {/* Top-right Red Corner Accent */}
            <div
              className="pointer-events-none absolute top-0 right-0 w-16 h-16"
              aria-hidden="true"
            >
              <svg viewBox="0 0 64 64" className="w-full h-full">
                <polygon points="24,0 64,40 64,26 38,0" fill="#E51E26" />
              </svg>
            </div>

            <div className="relative z-10 space-y-4 divide-y divide-white/15">
              {/* Call Us */}
              <div className="flex items-center gap-3 min-[375px]:gap-4 pb-1">
                <span className="w-9 h-9 min-[375px]:w-11 min-[375px]:h-11 rounded-full bg-white text-[#071D49] flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5 fill-current" />
                </span>
                <div>
                  <p className="text-[11px] min-[375px]:text-xs font-semibold text-white/75 uppercase tracking-wider">
                    Call Us ({BUSINESS_INFO.contactPerson})
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base min-[375px]:text-lg sm:text-xl font-extrabold text-white hover:text-[#EFF4FC] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* WhatsApp Us */}
              <div className="flex items-center gap-3 min-[375px]:gap-4 pt-3.5 pb-1">
                <span className="w-9 h-9 min-[375px]:w-11 min-[375px]:h-11 rounded-full bg-white text-[#229F4A] flex items-center justify-center shrink-0 shadow-sm">
                  <MessageCircle className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5 fill-current" />
                </span>
                <div>
                  <p className="text-[11px] min-[375px]:text-xs font-semibold text-white/75 uppercase tracking-wider">
                    WhatsApp Us
                  </p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base min-[375px]:text-lg sm:text-xl font-extrabold text-white hover:text-[#EFF4FC] transition-colors"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              {/* Email Us */}
              <div className="flex items-center gap-3 min-[375px]:gap-4 pt-3.5 pb-1">
                <span className="w-9 h-9 min-[375px]:w-11 min-[375px]:h-11 rounded-full bg-white text-[#071D49] flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] min-[375px]:text-xs font-semibold text-white/75 uppercase tracking-wider">
                    Email Us
                  </p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-[12px] min-[375px]:text-[13px] sm:text-sm font-bold text-white hover:underline break-words"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              {/* Our Address */}
              <div className="flex items-start gap-3 min-[375px]:gap-4 pt-3.5">
                <span className="w-9 h-9 min-[375px]:w-11 min-[375px]:h-11 rounded-full bg-white text-[#E51E26] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <MapPin className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white/75 uppercase tracking-wider">
                    Our Address
                  </p>
                  <address className="not-italic text-sm font-medium text-white/95 leading-relaxed mt-0.5">
                    {BUSINESS_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </div>

            {/* Bright Styled Vijayawada Map Preview Card matching 07-contact.png */}
            <div className="relative z-10 mt-6 rounded-xl overflow-hidden border border-white/25 bg-[#EAF0F6] h-40 shadow-inner">
              <svg
                viewBox="0 0 420 170"
                className="w-full h-full object-cover"
                aria-hidden="true"
              >
                {/* Land & Parks */}
                <rect width="420" height="170" fill="#EDF2F7" />
                <polygon points="0,0 130,0 90,70 0,85" fill="#DCEBD5" />
                <polygon points="295,110 420,90 420,170 270,170" fill="#DCEBD5" />
                {/* Krishna River Canal Curve */}
                <path
                  d="M0 132 Q120 112 245 140 T420 120 L420 170 L0 170 Z"
                  fill="#BBDDF6"
                  opacity="0.7"
                />
                {/* Minor Street Grid */}
                <g stroke="#FFFFFF" strokeWidth="3.5" opacity="0.9">
                  <line x1="0" y1="42" x2="420" y2="30" />
                  <line x1="0" y1="88" x2="420" y2="78" />
                  <line x1="65" y1="0" x2="55" y2="170" />
                  <line x1="145" y1="0" x2="158" y2="170" />
                  <line x1="255" y1="0" x2="245" y2="170" />
                  <line x1="345" y1="0" x2="360" y2="170" />
                </g>
                {/* Major Highway Arterial */}
                <path
                  d="M-10 110 Q160 64 430 56"
                  fill="none"
                  stroke="#F7D070"
                  strokeWidth="6.5"
                />
                <path
                  d="M195 -10 L212 175"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                />
              </svg>

              {/* Center Location Pin & Vijayawada Label */}
              <div className="absolute inset-0 flex items-center justify-center pb-9 sm:pb-6 pointer-events-none">
                <div className="flex items-center gap-2 -mt-2">
                  <span className="w-8 h-8 rounded-full bg-[#E51E26] text-white flex items-center justify-center shadow-lg border-2 border-white">
                    <MapPin className="w-4 h-4 fill-current" />
                  </span>
                  <div className="bg-white/95 backdrop-blur-xs text-[#071D49] px-3 py-1 rounded-lg shadow-md border border-slate-200">
                    <p className="text-xs font-extrabold leading-tight">Vijayawada</p>
                    <p className="text-[10px] font-semibold text-[#64748B] leading-tight">
                      Krishna Lanka - 520013
                    </p>
                  </div>
                </div>
              </div>

              {/* Get Directions Link Button */}
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-[#071D49] hover:bg-[#E51E26] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions &rarr;</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN — Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-5 min-[375px]:p-6 sm:p-9 shadow-[0_12px_38px_rgba(7,29,73,0.08)] border border-slate-100 relative overflow-hidden flex flex-col justify-center">
            {/* Top-Left Red Diagonal Ribbon */}
            <div
              className="pointer-events-none absolute top-0 left-0 w-16 h-16"
              aria-hidden="true"
            >
              <svg viewBox="0 0 64 64" className="w-full h-full">
                <polygon points="0,34 34,0 50,0 0,50" fill="#E51E26" />
              </svg>
            </div>

            <div className="relative z-10 pl-1 sm:pl-3">
              <h3 className="text-2xl sm:text-[1.75rem] font-extrabold text-[#071D49]">
                Send Us an Enquiry
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#64748B]">
                We&apos;ll get back to you as soon as possible via WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#071D49] mb-1.5"
                    >
                      Your Name <span className="text-[#E51E26]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#071D49]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Your Name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-base sm:text-sm text-[#071D49] placeholder:text-[#64748B] focus:outline-none focus:ring-2 transition-colors ${
                          errors.name
                            ? 'border-[#E51E26] focus:ring-[#E51E26]/20'
                            : 'border-[#CBD8EE] focus:border-[#071D49] focus:ring-[#071D49]/15'
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <p
                        id="error-name"
                        className="mt-1.5 text-xs font-semibold text-[#E51E26] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#071D49] mb-1.5"
                    >
                      Phone Number <span className="text-[#E51E26]">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#071D49]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="10-digit Mobile Number"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-base sm:text-sm text-[#071D49] placeholder:text-[#64748B] focus:outline-none focus:ring-2 transition-colors ${
                          errors.phone
                            ? 'border-[#E51E26] focus:ring-[#E51E26]/20'
                            : 'border-[#CBD8EE] focus:border-[#071D49] focus:ring-[#071D49]/15'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="mt-1.5 text-xs font-semibold text-[#E51E26] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Moving From */}
                  <div>
                    <label
                      htmlFor="enquiry-from"
                      className="block text-xs font-bold uppercase tracking-wider text-[#071D49] mb-1.5"
                    >
                      Moving From <span className="text-[#E51E26]">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#071D49]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-from"
                        name="movingFrom"
                        type="text"
                        required
                        value={formData.movingFrom}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Moving From (City / Area)"
                        aria-invalid={Boolean(errors.movingFrom)}
                        aria-describedby={errors.movingFrom ? 'error-from' : undefined}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-base sm:text-sm text-[#071D49] placeholder:text-[#64748B] focus:outline-none focus:ring-2 transition-colors ${
                          errors.movingFrom
                            ? 'border-[#E51E26] focus:ring-[#E51E26]/20'
                            : 'border-[#CBD8EE] focus:border-[#071D49] focus:ring-[#071D49]/15'
                        }`}
                      />
                    </div>
                    {errors.movingFrom && (
                      <p
                        id="error-from"
                        className="mt-1.5 text-xs font-semibold text-[#E51E26] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.movingFrom}</span>
                      </p>
                    )}
                  </div>

                  {/* Moving To */}
                  <div>
                    <label
                      htmlFor="enquiry-to"
                      className="block text-xs font-bold uppercase tracking-wider text-[#071D49] mb-1.5"
                    >
                      Moving To <span className="text-[#E51E26]">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#071D49]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-to"
                        name="movingTo"
                        type="text"
                        required
                        value={formData.movingTo}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Moving To (City / Area)"
                        aria-invalid={Boolean(errors.movingTo)}
                        aria-describedby={errors.movingTo ? 'error-to' : undefined}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-base sm:text-sm text-[#071D49] placeholder:text-[#64748B] focus:outline-none focus:ring-2 transition-colors ${
                          errors.movingTo
                            ? 'border-[#E51E26] focus:ring-[#E51E26]/20'
                            : 'border-[#CBD8EE] focus:border-[#071D49] focus:ring-[#071D49]/15'
                        }`}
                      />
                    </div>
                    {errors.movingTo && (
                      <p
                        id="error-to"
                        className="mt-1.5 text-xs font-semibold text-[#E51E26] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.movingTo}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#071D49] mb-1.5"
                  >
                    Message
                  </label>
                  <div className="relative">
                    <MessageCircle className="w-4 h-4 text-[#071D49]/70 absolute left-3.5 top-3.5 pointer-events-none" />
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message (e.g., 2 BHK household items, preferred moving date)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#CBD8EE] text-base sm:text-sm text-[#071D49] placeholder:text-[#64748B] focus:outline-none focus:border-[#071D49] focus:ring-2 focus:ring-[#071D49]/15 transition-colors resize-y"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#E51E26] hover:bg-[#C8161E] text-white font-extrabold text-base py-3.5 px-7 rounded-full shadow-[0_10px_24px_rgba(229,30,38,0.28)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49]"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </button>

                {/* Confirmation message with direct WhatsApp fallback link */}
                {submittedUrl && (
                  <div
                    role="status"
                    className="rounded-xl bg-[#EFF4FC] border border-[#229F4A]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5 text-sm text-[#071D49]">
                      <CheckCircle2 className="w-5 h-5 text-[#229F4A] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">WhatsApp enquiry prepared!</p>
                        <p className="text-xs text-[#34415B]">
                          If WhatsApp did not open automatically, click the button to send your
                          details.
                        </p>
                      </div>
                    </div>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-[#229F4A] hover:bg-[#1B843D] text-white text-xs font-bold px-4 py-2 rounded-full shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>Open WhatsApp</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Red-to-Navy Gradient WhatsApp CTA Bar matching 07-contact.png */}
        <WhatsAppBanner
          variant="gradient"
          title="Need Help? Chat with us on WhatsApp!"
          subtitle="Get instant support for your moving needs."
          message="Hello SLK Packers and Movers, I would like instant assistance with my relocation."
        />
      </div>
    </section>
  );
}
