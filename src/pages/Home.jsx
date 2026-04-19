import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext.jsx';
import { Hero } from '@/components/Hero.jsx';
import { Features } from '@/components/Features.jsx';
import { HowItWorks } from '@/components/HowItWorks.jsx';
import { InteractiveDemo } from '@/components/InteractiveDemo.jsx';
import { ChatSection } from '@/components/ChatSection.jsx';
import { Testimonials } from '@/components/Testimonials.jsx';
import { Pricing } from '@/components/Pricing.jsx';
import { FinalCta } from '@/components/FinalCta.jsx';

export function HomePage() {
  const { t } = useI18n();
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (!hash) return;
    requestAnimationFrame(() => {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  }, [location]);

  return (
    <>
      <Helmet>
        <title>{t('meta.title')}</title>
        <meta name="description" content={t('meta.description')} />
        <meta property="og:title" content={t('meta.ogTitle')} />
        <meta property="og:description" content={t('meta.ogDescription')} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main id="main-content" tabIndex={-1} className="page-fade">
        <Hero />
        <Features />
        <HowItWorks />
        <InteractiveDemo />
        <ChatSection />
        <Testimonials />
        <Pricing />
        <FinalCta />
      </main>
    </>
  );
}
