import { createClient, Client, Row } from '@libsql/client';
import { productsData } from '@/dictionaries/content';

export interface DbProduct {
  id: string;
  category: string;
  nameEn: string;
  nameTe: string;
  taglineEn: string;
  taglineTe: string;
  weight: string;
  type: 'veg' | 'non-veg';
  highlights: {
    en: string[];
    te: string[];
  };
  image: string;
  imagePublicId: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

let client: Client | null = null;
let initPromise: Promise<void> | null = null;

export function getTursoClient(): Client {
  if (!client) {
    const url = (process.env.TURSO_DATABASE_URL || '').trim().replace(/^["']|["']$/g, '');
    const authToken = (process.env.TURSO_AUTH_TOKEN || '').trim().replace(/^["']|["']$/g, '');
    if (!url || !authToken) {
      throw new Error('Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN environment variables.');
    }
    client = createClient({ url, authToken });
  }
  return client;
}

export function rowToProduct(row: Row): DbProduct {
  let highlightsEn: string[] = [];
  let highlightsTe: string[] = [];
  try {
    highlightsEn = JSON.parse(String(row.highlights_en || '[]'));
  } catch {
    highlightsEn = [];
  }
  try {
    highlightsTe = JSON.parse(String(row.highlights_te || '[]'));
  } catch {
    highlightsTe = [];
  }

  return {
    id: String(row.id),
    category: String(row.category),
    nameEn: String(row.name_en),
    nameTe: String(row.name_te),
    taglineEn: String(row.tagline_en),
    taglineTe: String(row.tagline_te),
    weight: String(row.weight),
    type: String(row.type) === 'non-veg' ? 'non-veg' : 'veg',
    highlights: {
      en: highlightsEn,
      te: highlightsTe,
    },
    image: String(row.image_url),
    imagePublicId: String(row.image_public_id || ''),
    isActive: Number(row.is_active) === 1,
    createdAt: row.created_at ? String(row.created_at) : undefined,
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function ensureProductsReady(): Promise<void> {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const db = getTursoClient();

    await db.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        category TEXT NOT NULL,
        name_en TEXT NOT NULL,
        name_te TEXT NOT NULL,
        tagline_en TEXT NOT NULL,
        tagline_te TEXT NOT NULL,
        weight TEXT NOT NULL,
        type TEXT NOT NULL CHECK (type IN ('veg', 'non-veg')),
        highlights_en TEXT NOT NULL,
        highlights_te TEXT NOT NULL,
        image_url TEXT NOT NULL,
        image_public_id TEXT DEFAULT '',
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const countResult = await db.execute('SELECT COUNT(*) as total FROM products');
    const total = Number(countResult.rows[0]?.total ?? 0);

    if (total === 0) {
      const statements = productsData.map((p) => ({
        sql: `INSERT OR IGNORE INTO products (
          id, category, name_en, name_te, tagline_en, tagline_te,
          weight, type, highlights_en, highlights_te, image_url, image_public_id, is_active
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        args: [
          p.id,
          p.category,
          p.nameEn,
          p.nameTe,
          p.taglineEn,
          p.taglineTe,
          p.weight,
          p.type,
          JSON.stringify(p.highlights.en),
          JSON.stringify(p.highlights.te),
          p.image,
          '',
        ],
      }));
      await db.batch(statements, 'write');
    }
  })().catch((err) => {
    initPromise = null;
    throw err;
  });

  return initPromise;
}
