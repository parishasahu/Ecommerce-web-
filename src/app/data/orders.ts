import { Product, productsData } from './products';

export type OrderStatus = 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  size: string;
  color: string;
  price: string; // Stored as string for easy display, or calculate dynamically
}

export interface OrderAddress {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

export interface OrderData {
  id: string;
  date: string;
  status: OrderStatus;
  timeline: {
    placed: boolean;
    processing: boolean;
    shipped: boolean;
    outForDelivery: boolean;
    delivered: boolean;
  };
  estimatedDelivery: string;
  items: OrderItem[];
  paymentMethod: string;
  shippingAddress: OrderAddress;
  subtotal: number;
  shipping: number;
  taxes: number;
  discount: number;
  total: number;
}

export const ordersData: OrderData[] = [
  {
    id: 'AURA-2025-X849',
    date: 'October 12, 2025',
    status: 'Delivered',
    timeline: { placed: true, processing: true, shipped: true, outForDelivery: true, delivered: true },
    estimatedDelivery: 'October 15, 2025',
    items: [
      { id: 'item-1', product: productsData[0], quantity: 1, size: 'M', color: 'Camel', price: '₹42,000' }
    ],
    paymentMethod: 'Visa ending in 4242',
    shippingAddress: {
      name: 'Eleanor Vance',
      addressLine1: '142 Knightsbridge',
      city: 'London',
      state: 'Greater London',
      zip: 'SW1X 7PA',
      country: 'United Kingdom',
      phone: '+44 7700 900077'
    },
    subtotal: 42000,
    shipping: 0,
    taxes: 0,
    discount: 0,
    total: 42000
  },
  {
    id: 'AURA-2025-Y112',
    date: 'September 28, 2025',
    status: 'Shipped',
    timeline: { placed: true, processing: true, shipped: true, outForDelivery: false, delivered: false },
    estimatedDelivery: 'October 2, 2025',
    items: [
      { id: 'item-2', product: productsData[1], quantity: 1, size: 'S', color: 'Ivory', price: '₹12,499' },
      { id: 'item-3', product: productsData[3], quantity: 1, size: 'M', color: 'Navy', price: '₹16,999' }
    ],
    paymentMethod: 'UPI - Google Pay',
    shippingAddress: {
      name: 'Eleanor Vance',
      addressLine1: '142 Knightsbridge',
      city: 'London',
      state: 'Greater London',
      zip: 'SW1X 7PA',
      country: 'United Kingdom',
      phone: '+44 7700 900077'
    },
    subtotal: 29498,
    shipping: 1500,
    taxes: 0,
    discount: 0,
    total: 30998
  }
];

export function getOrderById(id: string): OrderData | undefined {
  return ordersData.find(o => o.id === id);
}
