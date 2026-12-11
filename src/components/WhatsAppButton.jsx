import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/businessInfo';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hello SLK Packers and Movers, I would like to enquire about relocation services.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SLK Packers and Movers on WhatsApp (+919347227499)"
      title="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center justify-center w-13 h-13 bg-[#229F4A] hover:bg-[#1B843D] text-white rounded-full whatsapp-fab-glow transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49]"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
    </a>
  );
}
