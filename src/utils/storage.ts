import { CartItem, CustomerAccount, OrderRecord } from '../types/store';
import { SAMPLE_ORDERS } from '../data/products';

const KEYS = {
  CART: 'sagrahlay_cart_v1',
  WISHLIST: 'sagrahlay_wishlist_v1',
  ACCOUNTS: 'sagrahlay_mobile_accounts_v1',
  SESSION_PHONE: 'sagrahlay_session_phone_v1',
  ORDERS: 'sagrahlay_orders_v1',
  NEWSLETTER: 'sagrahlay_newsletter_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const storage = {
  getCart: (): CartItem[] => safeRead<CartItem[]>(KEYS.CART, []),
  saveCart: (cart: CartItem[]) => safeWrite(KEYS.CART, cart),

  getWishlist: (): string[] => safeRead<string[]>(KEYS.WISHLIST, []),
  saveWishlist: (ids: string[]) => safeWrite(KEYS.WISHLIST, ids),

  getAccounts: (): CustomerAccount[] => safeRead<CustomerAccount[]>(KEYS.ACCOUNTS, []),
  saveAccounts: (accounts: CustomerAccount[]) => safeWrite(KEYS.ACCOUNTS, accounts),

  getSessionPhone: (): string | null => safeRead<string | null>(KEYS.SESSION_PHONE, null),
  saveSessionPhone: (phone: string | null) => safeWrite(KEYS.SESSION_PHONE, phone),

  getOrders: (): OrderRecord[] => {
    const existing = safeRead<OrderRecord[] | null>(KEYS.ORDERS, null);
    if (!existing) {
      safeWrite(KEYS.ORDERS, SAMPLE_ORDERS);
      return SAMPLE_ORDERS;
    }
    return existing;
  },
  saveOrders: (orders: OrderRecord[]) => safeWrite(KEYS.ORDERS, orders),

  getSubscribers: (): string[] => safeRead<string[]>(KEYS.NEWSLETTER, []),
  saveSubscribers: (emails: string[]) => safeWrite(KEYS.NEWSLETTER, emails),
};
