import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '../../types/cart';

type Props = {
  item: CartItem;
  onInc: () => void;
  onDec: () => void;
  onRemove: () => void;
};

export default function CartItemRow({ item, onInc, onDec, onRemove }: Props) {
  return (
    <div className="flex gap-4 py-4 border-b border-slate-100 last:border-b-0">
      <img
        src={item.image}
        alt={item.name}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src =
            'https://via.placeholder.com/300x300?text=Food';
        }}
        className="w-20 h-20 object-cover rounded-2xl border border-slate-100"
      />

      <div className="flex-1 min-w-0">
        <div className="font-bold text-slate-900 truncate">{item.name}</div>
        <div className="text-sm text-slate-600">₹{item.price}</div>

        <div className="mt-3 flex items-center gap-3">
          <div className="inline-flex items-center bg-slate-50 border border-slate-200 rounded-full">
            <button
              type="button"
              onClick={onDec}
              className="p-2 rounded-full hover:bg-slate-100 transition"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4 text-slate-700" />
            </button>
            <div className="w-10 text-center font-bold text-slate-900">{item.quantity}</div>
            <button
              type="button"
              onClick={onInc}
              className="p-2 rounded-full hover:bg-slate-100 transition"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4 text-slate-700" />
            </button>
          </div>

          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-rose-600 hover:bg-rose-50 transition font-semibold"
          >
            <Trash2 className="w-4 h-4" />
            Remove
          </button>
        </div>
      </div>

      <div className="text-right font-extrabold text-slate-900 shrink-0">
        ₹{(item.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
}

