
// Tabel untuk verifikasi OTP dan proteksi Rate Limit


import { sqliteTable, text, integer, real, uniqueIndex, primaryKey } from 'drizzle-orm/sqlite-core';
import { sql, relations } from 'drizzle-orm';
import { ulid } from 'ulidx'; // Library ringan untuk ULID

export const CATEGORIES = [
  'bendungan',
  'irigasi & rawa',
  'sungai',
  'danau',
  'embung',
  'air tanah & air baku'
] as const;

export type Category = (typeof CATEGORIES)[number];

export const users = sqliteTable("users", {
  // Primary Key
  id: integer("id").primaryKey({ autoIncrement: true }),
  
  // username: unique & not null
  username: text("username").notNull().unique(),
  
  // email: unique & not null
  email: text("email").notNull().unique(),
  
  // password: not null
  password: text("password").notNull(),
  
  lastLogin: integer("last_login", { mode: "timestamp" }),
  
  // Sesuai prinsip "Slow and Low", kita catat kapan user ini dibuat
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

// Type definitions untuk mempermudah coding di Hono
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

// Tabel untuk mencatat riwayat aktivitas Admin (Audit Log)
export const adminLogs = sqliteTable("admin_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Siapa yang melakukan aksi (opsional jika ada aksi otomatis sistem)
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  username: text("username"), // Disimpan redundan agar log tetap terbaca jika user dihapus

  // Jenis aksi (misal: "CREATE", "UPDATE", "DELETE", "LOGIN", "APPROVE")
  action: text("action").notNull(),

  // Nama tabel/entitas yang dimodifikasi (misal: "pengaduan_masyarakat", "infografis")
  targetEntity: text("target_entity"),

  // ID dari data yang dimodifikasi (disimpan sebagai string untuk fleksibilitas)
  targetId: text("target_id"),

  // Catatan detail atau perubahan data (disimpan sebagai JSON)
  details: text("details", { mode: "json" })
    .$type<Record<string, any>>()
    .default(sql`'{}'`),

  // Alamat IP admin saat melakukan aksi
  ipAddress: text("ip_address"),

  // Catatan waktu eksekusi
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

// Type definitions untuk kemudahan coding di Hono
export type AdminLog = typeof adminLogs.$inferSelect;
export type NewAdminLog = typeof adminLogs.$inferInsert;

export const dipa = sqliteTable('dipa', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  url: text('url').notNull(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Dipa = typeof dipa.$inferSelect;
export type NewDipa = typeof dipa.$inferInsert;

export const rpsda = sqliteTable('rpsda', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  url: text('url').notNull(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Rpsda = typeof rpsda.$inferSelect;
export type NewRpsda = typeof rpsda.$inferInsert;

export const polaRencana = sqliteTable('pola_rencana', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  pdf: text('pdf').notNull(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type PolaRencana = typeof polaRencana.$inferSelect;
export type NewPolaRencana = typeof polaRencana.$inferInsert;

export const majalah = sqliteTable('majalah', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  thumbnail: text('thumbnail').notNull(),
  title: text('title').notNull(),
  url: text('url').notNull(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Majalah = typeof majalah.$inferSelect;
export type NewMajalah = typeof majalah.$inferInsert;

export const youtube = sqliteTable('youtube', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  url: text('url').notNull(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Youtube = typeof youtube.$inferSelect;
export type NewYoutube = typeof youtube.$inferInsert;

export const pengumuman = sqliteTable('pengumuman', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  url: text('url'),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Pengumuman = typeof pengumuman.$inferSelect;
export type NewPengumuman = typeof pengumuman.$inferInsert;

export const informasi = sqliteTable('informasi', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  location: text('location'),
  url: text('url'),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Informasi = typeof informasi.$inferSelect;
export type NewInformasi = typeof informasi.$inferInsert;

export const kesiapsiagaan_bencana = sqliteTable("kesiapsiagaan_bencana", {
  // Primary Key
  id: integer("id").primaryKey({ autoIncrement: true }),
  
  // url: DataTypes.STRING, allowNull: false
  url: text("url").notNull(),
  
  // description: DataTypes.STRING, allowNull: true
  description: text("description"),

  // releaseDate: allowNull true
  releaseDate: text("release_date"),

  // Timestamp untuk pencatatan alamiah (opsional namun manfaat)
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

// Type definitions untuk kemudahan coding
export type KesiapsiagaanBencana = typeof kesiapsiagaan_bencana.$inferSelect;
export type NewKesiapsiagaanBencana = typeof kesiapsiagaan_bencana.$inferInsert;

export const infografis = sqliteTable("infografis", {
  // Primary Key
  id: integer("id").primaryKey({ autoIncrement: true }),
  
  // url: DataTypes.STRING, allowNull: false
  url: text("url").notNull(),
  
  // description: DataTypes.STRING, allowNull: true
  description: text("description"),
  
  // category: allowNull true
  category: text("category").$type<Category>(),
  
  // Timestamp untuk pencatatan alamiah (opsional namun manfaat)
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
});

// Type definitions untuk kemudahan coding
export type Infografis = typeof infografis.$inferSelect;
export type NewInfografis = typeof infografis.$inferInsert;

export const galleries = sqliteTable("galleries", {
  // Primary Key otomatis (ID)
  id: integer("id").primaryKey({ autoIncrement: true }),
  
  // url: allowNull false
  url: text("url").notNull(),
  
  // description: allowNull true
  description: text("description"),
  
  // category: allowNull true
  category: text("category").$type<Category>(),
  
  // Opsional: Tambahkan timestamp jika diperlukan (seringkali bermanfaat)
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

// Export tipe untuk digunakan di aplikasi Hono Bapak
export type Gallery = typeof galleries.$inferSelect;
export type NewGallery = typeof galleries.$inferInsert;

export const PubAuth = sqliteTable('public_auth', {
  // ID Internal: Tetap pakai integer auto-increment biar kita mudah di CLI
  id: integer('id').primaryKey({ autoIncrement: true }),
  
  // ID Eksternal: ULID yang "sulit" dan profesional
  ul_id: text('ul_id').notNull().unique().$defaultFn(() => ulid()),
  
  identifier: text('identifier').notNull(), // no_wa atau email
  type: text('type').notNull().default('whatsapp'), // 'whatsapp' atau 'email'
  
  otp_code: text('otp_code').notNull(),
  expires_at: integer('expires_at', { mode: 'timestamp' }).notNull(),
  last_request: integer('last_request', { mode: 'timestamp' }).notNull(),
}, (table) => ({
  // Indeks unik untuk identitas agar tidak duplikat
  unq_idx: uniqueIndex('unq_idx').on(table.identifier, table.type),
  // Indeks untuk ULID agar fetch via URL tetap kencang
  external_idx: uniqueIndex('external_idx').on(table.ul_id),
}));


export const permintaanData = sqliteTable('permintaan_data', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  
  namaLengkap: text('nama_lengkap').notNull(),
  
  instansi: text('instansi'),
  
  jenisData: text('jenis_data').notNull(),
  
  // DATEONLY di Sequelize cocok menggunakan text di SQLite (YYYY-MM-DD)
  periodeDari: text('periode_dari').notNull(),
  
  periodeSampai: text('periode_sampai').notNull(),
  
  email: text('email').notNull(),
  
  noWa: text('no_wa').notNull(),
  
  tujuanPenggunaan: text('tujuan_penggunaan').notNull(),
  
  fileSurat: text('file_surat'),

  fileIdentitas: text('file_identitas'),

  fileTambahan: text('file_tambahan'),
  
  // SQLite tidak memiliki tipe ENUM asli, kita gunakan text dengan pengecekan di level aplikasi
  status: text('status', { enum: ["pending", "diproses", "selesai", "ditolak"] })
    .notNull()
    .default('pending'),

  // JSON di SQLite disimpan sebagai TEXT. 
  // Drizzle akan membantu parsing jika kita definisikan sebagai objek/array.
  statusLogs: text('status_logs', { mode: 'json' })
    .$type<Array<{ status: string; timestamp: string; note?: string }>>()
    .default(sql`'[]'`),

  createdAt: integer('created_at', { mode: 'timestamp' })
    .default(sql`(strftime('%s', 'now'))`),
    
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .default(sql`(strftime('%s', 'now'))`),
});

// Tabel Pengaduan Masyarakat
export const KATEGORI_PENGADUAN = [
  'banjir',
  'infrastruktur',
  'perizinan',
  'lainnya'
] as const;

export type KategoriPengaduan = (typeof KATEGORI_PENGADUAN)[number];

export const pengaduanMasyarakat = sqliteTable('pengaduan_masyarakat', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  
  namaPelapor: text('nama_pelapor').notNull(),
  
  noWa: text('no_wa').notNull(),
  
  email: text('email'),
  
  kategori: text('kategori', { enum: KATEGORI_PENGADUAN }).notNull(),
  
  lokasi: text('lokasi').notNull(),

  latitude: real('latitude'),

  longitude: real('longitude'),
  
  deskripsi: text('deskripsi').notNull(),
  
  fileLampiran: text('file_lampiran'), // Path / URL foto atau dokumen pendukung
  
  status: text('status', { enum: ["pending", "diproses", "selesai", "ditolak"] })
    .notNull()
    .default('pending'),

  statusLogs: text('status_logs', { mode: 'json' })
    .$type<Array<{ status: string; timestamp: string; note?: string }>>()
    .default(sql`'[]'`),

  createdAt: integer('created_at', { mode: 'timestamp' })
    .default(sql`(strftime('%s', 'now'))`),
    
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .default(sql`(strftime('%s', 'now'))`),
});

export const berita = sqliteTable('berita', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  location: text('location'),
  img: text('img'),
  highlighted: integer('highlighted', { mode: 'boolean' })
    .notNull()
    .default(false),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export const geolocation = sqliteTable('geolocation', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  url: text('url').notNull(),
  location: text('location').notNull(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Geolocation = typeof geolocation.$inferSelect;
export type NewGeolocation = typeof geolocation.$inferInsert;

export const banners = sqliteTable('banners', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  url: text('url').notNull(),
  filename: text('filename').notNull(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Banner = typeof banners.$inferSelect;
export type NewBanner = typeof banners.$inferInsert;

// Inferensi tipe untuk digunakan di frontend/backend
export type PermintaanData = typeof permintaanData.$inferSelect;
export type InsertPermintaanData = typeof permintaanData.$inferInsert;
export type PengaduanMasyarakat = typeof pengaduanMasyarakat.$inferSelect;
export type InsertPengaduanMasyarakat = typeof pengaduanMasyarakat.$inferInsert;
export type Berita = typeof berita.$inferSelect;
export type NewBerita = typeof berita.$inferInsert;

// =========================================================================
// TABEL BARU: berita_galleries (Pivot / Junction Table 1 Berita -> N Galeri)
// =========================================================================
export const beritaGalleries = sqliteTable(
  'berita_galleries',
  {
    beritaId: integer('berita_id')
      .notNull()
      .references(() => berita.id, { onDelete: 'cascade' }),
    galleryId: integer('gallery_id')
      .notNull()
      .references(() => galleries.id, { onDelete: 'cascade' }),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(CURRENT_TIMESTAMP)`),
  },
  (table) => ({
    // Composite Primary Key (Mencegah duplikasi galeri yang sama dalam 1 berita)
    pk: primaryKey({ columns: [table.beritaId, table.galleryId] }),
  })
);

// =========================================================================
// DEFINISI RELASI DRIZZLE (Relational Queries)
// =========================================================================
export const beritaRelations = relations(berita, ({ many }) => ({
  galleries: many(beritaGalleries),
}));

export const galleriesRelations = relations(galleries, ({ many }) => ({
  berita: many(beritaGalleries),
}));

export const beritaGalleriesRelations = relations(beritaGalleries, ({ one }) => ({
  berita: one(berita, {
    fields: [beritaGalleries.beritaId],
    references: [berita.id],
  }),
  gallery: one(galleries, {
    fields: [beritaGalleries.galleryId],
    references: [galleries.id],
  }),
}));

// Types
export type BeritaGallery = typeof beritaGalleries.$inferSelect;
export type NewBeritaGallery = typeof beritaGalleries.$inferInsert;

export const layananTerpadu = sqliteTable('layanan_terpadu', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  url: text('url').notNull(),
  platform: text('platform').notNull(),
  description: text('description').notNull(),
  img: text('img'), // Opsional (bisa null)
  isVisible: integer('is_visible', { mode: 'boolean' }).notNull().default(true),
  isClickable: integer('is_clickable', { mode: 'boolean' }).notNull().default(true),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type LayananTerpadu = typeof layananTerpadu.$inferSelect;
export type NewLayananTerpadu = typeof layananTerpadu.$inferInsert;

export const applications = sqliteTable('applications', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  url: text('url').notNull(),
  platform: text('platform').notNull(),
  description: text('description').notNull(),
  img: text('img'),
  isVisible: integer('is_visible', { mode: 'boolean' }).notNull().default(true),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

export type Application = typeof applications.$inferSelect;
export type NewApplication = typeof applications.$inferInsert;
