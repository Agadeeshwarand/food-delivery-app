import { CartItem } from '../../types/cart';
import { estimatePricing } from '../../lib/pricing';

type Props = {
  items: CartItem[];
};

export default function OrderSummary({ items }: Props) {
  const subtotal = items.reduce((t, i) => t + i.price * i.quantity, 0);
  const pricing = estimatePricing(subtotal);

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-6">
      <div className="text-lg font-extrabold text-slate-900">Order Summary</div>

      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="font-semibold text-slate-900 truncate">{item.name}</div>
              <div className="text-sm text-slate-600">
                ₹{item.price} × {item.quantity}
              </div>
            </div>
            <div className="font-bold text-slate-900">
              ₹{(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 space-y-2 text-sm">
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

      <div className="mt-4 border-t border-slate-100 pt-4 flex items-center justify-between">
        <span className="text-base font-extrabold text-slate-900">Grand total</span>
        <span className="text-xl font-extrabold text-slate-900">
          ₹{pricing.grandTotal.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

