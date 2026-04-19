import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext.jsx';

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="hero container">
      <div className="hero-grid">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <p className="eyebrow">{t('hero.badge')}</p>
          <h1 className="display-title">{t('hero.title')}</h1>
          <p className="lead">{t('hero.subtitle')}</p>

          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">
              {t('hero.ctaPrimary')}
            </Link>
            <a href="#interactive-demo" className="btn btn-secondary">
              {t('hero.ctaSecondary')}
            </a>
          </div>

          <p className="hero-trust">{t('hero.trustLine')}</p>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          aria-hidden
        >
          <div className="hero-blob" />
          <div className="hero-card">
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '-0.03em', marginBottom: '0.35rem' }}>
              {t('hero.cardTitle')}
            </div>
            <div style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.45 }}>{t('hero.cardDesc')}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
