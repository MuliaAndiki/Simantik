import { notFound } from 'next/navigation';
import { buildPageMetadata } from '@/utils/seo-metadata.util';

export const metadata = buildPageMetadata({
  title: 'Halaman Tidak Ditemukan (404)',
  description:
    'Halaman yang kamu cari tidak ditemukan di platform SIMANTIK. Kembali ke beranda untuk mengakses modul dan tryout.',
  canonicalPath: '/404',
  robots: { index: false, follow: false },
});

export default function NotFoundPage() {
  notFound();
}
