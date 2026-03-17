import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from '../hooks/useNavigate';
import { Sparkles } from 'lucide-react';
import { useSearch } from '../contexts/SearchContext';
import { FilterBar } from '../components/home/FilterBar';
import { HeroOffers } from '../components/home/HeroOffers';
import { RestaurantCard } from '../components/home/RestaurantCard';
import { RestaurantCardSkeleton } from '../components/home/RestaurantCardSkeleton';
import { apiFetch } from '../lib/api';
import {
  applyFiltersAndSort,
  defaultFilters,
  FiltersState,
  RestaurantRaw,
  toRestaurantCardModel,
} from '../features/restaurants/model';

export default function Home() {
  const [restaurants, setRestaurants] = useState<RestaurantRaw[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FiltersState>(defaultFilters);
  const navigate = useNavigate();
  const { query } = useSearch();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    const data = await apiFetch<RestaurantRaw[]>('/api/restaurants', { auth: false });
    setRestaurants(data);
    setLoading(false);
  };

  const models = useMemo(
    () => restaurants.map(toRestaurantCardModel),
    [restaurants]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const searched =
      q.length === 0
        ? models
        : models.filter(
            (r) =>
              r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)
          );
    return applyFiltersAndSort(searched, filters);
  }, [filters, models, query]);

  const topPicks = useMemo(
    () => filtered.filter((r) => r.isTopPick).slice(0, 10),
    [filtered]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <HeroOffers />
      <FilterBar value={filters} onChange={setFilters} />

      <main className="max-w-7xl mx-auto px-4 pt-7 pb-12">
        <div className="flex items-end justify-between gap-4">
          <div className="animate-fade-up">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Popular near you
            </h2>
            <p className="mt-1 text-slate-600">
              Handpicked picks, clean cards, and real-world UI polish.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Sparkles className="w-4 h-4 text-swiggy" />
            {filtered.length} restaurants
          </div>
        </div>

        <section className="mt-7">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-900">Top Picks</h3>
            <div className="text-sm font-semibold text-slate-500">Popular Near You</div>
          </div>

          <div className="mt-3 flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="min-w-[280px] w-[280px]">
                    <RestaurantCardSkeleton />
                  </div>
                ))
              : topPicks.length === 0
                ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 text-slate-600">
                      No top picks match your filters.
                    </div>
                  )
                : topPicks.map((restaurant) => (
                    <div key={restaurant.id} className="min-w-[280px] w-[280px]">
                      <RestaurantCard
                        restaurant={restaurant}
                        onClick={() => navigate(`/menu/${restaurant.id}`)}
                      />
                    </div>
                  ))}
          </div>
        </section>

        <section className="mt-10">
          <h3 className="text-lg font-extrabold text-slate-900">
            Restaurants for you
          </h3>

          {loading ? (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <RestaurantCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-8 text-center">
              <div className="text-xl font-bold text-slate-900">
                No matches found
              </div>
              <div className="mt-1 text-slate-600">
                Try clearing filters or searching with a different keyword.
              </div>
              <button
                type="button"
                onClick={() => setFilters(defaultFilters)}
                className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-swiggy text-white font-bold hover:bg-swiggy-600 transition shadow"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  onClick={() => navigate(`/menu/${restaurant.id}`)}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
