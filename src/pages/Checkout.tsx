import { useMemo, useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from '../hooks/useNavigate';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';
import { DeliveryAddress, PaymentMethod } from '../features/orders/model';
import { apiFetch } from '../lib/api';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';

export default function Checkout() {
  const { cart, getSubtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { push } = useToast();
  const [loading, setLoading] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>('COD');
  const [pendingOrderId, setPendingOrderId] = useState<string | null>(null);
  const [paypalOrderId, setPaypalOrderId] = useState<string | null>(null);
  const [address, setAddress] = useState<DeliveryAddress>({
    name: user?.name || '',
    phone: '',
    addressLine1: '',
    landmark: '',
    city: 'Tiruchengode',
    pincode: '',
  });

  const estimatedPayable = useMemo(() => getSubtotal(), [getSubtotal]);

  const isAddressValid =
    address.name.trim().length >= 2 &&
    address.phone.trim().length >= 10 &&
    address.addressLine1.trim().length >= 6 &&
    address.city.trim().length >= 2 &&
    address.pincode.trim().length >= 5;

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (cart.length === 0) return;
    if (!isAddressValid) {
      push('Please fill delivery details to place the order.', 'info');
      return;
    }

    setLoading(true);

    try {
      const data = await apiFetch<{ order: { id: string } }>('/api/orders/create', {
        method: 'POST',
        body: JSON.stringify({
          payment_method: payment,
          address,
          cart_items: cart.map((c) => ({ menu_item_id: c.id, quantity: c.quantity })),
        }),
      });

      if (payment === 'PAYPAL') {
        setPendingOrderId(data.order.id);
        setPaypalOrderId(null);
        push('PayPal order created. Complete payment to confirm.', 'info');
        return;
      }

      clearCart();
      push('Order placed successfully!', 'success');
      window.setTimeout(() => navigate(`/order/${data.order.id}`), 250);
    } catch (e: any) {
      push(e?.message || 'Failed to place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center text-slate-600 hover:text-slate-900 mb-8 font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Cart
        </button>

        <div className="flex items-end justify-between gap-4">
          <h1 className="text-3xl font-extrabold text-slate-900">Checkout</h1>
          <div className="text-sm font-semibold text-slate-600">
            Estimated: ₹{estimatedPayable.toFixed(2)}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CheckoutForm
              value={address}
              onChange={setAddress}
              payment={payment}
              onPaymentChange={setPayment}
            />

            {payment === 'PAYPAL' && pendingOrderId ? (
              <div className="mt-6 bg-white rounded-3xl border border-slate-100 shadow-soft p-6">
                <div className="text-lg font-extrabold text-slate-900">Pay with PayPal</div>
                <div className="mt-2 text-sm text-slate-600">
                  Complete payment to confirm your order.
                </div>

                <div className="mt-4">
                  <PayPalScriptProvider
                    options={{
                      clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
                      currency: 'INR',
                      intent: 'capture',
                    }}
                  >
                    <PayPalButtons
                      style={{ layout: 'vertical' }}
                      disabled={loading}
                      createOrder={async () => {
                        const res = await apiFetch<{ paypalOrderId: string }>(
                          '/api/payments/paypal/create',
                          {
                            method: 'POST',
                            body: JSON.stringify({ order_id: pendingOrderId }),
                          }
                        );
                        setPaypalOrderId(res.paypalOrderId);
                        return res.paypalOrderId;
                      }}
                      onApprove={async () => {
                        if (!paypalOrderId) throw new Error('Missing PayPal order id');
                        await apiFetch('/api/payments/paypal/capture', {
                          method: 'POST',
                          body: JSON.stringify({
                            order_id: pendingOrderId,
                            paypal_order_id: paypalOrderId,
                          }),
                        });
                        clearCart();
                        push('Payment successful! Order confirmed.', 'success');
                        window.setTimeout(() => navigate(`/order/${pendingOrderId}`), 250);
                      }}
                      onError={(err) => {
                        push('PayPal payment failed. Please try again.', 'error');
                        // eslint-disable-next-line no-console
                        console.error(err);
                      }}
                    />
                  </PayPalScriptProvider>
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-4">
            <OrderSummary items={cart} />

            <button
              onClick={handlePlaceOrder}
              disabled={loading || (payment === 'PAYPAL' && !!pendingOrderId)}
              className="w-full bg-swiggy text-white py-3.5 rounded-2xl font-extrabold text-lg hover:bg-swiggy-600 transition disabled:opacity-50 shadow"
            >
              {payment === 'PAYPAL'
                ? pendingOrderId
                  ? 'Complete PayPal payment below'
                  : loading
                    ? 'Creating PayPal order…'
                    : 'Continue to PayPal'
                : loading
                  ? 'Placing order…'
                  : 'Place Order'}
            </button>

            {!isAddressValid ? (
              <div className="text-sm text-slate-500">
                Fill delivery details to enable placing the order.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
