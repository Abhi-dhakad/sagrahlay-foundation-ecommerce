import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, CheckCircle2, Truck, PackageCheck } from 'lucide-react';
import { OrderRecord, OrderStage } from '../types/store';

interface OrderTrackingModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  initialOrderId: string | null;
  onClose: () => void;
  onAdvanceStage: (orderId: string) => void;
}

const STAGES: OrderStage[] = [
  'Order Placed',
  'Cold-Pressed & Bottled',
  'Quality Inspected',
  'Out for Delivery',
  'Delivered',
];

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  orders,
  initialOrderId,
  onClose,
  onAdvanceStage,
}) => {
  const [queryId, setQueryId] = useState(initialOrderId || 'SGF-2026-1042');
  const [searchedId, setSearchedId] = useState(initialOrderId || 'SGF-2026-1042');

  useEffect(() => {
    if (initialOrderId) {
      setQueryId(initialOrderId);
      setSearchedId(initialOrderId);
    }
  }, [initialOrderId, isOpen]);

  if (!isOpen) return null;

  const matchedOrder = orders.find(
    (o) => o.id.trim().toUpperCase() === searchedId.trim().toUpperCase()
  );

  const currentStageIdx = matchedOrder ? STAGES.indexOf(matchedOrder.stage) : -1;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedId(queryId);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F291C]/65 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Order Tracking"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-2xl bg-[#F8F3E8] border border-[#183D2B]/15 shadow-2xl my-auto overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-[#183D2B]/12 flex items-center justify-between bg-[#FDFBF7]">
            <div className="flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-[#183D2B]" />
              <h2 className="font-serif text-2xl font-semibold text-[#183D2B]">
                Live Harvest & Order Tracking
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order tracking"
              className="w-10 h-10 flex items-center justify-center text-[#183D2B] hover:bg-[#183D2B]/8 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#795438] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={queryId}
                  onChange={(e) => setQueryId(e.target.value)}
                  placeholder="Enter Order ID (e.g. SGF-2026-1042)"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/20 text-sm text-[#183D2B] tabular-nums focus:outline-none focus:border-[#183D2B]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#183D2B] text-[#F8F3E8] text-xs font-medium hover:bg-[#0F291C] transition-colors cursor-pointer whitespace-nowrap"
              >
                Track Order
              </button>
            </form>

            {orders.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#795438]">
                <span>Recent orders:</span>
                {orders.slice(0, 4).map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => {
                      setQueryId(o.id);
                      setSearchedId(o.id);
                    }}
                    className="underline underline-offset-4 text-[#183D2B] hover:text-[#795438] tabular-nums cursor-pointer"
                  >
                    {o.id}
                  </button>
                ))}
              </div>
            )}

            {!matchedOrder ? (
              <div className="p-8 bg-[#FDFBF7] border border-[#183D2B]/12 text-center">
                <p className="font-serif text-xl font-semibold text-[#183D2B]">
                  Order not found
                </p>
                <p className="mt-1 text-sm text-[#4D5E53]">
                  Double-check your Sagrahlay order code (for example, SGF-2026-1042).
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Confirmed Banner */}
                <div className="p-5 bg-[#183D2B] text-[#F8F3E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#D9A441] font-medium">
                      <PackageCheck className="w-4 h-4" />
                      <span className="tabular-nums">{matchedOrder.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{matchedOrder.batchCode}</span>
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-semibold">
                      {matchedOrder.stage}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="block text-xs text-[#F8F3E8]/70">Estimated Arrival</span>
                    <span className="text-sm font-medium text-[#F8F3E8]">
                      {matchedOrder.estimatedDelivery}
                    </span>
                  </div>
                </div>

                {/* 5-Stage Progress Steps */}
                <div className="space-y-3">
                  {STAGES.map((stage, idx) => {
                    const completed = idx <= currentStageIdx;
                    const isCurrent = idx === currentStageIdx;
                    return (
                      <div key={stage} className="flex items-center gap-3.5">
                        <div
                          className={`w-7 h-7 flex items-center justify-center shrink-0 border text-xs font-semibold tabular-nums transition-colors ${
                            completed
                              ? 'bg-[#183D2B] border-[#183D2B] text-[#D9A441]'
                              : 'bg-[#FDFBF7] border-[#183D2B]/20 text-[#795438]'
                          }`}
                        >
                          {completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                        </div>
                        <div className="flex-1 flex items-center justify-between border-b border-[#183D2B]/8 pb-2.5">
                          <span
                            className={`text-sm ${
                              isCurrent
                                ? 'font-semibold text-[#183D2B]'
                                : completed
                                  ? 'text-[#183D2B]'
                                  : 'text-[#4D5E53]/65'
                            }`}
                          >
                            {stage}
                          </span>
                          <span className="text-xs text-[#795438]">
                            {isCurrent ? 'Active Stage' : completed ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {currentStageIdx < STAGES.length - 1 && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onAdvanceStage(matchedOrder.id)}
                      className="px-4 py-2 border border-[#183D2B]/25 text-xs font-medium text-[#183D2B] hover:bg-[#183D2B] hover:text-[#F8F3E8] transition-colors cursor-pointer"
                    >
                      Simulate Next Delivery Milestone
                    </button>
                  </div>
                )}

                {/* Receipt Summary */}
                <div className="p-5 bg-[#FDFBF7] border border-[#183D2B]/12 space-y-3 text-sm">
                  <div className="flex justify-between text-xs text-[#795438]">
                    <span>Delivering to {matchedOrder.shippingAddress.fullName}</span>
                    <span>{matchedOrder.paymentSummary}</span>
                  </div>
                  <p className="text-xs text-[#4D5E53]">
                    {matchedOrder.shippingAddress.street}, {matchedOrder.shippingAddress.city}{' '}
                    {matchedOrder.shippingAddress.postalCode}, {matchedOrder.shippingAddress.country}
                  </p>
                  <div className="pt-3 border-t border-[#183D2B]/10 space-y-1.5">
                    {matchedOrder.items.map((item) => (
                      <div key={`${item.productId}-${item.size}`} className="flex justify-between text-xs text-[#183D2B]">
                        <span>
                          {item.name} ({item.size} × {item.quantity})
                        </span>
                        <span className="tabular-nums font-medium">
                          ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#183D2B]/10 flex justify-between font-semibold text-[#183D2B]">
                    <span>Order Total</span>
                    <span className="tabular-nums">₹{matchedOrder.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
