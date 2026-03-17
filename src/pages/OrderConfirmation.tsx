import { CheckCircle2, Clock3, MapPin, PackageOpen } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from '../hooks/useNavigate';
import { apiFetch } from '../lib/api';
import { BackendOrder } from '../features/orders/model';

export default function OrderConfirmation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<BackendOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await apiFetch<BackendOrder>(`/api/orders/${id}`);
        setOrder(data);
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-700 font-semibold">Loading order…</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 py-12">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-8 text-center">
            <div className="text-2xl font-extrabold text-slate-900">Order not found</div>
            <div className="mt-2 text-slate-600">Try placing a new order.</div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-6 bg-swiggy text-white px-6 py-3 rounded-full font-bold hover:bg-swiggy-600 transition shadow"
            >
              Go home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-soft overflow-hidden">
          <div className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                  <div className="text-2xl md:text-3xl font-extrabold text-slate-900">
                    Your order has been placed!
                  </div>
                </div>
                <div className="mt-2 text-slate-600">
                  Order ID: <span className="font-bold text-slate-900">{order.id}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200">
                  <Clock3 className="w-4 h-4 text-swiggy" />
                  <span className="text-sm font-semibold text-slate-700">
                    ETA ~ 30 mins
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/track/${order.id}`)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 text-white font-extrabold hover:bg-slate-800 transition shadow"
                >
                  <PackageOpen className="w-4 h-4" />
                  Track order
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-slate-50 rounded-3xl border border-slate-200 p-6">
                <div className="text-lg font-extrabold text-slate-900">Items</div>
                <div className="mt-4 space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate">
                          {item.nameSnapshot}
                        </div>
                        <div className="text-sm text-slate-600">
                          ₹{item.price} × {item.quantity}
                        </div>
                      </div>
                      <div className="font-extrabold text-slate-900">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4 flex items-center justify-between">
                  <span className="text-base font-extrabold text-slate-900">Total paid</span>
                  <span className="text-xl font-extrabold text-slate-900">
                    ₹{order.grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-6">
                <div className="text-lg font-extrabold text-slate-900">Delivery</div>
                <div className="mt-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-swiggy mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">{order.deliveryName}</div>
                    <div className="text-sm text-slate-700">{order.deliveryPhone}</div>
                    <div className="mt-2 text-sm text-slate-600">
                      {order.deliveryAddress}
                      {order.deliveryLandmark ? `, ${order.deliveryLandmark}` : ''}
                      <br />
                      {order.deliveryCity} - {order.deliveryPincode}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-sm font-semibold text-slate-600">Payment</div>
                  <div className="mt-1 font-extrabold text-slate-900">
                    {order.payment?.paymentMethod === 'COD'
                      ? 'Cash on Delivery'
                      : order.payment?.paymentMethod === 'UPI'
                        ? 'UPI'
                        : order.payment?.paymentMethod === 'CARD'
                          ? 'Card'
                          : 'Razorpay'}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    Status: <span className="font-semibold">{order.paymentStatus}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="mt-8 w-full bg-swiggy text-white py-3 rounded-2xl font-extrabold hover:bg-swiggy-600 transition shadow"
                >
                  Order more
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

