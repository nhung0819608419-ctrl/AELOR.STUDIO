import { Plus } from 'lucide-react';
import { COLOR_OPTIONS, formatVnd, type Product } from '../data/catalog';
import { LookbookImage } from './LookbookImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F3F4F6]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`Xem chi tiết ${product.name}`}
          className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <LookbookImage
            src={product.imageUrl}
            alt={product.name}
            objectPositionClass={product.imagePosition ?? 'object-center'}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(product);
          }}
          aria-label={`Thêm nhanh ${product.name} vào giỏ`}
          className="absolute bottom-2.5 right-2.5 min-h-[44px] min-w-[44px] rounded-full bg-[#FAF9F6]/95 text-[#111111] shadow-sm border border-black/[0.08] flex items-center justify-center transition-transform duration-150 active:scale-95 hover:bg-[#111111] hover:text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <Plus className="w-4 h-4 stroke-[2]" />
        </button>
      </div>

      <div className="pt-3 flex flex-col gap-1">
        <div className="flex items-center gap-1.5 text-xs text-[#4B5563] truncate">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.editorialTag}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left font-display text-[15px] sm:text-base font-semibold text-[#111111] leading-snug line-clamp-1 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#111111]"
        >
          {product.name}
        </button>

        <div className="flex items-center justify-between pt-0.5">
          <span className="text-[15px] font-medium text-[#111111] tabular-nums">
            {formatVnd(product.priceVnd)}
          </span>

          <div className="flex items-center gap-1" aria-label="Màu sắc có sẵn">
            {product.colors.slice(0, 4).map((colorName) => {
              const c = COLOR_OPTIONS[colorName];
              return (
                <span
                  key={colorName}
                  title={c.viLabel}
                  className={`w-2.5 h-2.5 rounded-full ${
                    c.ringDark ? 'border border-black/25' : ''
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
