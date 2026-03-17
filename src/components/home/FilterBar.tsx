import { SlidersHorizontal } from 'lucide-react';
import { FiltersState } from '../../features/restaurants/model';

type Props = {
  value: FiltersState;
  onChange: (next: FiltersState) => void;
};

function TogglePill({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'shrink-0 px-4 py-2 rounded-full border text-sm font-semibold transition',
        active
          ? 'bg-slate-900 text-white border-slate-900 shadow'
          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

export function FilterBar({ value, onChange }: Props) {
  return (
    <section className="pt-5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 text-slate-900">
          <div className="flex items-center gap-2 text-sm font-bold">
            <SlidersHorizontal className="w-4 h-4 text-slate-700" />
            Filters
          </div>
          <div className="flex-1 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 pb-2">
              <TogglePill
                active={value.rating4Plus}
                label="Rating 4+"
                onClick={() => onChange({ ...value, rating4Plus: !value.rating4Plus })}
              />
              <TogglePill
                active={value.fastDelivery}
                label="Fast Delivery"
                onClick={() =>
                  onChange({ ...value, fastDelivery: !value.fastDelivery })
                }
              />
              <TogglePill
                active={value.vegOnly}
                label="Veg"
                onClick={() =>
                  onChange({
                    ...value,
                    vegOnly: !value.vegOnly,
                    nonVegOnly: value.vegOnly ? value.nonVegOnly : false,
                  })
                }
              />
              <TogglePill
                active={value.nonVegOnly}
                label="Non-Veg"
                onClick={() =>
                  onChange({
                    ...value,
                    nonVegOnly: !value.nonVegOnly,
                    vegOnly: value.nonVegOnly ? value.vegOnly : false,
                  })
                }
              />
              <TogglePill
                active={value.priceLowToHigh}
                label="Price: Low to High"
                onClick={() =>
                  onChange({ ...value, priceLowToHigh: !value.priceLowToHigh })
                }
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                rating4Plus: false,
                fastDelivery: false,
                vegOnly: false,
                nonVegOnly: false,
                priceLowToHigh: false,
              })
            }
            className="text-sm font-semibold text-swiggy hover:text-swiggy-600 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}

