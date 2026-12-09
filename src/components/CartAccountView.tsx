import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  COLOR_OPTIONS,
  formatVnd,
  PRODUCTS,
  type CartItem,
  type SampleOrder,
} from '../data/catalog';
import { LookbookImage } from './LookbookImage';

interface CartAccountViewProps {
  cart: CartItem[];
  orders: SampleOrder[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceSampleOrder: (order: SampleOrder) => void;
  onExploreCatalog: () => void;
}

const FREE_SHIPPING_THRESHOLD = 500000;
const STANDARD_SHIPPING_FEE = 25000;

export function CartAccountView({
  cart,
  orders,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceSampleOrder,
  onExploreCatalog,
}: CartAccountViewProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Banking'>('COD');
  const [formError, setFormError] = useState<string | null>(null);
  const [latestOrder, setLatestOrder] = useState<SampleOrder | null>(null);

  const enrichedCart = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotalVnd = enrichedCart.reduce(
    (sum, item) => sum + item.product.priceVnd * item.quantity,
    0
  );
  const shippingVnd =
    subtotalVnd === 0 || subtotalVnd >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const totalVnd = subtotalVnd + shippingVnd;
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalVnd);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (enrichedCart.length === 0) return;

    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();

    if (cleanName.length < 2) {
      setFormError('Vui lòng nhập họ và tên người nhận.');
      return;
    }
    if (!/^[0-9+\s]{9,14}$/.test(cleanPhone)) {
      setFormError('Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).');
      return;
    }
    if (cleanAddress.length < 8) {
      setFormError('Vui lòng nhập địa chỉ nhận hàng chi tiết.');
      return;
    }

