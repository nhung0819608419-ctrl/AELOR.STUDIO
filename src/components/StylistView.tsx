import { useState } from 'react';
import { AlertCircle, Check, Loader2, Ruler, ShoppingBag, Sparkles } from 'lucide-react';
import {
  calculateRecommendedSize,
  COLOR_OPTIONS,
  formatVnd,
  PRODUCTS,
  SIZE_GUIDE_ROWS,
  type ColorName,
  type FitPreference,
  type OccasionType,
  type Product,
  type SizeCode,
} from '../data/catalog';
import { LookbookImage } from './LookbookImage';

interface StylistOutfitItem {
  productId: string;
  color: ColorName;
  size: SizeCode;
}

interface StylistOutfit {
  title: string;
  rationale: string;
  stylingTip: string;
  items: StylistOutfitItem[];
}

interface StylistResult {
  recommendedSize: SizeCode;
  fitAdvice: string;
  outfits: StylistOutfit[];
}

interface StylistViewProps {
  onSelectProduct: (product: Product) => void;
  onAddOutfitToCart: (
    items: Array<{ product: Product; color: ColorName; size: SizeCode }>
  ) => void;
}

const OCCASIONS: OccasionType[] = ['Đi học', 'Đi làm', 'Dạo phố', 'Hẹn hò'];

