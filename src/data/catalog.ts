export type ProductCategory = 'Polo' | 'Sweatshirt' | 'Hoodie' | 'T-shirt' | 'Quần Jean';

export type CollectionName =
  | 'Polo Essentials'
  | 'Essential Sweatshirt For Everyday'
  | 'Classic Jeans';

export type ColorName = 'Black' | 'White' | 'Cream' | 'Grey' | 'Light Blue';

export type SizeCode = 'S' | 'M' | 'L' | 'XL';

export type FitPreference = 'regular' | 'oversize';

export type OccasionType = 'Đi học' | 'Đi làm' | 'Dạo phố' | 'Hẹn hò';

export interface ColorOption {
  name: ColorName;
  viLabel: string;
  hex: string;
  ringDark?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  collection: CollectionName;
  priceVnd: number;
  fitLabel: string;
  material: string;
  careNote: string;
  description: string;
  editorialTag: string;
  imageUrl: string;
  imagePosition?: string;
  colors: ColorName[];
  sizes: SizeCode[];
  featured?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  color: ColorName;
  size: SizeCode;
  quantity: number;
}

export interface SampleOrder {
  orderCode: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  note: string;
  paymentMethod: 'COD' | 'Banking';
  items: Array<{
    productId: string;
    name: string;
    color: ColorName;
    size: SizeCode;
    quantity: number;
    priceVnd: number;
  }>;
  subtotalVnd: number;
  shippingVnd: number;
  totalVnd: number;
}

export const COLOR_OPTIONS: Record<ColorName, ColorOption> = {
  Black: { name: 'Black', viLabel: 'Đen than', hex: '#111111' },
  White: { name: 'White', viLabel: 'Trắng tinh', hex: '#FFFFFF', ringDark: true },
  Cream: { name: 'Cream', viLabel: 'Trắng kem', hex: '#EAE5D9', ringDark: true },
  Grey: { name: 'Grey', viLabel: 'Xám tro', hex: '#737780' },
  'Light Blue': { name: 'Light Blue', viLabel: 'Xanh nhạt', hex: '#9BB8D3' },
};

export const CATEGORIES: Array<'Tất cả' | ProductCategory> = [
  'Tất cả',
  'Polo',
  'Sweatshirt',
  'Hoodie',
  'T-shirt',
  'Quần Jean',
];

export interface CollectionCardData {
  id: CollectionName;
  indexLabel: string;
  title: string;
  subtitle: string;
  itemCountLabel: string;
  coverImage: string;
  coverPosition?: string;
}

export const FEATURED_COLLECTIONS: CollectionCardData[] = [
  {
    id: 'Polo Essentials',
    indexLabel: '01',
    title: 'Polo Essentials',
    subtitle: 'Cổ bẻ đứng phom · Cotton Pique 260gsm',
    itemCountLabel: '3 thiết kế',
    coverImage: '/src/assets/images/product_minimal_polo_1796797680492.jpg',
  },
  {
    id: 'Essential Sweatshirt For Everyday',
    indexLabel: '02',
    title: 'Essential Sweatshirt For Everyday',
    subtitle: 'Nỉ chân cua mềm mại · Phom vai trễ',
    itemCountLabel: '2 thiết kế',
    coverImage: '/src/assets/images/product_signature_sweatshirt_1796797680508.jpg',
  },
  {
    id: 'Classic Jeans',
    indexLabel: '03',
    title: 'Classic Jeans',
    subtitle: 'Denim Raw 13.5oz · Ống suông rộng',
    itemCountLabel: '1 thiết kế chủ đạo',
    coverImage: '/src/assets/images/product_raw_denim_jeans_1796797681967.jpg',
  },
];

