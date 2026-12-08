import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Smartphone,
  MapPin,
  LocateFixed,
  Package,
  LogOut,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Check,
  Pencil,
  User,
} from 'lucide-react';
import { CustomerAccount, OrderRecord } from '../types/store';

interface AccountModalProps {
  isOpen: boolean;
  currentAccount: CustomerAccount | null;
  orders: OrderRecord[];
  isDetectingLocation: boolean;
  onClose: () => void;
  onMobileLogin: (formattedPhone: string) => string | null;
  onUpdateProfile: (name: string, email: string) => void;
  onDetectLocation: () => void;
  onUpdateManualLocation: (city: string, postalCode: string) => void;
  onLogout: () => void;
  onTrackOrder: (orderId: string) => void;
}

const COUNTRY_CODES = [
  { code: '+91', label: 'IN +91' },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+971', label: 'AE +971' },
  { code: '+65', label: 'SG +65' },
];

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  currentAccount,
  orders,
  isDetectingLocation,
  onClose,
  onMobileLogin,
  onUpdateProfile,
  onDetectLocation,
  onUpdateManualLocation,
  onLogout,
  onTrackOrder,
}) => {
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileDigits, setMobileDigits] = useState('');
  const [error, setError] = useState('');

  // Profile edit state
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');

  // Location manual edit state
  const [editingLocation, setEditingLocation] = useState(false);
  const [manualCity, setManualCity] = useState('');
  const [manualPin, setManualPin] = useState('');

  useEffect(() => {
    if (currentAccount) {
      setProfileName(
        currentAccount.name === 'Sagrahlay Member' ? '' : currentAccount.name
      );
      setProfileEmail(currentAccount.email || '');
    } else {
      setEditingProfile(false);
      setEditingLocation(false);
      setActiveTab('profile');
    }
  }, [currentAccount, isOpen]);

  if (!isOpen) return null;

  const formatDigits = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').slice(0, 10);
    if (cleaned.length > 5) {
      return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return cleaned;
  };

  const normalizeForCompare = (val: string) => val.replace(/\D/g, '').slice(-10);

  const customerOrders = currentAccount
    ? orders.filter(
        (o) =>
          normalizeForCompare(o.shippingAddress.phone) ===
          normalizeForCompare(currentAccount.phone)
      )
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const digits = mobileDigits.replace(/\D/g, '');
    if (digits.length < 8) {
      setError('Please enter a valid mobile number (at least 8 digits).');
      return;
    }
    const formatted = `${countryCode} ${digits}`;
    const err = onMobileLogin(formatted);
    if (err) {
      setError(err);
    } else {
      setMobileDigits('');
      setActiveTab('profile');
    }
  };

  const handleDemoMobileLogin = () => {
    setError('');
    onMobileLogin('+91 9829044120');
    setActiveTab('profile');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = profileName.trim();
    if (!trimmedName) return;
    onUpdateProfile(trimmedName, profileEmail.trim());
    setEditingProfile(false);
  };

  const handleSaveManualLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCity.trim()) return;
    onUpdateManualLocation(manualCity.trim(), manualPin.trim());
    setEditingLocation(false);
  };

  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'S';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const loc = currentAccount?.detectedLocation;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F291C]/70 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Sign In and Profile Portal"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 14 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-[#F8F3E8] border border-[#D9A441]/35 shadow-2xl my-auto overflow-hidden"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portal"
            className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#F8F3E8]/90 border border-[#183D2B]/15 text-[#183D2B] hover:bg-[#183D2B] hover:text-[#F8F3E8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {!currentAccount ? (
            /* EDITORIAL SPLIT-PANEL MOBILE-ONLY LOGIN */
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-5 bg-[#183D2B] text-[#F8F3E8] p-8 flex flex-col justify-between relative overflow-hidden">
                <svg
                  viewBox="0 0 240 240"
                  aria-hidden="true"
                  className="absolute -bottom-12 -right-12 w-56 h-56 text-[#D9A441]/12 pointer-events-none"
                >
                  <circle cx="120" cy="120" r="105" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="120" cy="120" r="78" fill="none" stroke="currentColor" strokeWidth="0.8" />
                  <path
                    d="M120 42 C148 80 148 140 120 184 C92 140 92 80 120 42 Z"
                    fill="currentColor"
                  />
                </svg>

                <div className="relative z-10 space-y-4">
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#D9A441] font-medium">
                    Sagrahlay Foundation
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.08] text-[#F8F3E8]">
                    Pure Harvest Access.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#F8F3E8]/78 leading-relaxed">
                    Sign in directly with your mobile number to access your personal profile, live GPS delivery location, and order ledger.
                  </p>
                </div>

                <ul className="relative z-10 mt-8 pt-6 border-t border-[#F8F3E8]/15 space-y-2.5 text-xs text-[#F8F3E8]/85">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
                    <span>One-step mobile sign in</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
                    <span>Editable personal profile</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
                    <span>Auto GPS delivery detection</span>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-7 bg-[#FDFBF7] p-7 sm:p-10 flex flex-col justify-center space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#795438] uppercase tracking-wider mb-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span>Direct Mobile Sign In</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#183D2B]">
                    Enter Your Mobile Number
                  </h3>
                  <p className="mt-1 text-xs text-[#4D5E53]">
                    Your profile and live delivery region open immediately after signing in.
                  </p>
                </div>

                {error && (
                  <div className="p-3 bg-[#795438]/10 border border-[#795438]/30 text-xs text-[#795438]">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="mobile-login-input"
                      className="block text-xs font-medium text-[#795438] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <div className="flex items-stretch border border-[#183D2B]/25 bg-[#F8F3E8] focus-within:border-[#183D2B] transition-colors">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        aria-label="Country code"
                        className="px-3 py-3 bg-[#EFE6D4] border-r border-[#183D2B]/15 text-xs font-semibold tabular-nums text-[#183D2B] focus:outline-none cursor-pointer"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="mobile-login-input"
                        type="tel"
                        inputMode="numeric"
                        autoFocus
                        required
                        value={mobileDigits}
                        onChange={(e) => setMobileDigits(formatDigits(e.target.value))}
                        placeholder="98290 44120"
                        className="flex-1 px-4 py-3 bg-transparent text-base font-semibold tracking-wider tabular-nums text-[#183D2B] placeholder:text-[#795438]/45 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-[#183D2B] text-[#F8F3E8] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#D9A441] hover:text-[#14261C] transition-colors cursor-pointer"
                  >
                    <span>Continue to Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="pt-4 border-t border-[#183D2B]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#4D5E53]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#183D2B]" />
                    <span>Instant access · No registration required</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleDemoMobileLogin}
                    className="text-xs font-semibold text-[#183D2B] underline underline-offset-4 hover:text-[#795438] tabular-nums cursor-pointer whitespace-nowrap"
                  >
                    Use Sample (+91 98290 44120)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* SIGNED-IN PROFESSIONAL PROFILE & LOCATION PORTAL */
            <div className="bg-[#FDFBF7] max-h-[85vh] flex flex-col">
              {/* Top Profile Header */}
              <div className="px-6 sm:px-8 pt-6 pb-5 pr-16 bg-[#F8F3E8] border-b border-[#183D2B]/12 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#183D2B] text-[#D9A441] flex items-center justify-center font-serif text-xl font-semibold tracking-wide shrink-0 border border-[#D9A441]/40">
                    {getInitials(currentAccount.name)}
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#795438] font-medium">
                      Customer Profile
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#183D2B] leading-tight">
                      {currentAccount.name}
                    </h2>
                    <p className="text-xs text-[#4D5E53] tabular-nums mt-0.5">
                      {currentAccount.phone}
                      {currentAccount.email ? ` · ${currentAccount.email}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('profile');
                      setEditingProfile((v) => !v);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#183D2B] text-[#F8F3E8] text-xs font-medium hover:bg-[#D9A441] hover:text-[#14261C] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{editingProfile ? 'Close Editor' : 'Edit Profile'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#183D2B]/20 text-xs font-medium text-[#183D2B] hover:bg-[#183D2B]/6 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {/* Navigation Tabs inside Profile Portal */}
              <div className="px-6 sm:px-8 bg-[#F8F3E8] border-b border-[#183D2B]/12 flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    activeTab === 'profile'
                      ? 'border-[#183D2B] text-[#183D2B]'
                      : 'border-transparent text-[#795438] hover:text-[#183D2B]'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Profile &amp; Location</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    activeTab === 'orders'
                      ? 'border-[#183D2B] text-[#183D2B]'
                      : 'border-transparent text-[#795438] hover:text-[#183D2B]'
                  }`}
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Order History ({customerOrders.length})</span>
                </button>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                {activeTab === 'profile' ? (
                  <>
                    {/* Personal Details & Inline Name Editor */}
                    <div className="p-5 bg-[#F8F3E8] border border-[#183D2B]/14 space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-[#183D2B]">
                            Personal Information
                          </h3>
                          <p className="text-xs text-[#4D5E53]">
                            Used on your harvest invoices and doorstep deliveries.
                          </p>
                        </div>
                        {!editingProfile && (
                          <button
                            type="button"
                            onClick={() => setEditingProfile(true)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D2B] underline underline-offset-4 hover:text-[#795438] cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Change Name</span>
                          </button>
                        )}
                      </div>

                      {editingProfile ? (
                        <form onSubmit={handleSaveProfile} className="space-y-4 pt-2 border-t border-[#183D2B]/10">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                              <label
                                htmlFor="profile-name-input"
                                className="block text-xs font-medium text-[#795438] mb-1"
                              >
                                Full Name
                              </label>
                              <input
                                id="profile-name-input"
                                type="text"
                                required
                                autoFocus
                                value={profileName}
                                onChange={(e) => setProfileName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/25 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="profile-email-input"
                                className="block text-xs font-medium text-[#795438] mb-1"
                              >
                                Email Address (Optional)
                              </label>
                              <input
                                id="profile-email-input"
                                type="email"
                                value={profileEmail}
                                onChange={(e) => setProfileEmail(e.target.value)}
                                placeholder="name@example.com"
                                className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#183D2B]/25 text-sm text-[#183D2B] focus:outline-none focus:border-[#183D2B]"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <button
                              type="submit"
                              className="px-5 py-2.5 bg-[#183D2B] text-[#F8F3E8] text-xs font-semibold hover:bg-[#D9A441] hover:text-[#14261C] transition-colors cursor-pointer"
                            >
                              Save Profile
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setProfileName(
                                  currentAccount.name === 'Sagrahlay Member'
                                    ? ''
                                    : currentAccount.name
                                );
                                setProfileEmail(currentAccount.email || '');
                                setEditingProfile(false);
                              }}
                              className="px-4 py-2.5 border border-[#183D2B]/20 text-xs font-medium text-[#183D2B] hover:bg-[#183D2B]/6 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#183D2B]/10 text-sm">
                          <div>
                            <span className="block text-[11px] uppercase tracking-wider text-[#795438]">
                              Display Name
                            </span>
                            <span className="font-medium text-[#183D2B]">
                              {currentAccount.name}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[11px] uppercase tracking-wider text-[#795438]">
                              Verified Mobile
                            </span>
                            <span className="font-medium tabular-nums text-[#183D2B]">
                              {currentAccount.phone}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[11px] uppercase tracking-wider text-[#795438]">
                              Receipt Email
                            </span>
                            <span className="font-medium text-[#183D2B] truncate block">
                              {currentAccount.email || 'Not added yet'}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Automatic Detected Location Card */}
                    <div className="p-5 bg-[#183D2B] text-[#F8F3E8] border border-[#D9A441]/30 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D9A441] font-semibold">
                          <MapPin className="w-4 h-4" />
                          <span>Detected Delivery Location</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={onDetectLocation}
                            disabled={isDetectingLocation}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F8F3E8]/12 hover:bg-[#D9A441] hover:text-[#14261C] text-xs font-medium transition-colors cursor-pointer disabled:opacity-60"
                          >
                            {isDetectingLocation ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <LocateFixed className="w-3.5 h-3.5" />
                            )}
                            <span>{isDetectingLocation ? 'Detecting...' : 'Refresh GPS'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setManualCity(loc?.city || '');
                              setManualPin(loc?.postalCode || '');
                              setEditingLocation((v) => !v);
                            }}
                            className="px-3 py-1.5 border border-[#F8F3E8]/25 hover:border-[#D9A441] text-xs font-medium transition-colors cursor-pointer"
                          >
                            {editingLocation ? 'Cancel' : 'Edit'}
                          </button>
                        </div>
                      </div>

                      {isDetectingLocation ? (
                        <div className="flex items-center gap-3 py-2 text-sm text-[#F8F3E8]/85">
                          <Loader2 className="w-4 h-4 animate-spin text-[#D9A441]" />
                          <span>Detecting your live coordinates and delivery region...</span>
                        </div>
                      ) : loc?.status === 'resolved' ? (
                        <div className="space-y-1">
                          <p className="font-serif text-2xl font-semibold text-[#F8F3E8]">
                            {loc.city || 'Detected Location'}
                            {loc.postalCode ? ` · ${loc.postalCode}` : ''}
                          </p>
                          <p className="text-xs text-[#F8F3E8]/78 leading-relaxed">
                            {loc.formattedAddress}
                          </p>
                          {typeof loc.latitude === 'number' && typeof loc.longitude === 'number' && (
                            <p className="text-[11px] tabular-nums text-[#D9A441]/90 pt-0.5">
                              GPS: {loc.latitude.toFixed(4)}° N, {loc.longitude.toFixed(4)}° E · Auto-synced with Checkout
                            </p>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-[#F8F3E8]/80 leading-relaxed">
                          {loc?.errorMessage ||
                            'Location access is currently unavailable. Retry GPS detection or enter your city below.'}
                        </p>
                      )}

                      {editingLocation && (
                        <form
                          onSubmit={handleSaveManualLocation}
                          className="pt-3 border-t border-[#F8F3E8]/15 grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                        >
                          <input
                            type="text"
                            required
                            value={manualCity}
                            onChange={(e) => setManualCity(e.target.value)}
                            placeholder="City (e.g. Jaipur)"
                            className="px-3 py-2 bg-[#0F291C] border border-[#F8F3E8]/25 text-xs text-[#F8F3E8] placeholder:text-[#F8F3E8]/50 focus:outline-none focus:border-[#D9A441]"
                          />
                          <input
                            type="text"
                            value={manualPin}
                            onChange={(e) => setManualPin(e.target.value)}
                            placeholder="Postal / PIN Code"
                            className="px-3 py-2 bg-[#0F291C] border border-[#F8F3E8]/25 text-xs tabular-nums text-[#F8F3E8] placeholder:text-[#F8F3E8]/50 focus:outline-none focus:border-[#D9A441]"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 bg-[#D9A441] text-[#14261C] text-xs font-semibold hover:bg-[#c89433] transition-colors cursor-pointer"
                          >
                            Save Location
                          </button>
                        </form>
                      )}
                    </div>
                  </>
                ) : (
                  /* Order History Tab */
                  <div>
                    {customerOrders.length === 0 ? (
                      <div className="p-8 bg-[#F8F3E8] border border-[#183D2B]/12 text-center">
                        <p className="font-serif text-xl font-semibold text-[#183D2B]">
                          No orders yet
                        </p>
                        <p className="mt-1 text-sm text-[#4D5E53]">
                          Orders placed with {currentAccount.phone} will appear here for live tracking.
                        </p>
                      </div>
                    ) : (
                      <ul className="space-y-3">
                        {customerOrders.map((order) => (
                          <li
                            key={order.id}
                            className="p-4 bg-[#F8F3E8] border border-[#183D2B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div>
                              <div className="flex items-center gap-2 text-xs text-[#795438] font-medium">
                                <span className="tabular-nums text-[#183D2B] font-semibold">
                                  {order.id}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                <span aria-hidden="true">·</span>
                                <span>{order.stage}</span>
                              </div>
                              <p className="mt-1 text-sm text-[#183D2B]">
                                {order.items
                                  .map((i) => `${i.name} (${i.size} × ${i.quantity})`)
                                  .join(', ')}
                              </p>
                            </div>
                            <div className="flex items-center gap-4 shrink-0">
                              <span className="text-sm font-semibold tabular-nums text-[#183D2B]">
                                ₹{order.total.toLocaleString('en-IN')}
                              </span>
                              <button
                                type="button"
                                onClick={() => onTrackOrder(order.id)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#183D2B] underline underline-offset-4 hover:text-[#795438] cursor-pointer"
                              >
                                <span>Track</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