    setFormError(null);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const order: SampleOrder = {
      orderCode: `AEL-${randomNum}`,
      createdAt: new Date().toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      customerName: cleanName,
      phone: cleanPhone,
      address: cleanAddress,
      note: note.trim(),
      paymentMethod,
      items: enrichedCart.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        color: item.color,
        size: item.size,
        quantity: item.quantity,
        priceVnd: item.product.priceVnd,
      })),
      subtotalVnd,
      shippingVnd,
      totalVnd,
    };

    onPlaceSampleOrder(order);
    setLatestOrder(order);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setNote('');
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-1">
        <p className="text-xs text-[#4B5563]">AELOR.Studio · Giỏ hàng & Đặt hàng nhanh</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
          Giỏ hàng của bạn
        </h1>
      </div>

      {/* Confirmed Sample Order Banner */}
      {latestOrder && (
        <section
          aria-live="polite"
          className="rounded-3xl bg-[#111111] text-[#FAF9F6] p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#FAF9F6] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs text-[#FAF9F6]/75">Xác nhận đơn hàng mẫu</p>
                <h2 className="font-display text-lg sm:text-xl font-bold">
                  Đơn hàng #{latestOrder.orderCode} đã được ghi nhận
                </h2>
                <p className="text-xs text-[#FAF9F6]/80">
                  Thời gian: {latestOrder.createdAt} ·{' '}
                  {latestOrder.paymentMethod === 'COD'
                    ? 'Thanh toán khi nhận hàng (COD)'
                    : 'Chuyển khoản ngân hàng'}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF9F6]/10 p-4 space-y-2 text-xs">
            <p>
              <strong className="font-semibold">Người nhận:</strong> {latestOrder.customerName} ·{' '}
              {latestOrder.phone}
            </p>
            <p>
              <strong className="font-semibold">Địa chỉ:</strong> {latestOrder.address}
            </p>
            {latestOrder.note && (
              <p>
                <strong className="font-semibold">Ghi chú:</strong> {latestOrder.note}
              </p>
            )}
            <div className="pt-2 border-t border-[#FAF9F6]/15 space-y-1">
              {latestOrder.items.map((item, idx) => (
                <div
                  key={`${item.productId}-${idx}`}
                  className="flex items-center justify-between gap-2 tabular-nums"
                >
                  <span>
                    {item.name} ({item.color} · {item.size}) × {item.quantity}
                  </span>
                  <span>{formatVnd(item.priceVnd * item.quantity)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 border-t border-[#FAF9F6]/15 font-semibold text-sm tabular-nums">
                <span>Tổng thanh toán</span>
                <span>{formatVnd(latestOrder.totalVnd)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setLatestOrder(null);
                onExploreCatalog();
              }}
              className="min-h-[44px] px-4 rounded-xl bg-[#FAF9F6] text-[#111111] text-xs font-semibold"
            >
              Tiếp tục xem sản phẩm
            </button>
            <a
              href="https://aelorstudio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl border border-[#FAF9F6]/25 text-[#FAF9F6] text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>Đặt chính thức tại aelorstudio.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      )}

      {/* Cart Items or Empty State */}
      {enrichedCart.length === 0 ? (
        <section className="rounded-3xl bg-[#F3F4F6] p-8 sm:p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF9F6] mx-auto flex items-center justify-center text-[#111111]">
            <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
          </div>
          <div className="space-y-1.5 max-w-sm mx-auto">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              Giỏ hàng của bạn đang trống
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563]">
              Chọn ngay những mẫu áo polo, sweatshirt nỉ chân cua hoặc quần jean ống suông từ bộ
              sưu tập NEW ESSENTIALS.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreCatalog}
            className="min-h-[46px] px-6 rounded-xl bg-[#111111] text-[#FAF9F6] text-sm font-semibold inline-flex items-center justify-center"
          >
            Khám phá sản phẩm
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Itemized Cart */}
          <div className="lg:col-span-7 space-y-3">
            {enrichedCart.map((item) => {
              const colorMeta = COLOR_OPTIONS[item.color];
              return (
                <div
                  key={item.key}
                  className="rounded-2xl bg-[#F3F4F6] p-3.5 flex items-center gap-3.5"
                >
                  <div className="w-20 aspect-[3/4] rounded-xl overflow-hidden bg-[#FAF9F6] shrink-0">
                    <LookbookImage
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      objectPositionClass={item.product.imagePosition ?? 'object-center'}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm sm:text-base font-semibold text-[#111111] truncate">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Xóa ${item.product.name} khỏi giỏ`}
                        className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center text-[#4B5563] hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#4B5563] flex items-center gap-1.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-full inline-block ${
                          colorMeta.ringDark ? 'border border-black/25' : ''
                        }`}
                        style={{ backgroundColor: colorMeta.hex }}
                      />
                      <span>
                        {colorMeta.viLabel} · Size {item.size}
                      </span>
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-sm font-semibold text-[#111111] tabular-nums">
                        {formatVnd(item.product.priceVnd * item.quantity)}
                      </span>

                      <div className="flex items-center rounded-xl bg-[#FAF9F6] border border-black/10">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label="Giảm số lượng"
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#111111] hover:bg-[#F3F4F6] rounded-l-xl"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-[#111111] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label="Tăng số lượng"
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#111111] hover:bg-[#F3F4F6] rounded-r-xl"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Summary & Quick Order Form */}
          <form
            onSubmit={handleCheckoutSubmit}
            className="lg:col-span-5 rounded-3xl bg-[#F3F4F6] p-5 space-y-5"
          >
            <div className="space-y-2.5 pb-4 border-b border-black/[0.08]">
              <h2 className="font-display text-base font-bold text-[#111111]">
                Tạm tính đơn hàng
              </h2>
              <div className="flex items-center justify-between text-xs text-[#4B5563] tabular-nums">
                <span>Tạm tính ({enrichedCart.reduce((s, i) => s + i.quantity, 0)} sản phẩm)</span>
                <span className="font-medium text-[#111111]">{formatVnd(subtotalVnd)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#4B5563] tabular-nums">
                <span>Phí vận chuyển</span>
                <span className="font-medium text-[#111111]">
                  {shippingVnd === 0 ? 'Miễn phí' : formatVnd(shippingVnd)}
                </span>
              </div>
              {remainingForFreeShip > 0 && (
                <p className="text-[11px] text-[#4B5563] tabular-nums">
                  Mua thêm {formatVnd(remainingForFreeShip)} để được miễn phí vận chuyển toàn quốc.
                </p>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-black/[0.06] text-base font-bold text-[#111111] tabular-nums">
                <span>Tổng cộng</span>
                <span>{formatVnd(totalVnd)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-[#111111]">
                Thông tin đặt hàng nhanh
              </h3>

              {formError && (
                <p
                  role="alert"
                  className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2"
                >
                  {formError}
                </p>
              )}

              <div className="space-y-1">
                <label htmlFor="order-name" className="block text-xs font-medium text-[#111111]">
                  Họ và tên
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nguyễn Minh Anh"
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm text-[#111111] placeholder:text-[#4B5563]/65 focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="order-phone" className="block text-xs font-medium text-[#111111]">
                  Số điện thoại
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0912 345 678"
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm text-[#111111] placeholder:text-[#4B5563]/65 focus:border-[#111111] focus:outline-none tabular-nums"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="order-address" className="block text-xs font-medium text-[#111111]">
                  Địa chỉ nhận hàng
                </label>
                <input
                  id="order-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/TP"
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm text-[#111111] placeholder:text-[#4B5563]/65 focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-medium text-[#111111]">
                  Phương thức thanh toán
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors ${
                      paymentMethod === 'COD'
                        ? 'bg-[#111111] text-[#FAF9F6]'
                        : 'bg-[#FAF9F6] text-[#4B5563] border border-black/10'
                    }`}
                  >
                    Thanh toán COD
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Banking')}
                    className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors ${
                      paymentMethod === 'Banking'
                        ? 'bg-[#111111] text-[#FAF9F6]'
                        : 'bg-[#FAF9F6] text-[#4B5563] border border-black/10'
                    }`}
                  >
                    Chuyển khoản
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="order-note" className="block text-xs font-medium text-[#111111]">
                  Ghi chú giao hàng (tuỳ chọn)
                </label>
                <input
                  id="order-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Giao giờ hành chính, gọi trước khi giao..."
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F6] border border-black/10 text-sm text-[#111111] placeholder:text-[#4B5563]/65 focus:border-[#111111] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] px-5 rounded-xl bg-[#111111] text-[#FAF9F6] text-sm font-semibold hover:bg-[#111111]/90 active:scale-[0.99] transition-transform tabular-nums"
            >
              Đặt hàng ngay — {formatVnd(totalVnd)}
            </button>
          </form>
        </div>
      )}

      {/* Official Store Links & Account Sample Order History */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div className="rounded-3xl bg-[#F3F4F6] p-5 space-y-3">
          <div className="space-y-1">
            <p className="text-xs text-[#4B5563]">Kênh mua sắm chính thức</p>
            <h2 className="font-display text-base font-bold text-[#111111]">
              Website & Gian hàng Shopee AELOR.Studio
            </h2>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              Chuyển hướng nhanh để kiểm tra tồn kho trực tiếp, áp dụng voucher sàn hoặc thanh toán
              trên kênh chính thức của thương hiệu.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href="https://aelorstudio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-[#111111] text-[#FAF9F6] text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>Website aelorstudio.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://shopee.vn/aelorstudio"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl border border-black/15 bg-[#FAF9F6] text-[#111111] text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>Shopee.vn/aelorstudio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="rounded-3xl bg-[#F3F4F6] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#4B5563]">Tài khoản khách hàng</p>
              <h2 className="font-display text-base font-bold text-[#111111]">
                Lịch sử đơn hàng mẫu ({orders.length})
              </h2>
            </div>
            <Package className="w-4 h-4 text-[#4B5563]" />
          </div>

          {orders.length === 0 ? (
            <p className="text-xs text-[#4B5563]">
              Chưa có đơn hàng mẫu nào được tạo trên thiết bị này.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {orders.map((ord) => (
                <div
                  key={ord.orderCode}
                  className="rounded-xl bg-[#FAF9F6] p-3 text-xs space-y-1 border border-black/[0.06]"
                >
                  <div className="flex items-center justify-between font-semibold text-[#111111] tabular-nums">
                    <span>#{ord.orderCode}</span>
                    <span>{formatVnd(ord.totalVnd)}</span>
                  </div>
                  <p className="text-[#4B5563] truncate">
                    {ord.customerName} · {ord.items.reduce((s, i) => s + i.quantity, 0)} sản phẩm ·{' '}
                    {ord.createdAt}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
