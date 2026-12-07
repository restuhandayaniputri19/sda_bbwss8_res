import { Hono } from 'hono';
import { asc, count, eq, sql } from 'drizzle-orm';
import path from 'node:path';
import { db } from '../db';
import { applications } from '../db/schema';
import { authentication } from '../middleware/authentication';
import { deleteUploadedImage, saveOptimizedWebp } from '../lib/image';
import { getPublicUploadUrl } from '../lib/public-url';

const app = new Hono();
const uploadDirectory = path.join(process.cwd(), 'uploads', 'applications');
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const initialApplications = [
  {
    title: 'WRDC',
    platform: 'Web',
    description: 'Water Resources Data Center - Pusat data sumber daya air nasional.',
    url: 'https://pdsda.sda.pu.go.id/',
    img: '/images/wrdc.png',
    displayOrder: 1,
  },
  {
    title: 'Visiting Point',
    platform: 'Web',
    description: 'Sistem informasi kunjungan dan monitoring lokasi sumber daya air.',
    url: 'https://sda.pu.go.id/balai/bbwssumatera8/map/',
    img: '/images/visiting-point.png',
    displayOrder: 2,
  },
  {
    title: 'E-Hidrologi',
    platform: 'Web',
    description: 'Aplikasi pengelolaan dan monitoring data hidrologi wilayah sungai.',
    url: 'https://bbwssumateraviii.co.id',
    img: '/images/e-hidrologi.png',
    displayOrder: 3,
  },
  {
    title: 'Smart Bim',
    platform: 'Web',
    description:
      'Platform digital untuk memantau, mengelola, dan mengintegrasikan data Building Information Modelling (BIM) pada proyek-proyek infrastruktur di seluruh Indonesia.',
    url: 'https://bim.pu.go.id/',
    img: '/images/smart-bim.png',
    displayOrder: 4,
  },
];

const parseBoolean = (value: unknown, fallback: boolean) => {
  if (value === undefined) return fallback;
  return value === true || value === 'true' || value === '1';
};

const removeUploadedImage = async (imageUrl: string | null) => {
  if (!imageUrl) return;
  try {
    await deleteUploadedImage(new URL(imageUrl, 'http://localhost').href, uploadDirectory);
  } catch (error) {
    console.error('Gagal menghapus gambar aplikasi:', error);
  }
};

const getImageFile = (value: unknown): File | null =>
  value instanceof File && value.size > 0 ? value : null;

const saveImage = async (file: File, requestUrl: string) => {
  if (!file.type.startsWith('image/') || file.size > MAX_IMAGE_SIZE) {
    throw new Error('Gambar harus berformat image dan berukuran maksimal 5 MB.');
  }
  const fileName = await saveOptimizedWebp(file, uploadDirectory);
  return getPublicUploadUrl(requestUrl, 'applications', fileName);
};

export const initializeApplications = async () => {
  db.run(sql`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      platform TEXT NOT NULL,
      description TEXT NOT NULL,
      img TEXT,
      is_visible INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (CURRENT_TIMESTAMP),
      updated_at TEXT NOT NULL DEFAULT (CURRENT_TIMESTAMP)
    )
  `);

  const [existing] = await db.select({ id: applications.id }).from(applications).limit(1);
  if (!existing) {
    await db.insert(applications).values(initialApplications);
  }
};

app.get('/', async (c) => {
  try {
    const publicOnly = c.req.query('publicOnly') === 'true';
    const whereClause = publicOnly ? eq(applications.isVisible, true) : undefined;
    const [total] = await db
      .select({ totalItems: count() })
      .from(applications)
      .where(whereClause);
    const data = await db
      .select()
      .from(applications)
      .where(whereClause)
      .orderBy(asc(applications.displayOrder), asc(applications.id));

    return c.json({
      data,
      meta: { totalItems: total.totalItems },
    });
  } catch (error) {
    console.error('Error GET /application:', error);
    return c.json({ message: 'Gagal mengambil data aplikasi.' }, 500);
  }
});

app.get('/:id', async (c) => {
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id < 1) {
    return c.json({ message: 'ID aplikasi tidak valid.' }, 400);
  }

  try {
    const [application] = await db
      .select()
      .from(applications)
      .where(eq(applications.id, id));
    if (!application) return c.json({ message: 'Aplikasi tidak ditemukan.' }, 404);
    return c.json({ data: application });
  } catch (error) {
    console.error(`Error GET /application/${id}:`, error);
    return c.json({ message: 'Gagal mengambil detail aplikasi.' }, 500);
  }
});

