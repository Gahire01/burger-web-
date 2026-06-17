import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Star, Flame, Trophy, Users, Clock, Award, X, Plus, Minus, Trash2,
  MapPin, Sparkles, Navigation, ChevronLeft, ChevronRight, CheckCircle,
  Mail, Phone, Shield, RotateCcw, Truck, Heart, Send, Smartphone,
  Facebook, Twitter, Instagram, Youtube, AlertTriangle, Search,
  ShoppingBag, Check, RefreshCw
} from 'lucide-react';

import { MenuItem, CartItem } from './types';
import { MENU_ITEMS, TIMELINE_EVENTS, LOCATIONS } from './data';
import CustomizerModal from './components/CustomizerModal';
import CartSidebar from './components/CartSidebar';
import BurgerHeroImage from './components/BurgerHeroImage';

export default function App() {
  // Navigation & UI Active categories
  const [activeNav, setActiveNav] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Cart & Ordering States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [customizerPreset, setCustomizerPreset] = useState<MenuItem | null>(null);

  // Filter & Search Menu Page States
  const [menuFilter, setMenuFilter] = useState<'all' | 'burgers' | 'sides' | 'drinks' | 'desserts'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Carousel State for Featured Favorites
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Floating notifications/toasts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Miscellaneous Interactive Fields
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [reportedIssueType, setReportedIssueType] = useState<string | null>(null);
  const [reportSuccess, setReportSuccess] = useState(false);

  // Change nav bar bg on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      
      // Dynamic spy scroll for nav highlights
      const sections = ['home', 'menu', 'deals', 'about', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveNav(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show customized floating toast alerts
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Cart Management
  const handleAddToCart = (item: MenuItem) => {
    const existing = cart.find(ci => ci.menuItem.id === item.id && !ci.customIngredients);
    if (existing) {
      setCart(cart.map(ci => 
        (ci.menuItem.id === item.id && !ci.customIngredients)
          ? { ...ci, quantity: ci.quantity + 1, totalPrice: parseFloat(((ci.quantity + 1) * item.price).toFixed(2)) }
          : ci
      ));
    } else {
      const newCartItem: CartItem = {
        id: `standard-${item.id}-${Date.now()}`,
        menuItem: item,
        quantity: 1,
        totalPrice: item.price
      };
      setCart([...cart, newCartItem]);
    }
    showToast(`Added ${item.name} to your Order!`);
  };

  const handleAddCustomBurgerToCart = (customizedCartItem: CartItem) => {
    setCart([...cart, customizedCartItem]);
    showToast(`Custom burger "${customizedCartItem.menuItem.name}" added!`);
  };

  const updateCartQuantity = (cartItemId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === cartItemId) {
        const nextQ = item.quantity + delta;
        if (nextQ <= 0) return item; // remove handled by trash button
        return {
          ...item,
          quantity: nextQ,
          totalPrice: parseFloat((nextQ * item.menuItem.price).toFixed(2))
        };
      }
      return item;
    }).filter(Boolean));
  };

  const removeCartItem = (cartItemId: string) => {
    const target = cart.find(item => item.id === cartItemId);
    if (target) {
      setCart(cart.filter(item => item.id !== cartItemId));
      showToast(`Removed ${target.menuItem.name} from basket.`);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // Trigger Customizer Modal with option preset
  const openCustomizer = (preset: MenuItem | null = null) => {
    setCustomizerPreset(preset);
    setIsCustomizerOpen(true);
  };

  // Carousel slider Navigation
  const favoritePresets = MENU_ITEMS.filter(item => item.badge === 'EXCLUSIVE' || item.badge === 'BESTSELLER');
  
  const handlePrevCarouselSlide = () => {
    setCarouselIndex(prev => prev === 0 ? favoritePresets.length - 1 : prev - 1);
  };

  const handleNextCarouselSlide = () => {
    setCarouselIndex(prev => prev === favoritePresets.length - 1 ? 0 : prev + 1);
  };

  // Newsletter subscription simulation
  const handleSubscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    showToast('Subscribed! Check inbox for 20% off code.');
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSuccess(false);
    }, 4500);
  };

  // Contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    showToast('Message sent! We will reply within 3 hours.');
    setTimeout(() => {
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setContactSuccess(false);
    }, 4500);
  };

  // Issue reporting simulation
  const handleIssueReport = (issueType: string) => {
    setReportedIssueType(issueType);
    setReportSuccess(true);
    showToast(`Report filed for "${issueType}". Customer support connected.`);
    setTimeout(() => {
      setReportSuccess(false);
      setReportedIssueType(null);
    }, 4000);
  };

  // Dynamic filter application logic
  const filteredMenuItems = MENU_ITEMS.filter(item => {
    const matchesCategory = menuFilter === 'all' || item.category === menuFilter;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#07070a] text-zinc-100 font-sans overflow-x-hidden selection:bg-orange-600 selection:text-white pb-0">
      
      {/* Dynamic Slide-out Alert / Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-orange-600 border border-orange-500 rounded-2xl px-5 py-3 shadow-2xl shadow-orange-950/40 text-sm font-semibold tracking-wide flex items-center gap-2.5 text-white"
          >
            <Sparkles className="w-4 h-4 text-white shrink-0 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern Top Alert Ribbon */}
      <div className="bg-gradient-to-r from-red-700 via-orange-600 to-amber-600 text-[11px] font-mono uppercase tracking-widest text-white text-center py-2 px-4 shadow font-bold flex items-center justify-center gap-1.5 leading-none">
        <Flame className="w-3.5 h-3.5 animate-pulse text-yellow-300" />
        Order Direct online and Get FREE Delivery on Orders over $25! Use Code: <span className="underline decoration-wavy text-yellow-100">BURGERLOVE</span>
      </div>

      {/* Sticky Premium Header / Navbar */}
      <nav
        id="navbar-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#09090c]/90 border-b border-zinc-900/80 backdrop-blur-md py-4 shadow-xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-950/30 group-hover:scale-105 group-hover:rotate-6 transition-all border border-orange-500">
              B
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-orange-500 transition-colors">
              BURGER<span className="text-orange-600 font-black">HUB</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider">
            {['home', 'menu', 'deals', 'about', 'contact'].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className={`relative py-1 font-bold tracking-widest transition-all ${
                  activeNav === section
                    ? 'text-orange-500'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {section}
                {activeNav === section && (
                  <motion.div
                    layoutId="navbar-active-dot"
                    className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-600 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Right Controls (Cart & Order Button) */}
          <div className="flex items-center gap-4">
            {/* Basket Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open food cart"
              className="relative p-2.5 bg-zinc-900/80 border border-zinc-850 hover:border-orange-500/50 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-orange-600 border border-orange-500 font-mono font-bold text-[10px] text-white w-5.5 h-5.5 rounded-full flex items-center justify-center shadow-lg"
                >
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </motion.span>
              )}
            </button>

            {/* Direct Order Now button (scrolls to menu) */}
            <a
              href="#menu"
              className="bg-white hover:bg-orange-600 text-[#07070a] hover:text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-lg hover:shadow-orange-950/20 active:scale-95 transition-all hidden sm:block border border-white hover:border-orange-500"
            >
              Order Now
            </a>
          </div>

        </div>
      </nav>

      {/* SECTION 1: HERO / LANDING BLOCK */}
      <header id="home" className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
        
        {/* Absolute Background shapes/glows */}
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-red-600/5 rounded-full filter blur-3xl rounded-3xl" />
        <div className="absolute bottom-[10%] right-[15%] w-[450px] h-[450px] bg-orange-600/5 rounded-full filter blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
              
              {/* Alert Open status sticker widget */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold">
                  Now Open • 7 Days a Week
                </span>
              </div>

              {/* Huge headings */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.05]">
                Premium Burgers <br />
                <span className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 bg-clip-text text-transparent">
                  Made Fresh Daily
                </span>
              </h1>

              <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Experience exceptional prime ingredients, master artisan flame-grill craftsmanship, and bold house-made sauces that stand out. Every single stack is engineered from scratch for ultimate gourmet satisfaction.
              </p>

              {/* CTA Action Buttons matching Image 1 layout */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#menu"
                  className="w-full sm:w-auto text-center bg-orange-600 hover:bg-orange-500 text-white font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-orange-950/20 active:scale-95 transition-all text-sm tracking-wider flex items-center justify-center gap-2 border border-orange-500"
                >
                  View Menu
                  <ChevronRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => openCustomizer(null)}
                  className="w-full sm:w-auto bg-[#1c1c24] hover:bg-zinc-800 border border-zinc-850 hover:border-zinc-700 text-white font-extrabold px-8 py-4 rounded-2xl active:scale-95 transition-all text-sm tracking-wider flex items-center justify-center gap-2"
                >
                  <Award className="w-4 h-4 text-orange-500" />
                  Customize Order
                </button>
              </div>

              {/* 3 Core attributes lists anchored at bottom of column */}
              <div className="border-t border-zinc-900 pt-7 grid grid-cols-3 gap-4 text-left max-w-lg mx-auto lg:mx-0">
                
                {/* Attribute 1 */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-200 font-bold text-xs uppercase tracking-wide">
                    <Shield className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>Pure Quality</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 font-mono leading-tight">Fresh organic farm ingredients</p>
                </div>

                {/* Attribute 2 */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-200 font-bold text-xs uppercase tracking-wide">
                    <Truck className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>Free Delivery</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 font-mono leading-tight">Free over $25 checkout buy</p>
                </div>

                {/* Attribute 3 */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-200 font-bold text-xs uppercase tracking-wide">
                    <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>Ultra Fast</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 font-mono leading-tight">15 mins average wait times</p>
                </div>

              </div>

            </div>

            {/* Right Column: Floating interactive hamburger card representation */}
            <div className="lg:col-span-5 flex items-center justify-center relative">
              <BurgerHeroImage />
            </div>

          </div>
        </div>
      </header>

      {/* SECTION 1.5: FEATURED FAVORITES SLIDING CAROUSEL (IMAGE 6 STYLE) */}
      <section id="deals" className="py-16 bg-zinc-950/60 border-y border-zinc-900/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <h2 className="text-xs font-mono text-orange-500 uppercase tracking-widest bg-orange-950/30 px-3.5 py-1 rounded-full inline-block">
              Weekly Specials
            </h2>
            <h3 className="text-3xl font-black text-white mt-3 uppercase tracking-tight">
              Featured Favorites
            </h3>
            <p className="text-zinc-500 text-xs mt-1">Customer favorite recipes that never disappoint</p>
          </div>

          {/* Carousel Viewport Wrapper */}
          <div className="relative max-w-4xl mx-auto flex items-center justify-between px-2 sm:px-8">
            
            {/* Left Navigation control */}
            <button
              onClick={handlePrevCarouselSlide}
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-25 p-3 bg-zinc-900 hover:bg-orange-600 border border-zinc-800 hover:border-orange-500 text-zinc-400 hover:text-white rounded-full transition-all hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider cards box */}
            <div className="w-full overflow-hidden py-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={carouselIndex}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.35 }}
                  className="bg-[#121217] border border-zinc-900 rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-xl"
                >
                  
                  {/* Left sub-col: high res imagery */}
                  <div className="md:col-span-5 relative overflow-hidden rounded-2xl aspect-[4/3] md:aspect-square">
                    
                    <span className="absolute top-3 left-3 bg-orange-600 font-mono text-xs font-bold px-2.5 py-1 rounded-lg text-white z-10">
                      BESTSELLER
                    </span>

                    <img
                      src={favoritePresets[carouselIndex].image}
                      alt={favoritePresets[carouselIndex].name}
                      className="w-full h-full object-cover rounded-2xl transform hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Right sub-col details */}
                  <div className="md:col-span-7 space-y-4">
                    
                    <div className="flex justify-between items-center">
                      <h4 className="text-xl font-bold text-white group-hover:text-orange-500 transition-colors">
                        {favoritePresets[carouselIndex].name}
                      </h4>
                      <span className="text-orange-500 font-mono text-xl font-extrabold">
                        ${favoritePresets[carouselIndex].price}
                      </span>
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {favoritePresets[carouselIndex].description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono text-zinc-400 bg-zinc-950 p-3 rounded-xl border border-zinc-900">
                      <div className="flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-orange-500" />
                        <span>{favoritePresets[carouselIndex].calories} kcal</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                        <span>{favoritePresets[carouselIndex].rating} / 5.0 Rating</span>
                      </div>
                    </div>

                    {/* Actions button */}
                    <div className="flex gap-2.5 pt-2">
                      <button
                        onClick={() => handleAddToCart(favoritePresets[carouselIndex])}
                        className="flex-1 bg-orange-600 hover:bg-orange-500 text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl border border-orange-500 shadow-lg"
                      >
                        Quick Add to Basket
                      </button>

                      <button
                        onClick={() => openCustomizer(favoritePresets[carouselIndex])}
                        className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-400 hover:text-white rounded-xl transition-all"
                      >
                        Customize +
                      </button>
                    </div>

                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Navigation control */}
            <button
              onClick={handleNextCarouselSlide}
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-25 p-3 bg-zinc-900 hover:bg-orange-600 border border-zinc-800 hover:border-orange-500 text-zinc-400 hover:text-white rounded-full transition-all hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>

          {/* Inline Dots Indicator */}
          <div className="flex justify-center gap-1.5 mt-4">
            {favoritePresets.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCarouselIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === carouselIndex ? 'bg-orange-600 w-6' : 'bg-zinc-800 hover:bg-zinc-700'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 2: FEATURED ITEMS MENU GRID (IMAGE 2 STYLE) */}
      <section id="menu" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          
          <div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight uppercase">
              Featured Items
            </h2>
            <p className="text-xs text-zinc-500 font-mono mt-1">
              Showing <strong className="text-orange-500">{filteredMenuItems.length}</strong> delicacies based on select filters
            </p>
          </div>

          {/* Search bar integration */}
          <div className="relative w-full md:w-64 max-w-xs bg-zinc-950 p-1 border border-zinc-900 rounded-xl flex items-center">
            <Search className="w-4 h-4 text-zinc-500 ml-2.5 shrink-0" />
            <input
              type="text"
              placeholder="Filter by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs text-white px-2 py-1.5 focus:outline-none placeholder-zinc-650 font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 text-zinc-500 hover:text-white mr-1.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

        {/* Dynamic Navigation Category Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8 bg-zinc-950/40 p-2 rounded-2xl border border-zinc-900/60 max-w-2xl">
          {(['all', 'burgers', 'sides', 'drinks', 'desserts'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setMenuFilter(category)}
              className={`px-4.5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                menuFilter === category
                  ? 'bg-orange-600 text-white shadow shadow-orange-950/40 border-t border-orange-500'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Cards Dynamic Listing Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredMenuItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0f0f13] border border-zinc-900 rounded-2xl overflow-hidden shadow hover:border-zinc-800 transition-all flex flex-col justify-between group relative h-full hover:shadow-xl hover:shadow-black/40"
              >
                {/* Banner / Save indicator */}
                {item.bannerText && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded-md tracking-wider z-20">
                    {item.bannerText}
                  </span>
                )}

                {/* Badge text indicator */}
                {item.badge && (
                  <span className="absolute top-3 right-3 bg-zinc-900/90 border border-zinc-800 text-orange-500 font-mono text-[9px] uppercase font-bold px-2 py-0.5 rounded-md z-20">
                    🥇 {item.badge}
                  </span>
                )}

                {/* Imagery & Rating overlay */}
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-zinc-900">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  
                  {/* Rating pin */}
                  <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                    <span className="text-[11px] font-bold text-white font-mono">{item.rating}</span>
                    <span className="text-[9px] text-zinc-500 font-mono">({item.reviewCount})</span>
                  </div>
                </div>

                {/* Meta details Content area */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start gap-3">
                      <h4 className="text-base font-bold text-white group-hover:text-orange-500 transition-colors leading-snug">
                        {item.name}
                      </h4>
                      <span className="text-orange-500 font-mono text-base font-extrabold shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Cal & Prepare stats */}
                    <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-mono">
                      <div className="flex items-center gap-0.5">
                        <Clock className="w-3 h-3 text-zinc-600" />
                        <span>{item.prepTime}m</span>
                      </div>
                      <span className="text-zinc-700 font-mono">•</span>
                      <div className="flex items-center gap-0.5">
                        <Flame className="w-3 h-3 text-zinc-650" />
                        <span>{item.calories} Cal</span>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed pt-1.5">
                      {item.description}
                    </p>
                  </div>

                  {/* Horizontal mini nutrition bars */}
                  {item.nutrition && (
                    <div className="flex gap-4 p-2 bg-zinc-950 rounded-xl border border-zinc-900/40 text-[10px] font-mono text-zinc-500 uppercase">
                      <div className="flex justify-between items-center w-full">
                        <span>Protein: <strong className="text-zinc-300">{item.nutrition.protein}</strong></span>
                        <span>Carb: <strong className="text-zinc-300">{item.nutrition.carbs}</strong></span>
                        <span>Fat: <strong className="text-zinc-300">{item.nutrition.fat}</strong></span>
                      </div>
                    </div>
                  )}

                  {/* Action panel triggers */}
                  <div className="flex gap-2 pt-2 border-t border-zinc-900/60">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="flex-1 bg-gradient-to-r from-orange-600/95 to-red-600/95 hover:from-orange-500 hover:to-red-500 text-white text-xs font-bold uppercase tracking-wider py-3 px-3 rounded-xl border border-orange-500/20 active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add to basket
                    </button>

                    {item.category === 'burgers' && (
                      <button
                        onClick={() => openCustomizer(item)}
                        className="p-3 bg-zinc-900 hover:bg-zinc-855 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all"
                        title="Open Customizer Lab"
                      >
                        Customize +
                      </button>
                    )}
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </section>

      {/* SECTION 3: ABOUT / HISTORY PAGE TIMELINE (IMAGE 3 STYLE) */}
      <section id="about" className="py-20 bg-zinc-950/40 border-t border-zinc-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section banner */}
          <div className="text-center mb-16 space-y-3">
            <div className="w-10 h-10 bg-red-950/40 text-red-500 rounded-full flex items-center justify-center mx-auto border border-red-900/30 shadow">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <h2 className="text-4xl font-extrabold text-white tracking-tight uppercase">
              Our Story
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
              From a single vintage food truck to the city’s favorite charcoal kitchen, we've committed to serving gourmet smiles one stack at a time since 2015.
            </p>
          </div>

          {/* Bento Triple Core items layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto">
            
            {/* Mission card */}
            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-850 space-y-3 relative overflow-hidden group hover:border-zinc-700 transition-colors">
              <div className="text-xs font-mono text-zinc-650 uppercase tracking-widest block">01 / Concept</div>
              <h3 className="text-lg font-bold text-white uppercase">Our Mission</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                To redefine fast food by using organic premium locally sourced grass-fed proteins that do not compromise on flavor, hygiene, taste, or environment.
              </p>
            </div>

            {/* Passion card */}
            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-850 space-y-3 relative overflow-hidden group hover:border-zinc-700 transition-colors">
              <div className="text-xs font-mono text-zinc-650 uppercase tracking-widest block">02 / Dedication</div>
              <h3 className="text-lg font-bold text-white uppercase">Our Passion</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We are obsessed with burger math. The precise vertical stacking sequence of crunchy greens and searing hot patties represents our dedication to craft.
              </p>
            </div>

            {/* Community card - Solid Red Highlighted in Image! */}
            <div className="bg-[#ea580c] p-6 rounded-2xl border border-orange-500 shadow-xl space-y-3 relative overflow-hidden group">
              <div className="text-xs font-mono text-orange-200 uppercase tracking-widest block font-semibold">03 / Connection</div>
              <h3 className="text-lg font-bold text-white uppercase">Our Community</h3>
              <p className="text-xs text-white/95 leading-relaxed">
                Serving over 15,000+ local happy burger lovers and counting! Your loyal local patronage fuels our expansion and drives kitchen creativity daily.
              </p>
            </div>

          </div>

          {/* OUR JOURNEY Timeline layout matching Image 3 perfectly */}
          <div className="relative max-w-3xl mx-auto">
            
            <div className="text-center mb-10">
              <h3 className="text-sm font-mono text-orange-500 uppercase tracking-widest flex items-center justify-center gap-1.5 font-bold">
                <Navigation className="w-4 h-4 text-orange-500 shrink-0 rotate-45" /> Our Journey
              </h3>
            </div>

            {/* Center line */}
            <div className="absolute left-[20px] sm:left-1/2 top-16 bottom-16 w-0.5 bg-zinc-800 -translate-x-1/2 z-10" />

            {/* Events Stack */}
            <div className="space-y-12 relative z-20">
              {TIMELINE_EVENTS.map((evt, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={evt.year} className={`flex flex-col sm:flex-row items-start ${isEven ? 'sm:justify-start' : 'sm:justify-end'} relative w-full`}>
                    
                    {/* Circle bullet identifier */}
                    <div className="absolute left-[20px] sm:left-1/2 top-4 w-5 h-5 rounded-full bg-orange-600 border-4 border-[#07070a] -translate-x-1/2 z-20" />

                    {/* Speech Box */}
                    <div className={`w-full sm:w-[45%] pl-10 sm:pl-0 ${isEven ? 'sm:text-right sm:pr-8' : 'sm:text-left sm:pl-8'}`}>
                      <div className="bg-[#0c0c10] p-5 rounded-2xl border border-zinc-900 space-y-1 hover:border-zinc-850 transition-colors">
                        <span className="text-xs font-bold font-mono text-orange-500 bg-orange-950/40 px-2 py-0.5 rounded-full">
                          {evt.year}
                        </span>
                        <h4 className="text-sm font-bold text-white pt-1">{evt.title}</h4>
                        <p className="text-[11px] text-zinc-400 leading-relaxed">{evt.description}</p>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 4: CONTACT / CONNECT (IMAGE 4 STYLE) */}
      <section id="contact" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-16 space-y-3">
          <div className="w-10 h-10 bg-zinc-900/80 rounded-full flex items-center justify-center mx-auto border border-zinc-800 shadow">
            <Mail className="w-5 h-5 text-orange-500" />
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight uppercase">
            Let's Connect
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
            Have a bulk catering inquiry, order query, custom ingredient proposal, or simply want to praise the kitchen? We'd love to hear from you.
          </p>
        </div>

        {/* Form & details double grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block Side Column (Hours, Socials, Issue support card) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Call card */}
            <div className="bg-[#101014] p-5 rounded-2xl border border-zinc-900 flex items-center gap-4 group">
              <div className="w-11 h-11 bg-zinc-950 rounded-xl flex items-center justify-center text-orange-500 scale-95 shrink-0 border border-zinc-900">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Call Us Direct</span>
                <p className="text-sm font-bold text-white group-hover:text-orange-500 transition-colors mt-0.5">(555) 123-4567</p>
                <p className="text-[10px] text-zinc-500 leading-none">Mon-Fri 8am to 11pm EST</p>
              </div>
            </div>

            {/* Email card */}
            <div className="bg-[#101014] p-5 rounded-2xl border border-zinc-900 flex items-center gap-4 group">
              <div className="w-11 h-11 bg-zinc-950 rounded-xl flex items-center justify-center text-orange-500 scale-95 shrink-0 border border-zinc-900">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Email Us</span>
                <p className="text-sm font-bold text-white group-hover:text-orange-500 transition-colors mt-0.5">hello@burgerhub.com</p>
                <p className="text-[10px] text-zinc-500 leading-none">For general & corporate inquiries</p>
              </div>
            </div>

            {/* Hours box */}
            <div className="bg-[#101014] p-5 rounded-2xl border border-zinc-900 space-y-3">
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest border-b border-zinc-900 pb-2">
                Opening Hours
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Monday - Friday</span>
                  <span className="text-white font-mono font-semibold">7:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Saturday - Sunday</span>
                  <span className="text-white font-mono font-semibold">8:00 AM - 11:00 PM</span>
                </div>
              </div>
            </div>

            {/* Order Issues helper RED alert card in Image 4! */}
            <div className="bg-[#ea580c] p-6 rounded-2xl border border-orange-500/80 shadow-xl space-y-3 text-white">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-white animate-bounce shrink-0" />
                <h3 className="text-sm font-bold uppercase tracking-wider">Order Issues?</h3>
              </div>
              <p className="text-[11px] text-white/90 leading-relaxed">
                Experiencing custom delivery delays or billing problems with your burger order? We're here to help immediately!
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Item Missing', 'Cold Food', 'Late Dispatch'].map((issue) => (
                  <button
                    key={issue}
                    onClick={() => handleIssueReport(issue)}
                    disabled={reportSuccess}
                    className="bg-black/45 hover:bg-black/60 text-white font-mono font-bold text-[9px] px-2 py-1 rounded transition-colors"
                  >
                    {issue}
                  </button>
                ))}
              </div>

              {reportSuccess && (
                <div className="text-[10px] font-mono tracking-widest bg-[#0a0a0c]/80 text-emerald-400 p-2 rounded border border-emerald-900/60 transition-all font-semibold uppercase text-center">
                  Support Ticket Filed!
                </div>
              )}
            </div>

          </div>

          {/* Right Block Columns (Locations list & Quick connect message Form) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Directory Locations */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest pl-1 header-loc justify-start flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                Our Locations
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {LOCATIONS.map((loc) => (
                  <div key={loc.name} className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 space-y-2 select-none hover:border-zinc-800 transition-colors h-full flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white line-clamp-1">{loc.name}</span>
                        <span className="text-yellow-400 text-[10px] font-mono font-bold flex items-center shrink-0">
                          ★{loc.rating}
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-500 leading-tight line-clamp-2">{loc.address}</p>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-zinc-900/60 mt-2">
                      <span className="text-[10px] font-mono text-zinc-400 block">{loc.phone}</span>
                      <div className="flex flex-wrap gap-1">
                        {loc.tags.map(t => (
                          <span key={t} className="text-[8px] font-semibold bg-zinc-900 text-zinc-400 rounded px-1.5 py-0.5">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-[#101014] p-6 rounded-2xl border border-zinc-900 space-y-4">
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest border-b border-zinc-900 pb-2">
                Send us a Message
              </h3>

              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase font-medium">Your Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3.5 py-3 border border-zinc-900 focus:border-orange-500 focus:outline-none placeholder-zinc-700"
                      placeholder="e.g. David Aland"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase font-medium">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3.5 py-3 border border-zinc-900 focus:border-orange-500 focus:outline-none placeholder-zinc-700"
                      placeholder="e.g. john@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase font-medium">Subject</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3.5 py-3 border border-zinc-900 focus:border-orange-500 focus:outline-none placeholder-zinc-700"
                    placeholder="How can we help your master bite?"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase font-medium">Message Details</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full bg-zinc-950 text-white rounded-xl text-xs px-3.5 py-3 border border-zinc-900 focus:border-orange-500 focus:outline-none placeholder-zinc-700"
                    placeholder="Write details of query..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  />
                </div>

                {contactSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-950/40 text-emerald-400 p-3.5 rounded-xl text-xs border border-emerald-900/40 text-center font-mono uppercase font-bold tracking-wider"
                  >
                    Successfully Dispatched!
                  </motion.div>
                ) : (
                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Message
                  </button>
                )}
              </form>
            </div>

          </div>

        </div>

      </section>

      {/* FOOTER AREA (IMAGE 5 STYLE) */}
      <footer className="bg-[#050508] border-t border-zinc-900/60 text-zinc-400 select-none">
        
        {/* Top 4 Columns features band */}
        <div className="border-b border-zinc-900 bg-zinc-950/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            
            {/* Feature 1 */}
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-orange-500 shrink-0 border border-zinc-850">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase leading-tight">Free Delivery</h4>
                <p className="text-[10px] text-zinc-500 leading-none mt-1">Free over orders $25</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-orange-500 shrink-0 border border-zinc-850">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase leading-tight">Quality Guaranteed</h4>
                <p className="text-[10px] text-zinc-500 leading-none mt-1">Premium grass fed cow beef</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-orange-500 shrink-0 border border-zinc-850">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase leading-tight">Secure Payment</h4>
                <p className="text-[10px] text-zinc-500 leading-none mt-1">100% cloud secure merchant</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-orange-500 shrink-0 border border-zinc-850">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase leading-tight">Easy Returns</h4>
                <p className="text-[10px] text-zinc-500 leading-none mt-1">30 minute dispatch policy</p>
              </div>
            </div>

          </div>
        </div>

        {/* Major Columns Footer Link tree */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Col 1 Brand detail */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
                B
              </div>
              <span className="text-lg font-extrabold text-white">BURGER<span className="text-orange-500">HUB</span></span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-xs">
              Crafting premium burgers with locally-sourced ingredients, cooked to perfection. Every bite tells our story of passion, quality, and culinary innovation since 2015.
            </p>
            {/* Socials */}
            <div className="flex gap-2 pt-2">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-8 h-8 bg-[#0a0a0d] hover:bg-orange-600 text-zinc-500 hover:text-white rounded-lg border border-zinc-900 flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 Menu Lists */}
          <div className="md:col-span-2 space-y-3 font-mono">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Menu</h4>
            <ul className="space-y-1.5 text-xs text-zinc-500">
              {['All items', 'Signature Burgers', 'Family Meals', 'Build Your Own', 'Sides & Drinks', 'Desserts'].map(lk => (
                <li key={lk}><a href="#menu" className="hover:text-orange-500 transition-colors">{lk}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3 Company Lists */}
          <div className="md:col-span-2 space-y-3 font-mono">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Company</h4>
            <ul className="space-y-1.5 text-xs text-zinc-500">
              {['About Us', 'Our Locations', 'Our Careers', 'Franchise Lab', 'Press Room', 'Sustainability'].map(lk => (
                <li key={lk}><a href="#about" className="hover:text-orange-500 transition-colors">{lk}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4 Contact block */}
          <div className="md:col-span-4 space-y-4 text-xs">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Contact Us</h4>
            
            <div className="space-y-2.5">
              <div className="flex gap-2">
                <Phone className="w-4 h-4 text-zinc-650 shrink-0" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex gap-2">
                <Mail className="w-4 h-4 text-zinc-650 shrink-0" />
                <span>hello@burgerhub.com</span>
              </div>
              <div className="flex gap-2">
                <MapPin className="w-4 h-4 text-zinc-650 shrink-0" />
                <span>123 Burger Street, Food City, FC 12345</span>
              </div>
            </div>
          </div>

        </div>

        {/* Newsletter Stay Updated Middle Banner in Image 5! */}
        <div className="border-t border-zinc-900 py-10">
          <div className="max-w-lg mx-auto px-4 text-center space-y-4">
            <div className="w-9 h-9 bg-zinc-950 rounded-lg flex items-center justify-center text-zinc-650 mx-auto border border-zinc-900">
              <Mail className="w-4 h-4 text-orange-500" />
            </div>
            <h3 className="text-base font-bold text-white uppercase">Stay Updated</h3>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed">
              Subscribe to our weekly news digest for secret codes, mystery menu launches, and exclusive food coupons.
            </p>

            <form onSubmit={handleSubscribeNewsletter} className="flex gap-2 bg-[#09090c] p-1 rounded-xl border border-zinc-900">
              <input
                required
                type="email"
                placeholder="Enter your email address..."
                className="w-full bg-transparent text-xs text-white px-3 py-2.5 focus:outline-none placeholder-zinc-700"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button
                type="submit"
                disabled={newsletterSuccess}
                className="bg-orange-600 hover:bg-orange-500 disabled:bg-emerald-600 disabled:text-white text-white font-bold px-4 rounded-lg text-xs uppercase tracking-wider transition-colors shrink-0"
              >
                {newsletterSuccess ? 'Subscribed ✓' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Metadata bar & client app Store downloads */}
        <div className="border-t border-zinc-950 bg-black/45 py-8 text-xs font-mono">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
            
            <div className="space-y-1">
              <p className="text-zinc-600">© 2026 BurgerHub. All rights reserved.</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-[10px] text-zinc-600">
                <a href="#" className="hover:underline">Privacy Policy</a>
                <span>•</span>
                <a href="#" className="hover:underline">Terms of Service</a>
                <span>•</span>
                <a href="#" className="hover:underline">Cookie Settings</a>
                <span>•</span>
                <a href="#" className="hover:underline">Accessibility Map</a>
              </div>
            </div>

            {/* Smartphone Store downloads badges */}
            <div className="flex gap-1.5">
              {/* App store */}
              <a href="#" className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl px-3.5 py-1.5 text-left text-white transform active:scale-95 transition-all">
                <Smartphone className="w-4 h-4 text-white" />
                <div className="leading-none select-none">
                  <span className="text-[7px] text-zinc-550 block font-mono font-medium leading-none">DOWNLOAD ON THE</span>
                  <span className="text-[10px] font-bold tracking-tight">App Store</span>
                </div>
              </a>

              {/* Play Store */}
              <a href="#" className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl px-3.5 py-1.5 text-left text-white transform active:scale-95 transition-all">
                <Smartphone className="w-4 h-4 text-orange-500" />
                <div className="leading-none select-none">
                  <span className="text-[7px] text-zinc-550 block font-mono font-medium leading-none">GET IT ON</span>
                  <span className="text-[10px] font-bold tracking-tight">Google Play</span>
                </div>
              </a>
            </div>

          </div>
        </div>

      </footer>

      {/* RENDER MODULATED DIALOGS & OVERLAYS CONTAINER */}
      <CustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => {
          setIsCustomizerOpen(false);
          setCustomizerPreset(null);
        }}
        onAddToCart={handleAddCustomBurgerToCart}
        initialBurger={customizerPreset}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onClearCart={clearCart}
      />

    </div>
  );
}