export const HERO_IMAGE = '/src/assets/images/hero_new_essentials_1796797679539.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'minimal-polo-shirt',
    name: 'Minimal Polo Shirt',
    category: 'Polo',
    collection: 'Polo Essentials',
    priceVnd: 299000,
    fitLabel: 'Oversize thoải mái',
    material: 'Cotton Cá Sấu Pique 260gsm dệt thoáng khí, giữ cổ áo đứng phom sau nhiều lần giặt.',
    careNote: 'Giặt máy chế độ nhẹ dưới 30°C, lộn trái khi phơi, tránh sấy nhiệt cao.',
    description:
      'Mẫu áo polo tối giản đặc trưng của AELOR.Studio với đường vai hơi trễ, cúc áo nhuộm đồng màu và bề mặt vải Pique thấm hút mồ hôi cho cả ngày dài.',
    editorialTag: 'Bán chạy',
    imageUrl: '/src/assets/images/product_minimal_polo_1796797680492.jpg',
    colors: ['Black', 'Cream', 'White', 'Grey'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'aelor-signature-sweatshirt',
    name: 'AELOR Signature Sweatshirt',
    category: 'Sweatshirt',
    collection: 'Essential Sweatshirt For Everyday',
    priceVnd: 349000,
    fitLabel: 'Oversize vai trễ',
    material: 'Nỉ chân cua French Terry 380gsm 100% cotton mặt ngoài, thoáng nhẹ và ít xù lông.',
    careNote: 'Giặt nước lạnh cùng màu tương tự, phơi ngang trên bề mặt phẳng để giữ phom vai.',
    description:
      'Chiếc áo nỉ cổ tròn chuẩn phong cách Minimal Wear For Everyday. Bo cổ bản dày dặn chắc chắn, độ rủ vừa phải giúp dễ dàng phối cùng quần jean ống suông hoặc quần tây.',
    editorialTag: 'Mới ra mắt',
    imageUrl: '/src/assets/images/product_signature_sweatshirt_1796797680508.jpg',
    colors: ['Cream', 'Black', 'Grey', 'White'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'classic-raw-denim-jeans',
    name: 'Classic Raw Denim Jeans',
    category: 'Quần Jean',
    collection: 'Classic Jeans',
    priceVnd: 399000,
    fitLabel: 'Ống suông rộng (Wide)',
    material: 'Vải Denim Raw Cotton 13.5oz dệt chéo bền bỉ, giữ độ đứng ống tự nhiên.',
    careNote: 'Hạn chế giặt quá thường xuyên, lộn mặt trái khi giặt nước lạnh và phơi nơi râm mát.',
    description:
      'Quần jean ống suông rộng cắt may tỉ mỉ với chỉ may đồng tông trầm và đường gấu có thể xắn gọn. Dễ dàng cân mọi bản phối từ áo thun boxy đến áo polo hay hoodie.',
    editorialTag: 'Đặc trưng',
    imageUrl: '/src/assets/images/product_raw_denim_jeans_1796797681967.jpg',
    colors: ['Light Blue', 'Black', 'Grey'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'essential-boxy-hoodie',
    name: 'Essential Boxy Hoodie',
    category: 'Hoodie',
    collection: 'Essential Sweatshirt For Everyday',
    priceVnd: 429000,
    fitLabel: 'Boxy Oversize',
    material: 'Nỉ bông Cotton 420gsm dày dặn, mũ trùm 2 lớp đứng phom thiết kế không dây rút.',
    careNote: 'Giặt nhẹ bằng túi giặt, không dùng chất tẩy mạnh, ủi hơi ở nhiệt độ thấp.',
    description:
      'Phom dáng Boxy gọn chiều dài nhưng rộng phần thân và cầu vai, mang lại tỷ lệ cơ thể cân đối. Mũ áo 2 lớp giữ phom tự nhiên cho những ngày thời tiết se lạnh hoặc ngồi điều hòa.',
    editorialTag: 'Giới hạn',
    imageUrl: '/src/assets/images/product_essential_hoodie_1796797679652.jpg',
    colors: ['Grey', 'Black', 'Cream'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'heavyweight-everyday-tee',
    name: 'Heavyweight Everyday T-Shirt',
    category: 'T-shirt',
    collection: 'Polo Essentials',
    priceVnd: 249000,
    fitLabel: 'Boxy Oversize',
    material: 'Cotton Compact 280gsm chải kỹ, mặt vải đanh mịn hạn chế nhăn và không bai giãn cổ.',
    careNote: 'Giặt máy bình thường ở 30°C, không vắt xoắn quá mạnh ở phần bo cổ.',
    description:
      'Áo thun trơn hằng ngày nâng cấp về định lượng vải 280gsm dày dặn. Bo cổ gân dày 2.5cm ôm gọn, phù hợp mặc đơn giản hoặc làm lớp áo lót bên trong sweatshirt.',
    editorialTag: 'Thiết yếu',
    imageUrl: '/src/assets/images/product_boxy_tee_1796797681347.jpg',
    colors: ['White', 'Black', 'Cream', 'Grey', 'Light Blue'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'long-sleeve-knit-polo',
    name: 'Long Sleeve Minimal Polo',
    category: 'Polo',
    collection: 'Polo Essentials',
    priceVnd: 359000,
    fitLabel: 'Oversize thoải mái',
    material: 'Cotton Interlock 290gsm dệt hai mặt mềm mịn, độ co giãn tự nhiên dễ vận động.',
    careNote: 'Giặt tay hoặc giặt máy chế độ len nhẹ, phơi vắt ngang tránh giãn chiều dài áo.',
    description:
      'Thiết kế chủ đạo trong chiến dịch NEW ESSENTIALS. Áo polo tay dài tối giản tạo vẻ ngoài chỉn chu khi đi làm nhưng vẫn giữ trọn sự thoải mái đặc trưng của AELOR.Studio.',
    editorialTag: 'Chiến dịch mới',
    imageUrl: HERO_IMAGE,
    imagePosition: 'object-[50%_24%]',
    colors: ['Cream', 'Black', 'Grey'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
];

export interface SizeGuideRow {
  size: SizeCode;
  heightRange: string;
  weightRange: string;
  shirtLengthCm: number;
  chestWidthCm: number;
  waistJeansCm: string;
}

export const SIZE_GUIDE_ROWS: SizeGuideRow[] = [
  {
    size: 'S',
    heightRange: '155 – 166 cm',
    weightRange: '45 – 56 kg',
    shirtLengthCm: 67,
    chestWidthCm: 54,
    waistJeansCm: '72 – 76 cm (28–29)',
  },
  {
    size: 'M',
    heightRange: '165 – 173 cm',
    weightRange: '56 – 66 kg',
    shirtLengthCm: 70,
    chestWidthCm: 57,
    waistJeansCm: '77 – 81 cm (30–31)',
  },
  {
    size: 'L',
    heightRange: '172 – 180 cm',
    weightRange: '66 – 76 kg',
    shirtLengthCm: 73,
    chestWidthCm: 60,
    waistJeansCm: '82 – 86 cm (32–33)',
  },
  {
    size: 'XL',
    heightRange: '178 – 188 cm',
    weightRange: '76 – 88 kg',
    shirtLengthCm: 76,
    chestWidthCm: 63,
    waistJeansCm: '87 – 92 cm (34–35)',
  },
];

export function formatVnd(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}₫`;
}

export function calculateRecommendedSize(
  heightCm: number,
  weightKg: number,
  fitPreference: FitPreference
): {
  size: SizeCode;
  altSize: SizeCode;
  reason: string;
} {
  // Base score from height and weight
  let index = 1; // M default

  if (heightCm < 165 && weightKg < 56) {
    index = 0; // S
  } else if (heightCm <= 173 && weightKg <= 66) {
    index = 1; // M
  } else if (heightCm <= 180 && weightKg <= 76) {
    index = 2; // L
  } else {
    index = 3; // XL
  }

  // Adjust if weight or height pushes upper boundary
  if (weightKg >= 77 || heightCm >= 182) {
    index = 3;
  } else if ((weightKg >= 67 || heightCm >= 174) && index < 2) {
    index = 2;
  }

  // Fit preference adjustment: Aelor.Studio already cuts slightly relaxed oversize
  if (fitPreference === 'oversize' && index < 3 && (weightKg >= 54 || heightCm >= 164)) {
    const bumped = Math.min(3, index + 1);
    const sizes: SizeCode[] = ['S', 'M', 'L', 'XL'];
    return {
      size: sizes[bumped],
      altSize: sizes[index],
      reason: `Với thông số ${heightCm}cm · ${weightKg}kg và sở thích mặc oversize rộng rãi, chọn Size ${sizes[bumped]} sẽ cho độ rủ vai thoải mái. Nếu muốn gọn gàng hơn một chút ở phần gấu áo, bạn có thể cân nhắc Size ${sizes[index]}.`,
    };
  }

  if (fitPreference === 'regular' && index > 0 && weightKg <= 62 && heightCm <= 171) {
    const lowered = Math.max(0, index - 1);
    const sizes: SizeCode[] = ['S', 'M', 'L', 'XL'];
    return {
      size: sizes[lowered],
      altSize: sizes[index],
      reason: `Phom áo của AELOR.Studio vốn cắt theo dáng rộng nhẹ. Với chiều cao ${heightCm}cm · ${weightKg}kg và gu mặc ôm vừa gọn gàng, Size ${sizes[lowered]} sẽ vừa vặn vai và chiều dài hơn so với Size ${sizes[index]}.`,
    };
  }

  const sizes: SizeCode[] = ['S', 'M', 'L', 'XL'];
  const altIndex = index === 3 ? 2 : index + 1;
  return {
    size: sizes[index],
    altSize: sizes[altIndex],
    reason: `Thông số ${heightCm}cm · ${weightKg}kg rất cân đối với bảng thông số chuẩn của Size ${sizes[index]} (${
      fitPreference === 'oversize' ? 'độ rộng vai trễ vừa đẹp' : 'gọn gàng, vừa vặn phần ngực và eo'
    }).`,
  };
}
