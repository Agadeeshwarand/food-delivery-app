import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useSearch } from '../contexts/SearchContext';
import { useNavigate } from '../hooks/useNavigate';
import { ClipboardList, LogOut, MapPin, Search, ShoppingCart, User, Utensils } from 'lucide-react';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const { getItemCount } = useCart();
  const { query, setQuery } = useSearch();
  const navigate = useNavigate();
  const [location, setLocation] = useState('Tiruchengode');

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <nav className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center gap-3">
          <div className="flex items-center gap-3 min-w-[220px]">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Utensils className="w-8 h-8 text-swiggy" />
              <span className="text-xl font-bold tracking-tight text-slate-900">
                FoodExpress
              </span>
            </button>

            <div className="hidden md:flex items-center gap-2 pl-3 border-l border-slate-200">
              <MapPin className="w-4 h-4 text-swiggy" />
              <div className="leading-tight">
                <div className="text-[11px] text-slate-500">Delivering to</div>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="text-sm font-semibold text-slate-900 bg-transparent outline-none cursor-pointer"
                >
                  <option value="Tiruchengode">Tiruchengode</option>
                  <option value="Erode">Erode</option>
                  <option value="Salem">Salem</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex-1 flex items-center">
            <div className="w-full max-w-2xl mx-auto">
              <div className="relative">
                <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for restaurants or cuisines"
                  className="w-full h-11 pl-10 pr-4 rounded-full bg-slate-50 border border-slate-200 focus:border-swiggy focus:ring-2 focus:ring-swiggy/20 outline-none transition"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 min-w-[220px]">
            {user ? (
              <>
                <button
                  onClick={() => navigate('/orders')}
                  className="p-2.5 rounded-full hover:bg-slate-100 transition"
                  aria-label="Order history"
                  title="Orders"
                >
                  <ClipboardList className="w-5 h-5 text-slate-800" />
                </button>

                <button
                  onClick={() => navigate('/cart')}
                  className="relative p-2.5 rounded-full hover:bg-slate-100 transition"
                  aria-label="Open cart"
                >
                  <ShoppingCart className="w-5 h-5 text-slate-800" />
                  {getItemCount() > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-swiggy text-white text-[11px] rounded-full min-w-5 h-5 px-1 flex items-center justify-center shadow">
                      {getItemCount()}
                    </span>
                  )}
                </button>

                <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-slate-50 border border-slate-200">
                  <User className="w-4 h-4 text-slate-700" />
                  <span className="text-sm font-medium text-slate-700 max-w-[160px] truncate">
                    {user.name || user.email}
                  </span>
                </div>

                <button
                  onClick={handleSignOut}
                  className="p-2.5 rounded-full hover:bg-slate-100 transition"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5 text-slate-800" />
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-2 text-swiggy hover:bg-swiggy/10 rounded-full transition font-semibold"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-4 py-2 bg-swiggy text-white rounded-full hover:bg-swiggy-600 transition font-semibold shadow"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
