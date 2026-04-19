import { motion } from 'framer-motion';
import { useI18n } from '@/contexts/I18nContext.jsx';

export function Testimonials() {
  const { t } = useI18n();
  const keys = ['t1', 't2', 't3', 't4', 't5'];

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">{t('testimonials.eyebrow')}</p>
          <h2 className="display-title">{t('testimonials.sectionTitle')}</h2>
          <p className="lead">{t('testimonials.sectionSubtitle')}</p>
        </header>

        <div className="grid-3">
          {keys.map((k, i) => (
            <motion.figure
              key={k}
              className="card quote-card"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <blockquote style={{ margin: '0 0 1rem', fontSize: '0.98rem', color: 'var(--text)' }}>
                “{t(`testimonials.${k}.quote`)}”
              </blockquote>
              <figcaption style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="avatar" aria-hidden />
                <div>
                  <div style={{ fontWeight: 650 }}>{t(`testimonials.${k}.name`)}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>{t(`testimonials.${k}.role`)}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
