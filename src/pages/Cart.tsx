import { useCart } from '../contexts/CartContext';
import { useNavigate } from '../hooks/useNavigate';
import { ArrowLeft } from 'lucide-react';
import CartItemRow from '../components/cart/CartItemRow';
import { estimatePricing } from '../lib/pricing';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, getSubtotal, getItemCount } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 py-10">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-slate-600 hover:text-slate-900 mb-8 font-semibold"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Restaurants
          </button>

          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-soft">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
              Your cart is empty
            </h2>
            <p className="text-slate-600 mb-8">
              Add something delicious and come back here.
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-swiggy text-white px-6 py-3 rounded-full hover:bg-swiggy-600 transition font-bold shadow"
            >
              Browse Restaurants
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pricing = estimatePricing(getSubtotal());

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-slate-600 hover:text-slate-900 mb-8 font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Restaurants
        </button>

        <div className="flex items-end justify-between gap-4">
          <h1 className="text-3xl font-extrabold text-slate-900">Your Cart</h1>
          <div className="text-sm font-semibold text-slate-600">
            {getItemCount()} items
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-soft p-6">
            {cart.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onDec={() => updateQuantity(item.id, item.quantity - 1)}
                onInc={() => updateQuantity(item.id, item.quantity + 1)}
                onRemove={() => removeFromCart(item.id)}
              />
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-6 h-fit">
            <div className="text-lg font-extrabold text-slate-900">Bill details</div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between text-slate-700">
                <span>Item total</span>
                <span className="font-semibold">₹{pricing.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span>Delivery fee</span>
                <span className="font-semibold">
                  {pricing.deliveryFee === 0 ? 'FREE' : `₹${pricing.deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span>Taxes & charges</span>
                <span className="font-semibold">₹{pricing.taxes.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-base font-extrabold text-slate-900">Grand total</span>
              <span className="text-xl font-extrabold text-slate-900">
                ₹{pricing.grandTotal.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="mt-6 w-full bg-swiggy text-white py-3 rounded-2xl font-extrabold hover:bg-swiggy-600 transition shadow"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
