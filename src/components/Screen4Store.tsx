import React, { useState, useMemo, useRef } from 'react';
import { KikiLogo } from './KikiLogo';
import { FloatingDecorations } from './FloatingDecorations';
import {
  ShoppingBag,
  Search,
  Plus,
  Home,
  User as UserIcon,
  X,
  Trash2,
  Check,
  Crown,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { Product, CartItem, UserRole } from '../types/store';

interface Screen4StoreProps {
  products: Product[];
  userRole: UserRole;
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onAddNewProduct?: (product: Product) => void;
  onNavigateHome: () => void;
  onSwitchUser: () => void;
}

type BottomNavTab = 'inicio' | 'buscar' | 'carrito' | 'perfil';

export const Screen4Store: React.FC<Screen4StoreProps> = ({
  products,
  userRole,
  cart,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onAddNewProduct,
  onNavigateHome,
  onSwitchUser,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [activeTab, setActiveTab] = useState<BottomNavTab>('inicio');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New product form for Admin
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<Product['category']>('Ropa');
  const [newProdPrice, setNewProdPrice] = useState('29.99');

  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = ['Todos', 'Ropa', 'Accesorios', 'Calzado', 'Regalos', 'Novedades'];

  const totalCartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const totalCartPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchCat =
        selectedCategory === 'Todos' || prod.category === selectedCategory;
      const matchSearch =
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  };

  const handleAdd = (prod: Product) => {
    onAddToCart(prod);
    showToast(`¡${prod.name} añadido!`);
  };

  const handleTabClick = (tab: BottomNavTab) => {
    setActiveTab(tab);
    if (tab === 'carrito') {
      setIsCartOpen(true);
    } else if (tab === 'perfil') {
      setIsProfileOpen(true);
    } else if (tab === 'buscar') {
      searchInputRef.current?.focus();
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    const priceNum = parseFloat(newProdPrice) || 19.99;
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name: newProdName.trim(),
      category: newProdCategory,
      price: priceNum,
      image: '/src/assets/images/kiki_bolso_tote_1790706034455.jpg',
      description: 'Nuevo artículo exclusivo de la colección Kiki.',
      isFeatured: true,
    };
    if (onAddNewProduct) {
      onAddNewProduct(newProd);
    }
    setNewProdName('');
    setIsAddProductOpen(false);
    showToast('¡Producto agregado al catálogo!');
  };

  return (
    <div className="relative min-h-[640px] h-full w-full flex flex-col justify-between bg-white text-slate-800 pb-20">
      <FloatingDecorations />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900/90 text-white rounded-full text-xs font-semibold shadow-lg backdrop-blur-xs flex items-center gap-2 animate-bounce">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PARTE SUPERIOR */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-5 py-3 border-b border-sky-100/80 flex items-center justify-between">
        {/* Logo Kiki pequeño a la izquierda */}
        <div className="flex items-center gap-2">
          <KikiLogo size="sm" />
          {userRole === 'admin' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold">
              <Crown className="w-3 h-3 text-amber-500" />
              <span>Admin</span>
            </span>
          )}
        </div>

        {/* Icono de carrito azul a la derecha con indicador de cantidad */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-2.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-500 transition-colors cursor-pointer"
          title="Ver carrito de compras"
        >
          <ShoppingBag className="w-5 h-5 text-sky-500 stroke-[2.2]" />
          {totalCartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-sky-500 text-white text-[11px] font-bold flex items-center justify-center shadow-xs animate-scaleIn">
              {totalCartCount}
            </span>
          )}
        </button>
      </header>

      {/* CONTENIDO PRINCIPAL SCROLLABLE */}
      <main className="relative z-10 flex-1 px-5 pt-4 pb-6 overflow-y-auto">
        {/* Texto de Bienvenida:
            “¡Hola! 👋”
            “Encuentra algo único para ti”
        */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
            <span>¡Hola!</span>
            <span className="inline-block animate-wave origin-bottom-right">👋</span>
          </h2>
          <p className="text-slate-500 text-sm font-medium mt-0.5">
            Encuentra algo único para ti
          </p>
        </div>

        {/* Barra de Búsqueda: blanca o azul hielo, redondeada con lupa */}
        <div className="relative mb-5">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="¿Qué estás buscando?"
            className="w-full pl-11 pr-9 py-3 rounded-full bg-sky-50/70 border border-sky-200 focus:border-sky-400 focus:bg-white text-slate-800 placeholder-slate-400 text-sm font-medium outline-none transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Categorías en botones redondeados azul pastel */}
        <div className="mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-sky-400 text-white shadow-sm shadow-sky-200'
                      : 'bg-sky-50 text-sky-700 hover:bg-sky-100/80 border border-sky-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Admin Action: Add Product Banner if role === 'admin' */}
        {userRole === 'admin' && (
          <div className="mb-5 p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 border border-sky-200 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-sky-900 flex items-center gap-1">
                <Crown className="w-3.5 h-3.5 text-amber-500" />
                <span>Panel de Administrador</span>
              </p>
              <p className="text-[11px] text-slate-500">Gestiona catálogo y precios</p>
            </div>
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-3 py-1.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold flex items-center gap-1 shadow-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nuevo</span>
            </button>
          </div>
        )}

        {/* Sección: “Productos destacados ✨” */}
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
            <span>Productos destacados</span>
            <span className="text-sky-400">✨</span>
          </h3>
          <span className="text-xs text-slate-400 font-medium">
            {filteredProducts.length} productos
          </span>
        </div>

        {/* Cuadrícula de 2 columnas de productos */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-sky-50/40 border border-dashed border-sky-200">
            <span className="text-3xl block mb-2">🔍</span>
            <p className="text-sm font-bold text-slate-700">No encontramos productos</p>
            <p className="text-xs text-slate-400 mt-1">
              Prueba buscando con otro término o categoría.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todos');
              }}
              className="mt-3 px-4 py-1.5 rounded-full bg-sky-400 text-white text-xs font-bold cursor-pointer"
            >
              Ver todos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="group relative rounded-2xl bg-white border-2 border-sky-100 hover:border-sky-300 p-2.5 shadow-xs hover:shadow-md hover:shadow-sky-100/60 transition-all duration-200 flex flex-col justify-between"
              >
                {/* Imagen del producto con fallback seguro */}
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-sky-50/50 mb-2.5 border border-sky-50 flex items-center justify-center">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      // Fallback visually graceful
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.classList.add('bg-gradient-to-br', 'from-sky-100', 'to-sky-50');
                      }
                    }}
                  />
                  {/* Subtle category badge indicator */}
                  <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-semibold text-sky-700 shadow-xs">
                    {prod.category}
                  </span>
                </div>

                {/* Info: Nombre y Precio */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-sky-600 transition-colors">
                      {prod.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      {prod.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 mt-1 border-t border-sky-50">
                    <span className="text-sm font-bold text-slate-900 tabular-nums">
                      ${prod.price.toFixed(2)}
                    </span>

                    {/* Botón azul pequeño “+” para agregar al carrito */}
                    <button
                      onClick={() => handleAdd(prod)}
                      className="w-7 h-7 rounded-full bg-sky-400 hover:bg-sky-500 active:scale-95 text-white flex items-center justify-center transition-all duration-150 shadow-xs cursor-pointer group-hover:bg-sky-500"
                      title={`Agregar ${prod.name} al carrito`}
                      aria-label={`Agregar ${prod.name}`}
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* BARRA DE NAVEGACIÓN INFERIOR:
          “Inicio”
          “Buscar”
          “Carrito”
          “Perfil”
      */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-sky-100 shadow-lg px-4 py-2">
        <div className="max-w-md mx-auto grid grid-cols-4 items-center">
          {/* Inicio */}
          <button
            onClick={() => handleTabClick('inicio')}
            className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer ${
              activeTab === 'inicio' ? 'text-sky-500 font-bold' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Home className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[11px] mt-0.5">Inicio</span>
          </button>

          {/* Buscar */}
          <button
            onClick={() => handleTabClick('buscar')}
            className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer ${
              activeTab === 'buscar' ? 'text-sky-500 font-bold' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Search className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[11px] mt-0.5">Buscar</span>
          </button>

          {/* Carrito */}
          <button
            onClick={() => handleTabClick('carrito')}
            className={`relative flex flex-col items-center justify-center py-1 transition-colors cursor-pointer ${
              activeTab === 'carrito' ? 'text-sky-500 font-bold' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </div>
            <span className="text-[11px] mt-0.5">Carrito</span>
          </button>

          {/* Perfil */}
          <button
            onClick={() => handleTabClick('perfil')}
            className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer ${
              activeTab === 'perfil' ? 'text-sky-500 font-bold' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <UserIcon className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[11px] mt-0.5">Perfil</span>
          </button>
        </div>
      </nav>

      {/* DRAWER / MODAL DE CARRITO */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-t-3xl p-5 shadow-2xl max-h-[85vh] flex flex-col animate-slideUp">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-3"></div>

            <div className="flex items-center justify-between pb-3 border-b border-sky-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-sky-500" />
                <h3 className="font-bold text-lg text-slate-800">Mi Carrito Kiki</h3>
                <span className="text-xs bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full font-semibold">
                  {totalCartCount} items
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of items */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <span className="text-4xl block mb-2">🛍️</span>
                  <p className="text-sm font-bold text-slate-700">Tu carrito está vacío</p>
                  <p className="text-xs text-slate-400 mt-1">
                    ¡Agrega tus cosas cools favoritas!
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 px-4 py-2 bg-sky-400 text-white rounded-full text-xs font-bold"
                  >
                    Ver catálogo
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-sky-50/50 border border-sky-100"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-xl object-cover border border-sky-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-sky-600 font-semibold tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-6 h-6 rounded-full bg-white border border-sky-200 text-slate-700 flex items-center justify-center text-xs font-bold hover:bg-sky-100"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold tabular-nums min-w-[14px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-6 h-6 rounded-full bg-sky-400 text-white flex items-center justify-center text-xs font-bold hover:bg-sky-500"
                      >
                        +
                      </button>
                      <button
                        onClick={() => onRemoveFromCart(item.product.id)}
                        className="p-1 text-rose-400 hover:text-rose-600 ml-1"
                        title="Eliminar del carrito"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Total and Checkout */}
            {cart.length > 0 && (
              <div className="pt-3 border-t border-sky-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 font-medium">Total de la orden:</span>
                  <span className="text-xl font-bold text-slate-900 tabular-nums">
                    ${totalCartPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={onClearCart}
                    className="py-3 px-4 rounded-full border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 text-xs font-semibold cursor-pointer"
                  >
                    Vaciar
                  </button>
                  <button
                    onClick={() => {
                      alert('¡Gracias por tu compra en Kiki! Tu pedido está siendo preparado.');
                      onClearCart();
                      setIsCartOpen(false);
                    }}
                    className="flex-1 py-3 px-6 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-md shadow-sky-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>FINALIZAR COMPRA</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL DE PERFIL */}
      {isProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl relative animate-scaleIn border-2 border-sky-200">
            <button
              onClick={() => setIsProfileOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-sky-100 border-2 border-sky-400 mx-auto flex items-center justify-center mb-3">
                {userRole === 'admin' ? (
                  <Crown className="w-8 h-8 text-amber-500" />
                ) : (
                  <UserIcon className="w-8 h-8 text-sky-500" />
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {userRole === 'admin' ? 'Administrador Kiki' : 'Invitado Kiki'}
              </h3>
              <p className="text-xs text-sky-600 font-medium">
                {userRole === 'admin'
                  ? 'Permisos completos de gestión de tienda'
                  : 'Modo exploración de catálogo'}
              </p>

              <div className="mt-5 p-3 rounded-2xl bg-sky-50/70 border border-sky-100 text-left space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Sesión actual:</span>
                  <span className="font-bold text-slate-800 capitalize">{userRole}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Items en carrito:</span>
                  <span className="font-bold text-slate-800">{totalCartCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Estado del servidor:</span>
                  <span className="font-bold text-emerald-600">Activo y Seguro</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    onSwitchUser();
                  }}
                  className="w-full py-2.5 rounded-full bg-sky-400 hover:bg-sky-500 text-white font-bold text-xs shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Cambiar de usuario / rol</span>
                </button>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    onNavigateHome();
                  }}
                  className="w-full py-2 rounded-full border border-sky-200 text-sky-700 hover:bg-sky-50 font-semibold text-xs cursor-pointer"
                >
                  Ir a pantalla de inicio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ADMIN: AGREGAR PRODUCTO */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl relative animate-scaleIn border-2 border-sky-300">
            <button
              onClick={() => setIsAddProductOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <Crown className="w-4 h-4 text-amber-500" />
              <span>Añadir Producto</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Agrega un nuevo artículo exclusivo a la tienda Kiki
            </p>

            <form onSubmit={handleCreateProduct} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nombre del producto
                </label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="Ej: Gorra Kiki Pastel"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-sky-200 text-xs font-medium outline-none focus:border-sky-400 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Categoría
                </label>
                <select
                  value={newProdCategory}
                  onChange={(e) => setNewProdCategory(e.target.value as Product['category'])}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-sky-200 text-xs font-medium outline-none focus:border-sky-400 focus:bg-white"
                >
                  <option value="Ropa">Ropa</option>
                  <option value="Accesorios">Accesorios</option>
                  <option value="Calzado">Calzado</option>
                  <option value="Regalos">Regalos</option>
                  <option value="Novedades">Novedades</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Precio ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  placeholder="29.99"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-sky-200 text-xs font-medium outline-none focus:border-sky-400 focus:bg-white"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddProductOpen(false)}
                  className="w-1/2 py-2.5 rounded-full border border-slate-200 text-slate-600 text-xs font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-full bg-sky-400 hover:bg-sky-500 text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
