/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScreenId, UserRole, Product, CartItem } from './types/store';
import { INITIAL_PRODUCTS } from './data/products';
import { Screen1Welcome } from './components/Screen1Welcome';
import { Screen2UserSelect } from './components/Screen2UserSelect';
import { Screen3Login } from './components/Screen3Login';
import { Screen4Store } from './components/Screen4Store';
import { Smartphone, Monitor } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(1);
  const [userRole, setUserRole] = useState<UserRole>('guest');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([
    { product: INITIAL_PRODUCTS[0], quantity: 1 }, // Preset 1 item so cart has immediate preview
  ]);
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddNewProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  // Screen Transitions
  const handleEnterFromWelcome = () => {
    setCurrentScreen(2);
  };

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    if (role === 'admin') {
      setCurrentScreen(3); // Login screen for admin
    } else {
      setCurrentScreen(4); // Guest goes directly to explore store
    }
  };

  const handleLoginSuccess = () => {
    setUserRole('admin');
    setCurrentScreen(4);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-start text-slate-800 font-['Quicksand',sans-serif]">
      {/* Top Demo Bar: Screen Switcher & Viewport Mode */}
      <header className="w-full bg-white/80 backdrop-blur-md border-b border-sky-100 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 z-40 sticky top-0 shadow-xs">
        {/* Quick Screen Selector */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-full py-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline">
            Pantallas:
          </span>
          <button
            onClick={() => setCurrentScreen(1)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentScreen === 1
                ? 'bg-sky-500 text-white shadow-xs'
                : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
            }`}
          >
            1. Inicio
          </button>
          <button
            onClick={() => setCurrentScreen(2)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentScreen === 2
                ? 'bg-sky-500 text-white shadow-xs'
                : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
            }`}
          >
            2. Selección
          </button>
          <button
            onClick={() => setCurrentScreen(3)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentScreen === 3
                ? 'bg-sky-500 text-white shadow-xs'
                : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
            }`}
          >
            3. Login
          </button>
          <button
            onClick={() => setCurrentScreen(4)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentScreen === 4
                ? 'bg-sky-500 text-white shadow-xs'
                : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
            }`}
          >
            4. Tienda
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-full border border-slate-200">
            <button
              onClick={() => setIsMobileFrame(true)}
              className={`p-1.5 rounded-full transition-colors ${
                isMobileFrame ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Vista Móvil (Vertical)"
            >
              <Smartphone className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileFrame(false)}
              className={`p-1.5 rounded-full transition-colors ${
                !isMobileFrame ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Vista Ampliada"
            >
              <Monitor className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="w-full flex-1 flex items-center justify-center p-2 sm:p-6 overflow-hidden">
        {isMobileFrame ? (
          /* Phone Shell Frame */
          <div className="w-full max-w-[410px] h-[844px] max-h-[92vh] bg-white rounded-[44px] shadow-2xl shadow-sky-200/50 border-[9px] border-slate-900 relative overflow-hidden flex flex-col">
            {/* Phone Speaker & Dynamic Island / Notch */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-900 rounded-full z-50 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-800 mr-2"></div>
              <div className="w-10 h-1 bg-slate-800 rounded-full"></div>
            </div>

            {/* Content within phone viewport */}
            <div className="w-full h-full pt-4 flex flex-col overflow-y-auto no-scrollbar">
              {currentScreen === 1 && (
                <Screen1Welcome onEnter={handleEnterFromWelcome} />
              )}
              {currentScreen === 2 && (
                <Screen2UserSelect
                  onSelectRole={handleSelectRole}
                  onBack={() => setCurrentScreen(1)}
                />
              )}
              {currentScreen === 3 && (
                <Screen3Login
                  onSuccess={handleLoginSuccess}
                  onBack={() => setCurrentScreen(2)}
                />
              )}
              {currentScreen === 4 && (
                <Screen4Store
                  products={products}
                  userRole={userRole}
                  cart={cart}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveFromCart={handleRemoveFromCart}
                  onClearCart={handleClearCart}
                  onAddNewProduct={handleAddNewProduct}
                  onNavigateHome={() => setCurrentScreen(1)}
                  onSwitchUser={() => setCurrentScreen(2)}
                />
              )}
            </div>

            {/* Phone Home Bar */}
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 rounded-full pointer-events-none z-50"></div>
          </div>
        ) : (
          /* Expanded Max-w Container */
          <div className="w-full max-w-2xl min-h-[780px] bg-white rounded-3xl shadow-xl shadow-sky-100 border border-sky-100 overflow-hidden relative flex flex-col">
            {currentScreen === 1 && (
              <Screen1Welcome onEnter={handleEnterFromWelcome} />
            )}
            {currentScreen === 2 && (
              <Screen2UserSelect
                onSelectRole={handleSelectRole}
                onBack={() => setCurrentScreen(1)}
              />
            )}
            {currentScreen === 3 && (
              <Screen3Login
                onSuccess={handleLoginSuccess}
                onBack={() => setCurrentScreen(2)}
              />
            )}
            {currentScreen === 4 && (
              <Screen4Store
                products={products}
                userRole={userRole}
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveFromCart={handleRemoveFromCart}
                onClearCart={handleClearCart}
                onAddNewProduct={handleAddNewProduct}
                onNavigateHome={() => setCurrentScreen(1)}
                onSwitchUser={() => setCurrentScreen(2)}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
