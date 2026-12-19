import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, ShoppingBag } from 'lucide-react';
import type { CartItem, PageRoute } from '../types';

interface CheckoutPageProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  onClearCart,
  onNavigate,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [orderId, setOrderId] = useState<string | null>(null);

  const subtotal = cart.reduce(
    (acc, item) => acc + (item.size.price + item.swatch.priceOffset) * item.qty,
    0
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `DL-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(id);
    onClearCart();
  };

  if (orderId) {
    return (
      <div className="relative z-30 pt-32 pb-28 px-6 max-w-2xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#E8D5B7] text-[#0A0F0C] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="text-xs uppercase tracking-[0.25em] text-[#E8D5B7]">
          Order Confirmed
        </div>
        <h1 className="font-serif-editorial text-5xl text-[#F5EFE6]">
          Thank You, {fullName || 'Guest'}.
        </h1>
        <p className="text-sm text-[#9CA39B] leading-relaxed">
          Your Dune &amp; Lotus cotton bedding order <span className="text-[#E8D5B7] font-mono">{orderId}</span> is queued for 24-hour dispatch to {city}.
        </p>
        <button
          onClick={() => onNavigate('collections')}
          className="px-8 py-4 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition cursor-pointer"
        >
          Continue Exploring
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="relative z-30 pt-36 pb-28 px-6 max-w-xl mx-auto text-center space-y-5">
        <ShoppingBag className="w-12 h-12 mx-auto text-[#E8D5B7]/40" />
        <h1 className="font-serif-editorial text-4xl text-[#F5EFE6]">Your Bag is Empty</h1>
        <p className="text-sm text-[#9CA39B]">
          Explore our Baaromas and Mogau 100% cotton sets to begin your order.
        </p>
        <button
          onClick={() => onNavigate('collections')}
          className="px-7 py-3.5 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition cursor-pointer"
        >
          Browse Collections
        </button>
      </div>
    );
  }

  return (
    <div className="relative z-30 pt-28 pb-24 px-6 md:px-14 max-w-7xl mx-auto space-y-8">
      <button
        onClick={() => onNavigate('collections')}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E8D5B7] hover:text-white cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Shopping
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 glass-obsidian rounded-3xl p-8 space-y-6">
          <h1 className="font-serif-editorial text-4xl text-[#F5EFE6]">
            Express India Checkout
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name"
              className="bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
            />
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone (+91)"
              className="bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
            />
          </div>

          <input
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Street Address, Apartment / Landmark"
            className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              className="bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
            />
            <input
              required
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="PIN Code (e.g. 400001)"
              className="bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#E8D5B7]"
            />
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-xs uppercase tracking-[0.2em] text-[#9CA39B]">Payment Method</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'upi' as const, label: 'UPI / GPay' },
                { id: 'card' as const, label: 'Credit / Debit' },
                { id: 'cod' as const, label: 'Cash on Delivery' },
              ].map((pm) => (
                <button
                  type="button"
                  key={pm.id}
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`py-3 px-2 rounded-xl text-xs border transition cursor-pointer ${
                    paymentMethod === pm.id
                      ? 'bg-[#E8D5B7] text-[#0A0F0C] border-[#E8D5B7] font-semibold'
                      : 'bg-white/5 text-[#F5EFE6] border-white/15'
                  }`}
                >
                  {pm.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#E8D5B7] text-[#0A0F0C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            Place Order — ₹ {subtotal.toLocaleString('en-IN')}
          </button>
        </form>

        <div className="lg:col-span-5 glass-obsidian rounded-3xl p-8 space-y-5">
          <h2 className="font-serif-editorial text-2xl text-[#F5EFE6]">Order Summary</h2>
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {cart.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm py-2 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg border border-white/15"
                    style={{ backgroundColor: item.swatch.hex }}
                  />
                  <div>
                    <div className="text-[#F5EFE6] font-medium">
                      {item.title || `${item.swatch.name} Set`}
                    </div>
                    <div className="text-xs text-[#9CA39B]">
                      {item.size.label} × {item.qty}
                    </div>
                  </div>
                </div>
                <div className="text-[#E8D5B7]">
                  ₹ {((item.size.price + item.swatch.priceOffset) * item.qty).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
            <img
              src="/images/keepsake-pouch.jpg"
              alt="Complimentary Keepsake Pouch"
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <div className="text-xs font-medium text-[#F5EFE6]">
                Plastic-Free Keepsake Pouch Included
              </div>
              <div className="text-[11px] text-[#9CA39B]">
                Pre-washed &amp; sealed with botanical wax
              </div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-[#9CA39B]">
            <span>Pan-India Express Shipping</span>
            <span className="text-[#E8D5B7]">FREE</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-white/10">
            <span className="text-xs uppercase tracking-[0.2em] text-[#9CA39B]">Total</span>
            <span className="font-serif-editorial text-3xl text-[#E8D5B7]">
              ₹ {subtotal.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