app.post('/', authentication, async (c) => {
  try {
    const formData = await c.req.parseBody({ all: true });
    const title = String(formData.title ?? '').trim();
    const platform = String(formData.platform ?? '').trim();
    const description = String(formData.description ?? '').trim();
    const url = String(formData.url ?? '').trim();
    const displayOrder = Number(formData.displayOrder ?? 0);

    if (!title || !platform || !description || !url) {
      return c.json({ message: 'Nama, platform, deskripsi, dan URL wajib diisi.' }, 400);
    }
    if (!Number.isInteger(displayOrder) || displayOrder < 0) {
      return c.json({ message: 'Urutan tampilan harus berupa bilangan bulat 0 atau lebih.' }, 400);
    }

    const file = getImageFile(formData.img);
    const img = file
      ? await saveImage(file, c.req.url)
      : String(formData.imgUrl ?? '').trim() || null;
    const [created] = await db
      .insert(applications)
      .values({
        title,
        platform,
        description,
        url,
        img,
        displayOrder,
        isVisible: parseBoolean(formData.isVisible, true),
      })
      .returning();
    return c.json({ data: created }, 201);
  } catch (error) {
    console.error('Error POST /application:', error);
    return c.json(
      { message: error instanceof Error ? error.message : 'Gagal menyimpan aplikasi.' },
      500,
    );
  }
});

app.put('/:id', authentication, async (c) => {
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id < 1) {
    return c.json({ message: 'ID aplikasi tidak valid.' }, 400);
  }

  try {
    const [existing] = await db
      .select()
      .from(applications)
      .where(eq(applications.id, id));
    if (!existing) return c.json({ message: 'Aplikasi tidak ditemukan.' }, 404);

    const formData = await c.req.parseBody({ all: true });
    const title = String(formData.title ?? existing.title).trim();
    const platform = String(formData.platform ?? existing.platform).trim();
    const description = String(formData.description ?? existing.description).trim();
    const url = String(formData.url ?? existing.url).trim();
    const displayOrder = Number(formData.displayOrder ?? existing.displayOrder);

    if (!title || !platform || !description || !url) {
      return c.json({ message: 'Nama, platform, deskripsi, dan URL wajib diisi.' }, 400);
    }
    if (!Number.isInteger(displayOrder) || displayOrder < 0) {
      return c.json({ message: 'Urutan tampilan harus berupa bilangan bulat 0 atau lebih.' }, 400);
    }

    const file = getImageFile(formData.img);
    let img = existing.img;
    if (file) {
      img = await saveImage(file, c.req.url);
    } else if (formData.imgUrl !== undefined) {
      img = String(formData.imgUrl).trim() || null;
    } else if (parseBoolean(formData.clearImg, false)) {
      img = null;
    }

    const [updated] = await db
      .update(applications)
      .set({
        title,
        platform,
        description,
        url,
        img,
        displayOrder,
        isVisible: parseBoolean(formData.isVisible, existing.isVisible),
        updatedAt: new Date().toISOString(),
      })
      .where(eq(applications.id, id))
      .returning();
    if (img !== existing.img) await removeUploadedImage(existing.img);
    return c.json({ data: updated });
  } catch (error) {
    console.error(`Error PUT /application/${id}:`, error);
    return c.json(
      { message: error instanceof Error ? error.message : 'Gagal memperbarui aplikasi.' },
      500,
    );
  }
});

app.delete('/:id', authentication, async (c) => {
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id < 1) {
    return c.json({ message: 'ID aplikasi tidak valid.' }, 400);
  }

  try {
    const [existing] = await db
      .select()
      .from(applications)
      .where(eq(applications.id, id));
    if (!existing) return c.json({ message: 'Aplikasi tidak ditemukan.' }, 404);

    await db.delete(applications).where(eq(applications.id, id));
    await removeUploadedImage(existing.img);
    return c.json({ message: 'Aplikasi berhasil dihapus.' });
  } catch (error) {
    console.error(`Error DELETE /application/${id}:`, error);
    return c.json({ message: 'Gagal menghapus aplikasi.' }, 500);
  }
});

export default app;
