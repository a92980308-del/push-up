import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQS } from '../data/catalog';
import { getWhatsAppContactUrl, OWNER_WHATSAPP_DISPLAY } from '../utils/whatsapp';

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#C75B87] font-semibold">
          Client Guide
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-[#42597A] max-w-xl mx-auto">
          Everything you need to know about WhatsApp ordering, payments, shipping timelines, and effortless exchanges.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className="rounded-2xl bg-white border border-[#102341]/10 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FFF5F8]/50 transition-colors cursor-pointer"
              >
                <span className="font-serif text-xl font-semibold text-[#102341]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#317FA8] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-5 text-sm text-[#42597A] leading-relaxed border-t border-[#102341]/8 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#FFF5F8] via-white to-[#EEF8FD] border border-[#102341]/10 p-8 text-center space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-[#102341]">
          Still Have a Question?
        </h2>
        <p className="text-sm text-[#42597A]">
          Our jewellery specialists are available on WhatsApp to share live videos, sizing advice, and styling suggestions.
        </p>
        <a
          href={getWhatsAppContactUrl('Hello Asma Jewelery! I have a question regarding my order.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#F4C4D7]" />
          <span>Message Us on WhatsApp (+91 {OWNER_WHATSAPP_DISPLAY})</span>
        </a>
      </div>
    </div>
  );
};
