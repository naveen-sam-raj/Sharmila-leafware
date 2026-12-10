import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, CheckCircle2, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CheckoutPage() {
  const { items, totalAmount, clearCart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const [customerAccount, setCustomerAccount] = useState<{ name: string; email: string } | null>(() => {
    try {
      const saved = localStorage.getItem('sharmila_customer');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleName, setGoogleName] = useState('');
  const [googleEmail, setGoogleEmail] = useState('');

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId || customerAccount) return;

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      const google = (window as unknown as { google?: { accounts: { id: { initialize: (cfg: unknown) => void; prompt: () => void } } } }).google;
      if (google?.accounts?.id) {
        google.accounts.id.initialize({
          client_id: clientId,
          callback: (response: { credential: string }) => {
            try {
              const payload = JSON.parse(atob(response.credential.split('.')[1]));
              const acc = { name: payload.name || '', email: payload.email || '' };
              localStorage.setItem('sharmila_customer', JSON.stringify(acc));
              setCustomerAccount(acc);
              setCustomerName(acc.name);
            } catch {
              // ignore decode error
            }
          },
        });
      }
    };
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, [customerAccount]);

  const handleGoogleSignIn = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const google = (window as unknown as { google?: { accounts: { id: { prompt: () => void } } } }).google;
    if (clientId && google?.accounts?.id) {
      google.accounts.id.prompt();
    } else {
      setShowGoogleModal(true);
    }
  };

  const [customerName, setCustomerName] = useState(customerAccount?.name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('Please fill in your name, phone number, and delivery address.');
      return;
    }
    if (items.length === 0) return;

    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          address: city ? `${address}, ${city}` : address,
          notes,
          items: items.map((i) => ({
            productName: i.name,
            quantity: i.quantity,
            price: i.price,
          })),
          totalAmount,
          status: 'Pending',
        }),
      });
      if (!res.ok) {
        throw new Error('Failed to place order');
      }
      await clearCart();
      setOrderPlaced(true);
    } catch {
      setError('Could not submit order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#FAF3E8] pt-28 pb-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-lg border border-[#1F4D36]/10">
          <CheckCircle2 className="w-16 h-16 text-[#1F4D36] mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-bold text-[#1F4D36]">Order Placed Successfully!</h1>
          <p className="text-sm text-[#52665A] mt-2">
            Thank you for ordering from Sharmila Leafware. Our team will contact you shortly on{' '}
            <strong className="text-[#1F4D36]">{phone}</strong>.
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 w-full py-3 rounded-full bg-[#1F4D36] text-white font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#C8A45D] hover:text-[#1F4D36] transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0E291C] via-[#1F4D36]/95 to-[#FAF3E8] pt-28 pb-16 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#F5C842] hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-8">
          Checkout
        </h1>

        {!customerAccount ? (
          <div className="max-w-md mx-auto bg-[#FFFDF9] rounded-3xl p-8 border border-[#C8A45D]/40 shadow-[0_20px_60px_rgba(14,41,28,0.35)] text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#1F4D36]/10 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7 text-[#1F4D36]" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1F4D36]">Connect Your Account</h2>
              <p className="text-sm text-[#52665A] mt-1">
                Sign in with your Google account to continue to checkout and place your order.
              </p>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 py-3 px-5 rounded-full bg-white border border-[#1F4D36]/25 hover:border-[#1F4D36] hover:bg-[#FAF3E8] transition-all shadow-sm font-sans text-sm font-bold text-[#1F4D36]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            {showGoogleModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl text-left space-y-4">
                  <h3 className="font-serif text-lg font-bold text-[#1F4D36]">Sign in with Google</h3>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    value={googleName}
                    onChange={(e) => setGoogleName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#1F4D36]/20 focus:outline-none focus:border-[#1F4D36]"
                  />
                  <input
                    type="email"
                    placeholder="yourname@gmail.com"
                    value={googleEmail}
                    onChange={(e) => setGoogleEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#1F4D36]/20 focus:outline-none focus:border-[#1F4D36]"
                  />
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowGoogleModal(false)}
                      className="flex-1 py-2.5 rounded-full border border-[#1F4D36]/20 text-xs font-bold text-[#1F4D36]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!googleName.trim() || !googleEmail.trim()) return;
                        const acc = { name: googleName.trim(), email: googleEmail.trim() };
                        localStorage.setItem('sharmila_customer', JSON.stringify(acc));
                        setCustomerAccount(acc);
                        setCustomerName(acc.name);
                        setShowGoogleModal(false);
                      }}
                      className="flex-1 py-2.5 rounded-full bg-[#1F4D36] text-white text-xs font-bold hover:bg-[#0E291C]"
                    >
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-[#1F4D36]/10 shadow-sm">
            <ShoppingBag className="w-12 h-12 text-[#1F4D36]/30 mx-auto mb-3" />
            <p className="font-serif text-xl text-[#1F4D36]">Your cart is empty</p>
            <Link
              to="/products"
              className="mt-4 inline-block px-6 py-2.5 rounded-full bg-[#1F4D36] text-white font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#C8A45D] hover:text-[#1F4D36] transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Customer Details Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#1F4D36]/10 shadow-sm space-y-4"
            >
              <h2 className="font-serif text-xl font-bold text-[#1F4D36] mb-2">
                Delivery Details
              </h2>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#1F4D36] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#1F4D36]/20 focus:outline-none focus:border-[#1F4D36]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#1F4D36] mb-1.5">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#1F4D36]/20 focus:outline-none focus:border-[#1F4D36]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#1F4D36] mb-1.5">
                  Delivery Address *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Street, area, landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#1F4D36]/20 focus:outline-none focus:border-[#1F4D36]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#1F4D36] mb-1.5">
                  City & Pincode
                </label>
                <input
                  type="text"
                  placeholder="e.g. Chennai - 600001"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#1F4D36]/20 focus:outline-none focus:border-[#1F4D36]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#1F4D36] mb-1.5">
                  Order Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Any special instructions"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#1F4D36]/20 focus:outline-none focus:border-[#1F4D36]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-[#1F4D36] text-white font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#C8A45D] hover:text-[#1F4D36] transition-colors disabled:opacity-50 mt-2"
              >
                {submitting ? 'Placing Order...' : 'Confirm & Place Order'}
              </button>
            </form>

            {/* Order Summary */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#1F4D36]/10 shadow-sm h-fit space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#1F4D36]">
                Order Summary
              </h2>
              <div className="divide-y divide-[#1F4D36]/10">
                {items.map((item) => (
                  <div key={item.productId} className="py-3 flex items-center gap-3">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm font-bold text-[#1F4D36] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#52665A]">
                        Qty: {item.quantity} × ₹{item.price.toFixed(2)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId)}
                      aria-label="Remove item"
                      className="text-red-500/70 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-[#1F4D36]/15 flex items-center justify-between font-bold text-[#1F4D36]">
                <span>Total</span>
                <span className="text-xl">₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
