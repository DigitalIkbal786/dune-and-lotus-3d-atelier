import React, { useState } from 'react';
import { Check, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { Tilt3DCard } from '../components/Tilt3DCard';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Custom Sizing / Bespoke Order');
  const [message, setMessage] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `DL-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedId(refId);
  };

  return (
    <div className="relative z-30 pt-28 pb-24 px-6 md:px-14 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="text-xs uppercase tracking-[0.25em] text-[#E8D5B7]">
            Sleep Concierge
          </div>
          <h1 className="font-serif-editorial text-5xl md:text-6xl font-light text-[#F5EFE6]">
            Let&rsquo;s Talk <span className="italic text-[#E8D5B7]">Sanctuary</span>.
          </h1>
          <p className="text-sm md:text-base text-[#9CA39B] leading-relaxed">
            Need bespoke mattress dimensions, interior designer fabric swatches, or boutique hospitality orders? Our Mumbai &amp; New Delhi textile specialists respond within 4 business hours.
          </p>

          <div className="space-y-4 pt-4">
            <Tilt3DCard className="rounded-2xl overflow-hidden border border-white/15 h-44 bg-[#111914]">
              <img
                src="/images/keepsake-pouch.jpg"
                alt="Request Physical Cotton Swatch Box"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0C] via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#E8D5B7]">
                  Complimentary Atelier Service
                </div>
                <div className="text-sm font-medium text-[#F5EFE6]">
                  Physical 180 GSM Swatch Box
                </div>
              </div>
            </Tilt3DCard>
            <div className="glass-obsidian rounded-2xl p-4 flex items-center gap-4">
              <Mail className="w-5 h-5 text-[#E8D5B7]" />
              <div>
                <div className="text-xs text-[#9CA39B]">Concierge Email</div>
                <div className="text-sm text-[#F5EFE6]">concierge@duneandlotus.com</div>
              </div>
            </div>
            <div className="glass-obsidian rounded-2xl p-4 flex items-center gap-4">
              <MessageCircle className="w-5 h-5 text-[#E8D5B7]" />
              <div>
                <div className="text-xs text-[#9CA39B]">WhatsApp Styling Desk</div>
                <div className="text-sm text-[#F5EFE6]">+91 98200 00000 (Mon–Sat, 10am–7pm)</div>
              </div>
            </div>
            <div className="glass-obsidian rounded-2xl p-4 flex items-center gap-4">
              <MapPin className="w-5 h-5 text-[#E8D5B7]" />
              <div>
                <div className="text-xs text-[#9CA39B]">Atelier Studios</div>
                <div className="text-sm text-[#F5EFE6]">Kala Ghoda, Mumbai • Mehrauli, New Delhi</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-obsidian rounded-3xl p-8 md:p-10">
          {submittedId ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#E8D5B7] text-[#0A0F0C] flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <h2 className="font-serif-editorial text-4xl text-[#F5EFE6]">
                Inquiry Received
              </h2>
              <p className="text-sm text-[#9CA39B] max-w-md mx-auto">
                Thank you, <span className="text-white">{name}</span>. Your reference is{' '}
                <span className="text-[#E8D5B7] font-mono">{submittedId}</span>. Our sleep concierge will reply to {email} shortly.
              </p>
              <button
                onClick={() => {
                  setSubmittedId(null);
                  setMessage('');
                }}
                className="px-6 py-3 rounded-full border border-[#E8D5B7]/40 text-xs uppercase tracking-widest text-[#E8D5B7] hover:bg-[#E8D5B7] hover:text-[#0A0F0C] transition cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif-editorial text-3xl text-[#F5EFE6]">
                Request Swatches or Custom Sizing
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#9CA39B] mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#9CA39B] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@example.com"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#9CA39B] mb-1.5">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#111914] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
                >
                  <option>Custom Sizing / Bespoke Order</option>
                  <option>Request Physical Cotton Swatch Box</option>
                  <option>Interior Designer / Hospitality Trade</option>
                  <option>Order &amp; Delivery Support</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#9CA39B] mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your mattress dimensions, preferred shades, or project details..."
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send to Concierge
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
