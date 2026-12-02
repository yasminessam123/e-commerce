export type PaymentMethodType = "card" | "cash";

export type OrderUser = {
  _id: string;
  name: string;
  email: string;
  phone: string;
};

export type ShippingAddress = {
  details: string;
  city: string;
  phone: string;
  postalCode?: string;
};

export type OrderCartItem = {
  _id: string;
  count: number;
  price: number;
  product: {
    _id: string;
    id?: string;
    title: string;
    imageCover?: string;
    ratingsAverage?: number;
    category?: { _id: string; name: string };
    brand?: { _id: string; name: string };
  };
};

export type Order = {
  _id: string;
  id: number;
  user: OrderUser;
  cartItems: OrderCartItem[];
  shippingAddress?: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: PaymentMethodType;
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string; 
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
};