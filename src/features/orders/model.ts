export type PaymentMethod = 'COD' | 'UPI' | 'CARD' | 'PAYPAL';

export type DeliveryAddress = {
  name: string;
  phone: string;
  addressLine1: string;
  landmark?: string;
  city: string;
  pincode: string;
};

export type OrderStatus =
  | 'ORDER_PLACED'
  | 'PREPARING'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED';

// Backend-driven order types (PostgreSQL is the source of truth)
export type BackendOrderItem = {
  id: string;
  menuItemId: string;
  quantity: number;
  price: number;
  nameSnapshot: string;
  imageSnapshot?: string | null;
};

export type BackendPayment = {
  id: string;
  paymentMethod: 'COD' | 'UPI' | 'CARD' | 'RAZORPAY' | 'PAYPAL';
  paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED';
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  paypalOrderId?: string | null;
  paypalCaptureId?: string | null;
};

export type BackendOrder = {
  id: string;
  userId: string;
  subtotalAmount: number;
  deliveryFee: number;
  taxes: number;
  grandTotal: number;
  status: 'PLACED' | 'PREPARING' | 'OUT_FOR_DELIVERY' | 'DELIVERED';
  paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED';
  deliveryName: string;
  deliveryPhone: string;
  deliveryAddress: string;
  deliveryLandmark?: string | null;
  deliveryCity: string;
  deliveryPincode: string;
  createdAt: string;
  updatedAt: string;
  items: BackendOrderItem[];
  payment?: BackendPayment | null;
};

