import { NextResponse } from 'next/server';
import { ensureProductsReady, getTursoClient, rowToProduct } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  try {
    await ensureProductsReady();
    const db = getTursoClient();
    const result = await db.execute(
      'SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC, id ASC'
    );
    const products = result.rows.map(rowToProduct);
    return NextResponse.json({ products });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load products';
    console.error('Failed to fetch public products:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
