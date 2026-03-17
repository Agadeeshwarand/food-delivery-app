import { ArrowLeft, PackageOpen } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from '../hooks/useNavigate';
import { apiFetch } from '../lib/api';
import { BackendOrder } from '../features/orders/model';
import { useAuth } from '../contexts/AuthContext';

function formatTime(ts: number) {
  const d = new Date(ts);
  return d.toLocaleString();
}

function statusLabel(status: BackendOrder['status']) {
  if (status === 'PLACED') return 'Order placed';
  if (status === 'PREPARING') return 'Preparing';
  if (status === 'OUT_FOR_DELIVERY') return 'Out for delivery';
  return 'Delivered';
}

export default function Orders() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orders, setOrders] = useState<BackendOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const run = async () => {
      if (!user) return;
      try {
        setLoading(true);
        setError('');
        const list = await apiFetch<BackendOrder[]>(`/api/orders/user/${user.id}`);
        setOrders(list);
      } catch (e: any) {
        setError(e?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [user]);

  const sorted = useMemo(
    () => [...orders].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [orders]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-slate-600 hover:text-slate-900 mb-8 font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Your Orders</h1>
            <p className="mt-1 text-slate-600">Track and revisit your past orders.</p>
          </div>
          <div className="text-sm font-semibold text-slate-600">
            {loading ? 'Loading…' : `${sorted.length} orders`}
          </div>
        </div>

        {error ? (
          <div className="mt-8 bg-white rounded-3xl border border-slate-100 shadow-soft p-8 text-slate-700">
            {error}
          </div>
        ) : loading ? (
          <div className="mt-8 bg-white rounded-3xl border border-slate-100 shadow-soft p-8 text-slate-700">
            Loading your orders…
          </div>
        ) : sorted.length === 0 ? (
          <div className="mt-8 bg-white rounded-3xl border border-slate-100 shadow-soft p-10 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
              <PackageOpen className="w-7 h-7 text-swiggy" />
            </div>
            <div className="mt-4 text-xl font-extrabold text-slate-900">
              No orders yet
            </div>
            <div className="mt-1 text-slate-600">
              Place your first order and it will appear here.
            </div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-6 bg-swiggy text-white px-6 py-3 rounded-full font-bold hover:bg-swiggy-600 transition shadow"
            >
              Browse restaurants
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4">
            {sorted.map((o) => (
              <div
                key={o.id}
                className="bg-white rounded-3xl border border-slate-100 shadow-soft p-6"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-600">Order ID</div>
                    <div className="text-lg font-extrabold text-slate-900 break-all">
                      {o.id}
                    </div>
                    <div className="mt-1 text-sm text-slate-600">
                      {formatTime(+new Date(o.createdAt))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <div className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-sm font-extrabold text-slate-900">
                      {statusLabel(o.status)}
                    </div>
                    <div className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-sm font-extrabold text-slate-900">
                      Total ₹{o.grandTotal.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4">
                  <div className="text-sm font-semibold text-slate-600">Items</div>
                  <div className="mt-2 text-sm text-slate-800">
                    {o.items.slice(0, 3).map((it) => (
                      <div key={it.id} className="flex items-center justify-between gap-3">
                        <div className="truncate">
                          <span className="font-semibold">{it.nameSnapshot}</span>
                          <span className="text-slate-500"> × {it.quantity}</span>
                        </div>
                        <div className="font-semibold">
                          ₹{(it.price * it.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                    {o.items.length > 3 ? (
                      <div className="mt-1 text-slate-500">
                        + {o.items.length - 3} more items
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/order/${o.id}`)}
                    className="flex-1 bg-slate-900 text-white py-3 rounded-2xl font-extrabold hover:bg-slate-800 transition shadow"
                  >
                    View details
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/track/${o.id}`)}
                    className="flex-1 bg-swiggy text-white py-3 rounded-2xl font-extrabold hover:bg-swiggy-600 transition shadow"
                  >
                    Track order
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

