import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Plus, Minus, CheckCircle, Smartphone, MapPin, Sparkles, Navigation, Flame, Clock } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartSidebarProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');

  // Cart financial summaries
  const subtotal = cartItems.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  const isFreeDelivery = subtotal > 25;
  const deliveryFee = subtotal === 0 ? 0 : (isFreeDelivery ? 0 : 2.50);
  const tax = subtotal * 0.0825; // 8.25%
  const grandTotal = subtotal + deliveryFee + tax;

  // Checkout timeline simulation steps
  const steps = [
    { title: 'Order Received', desc: 'Validated & secure payment approved', emoji: '✅' },
    { title: 'Kitchen Prep', desc: 'Artisan chefs flame-grilling patties', emoji: '👨‍🍳' },
    { title: 'Wrapping & Thermal Lock', desc: 'Bio-degradable insulated sealing', emoji: '📦' },
    { title: 'Dispatcher Dispatched', desc: 'Hybrid moto delivery out at speed', emoji: '🏍️' },
    { title: 'Arrived Hot!', desc: 'Dine in or grab it from your doorstep', emoji: '🍔' }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isCheckingOut && checkoutStep < steps.length - 1) {
      timer = setTimeout(() => {
        setCheckoutStep(prev => prev + 1);
      }, 4000);
    }
    return () => clearTimeout(timer);
  }, [isCheckingOut, checkoutStep]);

  const handleStartCheckoutSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerAddress) return;
    setIsCheckingOut(true);
    setCheckoutStep(0);
  };

  const handleResetCheckout = () => {
    setIsCheckingOut(false);
    setCheckoutStep(0);
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="absolute inset-y-0 right-0 w-full max-w-md bg-[#0d0d11] border-l border-zinc-800 flex flex-col justify-between shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b border-zinc-900 flex justify-between items-center bg-zinc-950/20">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">Your Basket</h2>
            <span className="bg-orange-950/40 text-orange-400 font-mono text-xs px-2.5 py-0.5 rounded-full font-semibold border border-orange-900/30">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white bg-zinc-900/40 hover:bg-zinc-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5">
          <AnimatePresence mode="wait">
            {isCheckingOut ? (
              /* Live order tracking simulation */
              <motion.div
                key="tracking"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-6 text-center h-full"
              >
                <div className="w-20 h-20 bg-orange-950/20 border border-orange-500/20 rounded-full flex items-center justify-center text-3xl mb-4 relative">
                  <span className="relative z-10">{steps[checkoutStep].emoji}</span>
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                    className="absolute inset-0 border-t-2 border-orange-500 rounded-full"
                  />
                </div>

                <h3 className="text-lg font-bold text-white mb-1">
                  Tracking Your BurgerHub Feast
                </h3>
                <p className="text-xs font-mono text-orange-400 uppercase tracking-widest bg-orange-950/40 px-3 py-1 rounded-full mb-8">
                  ORDER #BH-{(8942 + checkoutStep * 11).toString()}
                </p>

                {/* Vertical Process bar timeline */}
                <div className="w-full max-w-xs space-y-6 text-left relative z-10 pl-6 border-l-2 border-zinc-800">
                  {steps.map((step, idx) => {
                    const isActive = idx === checkoutStep;
                    const isCompleted = idx < checkoutStep;
                    return (
                      <motion.div
                        key={step.title}
                        initial={{ opacity: 0.3 }}
                        animate={{
                          opacity: isActive ? 1 : isCompleted ? 0.7 : 0.25,
                          x: isActive ? 4 : 0
                        }}
                        className="relative"
                      >
                        {/* Dot indicator */}
                        <div
                          className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                            isActive
                              ? 'bg-orange-500 border-orange-400 scale-125 shadow-lg shadow-orange-950/40'
                              : isCompleted
                              ? 'bg-emerald-500 border-emerald-400'
                              : 'bg-zinc-900 border-zinc-800'
                          }`}
                        >
                          {isCompleted && (
                            <div className="w-1.5 h-1.5 bg-white rounded-full" />
                          )}
                        </div>

                        <h4 className={`text-sm font-bold ${isActive ? 'text-orange-400' : isCompleted ? 'text-emerald-400' : 'text-zinc-500'}`}>
                          {step.title}
                        </h4>
                        <p className="text-xs text-zinc-400 mt-0.5">{step.desc}</p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Progress bar info */}
                <div className="w-full bg-zinc-900/80 rounded-2xl p-4 border border-zinc-800/40 mt-8 mb-4 max-w-xs text-center font-mono text-xs text-zinc-400 flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 uppercase">
                    <span>Prep Progress</span>
                    <span>{Math.round(((checkoutStep + 1) / steps.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                      initial={{ width: '0%' }}
                      animate={{ width: `${((checkoutStep + 1) / steps.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-1.5 mt-1 text-zinc-400 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Est. arrival: {Math.max(5, (steps.length - checkoutStep) * 3)} mins</span>
                  </div>
                </div>

                {checkoutStep === steps.length - 1 && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={handleResetCheckout}
                    className="mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-6 rounded-xl text-sm border border-emerald-500/20 tracking-wider shadow active:scale-[0.98] transition-all"
                  >
                    Done! Order Complete
                  </motion.button>
                )}
              </motion.div>
            ) : cartItems.length === 0 ? (
              /* Empty Basket UI */
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 bg-zinc-900/60 rounded-full flex items-center justify-center text-zinc-600 mb-4 border border-zinc-800">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-white font-bold mb-1">Your Cart is Empty</h3>
                <p className="text-sm text-zinc-500 max-w-[240px]">
                  Fill it up with premium flame-grilled burgers, savory truffle fries, and ice cold craft companion drinks.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 text-xs text-orange-400 font-mono uppercase bg-orange-950/20 border border-orange-950/40 hover:bg-orange-950/40 px-4 py-2 rounded-full tracking-wider transition-colors"
                >
                  Start Browsing
                </button>
              </motion.div>
            ) : (
              /* Standard Basket Listing + Checkout Form */
              <motion.div
                key="items-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Free Delivery alert feedback */}
                <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs flex items-center justify-between font-medium">
                  {isFreeDelivery ? (
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 animate-spin text-emerald-400 shrink-0" />
                      Congrats! You qualify for Free Delivery
                    </span>
                  ) : (
                    <span className="text-zinc-400">
                      Add <strong className="text-white">${(25 - subtotal).toFixed(2)}</strong> more for <strong className="text-emerald-400">FREE Delivery</strong>
                    </span>
                  )}
                  <span className="text-[10px] bg-zinc-800 text-zinc-400 rounded-md px-1.5 py-0.5 font-mono">
                    Limit: $25
                  </span>
                </div>

                {/* Items Stack */}
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layoutId={`cart-${item.id}`}
                      className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-900 flex items-start gap-3.5 group relative"
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-zinc-850"
                      />

                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-bold text-white leading-tight pr-4">
                            {item.menuItem.name}
                          </h4>
                          <span className="text-sm font-bold text-white shrink-0 font-mono">
                            ${(item.menuItem.price * item.quantity).toFixed(2)}
                          </span>
                        </div>

                        {/* List customize details */}
                        {item.customIngredients && item.customIngredients.length > 0 ? (
                          <div className="text-[10px] text-zinc-400 font-mono uppercase leading-relaxed max-w-[90%]">
                            Custom Stacked: {item.customIngredients.map(ci => ci.name.replace(/Premium |Aged |Crisp |Vine-Ripened /g, '')).join(', ')}
                          </div>
                        ) : (
                          <p className="text-xs text-zinc-500 line-clamp-1">
                            {item.menuItem.description}
                          </p>
                        )}

                        {/* Note area */}
                        <div className="flex items-center gap-1.5 pt-2">
                          {/* Quantity selector */}
                          <div className="flex items-center gap-1.5 bg-zinc-900 rounded-lg p-0.5 border border-zinc-800 scale-90 origin-left">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="p-1 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs text-white font-bold px-1.5 font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="p-1 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-zinc-500 hover:text-red-400 p-1 rounded-lg hover:bg-red-950/10 transition-colors ml-auto md:opacity-0 md:group-hover:opacity-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Submitting Order Form info */}
                <form onSubmit={handleStartCheckoutSim} className="p-4 bg-zinc-900/60 rounded-2xl border border-zinc-900 mt-6 space-y-3.5">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 pb-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" />
                    Delivery Dispatch details
                  </h4>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase">Contact Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3 py-2 border border-zinc-800 focus:border-orange-500 focus:outline-none placeholder-zinc-700"
                      placeholder="e.g. Liam Smith"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase">Phone Number</label>
                      <input
                        required
                        type="tel"
                        className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3 py-2 border border-zinc-800 focus:border-orange-500 focus:outline-none placeholder-zinc-700"
                        placeholder="(555) 000-0000"
                        value={buyerPhone}
                        onChange={(e) => setBuyerPhone(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase">Zip / Postal</label>
                      <input
                        required
                        type="text"
                        className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3 py-2 border border-zinc-800 focus:border-orange-500 focus:outline-none placeholder-zinc-700"
                        placeholder="10001"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase">Delivery Address</label>
                    <textarea
                      required
                      rows={2}
                      className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3 py-2 border border-zinc-800 focus:border-orange-500 focus:outline-none placeholder-zinc-700 resize-none"
                      placeholder="Street, Floor/Suite, Neighborhood"
                      value={buyerAddress}
                      onChange={(e) => setBuyerAddress(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="hidden" id="submit-hidden-checkout" />
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer (Pricing summary & Order trigger) */}
        {!isCheckingOut && cartItems.length > 0 && (
          <div className="p-5 border-t border-zinc-900 bg-zinc-950/80 space-y-4">
            {/* Financial table breakdown */}
            <div className="space-y-2 text-xs text-zinc-400 font-mono">
              <div className="flex justify-between">
                <span>Basket Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Dispatch Fee</span>
                {deliveryFee === 0 ? (
                  <span className="text-emerald-400 font-bold">FREE</span>
                ) : (
                  <span className="text-white">${deliveryFee.toFixed(2)}</span>
                )}
              </div>
              <div className="flex justify-between">
                <span>Sales Tax (8.25%)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-900">
                <span className="font-sans text-white text-sm">Grand Total</span>
                <span className="text-orange-500 font-mono text-base">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Simulated Checkout trigger */}
            <button
              onClick={() => {
                const trigger = document.getElementById('submit-hidden-checkout');
                if (trigger) trigger.click();
              }}
              disabled={!buyerName || !buyerAddress}
              className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-zinc-800 disabled:text-zinc-650 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-orange-950/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Place Order & Track Live
            </button>
            {!buyerName && (
              <p className="text-[10px] text-zinc-500 text-center font-mono">
                Fill in Address details above to unlock checkout.
              </p>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
