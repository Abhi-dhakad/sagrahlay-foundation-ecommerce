export type OilSize = '500ml' | '1L' | '5L';

export type OilCategory =
  | 'All'
  | 'Traditional Robust'
  | 'Everyday Culinary'
  | 'Wellness & Care';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export type OilVisualType =
  | 'mustard'
  | 'groundnut'
  | 'sesame'
  | 'coconut'
  | 'sunflower';

export interface SizeVariant {
  price: number;
  compareAt: number;
  sku: string;
  weightLabel: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  botanicalName: string;
  category: Exclude<OilCategory, 'All'>;
  visualType: OilVisualType;
  origin: string;
  extractionMethod: string;
  smokePoint: string;
  aromaNotes: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  sizes: Record<OilSize, SizeVariant>;
  rating: number;
  reviewCount: number;
  availabilityNote: string;
  colors: {
    liquidTop: string;
    liquidBottom: string;
    labelTint: string;
    accent: string;
  };
}

export interface CartItem {
  productId: string;
  size: OilSize;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface DetectedLocation {
  city: string;
  area: string;
  region: string;
  country: string;
  postalCode: string;
  formattedAddress: string;
  latitude?: number;
  longitude?: number;
  status: 'detecting' | 'resolved' | 'unavailable';
  errorMessage?: string;
}

export interface CustomerAccount {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: Partial<ShippingAddress>;
  detectedLocation?: DetectedLocation;
  createdAt: string;
}

export type PaymentMethod = 'card' | 'upi' | 'cod';

export type OrderStage =
  | 'Order Placed'
  | 'Cold-Pressed & Bottled'
  | 'Quality Inspected'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  visualType: OilVisualType;
  size: OilSize;
  quantity: number;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  customerEmail: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentSummary: string;
  shippingAddress: ShippingAddress;
  stage: OrderStage;
  createdAt: string;
  estimatedDelivery: string;
  batchCode: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  oilPurchased: string;
  rating: number;
  quote: string;
}

export type PolicyKey = 'privacy' | 'terms' | 'refund';
