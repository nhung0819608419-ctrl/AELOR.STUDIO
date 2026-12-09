import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  type CollectionName,
  type Product,
  type ProductCategory,
} from '../data/catalog';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: 'Tất cả' | ProductCategory;
  onCategoryChange: (cat: 'Tất cả' | ProductCategory) => void;
  activeCollection: CollectionName | null;
  onClearCollection: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function CatalogView({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  activeCollection,
  onClearCollection,
  onSelectProduct,
  onQuickAdd,
}: CatalogViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeCategory !== 'Tất cả' && product.category !== activeCategory) {
      return false;
    }
    if (activeCollection && product.collection !== activeCollection) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${product.name} ${product.category} ${product.collection} ${product.material}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    }
    return true;
  });

  const handleResetFilters = () => {
    onSearchChange('');
    onCategoryChange('Tất cả');
    onClearCollection();
  };

  return (
    <div className="space-y-5 pb-6">
      <div className="space-y-1">
        <p className="text-xs text-[#4B5563]">AELOR.Studio · Danh mục sản phẩm</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
          Tất cả thiết kế
        </h1>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm áo polo, sweatshirt, hoodie, quần jean..."
          aria-label="Tìm kiếm sản phẩm"
          className="w-full min-h-[46px] pl-10 pr-11 rounded-2xl bg-[#F3F4F6] text-sm text-[#111111] placeholder:text-[#4B5563] border border-transparent focus:border-[#111111] focus:bg-[#FAF9F6] focus:outline-none transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Xóa từ khóa tìm kiếm"
            className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#4B5563] hover:text-[#111111]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Interactive Category Filter Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
        role="tablist"
        aria-label="Lọc theo nhóm sản phẩm"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(category)}
              className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#111111] text-[#FAF9F6]'
                  : 'bg-[#F3F4F6] text-[#4B5563] hover:text-[#111111]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Active Collection Context & Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5563]">
        <div className="flex items-center gap-2">
          <span className="tabular-nums font-medium text-[#111111]">
            {filteredProducts.length} sản phẩm
          </span>
          {activeCollection && (
            <>
              <span aria-hidden="true">·</span>
              <span>Bộ sưu tập: {activeCollection}</span>
              <button
                type="button"
                onClick={onClearCollection}
                className="underline underline-offset-4 text-[#111111] font-medium ml-1"
              >
                Bỏ lọc
              </button>
            </>
          )}
        </div>
      </div>

      {/* Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-x-6 sm:gap-y-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-[#F3F4F6] p-8 text-center space-y-3">
          <p className="font-display text-base font-semibold text-[#111111]">
            Không tìm thấy sản phẩm phù hợp
          </p>
          <p className="text-xs sm:text-sm text-[#4B5563]">
            Thử từ khóa khác hoặc đặt lại bộ lọc danh mục để xem toàn bộ thiết kế AELOR.Studio.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="min-h-[44px] px-5 rounded-xl bg-[#111111] text-[#FAF9F6] text-xs font-semibold inline-flex items-center justify-center"
          >
            Xem toàn bộ sản phẩm
          </button>
        </div>
      )}
    </div>
  );
}
