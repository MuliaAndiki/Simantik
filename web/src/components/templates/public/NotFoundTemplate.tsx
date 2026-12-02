import { NotFoundHeroSection } from "@/components/organisms/public/not-found/NotFoundHeroSection";
import NavLayout from "@/core/layouts/nav.layout";

export interface NotFoundTemplateProps {
  requestedPath?: string | null;
  onGoBack?: () => void;
}

export function NotFoundTemplate({
  requestedPath,
  onGoBack,
}: NotFoundTemplateProps) {
  return (
    <NavLayout themeVariant="dark">
      <NotFoundHeroSection requestedPath={requestedPath} onGoBack={onGoBack} />
    </NavLayout>
  );
}

export default NotFoundTemplate;
