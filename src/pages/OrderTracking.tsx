import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Circle, Package, Truck, UtensilsCrossed } from 'lucide-react';
import { useParams, useNavigate } from '../hooks/useNavigate';
import { apiFetch, getApiUrl } from '../lib/api';
import { BackendOrder } from '../features/orders/model';

type StepKey = BackendOrder['status'];

const STEPS: { key: StepKey; label: string; icon: any }[] = [
  { key: 'PLACED', label: 'Order Placed', icon: Package },
  { key: 'PREPARING', label: 'Preparing', icon: UtensilsCrossed },
  { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: Truck },
  { key: 'DELIVERED', label: 'Delivered', icon: CheckCircle2 },
];

export default function OrderTracking() {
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

  const currentIndex = useMemo(() => {
    if (!order) return 0;
    return Math.max(0, STEPS.findIndex((s) => s.key === order.status));
  }, [order]);

  useEffect(() => {
    let socket: any;
    if (!id) return;

    const connect = async () => {
      const { io } = await import('socket.io-client');
      socket = io(getApiUrl(), { transports: ['websocket'] });
      socket.emit('subscribeOrder', { orderId: id });
      socket.on('orderStatusUpdate', (evt: any) => {
        if (evt?.orderId !== id) return;
        setOrder((prev) => (prev ? { ...prev, status: evt.status } : prev));
      });
    };

    connect();
    return () => {
      try {
        socket?.emit?.('unsubscribeOrder', { orderId: id });
        socket?.disconnect?.();
      } catch {
        // ignore
      }
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-700 font-semibold">Loading tracking…</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 py-12">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-8 text-center">
            <div className="text-2xl font-extrabold text-slate-900">Tracking unavailable</div>
            <div className="mt-2 text-slate-600">Order not found.</div>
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
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-slate-600">Tracking</div>
            <div className="text-2xl font-extrabold text-slate-900">Order {order.id}</div>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/order/${order.id}`)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 transition font-semibold text-slate-800 shadow-soft"
          >
            <Package className="w-4 h-4" />
            Order details
          </button>
        </div>

        <div className="mt-8 bg-white rounded-3xl border border-slate-100 shadow-soft p-6 md:p-8">
          <div className="text-lg font-extrabold text-slate-900">Live status</div>
          <div className="mt-1 text-sm text-slate-600">
            Updates every few seconds (simulation)
          </div>

          <div className="mt-6 space-y-4">
            {STEPS.map((s, idx) => {
              const done = idx < currentIndex;
              const active = idx === currentIndex;
              const Icon = s.icon;
              return (
                <div
                  key={s.key}
                  className={[
                    'flex items-start gap-4 p-4 rounded-2xl border transition',
                    done
                      ? 'border-emerald-200 bg-emerald-50'
                      : active
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50',
                  ].join(' ')}
                >
                  <div className="mt-0.5">
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    ) : active ? (
                      <Icon className="w-5 h-5 text-white" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className={active ? 'font-extrabold' : 'font-bold text-slate-900'}>
                      {s.label}
                    </div>
                    <div
                      className={
                        active ? 'text-white/80 text-sm' : 'text-slate-600 text-sm'
                      }
                    >
                      {done
                        ? 'Completed'
                        : active
                          ? 'In progress…'
                          : 'Pending'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="text-sm text-slate-600">Total</div>
            <div className="text-xl font-extrabold text-slate-900">
              ₹{order.grandTotal.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

