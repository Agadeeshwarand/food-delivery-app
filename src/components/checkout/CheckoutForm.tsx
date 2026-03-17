import { ReactNode } from 'react';
import { CreditCard, Landmark, Smartphone, Wallet } from 'lucide-react';
import { DeliveryAddress, PaymentMethod } from '../../features/orders/model';

type Props = {
  value: DeliveryAddress;
  onChange: (next: DeliveryAddress) => void;
  payment: PaymentMethod;
  onPaymentChange: (next: PaymentMethod) => void;
  disabled?: boolean;
};

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <div className="text-sm font-semibold text-slate-700">{label}</div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full h-11 px-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-swiggy focus:ring-2 focus:ring-swiggy/20 outline-none transition"
      />
    </label>
  );
}

function PayOption({
  selected,
  title,
  subtitle,
  icon,
  onClick,
}: {
  selected: boolean;
  title: string;
  subtitle: string;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'w-full text-left rounded-2xl border p-4 transition flex items-start gap-3',
        selected
          ? 'border-slate-900 bg-slate-900 text-white shadow'
          : 'border-slate-200 bg-white hover:bg-slate-50',
      ].join(' ')}
    >
      <div className={selected ? 'text-white' : 'text-slate-800'}>{icon}</div>
      <div className="min-w-0">
        <div className="font-extrabold truncate">{title}</div>
        <div className={selected ? 'text-white/80 text-sm' : 'text-slate-600 text-sm'}>
          {subtitle}
        </div>
      </div>
    </button>
  );
}

export default function CheckoutForm({
  value,
  onChange,
  payment,
  onPaymentChange,
  disabled,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-6">
        <div className="text-lg font-extrabold text-slate-900">Delivery address</div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="Full name"
            value={value.name}
            onChange={(v) => onChange({ ...value, name: v })}
            placeholder="Your name"
          />
          <Field
            label="Phone"
            value={value.phone}
            onChange={(v) => onChange({ ...value, phone: v })}
            placeholder="10-digit number"
            type="tel"
          />
          <div className="sm:col-span-2">
            <Field
              label="Address"
              value={value.addressLine1}
              onChange={(v) => onChange({ ...value, addressLine1: v })}
              placeholder="House no, street, area"
            />
          </div>
          <Field
            label="Landmark (optional)"
            value={value.landmark || ''}
            onChange={(v) => onChange({ ...value, landmark: v })}
            placeholder="Near…"
          />
          <Field
            label="City"
            value={value.city}
            onChange={(v) => onChange({ ...value, city: v })}
            placeholder="City"
          />
          <Field
            label="Pincode"
            value={value.pincode}
            onChange={(v) => onChange({ ...value, pincode: v })}
            placeholder="6-digit pincode"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-6">
        <div className="text-lg font-extrabold text-slate-900">Payment</div>
        <div className="mt-4 grid grid-cols-1 gap-3">
          <PayOption
            selected={payment === 'COD'}
            title="Cash on Delivery"
            subtitle="Pay when you receive your order"
            icon={<Landmark className="w-5 h-5" />}
            onClick={() => onPaymentChange('COD')}
          />
          <PayOption
            selected={payment === 'UPI'}
            title="UPI (Mock)"
            subtitle="GPay / PhonePe / Paytm"
            icon={<Smartphone className="w-5 h-5" />}
            onClick={() => onPaymentChange('UPI')}
          />
          <PayOption
            selected={payment === 'CARD'}
            title="Card (Mock)"
            subtitle="Visa / MasterCard / RuPay"
            icon={<CreditCard className="w-5 h-5" />}
            onClick={() => onPaymentChange('CARD')}
          />
          <PayOption
            selected={payment === 'PAYPAL'}
            title="PayPal"
            subtitle="Pay securely using PayPal"
            icon={<Wallet className="w-5 h-5" />}
            onClick={() => onPaymentChange('PAYPAL')}
          />
        </div>

        {disabled ? (
          <div className="mt-4 text-sm text-slate-500">
            Add items to cart to proceed.
          </div>
        ) : null}
      </div>
    </div>
  );
}