export function StylistView({ onSelectProduct, onAddOutfitToCart }: StylistViewProps) {
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(63);
  const [fitPreference, setFitPreference] = useState<FitPreference>('oversize');
  const [occasion, setOccasion] = useState<OccasionType>('Dạo phố');
  const [styleNote, setStyleNote] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<StylistResult | null>(null);
  const [addedOutfitIdx, setAddedOutfitIdx] = useState<number | null>(null);
  const [showTable, setShowTable] = useState(false);

  const liveSizeCalc = calculateRecommendedSize(heightCm, weightKg, fitPreference);

  const handleRequestStylist = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    setAddedOutfitIdx(null);

    try {
      const response = await fetch('/api/stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heightCm,
          weightKg,
          fitPreference,
          occasion,
          styleNote,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Không thể kết nối tới AI Stylist.');
      }
      setResult(data as StylistResult);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Đã có lỗi xảy ra khi gợi ý phối đồ.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const resolveProduct = (item: StylistOutfitItem) => {
    const product = PRODUCTS.find((p) => p.id === item.productId) ?? PRODUCTS[0];
    const color = product.colors.includes(item.color) ? item.color : product.colors[0];
    const size = product.sizes.includes(item.size) ? item.size : liveSizeCalc.size;
    return { product, color, size };
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-1">
        <p className="text-xs text-[#4B5563]">AELOR.Studio · Trợ lý chọn size & phối đồ</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
          Gợi ý phối đồ & Size
        </h1>
        <p className="text-sm text-[#4B5563] max-w-xl">
          Nhập số đo cơ thể và dịp mặc để kiểm tra size chuẩn xác và nhận bản phối tối giản từ tủ
          đồ AELOR.Studio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Measurement Form & Live Size Card */}
        <form
          onSubmit={handleRequestStylist}
          className="lg:col-span-5 rounded-3xl bg-[#F3F4F6] p-5 space-y-5"
        >
          {/* Height & Weight Sliders */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="height-range" className="font-semibold text-[#111111]">
                  Chiều cao
                </label>
                <span className="font-mono font-medium text-[#111111] tabular-nums">
                  {heightCm} cm
                </span>
              </div>
              <input
                id="height-range"
                type="range"
                min={150}
                max={190}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full accent-[#111111] h-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#4B5563] tabular-nums">
                <span>150 cm</span>
                <span>170 cm</span>
                <span>190 cm</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="weight-range" className="font-semibold text-[#111111]">
                  Cân nặng
                </label>
                <span className="font-mono font-medium text-[#111111] tabular-nums">
                  {weightKg} kg
                </span>
              </div>
              <input
                id="weight-range"
                type="range"
                min={42}
                max={95}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full accent-[#111111] h-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#4B5563] tabular-nums">
                <span>42 kg</span>
                <span>68 kg</span>
                <span>95 kg</span>
              </div>
            </div>
          </div>

          {/* Fit Preference */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#111111]">Sở thích form áo</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFitPreference('regular')}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors ${
                  fitPreference === 'regular'
                    ? 'bg-[#111111] text-[#FAF9F6]'
                    : 'bg-[#FAF9F6] text-[#4B5563] border border-black/10 hover:text-[#111111]'
                }`}
              >
                Ôm vừa gọn gàng
              </button>
              <button
                type="button"
                onClick={() => setFitPreference('oversize')}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors ${
                  fitPreference === 'oversize'
                    ? 'bg-[#111111] text-[#FAF9F6]'
                    : 'bg-[#FAF9F6] text-[#4B5563] border border-black/10 hover:text-[#111111]'
                }`}
              >
                Oversize rộng rãi
              </button>
            </div>
          </div>

          {/* Occasion */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#111111]">Dịp mặc dự kiến</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              {OCCASIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setOccasion(item)}
                  className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors ${
                    occasion === item
                      ? 'bg-[#111111] text-[#FAF9F6]'
                      : 'bg-[#FAF9F6] text-[#4B5563] border border-black/10 hover:text-[#111111]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Note */}
          <div className="space-y-1.5">
            <label htmlFor="stylist-note" className="block text-xs font-semibold text-[#111111]">
              Ghi chú thêm (không bắt buộc)
            </label>
            <input
              id="stylist-note"
              type="text"
              value={styleNote}
              onChange={(e) => setStyleNote(e.target.value)}
              placeholder="Ví dụ: Thích phối màu kem - đen, mặc đi cà phê..."
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm text-[#111111] placeholder:text-[#4B5563]/75 focus:border-[#111111] focus:outline-none"
            />
          </div>

          {/* Instant Size Recommendation Box */}
          <div className="rounded-2xl bg-[#FAF9F6] border border-black/[0.08] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-[#111111]" />
                <span className="text-xs font-semibold text-[#111111]">
                  Tư vấn Size tức thì
                </span>
              </div>
              <span className="font-display text-base font-bold text-[#111111] tabular-nums">
                Size {liveSizeCalc.size}
              </span>
            </div>
            <p className="text-xs text-[#4B5563] leading-relaxed">{liveSizeCalc.reason}</p>
            <button
              type="button"
              onClick={() => setShowTable((prev) => !prev)}
              className="text-xs font-medium text-[#111111] underline underline-offset-4"
            >
              {showTable ? 'Ẩn bảng thông số chi tiết' : 'Xem bảng thông số S / M / L / XL'}
            </button>

            {showTable && (
              <div className="pt-2 overflow-x-auto border-t border-black/[0.06]">
                <table className="w-full text-left text-[11px] tabular-nums">
                  <thead>
                    <tr className="text-[#4B5563] border-b border-black/[0.06]">
                      <th className="py-1.5 pr-2 font-semibold text-[#111111]">Size</th>
                      <th className="py-1.5 pr-2">Cao</th>
                      <th className="py-1.5 pr-2">Nặng</th>
                      <th className="py-1.5">Dài/Ngang</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr
                        key={row.size}
                        className={`border-b border-black/[0.04] last:border-0 ${
                          row.size === liveSizeCalc.size
                            ? 'font-semibold text-[#111111]'
                            : 'text-[#4B5563]'
                        }`}
                      >
                        <td className="py-1.5 pr-2">{row.size}</td>
                        <td className="py-1.5 pr-2 whitespace-nowrap">{row.heightRange}</td>
                        <td className="py-1.5 pr-2 whitespace-nowrap">{row.weightRange}</td>
                        <td className="py-1.5 whitespace-nowrap">
                          {row.shirtLengthCm}/{row.chestWidthCm} cm
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full min-h-[48px] px-5 rounded-xl bg-[#111111] text-[#FAF9F6] text-sm font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.99] hover:bg-[#111111]/90 disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Đang phối đồ từ danh mục...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Gợi ý phối đồ AI</span>
              </>
            )}
          </button>
        </form>

        {/* Right Column: AI Recommendations */}
        <div className="lg:col-span-7 space-y-4">
          {errorMsg && (
            <div
              role="alert"
              className="rounded-2xl bg-[#F3F4F6] border border-red-300 p-4 flex items-start gap-3 text-sm text-[#111111]"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">Không thể tạo gợi ý AI</p>
                <p className="text-xs text-[#4B5563] leading-relaxed">{errorMsg}</p>
              </div>
            </div>
          )}

          {!result && !isLoading && !errorMsg && (
            <div className="rounded-3xl bg-[#F3F4F6] p-6 sm:p-8 space-y-3">
              <p className="font-display text-lg font-bold text-[#111111]">
                Sẵn sàng phối đồ cho dịp {occasion.toLowerCase()}
              </p>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Nhấn nút <strong>Gợi ý phối đồ AI</strong> để nhận 2 bản phối áo & quần chuẩn từ
                AELOR.Studio phù hợp với chiều cao {heightCm}cm, cân nặng {weightKg}kg và gu mặc{' '}
                {fitPreference === 'oversize' ? 'oversize rộng rãi' : 'ôm vừa gọn gàng'}.
              </p>
              <div className="pt-2 text-xs text-[#4B5563] flex flex-wrap gap-x-4 gap-y-1">
                <span>01. Chọn màu sắc hài hòa</span>
                <span>02. Tính size theo số đo thực tế</span>
                <span>03. Thêm trọn bộ vào giỏ hàng</span>
              </div>
            </div>
          )}

          {isLoading && (
            <div className="space-y-4" aria-live="polite">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-[#F3F4F6] p-5 space-y-4 animate-pulse"
                >
                  <div className="h-5 w-48 rounded bg-black/10" />
                  <div className="h-4 w-full rounded bg-black/5" />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-[3/4] rounded-2xl bg-black/10" />
                    <div className="aspect-[3/4] rounded-2xl bg-black/10" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {result && !isLoading && (
            <div className="space-y-5">
              {/* AI Fit Summary */}
              <div className="rounded-2xl bg-[#111111] text-[#FAF9F6] p-4 sm:p-5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[#FAF9F6]/75">
                    Phân tích phom dáng · {occasion}
                  </span>
                  <span className="font-display text-sm font-bold tabular-nums">
                    Size đề xuất: {result.recommendedSize || liveSizeCalc.size}
                  </span>
                </div>
                <p className="text-sm text-[#FAF9F6]/90 leading-relaxed">{result.fitAdvice}</p>
              </div>

              {/* 2 Curated Outfits */}
              {result.outfits.map((outfit, idx) => {
                const resolvedItems = outfit.items.map(resolveProduct);
                const setTotal = resolvedItems.reduce((sum, x) => sum + x.product.priceVnd, 0);
                const isSetAdded = addedOutfitIdx === idx;

                return (
                  <article
                    key={`${outfit.title}-${idx}`}
                    className="rounded-3xl bg-[#F3F4F6] p-5 space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#4B5563]">
                        <span className="font-mono">Outfit 0{idx + 1}</span>
                        <span className="font-medium text-[#111111] tabular-nums">
                          Tổng set: {formatVnd(setTotal)}
                        </span>
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#111111]">
                        {outfit.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {outfit.rationale}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {resolvedItems.map(({ product, color, size }, itemIdx) => {
                        const colorMeta = COLOR_OPTIONS[color];
                        return (
                          <div
                            key={`${product.id}-${itemIdx}`}
                            className="rounded-2xl bg-[#FAF9F6] p-2.5 flex flex-col gap-2"
                          >
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#F3F4F6] text-left"
                            >
                              <LookbookImage
                                src={product.imageUrl}
                                alt={product.name}
                                objectPositionClass={product.imagePosition ?? 'object-center'}
                              />
                            </button>
                            <div className="px-0.5 space-y-1">
                              <button
                                type="button"
                                onClick={() => onSelectProduct(product)}
                                className="text-left font-display text-xs sm:text-sm font-semibold text-[#111111] line-clamp-1 hover:underline"
                              >
                                {product.name}
                              </button>
                              <div className="flex items-center justify-between text-[11px] text-[#4B5563]">
                                <span className="inline-flex items-center gap-1 truncate">
                                  <span
                                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                      colorMeta.ringDark ? 'border border-black/25' : ''
                                    }`}
                                    style={{ backgroundColor: colorMeta.hex }}
                                  />
                                  <span>
                                    {color} · Size {size}
                                  </span>
                                </span>
                              </div>
                              <p className="text-xs font-semibold text-[#111111] tabular-nums">
                                {formatVnd(product.priceVnd)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <p className="text-xs text-[#4B5563] pt-1 border-t border-black/[0.06]">
                      <strong className="text-[#111111] font-medium">Mẹo phối: </strong>
                      {outfit.stylingTip}
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        onAddOutfitToCart(resolvedItems);
                        setAddedOutfitIdx(idx);
                      }}
                      className="w-full min-h-[44px] px-4 rounded-xl bg-[#111111] text-[#FAF9F6] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#111111]/90 transition-colors"
                    >
                      {isSetAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Đã thêm trọn bộ vào giỏ hàng</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Thêm trọn bộ vào giỏ — {formatVnd(setTotal)}</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
