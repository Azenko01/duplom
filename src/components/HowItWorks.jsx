import { motion } from 'framer-motion';
import { useI18n } from '@/contexts/I18nContext.jsx';

export function HowItWorks() {
  const { t } = useI18n();
  const steps = [1, 2, 3];

  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">{t('howItWorks.eyebrow')}</p>
          <h2 className="display-title">{t('howItWorks.sectionTitle')}</h2>
          <p className="lead">{t('howItWorks.sectionSubtitle')}</p>
        </header>

        <div className="grid-3">
          {steps.map((n, i) => (
            <motion.div
              key={n}
              className="card"
              style={{ padding: '1.5rem 1.35rem' }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="step-num">{String(n).padStart(2, '0')}</div>
              <h3 className="feature-title">{t(`howItWorks.step${n}.title`)}</h3>
              <p className="feature-desc" style={{ margin: 0 }}>
                {t(`howItWorks.step${n}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
