import { NotFoundTemplate } from '@/components/templates/public/NotFoundTemplate';

export interface NotFoundPageProps {
  requestedPath?: string | null;
  onGoBack?: () => void;
}

export function NotFoundPage({ requestedPath, onGoBack }: NotFoundPageProps) {
  return <NotFoundTemplate requestedPath={requestedPath} onGoBack={onGoBack} />;
}

export default NotFoundPage;
