import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative z-30 border-t border-white/10 bg-[#070B08] text-[#F5EFE6] pt-20 pb-12 px-6 md:px-14">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8D5B7]" />
            <span className="font-serif-editorial text-3xl">Dune &amp; Lotus</span>
          </div>
          <p className="text-sm text-[#9CA39B] max-w-sm leading-relaxed">
            100% pure long-staple Indian cotton bedding, rated honestly by GSM weight and finished with low-impact botanical dyes.
          </p>

          <form onSubmit={handleSubscribe} className="pt-2 flex flex-col sm:flex-row gap-2.5 max-w-sm">
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-xs text-[#E8D5B7] bg-white/5 border border-[#E8D5B7]/30 px-4 py-3 rounded-full">
                <Check className="w-4 h-4" />
                Welcome to the Dune &amp; Lotus Circle.
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email for private drops"
                  className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-3 text-xs text-[#F5EFE6] placeholder:text-[#9CA39B] focus:outline-none focus:border-[#E8D5B7]"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  Join <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </form>
        </div>

        <div className="md:col-span-2 space-y-3">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#E8D5B7]">Shop</div>
          <div className="flex flex-col gap-2.5 text-sm text-[#9CA39B]">
            <button onClick={() => onNavigate('collections')} className="text-left hover:text-white cursor-pointer">
              All Collections
            </button>
            <button onClick={() => onNavigate('home')} className="text-left hover:text-white cursor-pointer">
              3D Studio
            </button>
            <button onClick={() => onNavigate('checkout')} className="text-left hover:text-white cursor-pointer">
              Checkout
            </button>
          </div>
        </div>

        <div className="md:col-span-2 space-y-3">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#E8D5B7]">Atelier</div>
          <div className="flex flex-col gap-2.5 text-sm text-[#9CA39B]">
            <button onClick={() => onNavigate('craft')} className="text-left hover:text-white cursor-pointer">
              Our Craft &amp; GSM
            </button>
            <button onClick={() => onNavigate('care')} className="text-left hover:text-white cursor-pointer">
              Care Guide &amp; FAQ
            </button>
            <button onClick={() => onNavigate('contact')} className="text-left hover:text-white cursor-pointer">
              Bespoke Concierge
            </button>
          </div>
        </div>

        <div className="md:col-span-3 space-y-3">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#E8D5B7]">India Dispatch</div>
          <p className="text-xs text-[#9CA39B] leading-relaxed">
            Mumbai &amp; New Delhi Studios<br />
            Complimentary Express Shipping<br />
            14-Day Hassle-Free Exchange
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA39B]">
        <div>© 2026 Dune &amp; Lotus Atelier. All rights reserved.</div>
        <div className="uppercase tracking-[0.2em]">100% Pure Cotton • GSM Rated</div>
      </div>
    </footer>
  );
};
