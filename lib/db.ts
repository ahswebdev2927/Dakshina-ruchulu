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

type SqlArg = string | number | boolean | null;
type RowRecord = Record<string, SqlArg>;

interface TursoPipelineResponse {
  results?: Array<{
    type: 'ok' | 'error';
    response?: {
      type: string;
      result?: {
        cols: Array<{ name: string }>;
        rows: Array<Array<{ type: string; value?: string | number | null }>>;
        affected_row_count?: number;
      };
    };
    error?: { message: string };
  }>;
}

function getTursoConfig() {
  const rawUrl = (process.env.TURSO_DATABASE_URL || '')
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\/+$/, '');
  const authToken = (process.env.TURSO_AUTH_TOKEN || '')
    .trim()
    .replace(/^["']|["']$/g, '');

  if (!rawUrl || !authToken) {
    throw new Error('Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN environment variables.');
  }

  const httpUrl = rawUrl.replace(/^libsql:\/\//i, 'https://');
  return { httpUrl, authToken };
}

function encodeArg(val: SqlArg) {
  if (val === null || val === undefined) return { type: 'null' };
  if (typeof val === 'number') {
    return Number.isInteger(val)
      ? { type: 'integer', value: String(val) }
      : { type: 'float', value: val };
  }
  if (typeof val === 'boolean') {
    return { type: 'integer', value: val ? '1' : '0' };
  }
  return { type: 'text', value: String(val) };
}

function parseRows(
  cols: Array<{ name: string }>,
  rows: Array<Array<{ type: string; value?: string | number | null }>>
): RowRecord[] {
  return rows.map((row) => {
    const obj: RowRecord = {};
    cols.forEach((col, idx) => {
      const cell = row[idx];
      if (!cell || cell.type === 'null') {
        obj[col.name] = null;
      } else if (cell.type === 'integer') {
        obj[col.name] = Number(cell.value);
      } else if (cell.type === 'float') {
        obj[col.name] = Number(cell.value);
      } else {
        obj[col.name] = cell.value !== undefined ? String(cell.value) : null;
      }
    });
    return obj;
  });
}

async function runPipeline(
  statements: Array<{ sql: string; args?: SqlArg[] }>
): Promise<Array<{ rows: RowRecord[]; rowsAffected: number }>> {
  const { httpUrl, authToken } = getTursoConfig();

  const requests = [
    ...statements.map((s) => ({
      type: 'execute',
      stmt: {
        sql: s.sql,
        args: (s.args || []).map(encodeArg),
      },
    })),
    { type: 'close' },
  ];

  const res = await fetch(`${httpUrl}/v2/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${authToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ requests }),
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Turso HTTP ${res.status}: ${text || res.statusText}`);
  }

  const data = (await res.json()) as TursoPipelineResponse;
  const results = data.results || [];

  return statements.map((_, idx) => {
    const item = results[idx];
    if (!item || item.type === 'error') {
      throw new Error(item?.error?.message || 'Turso SQL execution error');
    }
    const result = item.response?.result;
    return {
      rows: parseRows(result?.cols || [], result?.rows || []),
      rowsAffected: result?.affected_row_count ?? 0,
    };
  });
}

export function getTursoClient() {
  return {
    async execute(input: string | { sql: string; args?: SqlArg[] }) {
      const stmt = typeof input === 'string' ? { sql: input, args: [] } : input;
      const [res] = await runPipeline([stmt]);
      return res;
    },
    async batch(statements: Array<{ sql: string; args?: SqlArg[] }>) {
      return runPipeline(statements);
    },
  };
}

export function rowToProduct(row: RowRecord): DbProduct {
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
    nameEn: String(row.name_en || ''),
    nameTe: String(row.name_te || ''),
    taglineEn: String(row.tagline_en || ''),
    taglineTe: String(row.tagline_te || ''),
    weight: String(row.weight || ''),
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

let initPromise: Promise<void> | null = null;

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
      await db.batch(statements);
    }
  })().catch((err) => {
    initPromise = null;
    throw err;
  });

  return initPromise;
}
