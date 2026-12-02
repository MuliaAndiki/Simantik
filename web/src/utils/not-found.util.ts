export type NotFoundQuickLinkIcon = 'home' | 'news' | 'docs' | 'login';

export interface NotFoundQuickLinkItem {
  id: string;
  title: string;
  description: string;
  href: string;
  badge: string;
  icon: NotFoundQuickLinkIcon;
}

export const NOT_FOUND_QUICK_LINKS: ReadonlyArray<NotFoundQuickLinkItem> = [
  {
    id: 'home',
    title: 'Beranda SIMANTIK',
    description: 'Kembali ke halaman utama, ringkasan fitur, dan alur siklus belajar.',
    href: '/home',
    badge: 'Utama',
    icon: 'home',
  },
  {
    id: 'news',
    title: 'Warta & Berita',
    description: 'Baca pengumuman resmi, informasi tryout, dan wawasan TKA terbaru.',
    href: '/news',
    badge: 'Terbaru',
    icon: 'news',
  },
  {
    id: 'docs',
    title: 'Dokumentasi & Panduan',
    description: 'Pelajari cara pakai platform, format soal MCMA, dan panduan akun siswa.',
    href: '/documentation',
    badge: 'Panduan',
    icon: 'docs',
  },
  {
    id: 'login',
    title: 'Masuk & Mulai Belajar',
    description: 'Akses modul materi, soal latihan adaptif, dan hasil evaluasi belajar.',
    href: '/login',
    badge: 'Portal',
    icon: 'login',
  },
];

const INTERNAL_NOT_FOUND_PATHS = new Set(['/not-found', '/_not-found']);
const MAX_DISPLAY_PATH_LENGTH = 64;

/**
 * Memvalidasi dan merapikan pathname untuk ditampilkan secara aman di halaman 404.
 */
export function formatNotFoundPath(pathname?: string | null): string | null {
  const trimmed = pathname?.trim();
  if (!trimmed?.startsWith('/') || trimmed.startsWith('//')) {
    return null;
  }

  const normalized = trimmed.split('?')[0]?.split('#')[0]?.trim() ?? '';
  if (!normalized || INTERNAL_NOT_FOUND_PATHS.has(normalized)) {
    return null;
  }

  if (normalized.length > MAX_DISPLAY_PATH_LENGTH) {
    return `${normalized.slice(0, MAX_DISPLAY_PATH_LENGTH - 3)}...`;
  }

  return normalized;
}
