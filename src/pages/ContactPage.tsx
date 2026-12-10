import React, { useState } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getWhatsAppContactUrl, OWNER_WHATSAPP_DISPLAY } from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    showToast('Inquiry received by our boutique concierge');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#317FA8] font-semibold">
          Boutique Concierge
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
          Contact Asma Jewelery
        </h1>
        <p className="text-sm sm:text-base text-[#42597A]">
          Questions about bridal customization, ring sizing, or an active order? Our styling team is delighted to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#FFF5F8] via-white to-[#EEF8FD] border border-[#102341]/10 p-7 space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-semibold text-[#102341]">
                Direct WhatsApp Assistance
              </h2>
              <p className="text-xs sm:text-sm text-[#42597A] leading-relaxed">
                For instant styling photos, custom bridal matching, or order updates, message us directly on WhatsApp.
              </p>
              <a
                href={getWhatsAppContactUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F4C4D7]" />
                <span>Chat on WhatsApp (+91 {OWNER_WHATSAPP_DISPLAY})</span>
              </a>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#102341]/10 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C75B87] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#102341]">Email Address</p>
                  <p className="text-xs text-[#42597A]">concierge@asmajewelery.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#317FA8] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#102341]">Boutique Address</p>
                  <p className="text-xs text-[#42597A]">
                    14 Rose Quartz Avenue, Banjara Hills, Hyderabad, Telangana 500034
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C75B87] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#102341]">Business Hours</p>
                  <p className="text-xs text-[#42597A]">
                    Monday – Saturday: 10:00 AM – 8:00 PM IST · Sunday: By Appointment
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#102341]/10">
              <p className="text-xs font-semibold text-[#102341] mb-2">Social Channels</p>
              <div className="flex flex-wrap gap-3 text-xs font-medium text-[#317FA8]">
                <a
                  href={getWhatsAppContactUrl('Hello! I found Asma Jewelery and would love to follow your Instagram & lookbook.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram (@asmajewelery)
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={getWhatsAppContactUrl('Hello! Please share your latest Pinterest & Bridal Lookbook.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Pinterest Bridal Lookbook
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={getWhatsAppContactUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp Broadcast
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#102341]/10 p-7 sm:p-9">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FFF5F8] text-[#C75B87] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#102341]">
                Thank You for Reaching Out
              </h2>
              <p className="text-sm text-[#42597A] max-w-md mx-auto">
                We’ve noted your message and will reply shortly via email or WhatsApp. For immediate assistance, feel free to chat with us on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="px-6 py-2.5 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#102341]">
                Send Us a Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#102341] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#102341] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#102341] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#102341] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which jewellery piece or custom bridal styling you are interested in..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#102341] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
