'use client';

import { usePathname, useRouter } from 'next/navigation';
import { NotFoundPage } from '@/components/page/public/NotFoundPage';
import { formatNotFoundPath } from '@/utils/not-found.util';

export function NotFoundContainer() {
  const pathname = usePathname();
  const router = useRouter();

  const requestedPath = formatNotFoundPath(pathname);

  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
      return;
    }
    router.push('/home');
  };

  return <NotFoundPage requestedPath={requestedPath} onGoBack={handleGoBack} />;
}

export default NotFoundContainer;
