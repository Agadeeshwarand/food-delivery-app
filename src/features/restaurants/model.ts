export type RestaurantRaw = {
  id: string;
  name: string;
  image: string;
  rating: number;
  cuisine?: string | null;
  price_for_two?: number | null;
  delivery_time?: number | null;
  is_veg?: boolean | null;
};

export type RestaurantCardModel = {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTimeMins: number;
  cuisine: string;
  priceForTwo: number;
  isVeg: boolean;
  isTopPick: boolean;
};

function hashToNumber(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return h;
}

function pickFrom<T>(seed: number, values: readonly T[]) {
  return values[seed % values.length]!;
}

export function toRestaurantCardModel(r: RestaurantRaw): RestaurantCardModel {
  const seed = hashToNumber(r.id || r.name);
  const cuisine =
    r.cuisine?.trim() ||
    pickFrom(seed, [
      'South Indian, Biryani',
      'Pizza, Italian',
      'Burgers, Fast Food',
      'Chinese, Asian',
      'Desserts, Ice Cream',
      'Bakery, Snacks',
      'Healthy, Salads',
    ]);

  const deliveryTimeMins =
    typeof r.delivery_time === 'number'
      ? r.delivery_time
      : 20 + (seed % 25); // 20–44

  const priceForTwo =
    typeof r.price_for_two === 'number'
      ? r.price_for_two
      : 150 + (seed % 8) * 50; // 150–500

  const isVeg = typeof r.is_veg === 'boolean' ? r.is_veg : seed % 3 === 0;
  const isTopPick = seed % 5 === 0 || r.rating >= 4.6;

  return {
    id: r.id,
    name: r.name,
    image: r.image,
    rating: r.rating,
    deliveryTimeMins,
    cuisine,
    priceForTwo,
    isVeg,
    isTopPick,
  };
}

export type FiltersState = {
  rating4Plus: boolean;
  fastDelivery: boolean;
  vegOnly: boolean;
  nonVegOnly: boolean;
  priceLowToHigh: boolean;
};

export const defaultFilters: FiltersState = {
  rating4Plus: false,
  fastDelivery: false,
  vegOnly: false,
  nonVegOnly: false,
  priceLowToHigh: false,
};

export function applyFiltersAndSort(items: RestaurantCardModel[], filters: FiltersState) {
  let out = [...items];

  if (filters.rating4Plus) out = out.filter((r) => r.rating >= 4);
  if (filters.fastDelivery) out = out.filter((r) => r.deliveryTimeMins <= 30);
  if (filters.vegOnly) out = out.filter((r) => r.isVeg);
  if (filters.nonVegOnly) out = out.filter((r) => !r.isVeg);

  if (filters.priceLowToHigh) out.sort((a, b) => a.priceForTwo - b.priceForTwo);

  return out;
}

