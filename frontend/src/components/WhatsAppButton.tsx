/**
 * WhatsApp Button Component
 * Opens WhatsApp chat with TaxSmart bot
 */

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  text?: string;
  message?: string;
  variant?: 'primary' | 'secondary' | 'floating';
  className?: string;
}

export default function WhatsAppButton({ 
  text = 'Chat on WhatsApp', 
  message = 'Hello TaxSmart',
  variant = 'primary',
  className = ''
}: WhatsAppButtonProps) {
  const WHATSAPP_NUMBER = '14155238886'; // +1 (415) 523-8886
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  if (variant === 'floating') {
    return (
      <Link
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center gap-2 ${className}`}
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline font-semibold">WhatsApp</span>
      </Link>
    );
  }

  if (variant === 'secondary') {
    return (
      <Link
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 bg-white text-green-600 border-2 border-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-all shadow-md hover:shadow-lg ${className}`}
      >
        <MessageCircle className="w-5 h-5" />
        {text}
      </Link>
    );
  }

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg ${className}`}
    >
      <MessageCircle className="w-5 h-5" />
      {text}
    </Link>
  );
}
