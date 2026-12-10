import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalAmount } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="relative z-10 w-full max-w-md bg-[#FAF3E8] h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#1F4D36] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C8A45D]" />
            <h2 className="font-serif text-lg font-bold tracking-wide">Your Cart</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <ShoppingBag className="w-12 h-12 text-[#1F4D36]/30 mb-3" />
              <p className="font-serif text-lg text-[#1F4D36]/70">Your cart is empty</p>
              <p className="text-xs text-[#1F4D36]/50 mt-1">
                Add products to your cart to place an order.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-3 bg-white p-3 rounded-xl border border-[#1F4D36]/10 shadow-sm"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-sm font-bold text-[#1F4D36] truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#C8A45D] mt-0.5">
                    ₹{item.price.toFixed(2)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="p-1 rounded-md bg-[#FAF3E8] text-[#1F4D36] hover:bg-[#1F4D36] hover:text-white transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-[#1F4D36] w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="p-1 rounded-md bg-[#FAF3E8] text-[#1F4D36] hover:bg-[#1F4D36] hover:text-white transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.productId)}
                  aria-label="Remove item"
                  className="text-red-500/70 hover:text-red-600 p-1 self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Proceed to Checkout */}
        {items.length > 0 && (
          <div className="p-5 bg-white border-t border-[#1F4D36]/10 space-y-3">
            <div className="flex items-center justify-between text-sm font-bold text-[#1F4D36]">
              <span>Total</span>
              <span className="text-lg">₹{totalAmount.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
              className="w-full py-3 rounded-full bg-[#1F4D36] text-white font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#C8A45D] hover:text-[#1F4D36] transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
