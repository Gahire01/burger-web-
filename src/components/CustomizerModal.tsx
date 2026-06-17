import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Trash2, Flame, DollarSign, Award, ChevronUp, ChevronDown } from 'lucide-react';
import { CustomIngredient, MenuItem, CartItem } from '../types';
import { CUSTOM_INGREDIENTS } from '../data';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
  initialBurger?: MenuItem | null;
}

export default function CustomizerModal({ isOpen, onClose, onAddToCart, initialBurger }: CustomizerModalProps) {
  const [burgerName, setBurgerName] = useState('My Custom Masterpiece');
  
  // Base layers: default is top bun and bottom bun. Inside we stack ingredients.
  const [selectedLayers, setSelectedLayers] = useState<CustomIngredient[]>([]);

  useEffect(() => {
    if (initialBurger) {
      setBurgerName(`Customized ${initialBurger.name}`);
      // Hydrate with standard ingredients for the selected preset
      const presetLayers: CustomIngredient[] = [];
      const lowerName = initialBurger.name.toLowerCase();
      
      // Let's create realistic preset stacks
      if (lowerName.includes('bacon')) {
        presetLayers.push(
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'sauce')!, id: 'sauce-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'beef')!, id: 'beef-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'cheddar')!, id: 'cheddar-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'bacon')!, id: 'bacon-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'onion')!, id: 'onion-1' }
        );
      } else if (lowerName.includes('mushroom')) {
        presetLayers.push(
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'swiss')!, id: 'swiss-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'beef')!, id: 'beef-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'onion')!, id: 'onion-1' }
        );
      } else if (lowerName.includes('classic')) {
        presetLayers.push(
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'sauce')!, id: 'sauce-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'lettuce')!, id: 'lettuce-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'tomato')!, id: 'tomato-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'beef')!, id: 'beef-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'cheddar')!, id: 'cheddar-1' }
        );
      } else {
        // generic
        presetLayers.push(
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'lettuce')!, id: 'lettuce-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'beef')!, id: 'beef-1' },
          { ...CUSTOM_INGREDIENTS.find(i => i.id === 'cheddar')!, id: 'cheddar-1' }
        );
      }
      setSelectedLayers(presetLayers);
    } else {
      setBurgerName('My Custom Masterpiece');
      // default starter burger layers (Beef, cheese, lettuce)
      setSelectedLayers([
        { ...CUSTOM_INGREDIENTS.find(i => i.id === 'lettuce')!, id: 'lettuce-init' },
        { ...CUSTOM_INGREDIENTS.find(i => i.id === 'beef')!, id: 'beef-init' },
        { ...CUSTOM_INGREDIENTS.find(i => i.id === 'cheddar')!, id: 'cheddar-init' }
      ]);
    }
  }, [initialBurger, isOpen]);

  // Calculations
  const baseBunPrice = 2.50;
  const baseBunCalories = 200;

  const totalIngredientsPrice = selectedLayers.reduce((sum, layer) => sum + layer.price, 0);
  const totalIngredientsCalories = selectedLayers.reduce((sum, layer) => sum + layer.calories, 0);

  const totalPrice = baseBunPrice + totalIngredientsPrice;
  const totalCalories = baseBunCalories + totalIngredientsCalories;

  const addIngredient = (ingredient: CustomIngredient) => {
    const newLayer = {
      ...ingredient,
      id: `${ingredient.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`
    };
    setSelectedLayers([newLayer, ...selectedLayers]); // prepends so they render top-to-bottom physically
  };

  const removeLayer = (layerId: string) => {
    setSelectedLayers(selectedLayers.filter(l => l.id !== layerId));
  };

  const moveLayer = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= selectedLayers.length) return;
    
    const updated = [...selectedLayers];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setSelectedLayers(updated);
  };

  const handleAddBurgerToCart = () => {
    // Generate a pseudo menu item representing this epic model
    const customMenuItem: MenuItem = {
      id: `custom-${Date.now()}`,
      name: burgerName || 'Custom Engineered Burger',
      price: parseFloat(totalPrice.toFixed(2)),
      description: `Bespoke configuration: ${selectedLayers.map(l => l.name).join(', ') || 'Just warm buns'}.`,
      image: initialBurger?.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      rating: 5.0,
      reviewCount: 1,
      calories: totalCalories,
      prepTime: Math.max(10, 10 + Math.ceil(selectedLayers.length * 0.8)),
      category: 'burgers',
      badge: 'EXCLUSIVE'
    };

    const cartItem: CartItem = {
      id: `cart-custom-${Date.now()}`,
      menuItem: customMenuItem,
      quantity: 1,
      customIngredients: [...selectedLayers],
      totalPrice: parseFloat(totalPrice.toFixed(2))
    };

    onAddToCart(cartItem);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Box */}
      <motion.div
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative flex flex-col md:grid md:grid-cols-12 w-full max-w-5xl h-[90vh] md:h-[80vh] bg-[#111115] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-10"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-zinc-400 hover:text-white bg-zinc-900/50 hover:bg-zinc-800 rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Stacking Burger Sandbox */}
        <div className="md:col-span-5 flex flex-col items-center justify-between p-6 bg-[#09090c] border-b md:border-b-0 md:border-r border-zinc-900 overflow-hidden select-none">
          <div className="w-full text-center">
            <span className="text-xs font-mono text-orange-500 uppercase tracking-widest bg-orange-950/40 px-3 py-1 rounded-full">
              Interactive Lab
            </span>
            <input
              type="text"
              value={burgerName}
              onChange={(e) => setBurgerName(e.target.value)}
              className="mt-3 w-full text-center text-xl md:text-2xl font-bold bg-transparent text-white border-b border-transparent hover:border-zinc-800 focus:border-orange-500 transition-colors focus:outline-none px-2 py-1"
              placeholder="Give your recipe a name..."
            />
            <p className="text-xs text-zinc-400 mt-1">Click below or swap ingredients to customize stacks</p>
          </div>

          {/* Stacking Burger Window */}
          <div className="relative flex flex-col items-center justify-center w-full h-[50%] md:h-[60%] py-4">
            
            {/* Top Bun */}
            <motion.div
              layout
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-48 h-12 bg-amber-600 rounded-t-full shadow-lg relative flex items-center justify-center border-b-4 border-amber-700 hover:scale-105 transition-transform"
              style={{ zIndex: 100 }}
            >
              <div className="absolute inset-x-0 bottom-1 flex justify-around opacity-90">
                {/* Sesame Seeds */}
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-0.5 bg-yellow-100 rounded-full transform rotate-45"
                    style={{
                      transform: `translate(${Math.sin(i) * 10}px, -${Math.cos(i) * 6 + 10}px) rotate(${i * 20}deg)`
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Middle Stack Section */}
            <div className="flex flex-col items-center justify-center -space-y-2 py-1 w-full max-h-[180px] md:max-h-[260px] overflow-visible">
              <AnimatePresence initial={false}>
                {selectedLayers.map((layer, index) => (
                  <motion.div
                    key={layer.id}
                    initial={{ y: -80, opacity: 0, scale: 0.8 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ x: 150, opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className={`relative w-44 md:w-46 px-2 rounded-xl border-t border-white/10 shadow-md ${layer.height} flex items-center justify-center select-none group`}
                    style={{
                      backgroundColor: layer.color,
                      zIndex: layer.zIndex,
                    }}
                  >
                    <span className="text-[10px] md:text-xs font-bold text-white tracking-wide truncate max-w-[85%]">
                      {layer.name}
                    </span>
                    {/* Hover remove button */}
                    <button
                      onClick={() => removeLayer(layer.id)}
                      className="absolute right-2 opacity-0 group-hover:opacity-100 bg-red-600/95 hover:bg-red-500 text-white p-1 rounded-full transition-opacity shadow"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {selectedLayers.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  className="text-xs text-zinc-500 py-4 font-mono uppercase"
                >
                  (Empty filling)
                </motion.div>
              )}
            </div>

            {/* Bottom Bun */}
            <motion.div
              layout
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-48 h-8 bg-amber-600 rounded-b-2xl shadow-md border-t-2 border-amber-500 relative flex items-center justify-center"
              style={{ zIndex: 1 }}
            >
              <div className="text-[10px] font-mono text-amber-950 font-semibold opacity-60">HEEL BUN</div>
            </motion.div>

          </div>

          {/* Quick Counter */}
          <div className="grid grid-cols-2 gap-4 w-full bg-zinc-900/60 p-3 rounded-2xl text-center border border-zinc-900">
            <div>
              <div className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider">Estimated Cost</div>
              <div className="text-white text-lg font-bold flex items-center justify-center gap-0.5 mt-0.5 text-orange-500">
                <DollarSign className="w-4 h-4 text-orange-500" />
                {totalPrice.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider">Total Energy</div>
              <div className="text-white text-lg font-bold flex items-center justify-center gap-1 mt-0.5 text-yellow-500">
                <Flame className="w-4 h-4 text-yellow-500" />
                {totalCalories} Cal
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Active Controls & Ingredients Store */}
        <div className="md:col-span-7 flex flex-col justify-between p-6 overflow-y-auto">
          {/* Header */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-orange-500" />
                Construct Your Perfect Recipe
              </h3>
            </div>
            <p className="text-sm text-zinc-400 mb-6">
              Add premium ingredients to your gourmet burger list stack. Layer ordering matters for the perfect bite!
            </p>
          </div>

          <div className="flex-1 space-y-6">
            {/* Ingredients Marketplace */}
            <div>
              <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3">Add Ingredients</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {CUSTOM_INGREDIENTS.map((ingredient) => (
                  <button
                    key={ingredient.id}
                    onClick={() => addIngredient(ingredient)}
                    className="flex flex-col justify-between items-start p-2.5 bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 hover:bg-zinc-800/60 rounded-xl transition-all text-left group"
                  >
                    <div className="flex items-center gap-1.5 w-full">
                      <div
                        className="w-3 h-3 rounded-full shrink-0 border border-white/20"
                        style={{ backgroundColor: ingredient.color }}
                      />
                      <span className="text-xs font-medium text-white line-clamp-1 group-hover:text-orange-400 transition-colors">
                        {ingredient.name.replace(/Premium |Aged |Crisp |Vine-Ripened /g, '')}
                      </span>
                    </div>

                    <div className="flex justify-between items-center w-full mt-3">
                      <span className="text-[10px] text-zinc-400 font-mono">
                        +{ingredient.calories} Cal
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-400 flex items-center">
                        +${ingredient.price.toFixed(2)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Current Stack List for management */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                  Stack Order ({selectedLayers.length} layers)
                </h4>
                {selectedLayers.length > 0 && (
                  <button
                    onClick={() => setSelectedLayers([])}
                    className="text-[10px] font-mono hover:text-red-400 text-zinc-500 flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Clear Stack
                  </button>
                )}
              </div>

              {/* Scrollable list of current layers */}
              <div className="max-h-[160px] overflow-y-auto space-y-1.5 bg-zinc-950/40 p-2 rounded-xl border border-zinc-900/60">
                {selectedLayers.length === 0 ? (
                  <p className="text-xs text-zinc-600 text-center py-6 font-mono">
                    Select ingredients from above to fill your burger.
                  </p>
                ) : (
                  selectedLayers.map((layer, index) => (
                    <div
                      key={layer.id}
                      className="flex items-center justify-between bg-zinc-900/40 px-3 py-1.5 rounded-lg text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-1.5 rounded-sm"
                          style={{ backgroundColor: layer.color }}
                        />
                        <span className="font-medium text-zinc-200">{layer.name}</span>
                        <span className="text-[10px] text-zinc-500">({layer.calories} Cal)</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-zinc-400">${layer.price.toFixed(2)}</span>
                        
                        {/* Up / Down Reorder */}
                        <div className="flex flex-col">
                          <button
                            disabled={index === 0}
                            onClick={() => moveLayer(index, 'up')}
                            className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-500"
                          >
                            <ChevronUp className="w-3 h-3" />
                          </button>
                          <button
                            disabled={index === selectedLayers.length - 1}
                            onClick={() => moveLayer(index, 'down')}
                            className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-500"
                          >
                            <ChevronDown className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeLayer(layer.id)}
                          className="text-zinc-500 hover:text-red-400 p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Checkout/Add action bottom panel */}
          <div className="mt-6 pt-4 border-t border-zinc-900 flex gap-3 items-center">
            <div className="text-left py-1 shrink-0">
              <span className="text-[10px] font-mono uppercase text-zinc-500 block">Total Price</span>
              <span className="text-xl font-extrabold text-white">${totalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={handleAddBurgerToCart}
              className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-3.5 px-6 rounded-2xl shadow-xl shadow-orange-950/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Custom Burger to Cart
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
