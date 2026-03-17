import { useEffect, useState } from 'react';
import { useParams, useNavigate } from '../hooks/useNavigate';
import { useCart } from '../contexts/CartContext';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { apiFetch } from '../lib/api';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  isVeg?: boolean;
}

interface Restaurant {
  id: string;
  name: string;
}

export default function Menu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { push } = useToast();

  useEffect(() => {
    if (id) {
      fetchRestaurant();
    }
  }, [id]);

  const fetchRestaurant = async () => {
    const data = await apiFetch<{
      id: string;
      name: string;
      menuItems: MenuItem[];
    }>(`/api/restaurants/${id}/menu`, { auth: false });
    setRestaurant({ id: data.id, name: data.name });
    setMenuItems(data.menuItems);
    setLoading(false);
  };

  const handleAddToCart = (item: MenuItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image || '',
      restaurantId: id || '',
    });
    push('Item added to cart', 'success');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading menu...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Restaurants
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          {restaurant?.name || 'Menu'}
        </h1>

        {menuItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No menu items available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://via.placeholder.com/800x600?text=Food';
                  }}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {item.isVeg ? 'Veg' : 'Non-veg'}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-800">
                      ₹{item.price}
                    </span>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition flex items-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
