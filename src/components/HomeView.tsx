import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import {
  FEATURED_COLLECTIONS,
  HERO_IMAGE,
  PRODUCTS,
  type CollectionName,
  type Product,
} from '../data/catalog';
import { LookbookImage } from './LookbookImage';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  onNavigateCatalog: (collection?: CollectionName) => void;
  onNavigateStylist: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function HomeView({
  onNavigateCatalog,
  onNavigateStylist,
  onSelectProduct,
  onQuickAdd,
}: HomeViewProps) {
  return (
    <div className="space-y-8 sm:space-y-12 pb-6">
      {/* 1. Campaign Hero Banner */}
      <section aria-label="Chiến dịch NEW ESSENTIALS">
        <div className="relative aspect-[4/5] sm:aspect-[16/9] w-full overflow-hidden rounded-3xl bg-[#F3F4F6]">
          <LookbookImage
            src={HERO_IMAGE}
            alt="Chiến dịch AELOR.Studio NEW ESSENTIALS"
            objectPositionClass="object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-lg space-y-2">
              <p className="text-xs font-medium tracking-wide text-[#FAF9F6]/85">
                Minimal Wear For Everyday · Bộ sưu tập mới
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF9F6] tracking-tight text-balance">
                NEW ESSENTIALS
              </h1>
              <p className="text-sm text-[#FAF9F6]/85 leading-relaxed max-w-md">
                Thiết kế tối giản, phom oversize thoải mái cùng chất liệu cotton dày dặn cho mọi
                hoạt động hằng ngày.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateCatalog()}
              className="shrink-0 min-h-[48px] px-5 py-3 rounded-xl bg-[#FAF9F6] text-[#111111] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98] hover:bg-[#F3F4F6] whitespace-nowrap"
            >
              <span>Xem tất cả sản phẩm</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections */}
      <section aria-labelledby="collections-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#4B5563]">Dòng sản phẩm chủ đạo</p>
            <h2
              id="collections-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#111111] tracking-tight"
            >
              Bộ sưu tập nổi bật
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateCatalog()}
            className="min-h-[44px] px-2 text-xs font-medium text-[#111111] underline underline-offset-4 hover:text-[#4B5563] whitespace-nowrap"
          >
            Tất cả danh mục
          </button>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-3.5 sm:gap-5 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory">
          {FEATURED_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onNavigateCatalog(col.id)}
              className="group shrink-0 w-[72vw] sm:w-[260px] md:w-auto snap-start text-left rounded-2xl bg-[#F3F4F6] p-3 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#111111]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAF9F6]">
                <LookbookImage
                  src={col.coverImage}
                  alt={col.title}
                  objectPositionClass={col.coverPosition ?? 'object-center'}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-3 px-1 space-y-1">
                <div className="flex items-center justify-between text-xs text-[#4B5563]">
                  <span className="font-mono">{col.indexLabel}</span>
                  <span>{col.itemCountLabel}</span>
                </div>
                <h3 className="font-display text-base font-semibold text-[#111111] leading-snug line-clamp-1">
                  {col.title}
                </h3>
                <p className="text-xs text-[#4B5563] line-clamp-1">{col.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Grid */}
      <section aria-labelledby="featured-products-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#4B5563]">Sản phẩm thiết yếu · Giá trực tiếp tại xưởng</p>
            <h2
              id="featured-products-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#111111] tracking-tight"
            >
              Gợi ý mặc hằng ngày
            </h2>
          </div>

          <button
            type="button"
            onClick={onNavigateStylist}
            className="min-h-[44px] px-3.5 rounded-xl bg-[#F3F4F6] text-[#111111] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#111111] hover:text-[#FAF9F6] transition-colors whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tư vấn phối đồ</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-x-6 sm:gap-y-8">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* 4. Brand Story & Official Links Footer */}
      <section
        aria-label="Thông tin thương hiệu AELOR.Studio"
        className="rounded-3xl bg-[#F3F4F6] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
      >
        <div className="space-y-1.5 max-w-md">
          <p className="font-display text-base font-bold text-[#111111]">
            AELOR.Studio — Minimal Wear For Everyday
          </p>
          <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            Thương hiệu local brand theo đuổi tinh thần tối giản, phom dáng oversize dễ mặc và độ
            bền chất liệu cho tủ đồ hằng ngày.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="https://aelorstudio.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 rounded-xl bg-[#111111] text-[#FAF9F6] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#111111]/90 transition-colors whitespace-nowrap"
          >
            <span>aelorstudio.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://shopee.vn/aelorstudio"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 rounded-xl border border-black/15 bg-[#FAF9F6] text-[#111111] text-xs font-semibold inline-flex items-center gap-1.5 hover:border-black/40 transition-colors whitespace-nowrap"
          >
            <span>Shopee Mall</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
