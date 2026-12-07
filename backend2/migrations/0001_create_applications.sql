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
);

INSERT INTO applications (title, url, platform, description, img, display_order)
SELECT
  'WRDC',
  'https://pdsda.sda.pu.go.id/',
  'Web',
  'Water Resources Data Center - Pusat data sumber daya air nasional.',
  '/images/wrdc.png',
  1
WHERE NOT EXISTS (SELECT 1 FROM applications WHERE title = 'WRDC');

INSERT INTO applications (title, url, platform, description, img, display_order)
SELECT
  'Visiting Point',
  'https://sda.pu.go.id/balai/bbwssumatera8/map/',
  'Web',
  'Sistem informasi kunjungan dan monitoring lokasi sumber daya air.',
  '/images/visiting-point.png',
  2
WHERE NOT EXISTS (SELECT 1 FROM applications WHERE title = 'Visiting Point');

INSERT INTO applications (title, url, platform, description, img, display_order)
SELECT
  'E-Hidrologi',
  'https://bbwssumateraviii.co.id',
  'Web',
  'Aplikasi pengelolaan dan monitoring data hidrologi wilayah sungai.',
  '/images/e-hidrologi.png',
  3
WHERE NOT EXISTS (SELECT 1 FROM applications WHERE title = 'E-Hidrologi');

INSERT INTO applications (title, url, platform, description, img, display_order)
SELECT
  'Smart Bim',
  'https://bim.pu.go.id/',
  'Web',
  'Platform digital untuk memantau, mengelola, dan mengintegrasikan data Building Information Modelling (BIM) pada proyek-proyek infrastruktur di seluruh Indonesia.',
  '/images/smart-bim.png',
  4
WHERE NOT EXISTS (SELECT 1 FROM applications WHERE title = 'Smart Bim');
