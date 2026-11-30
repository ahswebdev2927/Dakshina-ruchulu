import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { ensureProductsReady, getTursoClient, rowToProduct } from '@/lib/db';

export const dynamic = 'force-dynamic';

const VALID_CATEGORIES = new Set([
  'snacks',
  'chikkis',
  'pickles',
  'masalas',
  'millets',
  'staples',
]);

export async function GET() {
  try {
    await ensureProductsReady();
    const db = getTursoClient();
    const result = await db.execute(
      'SELECT * FROM products ORDER BY created_at DESC, id ASC'
    );
    const products = result.rows.map(rowToProduct);
    return NextResponse.json({ products });
  } catch (error) {
    console.error('Admin GET products error:', error);
    return NextResponse.json({ error: 'Database query failed' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureProductsReady();
    const body = await request.json();

    const category = String(body?.category || '').trim();
    const nameEn = String(body?.nameEn || '').trim();
    const nameTe = String(body?.nameTe || '').trim();
    const taglineEn = String(body?.taglineEn || '').trim();
    const taglineTe = String(body?.taglineTe || '').trim();
    const weight = String(body?.weight || '').trim();
    const type = body?.type === 'non-veg' ? 'non-veg' : 'veg';
    const image = String(body?.image || '').trim();
    const imagePublicId = String(body?.imagePublicId || '').trim();
    const isActive = body?.isActive === false ? 0 : 1;

    const highlightsEn = Array.isArray(body?.highlights?.en)
      ? body.highlights.en.map((s: unknown) => String(s).trim()).filter(Boolean)
      : [];
    const highlightsTe = Array.isArray(body?.highlights?.te)
      ? body.highlights.te.map((s: unknown) => String(s).trim()).filter(Boolean)
      : [];

    if (!VALID_CATEGORIES.has(category)) {
      return NextResponse.json({ error: 'Invalid product category.' }, { status: 400 });
    }
    if (!image) {
      return NextResponse.json(
        { error: 'Product image is required.' },
        { status: 400 }
      );
    }

    const id = `${category}-${crypto.randomUUID().slice(0, 8)}`;
    const db = getTursoClient();

    await db.execute({
      sql: `INSERT INTO products (
        id, category, name_en, name_te, tagline_en, tagline_te,
        weight, type, highlights_en, highlights_te, image_url, image_public_id, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        id,
        category,
        nameEn,
        nameTe,
        taglineEn || nameEn,
        taglineTe || nameTe,
        weight,
        type,
        JSON.stringify(highlightsEn),
        JSON.stringify(highlightsTe),
        image,
        imagePublicId,
        isActive,
      ],
    });

    const created = await db.execute({
      sql: 'SELECT * FROM products WHERE id = ?',
      args: [id],
    });

    return NextResponse.json({ product: rowToProduct(created.rows[0]) }, { status: 201 });
  } catch (error) {
    console.error('Admin POST product error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
