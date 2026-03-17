import { Clock3, Star } from 'lucide-react';
import { RestaurantCardModel } from '../../features/restaurants/model';

type Props = {
  restaurant: RestaurantCardModel;
  onClick: () => void;
};

export function RestaurantCard({ restaurant, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left group w-full"
    >
      <div className="bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden transition transform-gpu group-hover:-translate-y-0.5 group-hover:shadow-softHover">
        <div className="relative">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                'https://via.placeholder.com/800x600?text=Restaurant';
            }}
            className="w-full h-44 md:h-48 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />

          <div className="absolute left-3 bottom-3 flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur px-2.5 py-1.5 rounded-full text-xs font-bold text-slate-900">
              <Star className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
              {restaurant.rating.toFixed(1)}
            </div>
            <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur px-2.5 py-1.5 rounded-full text-xs font-bold text-slate-900">
              <Clock3 className="w-3.5 h-3.5 text-slate-700" />
              {restaurant.deliveryTimeMins} mins
            </div>
          </div>

          <div className="absolute right-3 top-3">
            <div
              className={[
                'px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide shadow',
                restaurant.isVeg ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white',
              ].join(' ')}
            >
              {restaurant.isVeg ? 'VEG' : 'NON-VEG'}
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-lg font-bold text-slate-900 leading-snug truncate">
                {restaurant.name}
              </div>
              <div className="mt-0.5 text-sm text-slate-600 truncate">
                {restaurant.cuisine}
              </div>
            </div>
            <div className="text-sm font-semibold text-slate-700 shrink-0">
              ₹{restaurant.priceForTwo} for two
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="text-xs text-slate-500">
              Free delivery above ₹199
            </div>
            <div className="text-xs font-bold text-swiggy">
              View menu
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

