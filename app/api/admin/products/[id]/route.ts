import { NextRequest, NextResponse } from 'next/server';
import { ensureProductsReady, getTursoClient, rowToProduct } from '@/lib/db';
import { deleteCloudinaryImage } from '@/lib/cloudinary';

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureProductsReady();
    const { id } = await context.params;
    const body = await request.json();
    const db = getTursoClient();

    const existingRes = await db.execute({
      sql: 'SELECT * FROM products WHERE id = ?',
      args: [id],
    });

    if (existingRes.rows.length === 0) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    const existing = rowToProduct(existingRes.rows[0]);

    const nextCategory = body.category !== undefined ? String(body.category).trim() : existing.category;
    const nextNameEn = body.nameEn !== undefined ? String(body.nameEn).trim() : existing.nameEn;
    const nextNameTe = body.nameTe !== undefined ? String(body.nameTe).trim() : existing.nameTe;
    const nextTaglineEn =
      body.taglineEn !== undefined ? String(body.taglineEn).trim() : existing.taglineEn;
    const nextTaglineTe =
      body.taglineTe !== undefined ? String(body.taglineTe).trim() : existing.taglineTe;
    const nextWeight = body.weight !== undefined ? String(body.weight).trim() : existing.weight;
    const nextType =
      body.type !== undefined
        ? body.type === 'non-veg'
          ? 'non-veg'
          : 'veg'
        : existing.type;
    const nextImage = body.image !== undefined ? String(body.image).trim() : existing.image;
    const nextImagePublicId =
      body.imagePublicId !== undefined
        ? String(body.imagePublicId).trim()
        : existing.imagePublicId;
    const nextIsActive =
      body.isActive !== undefined ? (body.isActive ? 1 : 0) : existing.isActive ? 1 : 0;

    const nextHighlightsEn = Array.isArray(body?.highlights?.en)
      ? body.highlights.en.map((s: unknown) => String(s).trim()).filter(Boolean)
      : existing.highlights.en;
    const nextHighlightsTe = Array.isArray(body?.highlights?.te)
      ? body.highlights.te.map((s: unknown) => String(s).trim()).filter(Boolean)
      : existing.highlights.te;

    // If image changed and old image was hosted on Cloudinary, clean up old asset
    if (
      existing.imagePublicId &&
      nextImagePublicId !== existing.imagePublicId
    ) {
      await deleteCloudinaryImage(existing.imagePublicId);
    }

    await db.execute({
      sql: `UPDATE products SET
        category = ?,
        name_en = ?,
        name_te = ?,
        tagline_en = ?,
        tagline_te = ?,
        weight = ?,
        type = ?,
        highlights_en = ?,
        highlights_te = ?,
        image_url = ?,
        image_public_id = ?,
        is_active = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      args: [
        nextCategory,
        nextNameEn,
        nextNameTe,
        nextTaglineEn,
        nextTaglineTe,
        nextWeight,
        nextType,
        JSON.stringify(nextHighlightsEn),
        JSON.stringify(nextHighlightsTe),
        nextImage,
        nextImagePublicId,
        nextIsActive,
        id,
      ],
    });

    const updatedRes = await db.execute({
      sql: 'SELECT * FROM products WHERE id = ?',
      args: [id],
    });

    return NextResponse.json({ product: rowToProduct(updatedRes.rows[0]) });
  } catch (error) {
    console.error('Admin PATCH product error:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureProductsReady();
    const { id } = await context.params;
    const db = getTursoClient();

    const existingRes = await db.execute({
      sql: 'SELECT * FROM products WHERE id = ?',
      args: [id],
    });

    if (existingRes.rows.length === 0) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    const existing = rowToProduct(existingRes.rows[0]);
    if (existing.imagePublicId) {
      await deleteCloudinaryImage(existing.imagePublicId);
    }

    await db.execute({
      sql: 'DELETE FROM products WHERE id = ?',
      args: [id],
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('Admin DELETE product error:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
