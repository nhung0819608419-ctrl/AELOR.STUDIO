import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  calculateRecommendedSize,
  PRODUCTS,
  SIZE_GUIDE_ROWS,
  type FitPreference,
  type OccasionType,
} from './src/data/catalog.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface StylistRequestBody {
  heightCm?: number;
  weightKg?: number;
  fitPreference?: FitPreference;
  occasion?: OccasionType;
  styleNote?: string;
}

const VALID_PRODUCT_IDS = PRODUCTS.map((p) => p.id);

async function startServer() {
  const app = express();
  app.use(express.json());

  app.post('/api/stylist', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'Chưa cấu hình GEMINI_API_KEY cho tính năng AI Stylist. Vui lòng kiểm tra mục Settings > Secrets.',
      });
      return;
    }

    const body = (req.body || {}) as StylistRequestBody;
    const heightCm = Math.min(205, Math.max(140, Number(body.heightCm) || 170));
    const weightKg = Math.min(120, Math.max(38, Number(body.weightKg) || 63));
    const fitPreference: FitPreference =
      body.fitPreference === 'regular' ? 'regular' : 'oversize';
    const occasion: OccasionType =
      body.occasion === 'Đi học' ||
      body.occasion === 'Đi làm' ||
      body.occasion === 'Dạo phố' ||
      body.occasion === 'Hẹn hò'
        ? body.occasion
        : 'Dạo phố';
    const styleNote = typeof body.styleNote === 'string' ? body.styleNote.trim().slice(0, 200) : '';

    const sizeCalc = calculateRecommendedSize(heightCm, weightKg, fitPreference);

    const catalogSummary = PRODUCTS.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      collection: p.collection,
      priceVnd: p.priceVnd,
      fitLabel: p.fitLabel,
      colors: p.colors,
      sizes: p.sizes,
      material: p.material,
    }));

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `Bạn là stylist chuyên nghiệp của thương hiệu thời trang local brand tối giản AELOR.Studio ("Minimal Wear For Everyday").
Nhiệm vụ của bạn là tư vấn size chuẩn xác và đề xuất đúng 2 bộ outfit hoàn chỉnh từ danh mục sản phẩm có sẵn của AELOR.Studio.
Quy tắc bắt buộc:
1. Chỉ sử dụng productId hợp lệ trong danh mục được cung cấp: ${VALID_PRODUCT_IDS.join(', ')}.
2. Mỗi outfit gồm 2 món (1 áo + 1 quần, hoặc 1 áo thun lót + 1 áo khoác/sweatshirt/hoodie; khuyến khích phối cùng classic-raw-denim-jeans khi hợp lý).
3. Chỉ chọn màu sắc nằm trong danh sách colors của từng sản phẩm và size nằm trong ["S", "M", "L", "XL"].
4. Văn phong tiếng Việt tự nhiên, tinh tế, gọn gàng, không dùng từ ngữ hoa mỹ sáo rỗng, tập trung vào tỷ lệ cơ thể, chất liệu và hoàn cảnh sử dụng.`;

    const userPrompt = `Thông tin khách hàng:
- Chiều cao: ${heightCm} cm
- Cân nặng: ${weightKg} kg
- Sở thích phom dáng: ${fitPreference === 'oversize' ? 'Oversize rộng rãi thoải mái' : 'Ôm vừa gọn gàng'}
- Dịp mặc: ${occasion}
${styleNote ? `- Ghi chú thêm: ${styleNote}` : ''}

Gợi ý size tham khảo từ bảng thông số AELOR.Studio:
- Size khuyến nghị chính: ${sizeCalc.size} (Size dự phòng: ${sizeCalc.altSize})
- Bảng thông số: ${JSON.stringify(SIZE_GUIDE_ROWS)}

Danh mục sản phẩm AELOR.Studio hiện có:
${JSON.stringify(catalogSummary)}

Hãy trả về JSON gồm lời khuyên chọn size cá nhân hóa và 2 set đồ phù hợp nhất.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendedSize: {
                type: Type.STRING,
                description: 'Size chính khuyến nghị: S, M, L hoặc XL',
              },
              fitAdvice: {
                type: Type.STRING,
                description: 'Lời khuyên ngắn gọn về chọn size và độ rủ phom dáng (2-3 câu).',
              },
              outfits: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: {
                      type: Type.STRING,
                      description: 'Tên ngắn gọn của set đồ (ví dụ: Set Tối Giản Thanh Lịch)',
                    },
                    rationale: {
                      type: Type.STRING,
                      description: 'Lý do set đồ phù hợp với dịp mặc và vóc dáng (2 câu).',
                    },
                    stylingTip: {
                      type: Type.STRING,
                      description: 'Mẹo phối giày hoặc phụ kiện đi kèm ngắn gọn (1 câu).',
                    },
                    items: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          productId: {
                            type: Type.STRING,
                            description: 'ID chính xác từ danh mục AELOR.Studio',
                          },
                          color: {
                            type: Type.STRING,
                            description: 'Tên màu sắc tiếng Anh nằm trong colors của sản phẩm',
                          },
                          size: {
                            type: Type.STRING,
                            description: 'Size S, M, L hoặc XL',
                          },
                        },
                        required: ['productId', 'color', 'size'],
                      },
                    },
                  },
                  required: ['title', 'rationale', 'stylingTip', 'items'],
                },
              },
            },
            required: ['recommendedSize', 'fitAdvice', 'outfits'],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Không nhận được phản hồi từ hệ thống AI Stylist.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : 'Lỗi kết nối AI Stylist';
      console.error('Stylist API error:', errMsg);
      res.status(502).json({
        error: `Không thể tạo gợi ý phối đồ lúc này (${errMsg}).`,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AELOR.Studio server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
