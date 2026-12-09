import { useEffect, useState } from 'react';
import { Check, Ruler, X } from 'lucide-react';
import {
  calculateRecommendedSize,
  COLOR_OPTIONS,
  formatVnd,
  SIZE_GUIDE_ROWS,
  type ColorName,
  type Product,
  type SizeCode,
} from '../data/catalog';
import { LookbookImage } from './LookbookImage';

interface ProductDetailSheetProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: ColorName, size: SizeCode) => void;
}

export function ProductDetailSheet({
  product,
  onClose,
  onAddToCart,
}: ProductDetailSheetProps) {
  const [selectedColor, setSelectedColor] = useState<ColorName>('Black');
  const [selectedSize, setSelectedSize] = useState<SizeCode>('M');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(63);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0] ?? 'Black');
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setShowSizeGuide(false);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const sizeCalc = calculateRecommendedSize(heightCm, weightKg, 'oversize');

  const handleConfirmAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#111111]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết ${product.name}`}
      onClick={onClose}
    >
      <div
        className="relative w-full md:max-w-2xl max-h-[92dvh] bg-[#FAF9F6] rounded-t-3xl md:rounded-3xl overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle & Close Header */}
        <div className="shrink-0 px-4 pt-3 pb-2 border-b border-black/[0.06] flex items-center justify-between">
          <div className="w-11" aria-hidden="true" />
          <div className="w-10 h-1.5 rounded-full bg-[#111111]/15 md:hidden" />
          <span className="hidden md:inline text-xs font-medium text-[#4B5563]">
            {product.collection}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết sản phẩm"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#111111] hover:bg-[#F3F4F6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Image */}
            <div className="md:col-span-5 aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#F3F4F6]">
              <LookbookImage
                src={product.imageUrl}
                alt={product.name}
                objectPositionClass={product.imagePosition ?? 'object-center'}
              />
            </div>

            {/* Info & Variant Selectors */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#4B5563]">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.fitLabel}</span>
                </div>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                  {product.name}
                </h2>
                <p className="mt-1.5 text-lg font-semibold text-[#111111] tabular-nums">
                  {formatVnd(product.priceVnd)}
                </p>
              </div>

              <p className="text-sm text-[#4B5563] leading-relaxed">{product.description}</p>

              {/* Color Selector */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#111111]">
                    Màu sắc: {COLOR_OPTIONS[selectedColor].viLabel} ({selectedColor})
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((colorName) => {
                    const c = COLOR_OPTIONS[colorName];
                    const isActive = selectedColor === colorName;
                    return (
                      <button
                        key={colorName}
                        type="button"
                        onClick={() => setSelectedColor(colorName)}
                        aria-label={`Chọn màu ${c.viLabel}`}
                        className={`min-h-[44px] px-3 rounded-xl border text-xs font-medium flex items-center gap-2 transition-colors ${
                          isActive
                            ? 'border-[#111111] bg-[#111111] text-[#FAF9F6]'
                            : 'border-black/10 bg-[#F3F4F6] text-[#111111] hover:border-black/30'
                        }`}
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                            c.ringDark ? 'border border-black/25' : ''
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="whitespace-nowrap">{colorName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#111111]">
                    Chọn Size: {selectedSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    className="min-h-[44px] px-2 -mr-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] underline underline-offset-4 hover:text-[#4B5563]"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{showSizeGuide ? 'Ẩn bảng size' : 'Bảng quy đổi size'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => {
                    const isActive = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[44px] rounded-xl border text-sm font-semibold transition-colors ${
                          isActive
                            ? 'border-[#111111] bg-[#111111] text-[#FAF9F6]'
                            : 'border-black/10 bg-[#F3F4F6] text-[#111111] hover:border-black/30'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Material & Care */}
              <div className="pt-2 border-t border-black/[0.06] space-y-2 text-xs text-[#4B5563]">
                <p>
                  <strong className="font-semibold text-[#111111]">Chất liệu: </strong>
                  {product.material}
                </p>
                <p>
                  <strong className="font-semibold text-[#111111]">Bảo quản: </strong>
                  {product.careNote}
                </p>
              </div>
            </div>
          </div>

          {/* Expandable Size Guide + Instant Check */}
          {showSizeGuide && (
            <div className="rounded-2xl bg-[#F3F4F6] p-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#111111]">
                    Bảng quy đổi chiều cao & cân nặng
                  </h3>
                  <p className="text-xs text-[#4B5563]">
                    Thông số phom chuẩn AELOR.Studio (sai số ±1.5cm)
                  </p>
                </div>
                <div className="text-xs font-medium text-[#111111]">
                  Gợi ý nhanh: Size <span className="font-bold">{sizeCalc.size}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs text-[#4B5563]">
                  <span className="block mb-1 font-medium text-[#111111]">
                    Chiều cao ({heightCm} cm)
                  </span>
                  <input
                    type="range"
                    min={150}
                    max={190}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full accent-[#111111]"
                  />
                </label>
                <label className="block text-xs text-[#4B5563]">
                  <span className="block mb-1 font-medium text-[#111111]">
                    Cân nặng ({weightKg} kg)
                  </span>
                  <input
                    type="range"
                    min={42}
                    max={95}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full accent-[#111111]"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <p className="text-xs text-[#4B5563] leading-relaxed">{sizeCalc.reason}</p>
                <button
                  type="button"
                  onClick={() => setSelectedSize(sizeCalc.size)}
                  className="shrink-0 min-h-[40px] px-3 rounded-lg bg-[#111111] text-[#FAF9F6] text-xs font-medium whitespace-nowrap"
                >
                  Chọn Size {sizeCalc.size}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs tabular-nums border-collapse">
                  <thead>
                    <tr className="border-b border-black/10 text-[#4B5563]">
                      <th className="py-2 pr-3 font-semibold text-[#111111]">Size</th>
                      <th className="py-2 pr-3 font-medium">Chiều cao</th>
                      <th className="py-2 pr-3 font-medium">Cân nặng</th>
                      <th className="py-2 pr-3 font-medium">Dài / Ngang</th>
                      <th className="py-2 font-medium">Eo (Quần)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr
                        key={row.size}
                        className={`border-b border-black/[0.05] last:border-0 ${
                          row.size === selectedSize ? 'font-semibold text-[#111111]' : 'text-[#4B5563]'
                        }`}
                      >
                        <td className="py-2 pr-3">{row.size}</td>
                        <td className="py-2 pr-3 whitespace-nowrap">{row.heightRange}</td>
                        <td className="py-2 pr-3 whitespace-nowrap">{row.weightRange}</td>
                        <td className="py-2 pr-3 whitespace-nowrap">
                          {row.shirtLengthCm} / {row.chestWidthCm} cm
                        </td>
                        <td className="py-2 whitespace-nowrap">{row.waistJeansCm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Bottom CTA */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 border-t border-black/[0.08] bg-[#FAF9F6]">
          <button
            type="button"
            onClick={handleConfirmAdd}
            className="w-full min-h-[48px] px-5 rounded-xl bg-[#111111] text-[#FAF9F6] text-sm font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.99] hover:bg-[#111111]/90 tabular-nums"
          >
            {addedFeedback ? (
              <>
                <Check className="w-4 h-4" />
                <span>Đã thêm vào giỏ hàng</span>
              </>
            ) : (
              <span>
                Thêm vào giỏ hàng — {formatVnd(product.priceVnd)} ({selectedColor} · {selectedSize})
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
