import { Outlet } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext.jsx';
import { Navbar } from '@/components/Navbar.jsx';
import { Footer } from '@/components/Footer.jsx';

export function Layout() {
  const { t } = useI18n();

  return (
    <>
      <a className="sr-only" href="#main-content">
        {t('nav.skipToContent')}
      </a>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
