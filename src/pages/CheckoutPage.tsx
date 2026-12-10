import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, CheckCircle2, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CheckoutPage() {
  const { items, totalAmount, clearCart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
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
    <div className="min-h-screen bg-[#FAF3E8] pt-28 pb-16 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#1F4D36] hover:text-[#C8A45D] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F4D36] mb-8">
          Checkout
        </h1>

        {items.length === 0 ? (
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
