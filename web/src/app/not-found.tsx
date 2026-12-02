import { NotFoundContainer } from '@/app/_containers/NotFoundContainer';
import { buildPageMetadata } from '@/utils/seo-metadata.util';

export const metadata = buildPageMetadata({
  title: 'Halaman Tidak Ditemukan (404)',
  description:
    'Halaman yang kamu cari tidak ditemukan. Kembali ke beranda SIMANTIK untuk melanjutkan belajar, latihan soal, dan tryout adaptif TKA.',
  canonicalPath: '/404',
  robots: { index: false, follow: false },
});

export default function NotFound() {
  return <NotFoundContainer />;
}
