import { useEffect, useState } from 'react';
import { Home, LayoutGrid, Search, Shirt, ShoppingBag } from 'lucide-react';
import { CatalogView } from './components/CatalogView';
import { CartAccountView } from './components/CartAccountView';
import { HomeView } from './components/HomeView';
import { ProductDetailSheet } from './components/ProductDetailSheet';
import { StylistView } from './components/StylistView';
import {
  PRODUCTS,
  type CartItem,
  type CollectionName,
  type ColorName,
  type Product,
  type ProductCategory,
  type SampleOrder,
  type SizeCode,
} from './data/catalog';

type AppTab = 'home' | 'catalog' | 'stylist' | 'cart';

const CART_STORAGE_KEY = 'aelor_studio_cart_v1';
const ORDERS_STORAGE_KEY = 'aelor_studio_orders_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Tất cả' | ProductCategory>('Tất cả');
  const [activeCollection, setActiveCollection] = useState<CollectionName | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<SampleOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SampleOrder[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2200);
  };

  const addItemToCart = (product: Product, color: ColorName, size: SizeCode) => {
    const key = `${product.id}__${color}__${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, productId: product.id, color, size, quantity: 1 }];
    });
    showToast(`Đã thêm ${product.name} (${color} · ${size})`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultColor = product.colors[0] ?? 'Black';
    const defaultSize: SizeCode = product.sizes.includes('M') ? 'M' : product.sizes[0];
    addItemToCart(product, defaultColor, defaultSize);
  };

  const handleAddOutfitToCart = (
    items: Array<{ product: Product; color: ColorName; size: SizeCode }>
  ) => {
    setCart((prev) => {
      const next = [...prev];
      for (const entry of items) {
        const key = `${entry.product.id}__${entry.color}__${entry.size}`;
        const idx = next.findIndex((i) => i.key === key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({
            key,
            productId: entry.product.id,
            color: entry.color,
            size: entry.size,
            quantity: 1,
          });
        }
      }
      return next;
    });
    showToast(`Đã thêm trọn bộ ${items.length} sản phẩm vào giỏ hàng`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceSampleOrder = (order: SampleOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    showToast(`Đặt hàng thành công #${order.orderCode}`);
  };

  const handleNavigateCatalog = (collection?: CollectionName) => {
    if (collection) {
      setActiveCollection(collection);
      setActiveCategory('Tất cả');
    } else {
      setActiveCollection(null);
    }
    setActiveTab('catalog');
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-dvh bg-[#FAF9F6] text-[#111111] flex flex-col">
      {/* Top Bar: Mobile Compact (52px) + Desktop 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-black/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[52px] md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="font-display text-lg font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#111111]"
          >
            AELOR.Studio
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
          >
            <button
              type="button"
              onClick={() => setActiveTab('home')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111111] ${
                activeTab === 'home'
                  ? 'text-[#111111] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => handleNavigateCatalog()}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111111] ${
                activeTab === 'catalog'
                  ? 'text-[#111111] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Danh mục
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('stylist')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111111] ${
                activeTab === 'stylist'
                  ? 'text-[#111111] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Gợi ý phối đồ
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cart')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111111] ${
                activeTab === 'cart'
                  ? 'text-[#111111] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Đặt hàng & Tài khoản
            </button>
          </nav>

          {/* Zone 3: Single Primary Action on Desktop / Quick Search & Bag on Mobile */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              aria-label="Tìm kiếm sản phẩm"
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#111111] hover:bg-[#F3F4F6]"
            >
              <Search className="w-5 h-5 stroke-[1.75]" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('cart')}
              aria-label={`Mở giỏ hàng (${totalCartCount} sản phẩm)`}
              className="md:hidden relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#111111] hover:bg-[#F3F4F6]"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              {totalCartCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#111111] text-[#FAF9F6] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('cart')}
              className="hidden md:inline-flex min-h-[40px] px-4 rounded-xl bg-[#111111] text-[#FAF9F6] text-xs font-semibold items-center gap-2 hover:bg-[#111111]/90 transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Giỏ hàng ({totalCartCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-24 md:pb-12">
        {activeTab === 'home' && (
          <HomeView
            onNavigateCatalog={handleNavigateCatalog}
            onNavigateStylist={() => setActiveTab('stylist')}
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            activeCollection={activeCollection}
            onClearCollection={() => setActiveCollection(null)}
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {activeTab === 'stylist' && (
          <StylistView
            onSelectProduct={setSelectedProduct}
            onAddOutfitToCart={handleAddOutfitToCart}
          />
        )}

        {activeTab === 'cart' && (
          <CartAccountView
            cart={cart}
            orders={orders}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onPlaceSampleOrder={handlePlaceSampleOrder}
            onExploreCatalog={() => handleNavigateCatalog()}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (4 Tabs, 60px height) */}
      <nav
        aria-label="Thanh điều hướng di động"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-black/[0.08]"
      >
        <div className="grid grid-cols-4 h-[60px] items-center">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className={`min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
              activeTab === 'home' ? 'text-[#111111]' : 'text-[#4B5563]'
            }`}
          >
            <Home
              className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
            />
            <span
              className={`text-[10px] tracking-tight whitespace-nowrap ${
                activeTab === 'home' ? 'font-bold' : 'font-medium'
              }`}
            >
              Trang chủ
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateCatalog()}
            className={`min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
              activeTab === 'catalog' ? 'text-[#111111]' : 'text-[#4B5563]'
            }`}
          >
            <LayoutGrid
              className={`w-5 h-5 ${activeTab === 'catalog' ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
            />
            <span
              className={`text-[10px] tracking-tight whitespace-nowrap ${
                activeTab === 'catalog' ? 'font-bold' : 'font-medium'
              }`}
            >
              Danh mục
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('stylist')}
            className={`min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
              activeTab === 'stylist' ? 'text-[#111111]' : 'text-[#4B5563]'
            }`}
          >
            <Shirt
              className={`w-5 h-5 ${activeTab === 'stylist' ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
            />
            <span
              className={`text-[10px] tracking-tight whitespace-nowrap ${
                activeTab === 'stylist' ? 'font-bold' : 'font-medium'
              }`}
            >
              Phối đồ
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cart')}
            className={`relative min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
              activeTab === 'cart' ? 'text-[#111111]' : 'text-[#4B5563]'
            }`}
          >
            <div className="relative">
              <ShoppingBag
                className={`w-5 h-5 ${activeTab === 'cart' ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
              />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#111111] text-[#FAF9F6] text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {totalCartCount}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] tracking-tight whitespace-nowrap ${
                activeTab === 'cart' ? 'font-bold' : 'font-medium'
              }`}
            >
              Giỏ hàng
            </span>
          </button>
        </div>
      </nav>

      {/* Product Detail Bottom Sheet / Modal */}
      <ProductDetailSheet
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addItemToCart}
      />

      {/* Non-intrusive Add-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[72px] md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#111111] text-[#FAF9F6] text-xs font-medium shadow-lg whitespace-nowrap max-w-[90vw] truncate"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

// Keep reference to PRODUCTS so tree-shaking or module checks remain consistent
void PRODUCTS;
