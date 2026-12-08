import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Smartphone, Truck, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import {
  CartItem,
  CustomerAccount,
  OrderRecord,
  PaymentMethod,
  Product,
  ShippingAddress,
} from '../types/store';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  currentAccount: CustomerAccount | null;
  onClose: () => void;
  onOrderComplete: (order: OrderRecord) => void;
}

const FREE_SHIPPING_THRESHOLD = 999;

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  products,
  currentAccount,
  onClose,
  onOrderComplete,
}) => {
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    postalCode: '',
    country: 'India',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (currentAccount) {
      const detected = currentAccount.detectedLocation;
      setAddress((prev) => ({
        ...prev,
        fullName:
          currentAccount.name && currentAccount.name !== 'Sagrahlay Member'
            ? currentAccount.name
            : prev.fullName,
        email: currentAccount.email || prev.email,
        phone: currentAccount.phone || prev.phone,
        street:
          currentAccount.address?.street ||
          (detected?.status === 'resolved' ? detected.area : '') ||
          prev.street,
        city:
          currentAccount.address?.city ||
          (detected?.status === 'resolved' ? detected.city : '') ||
          prev.city,
        postalCode:
          currentAccount.address?.postalCode ||
          (detected?.status === 'resolved' ? detected.postalCode : '') ||
          prev.postalCode,
        country:
          currentAccount.address?.country ||
          (detected?.status === 'resolved' && detected.country ? detected.country : '') ||
          prev.country,
      }));
    }
  }, [currentAccount, isOpen]);

  if (!isOpen) return null;

  const enrichedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const unitPrice = product.sizes[item.size].price;
      return {
        productId: product.id,
        name: product.name,
        visualType: product.visualType,
        size: item.size,
        quantity: item.quantity,
        unitPrice,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = enrichedItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 79;
  const total = subtotal + shippingFee;

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (
      !address.fullName.trim() ||
      !address.email.trim() ||
      !address.phone.trim() ||
      !address.street.trim() ||
      !address.city.trim() ||
      !address.postalCode.trim()
    ) {
      setErrorMsg('Please complete all delivery address fields.');
      return;
    }

    if (paymentMethod === 'card') {
      const rawCard = cardNumber.replace(/\s/g, '');
      if (rawCard.length < 12 || cardExpiry.length < 5 || cardCvv.length < 3) {
        setErrorMsg('Please enter valid card number, expiry (MM/YY), and CVV.');
        return;
      }
    }

    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      setErrorMsg('Please enter a valid UPI ID (for example, name@bank).');
      return;
    }

    setIsProcessing(true);
    window.setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 8999);
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 4);

      const paymentSummary =
        paymentMethod === 'card'
          ? `Card ending in ${cardNumber.replace(/\s/g, '').slice(-4) || '4242'}`
          : paymentMethod === 'upi'
            ? `UPI (${upiId})`
            : 'Cash on Delivery';

      const newOrder: OrderRecord = {
        id: `SGF-2026-${randomNum}`,
        customerEmail: address.email.trim().toLowerCase(),
        items: enrichedItems,
        subtotal,
        shippingFee,
        total,
        paymentMethod,
        paymentSummary,
        shippingAddress: { ...address },
        stage: 'Order Placed',
        createdAt: new Date().toISOString(),
        estimatedDelivery: deliveryDate.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        batchCode: `BATCH-SG-${randomNum.toString().slice(0, 3)}`,
      };

      setIsProcessing(false);
      onOrderComplete(newOrder);
    }, 950);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F291C]/65 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-heading"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-4xl bg-[#F8F3E8] border border-[#183D2B]/15 shadow-2xl my-auto overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-[#183D2B]/12 flex items-center justify-between bg-[#FDFBF7]">
            <div>
              <h2 id="checkout-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#183D2B]">
                Secure Checkout
              </h2>
              <p className="text-xs text-[#795438]">
                Direct from our cold-press mill to your kitchen
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout"
              className="w-10 h-10 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Form Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#183D2B]/12">
              {errorMsg && (
                <div className="p-3.5 bg-[#795438]/10 border border-[#795438]/30 text-xs font-medium text-[#795438]">
                  {errorMsg}
                </div>
              )}

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#183D2B] mb-3.5">
                  01. Delivery Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#795438] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      placeholder="Aarav Sharma"
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#795438] mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={address.email}
                      onChange={(e) => setAddress({ ...address, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#795438] mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      placeholder="+91 98290 44120"
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#795438] mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="Jaipur"
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#795438] mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      placeholder="14 Heritage Banyan Lane, C-Scheme"
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#795438] mb-1">Postal Code</label>
                    <input
                      type="text"
                      required
                      value={address.postalCode}
                      onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                      placeholder="302001"
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#795438] mb-1">Country</label>
                    <input
                      type="text"
                      required
                      value={address.country}
                      onChange={(e) => setAddress({ ...address, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Gateway Section */}
              <div className="pt-4 border-t border-[#183D2B]/10">
                <h3 className="font-serif text-xl font-semibold text-[#183D2B] mb-3.5">
                  02. Payment Gateway
                </h3>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 border text-xs font-medium flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#183D2B] text-[#F8F3E8] border-[#183D2B]'
                        : 'bg-[#FDFBF7] text-[#183D2B] border-[#183D2B]/20 hover:border-[#183D2B]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 border text-xs font-medium flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'bg-[#183D2B] text-[#F8F3E8] border-[#183D2B]'
                        : 'bg-[#FDFBF7] text-[#183D2B] border-[#183D2B]/20 hover:border-[#183D2B]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>UPI / Bank</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 border text-xs font-medium flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#183D2B] text-[#F8F3E8] border-[#183D2B]'
                        : 'bg-[#FDFBF7] text-[#183D2B] border-[#183D2B]/20 hover:border-[#183D2B]'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>Cash on Delivery</span>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-[#FDFBF7] border border-[#183D2B]/15 space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-[#795438] mb-1">Card Number</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-3.5 py-2 bg-[#F8F3E8] border border-[#183D2B]/20 text-sm tabular-nums text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#795438] mb-1">Expiry Date</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                          placeholder="08/29"
                          className="w-full px-3.5 py-2 bg-[#F8F3E8] border border-[#183D2B]/20 text-sm tabular-nums text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#795438] mb-1">CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          placeholder="•••"
                          className="w-full px-3.5 py-2 bg-[#F8F3E8] border border-[#183D2B]/20 text-sm tabular-nums text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="p-4 bg-[#FDFBF7] border border-[#183D2B]/15">
                    <label className="block text-xs font-medium text-[#795438] mb-1">UPI Handle</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@okaxis"
                      className="w-full px-3.5 py-2 bg-[#F8F3E8] border border-[#183D2B]/20 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                    />
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="p-4 bg-[#FDFBF7] border border-[#183D2B]/15 text-xs text-[#4D5E53] leading-relaxed">
                    <p className="font-semibold text-[#183D2B] mb-1">
                      Pay ₹{total.toLocaleString('en-IN')} upon delivery
                    </p>
                    <p>
                      Complimentary shipping applies above ₹999. Please keep exact change or digital scan ready at doorstep inspection.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Order Summary Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#F2EBD9] flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#183D2B] mb-4">
                  Order Summary
                </h3>

                <ul className="divide-y divide-[#183D2B]/10 max-h-60 overflow-y-auto pr-1">
                  {enrichedItems.map((item) => (
                    <li key={`${item.productId}-${item.size}`} className="py-3 flex justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium text-[#183D2B]">{item.name}</p>
                        <p className="text-xs text-[#795438]">
                          {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="tabular-nums font-medium text-[#183D2B]">
                        ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-[#183D2B]/12 space-y-2 text-sm text-[#4D5E53]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#183D2B]">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Insulated Glass Shipping</span>
                    <span className="tabular-nums text-[#183D2B]">
                      {shippingFee === 0 ? 'Complimentary' : `₹${shippingFee.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#183D2B]/15 flex justify-between text-lg font-semibold text-[#183D2B]">
                    <span>Total Due</span>
                    <span className="tabular-nums">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  disabled={isProcessing || enrichedItems.length === 0}
                  className="w-full py-3.5 px-6 bg-[#183D2B] text-[#F8F3E8] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#0F291C] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#D9A441]" />
                      <span>Authorizing Payment...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-[#D9A441]" />
                      <span>Complete Order · ₹{total.toLocaleString('en-IN')}</span>
                    </>
                  )}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#795438]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#183D2B]" />
                  <span>256-bit encrypted checkout · 100% breakage guarantee</span>
                </p>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
