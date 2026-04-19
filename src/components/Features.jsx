import { motion } from 'framer-motion';
import { useI18n } from '@/contexts/I18nContext.jsx';

const ICONS = {
  scan: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 9h8M9 15h6M12 5v14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  routine: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 7h9M8 12h6M8 17h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 5h12v14H6z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  reco: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 17.3l-5.3 3 1.2-6-4.5-4.4 6.2-.9L12 3.2l2.8 5.8 6.2.9-4.5 4.4 1.2 6L12 17.3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
  inci: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 16V8l4-2v12l-4-2zm5-12l4-2v12l-4-2V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  progress: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 19h10M7 15l2-3 3 4 4-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 20V4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  bell: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 17h12l-1-7a5 5 0 0 0-10 0l-1 7zM10 18a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function Features() {
  const { t } = useI18n();

  const items = [
    { key: 'skinAnalysis', icon: ICONS.scan },
    { key: 'routineBuilder', icon: ICONS.routine },
    { key: 'recommendations', icon: ICONS.reco },
    { key: 'ingredientChecker', icon: ICONS.inci },
    { key: 'progress', icon: ICONS.progress },
    { key: 'notifications', icon: ICONS.bell },
  ];

  return (
    <section id="features" className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">{t('features.eyebrow')}</p>
          <h2 className="display-title">{t('features.sectionTitle')}</h2>
          <p className="lead">{t('features.sectionSubtitle')}</p>
        </header>

        <div className="grid-3">
          {items.map(({ key, icon }, i) => (
            <motion.article
              key={key}
              className="card feature-card"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <div className="feature-icon">{icon}</div>
              <h3 className="feature-title">{t(`features.${key}.title`)}</h3>
              <p className="feature-desc">{t(`features.${key}.desc`)}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
