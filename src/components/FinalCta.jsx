import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext.jsx';

export function FinalCta() {
  const { t } = useI18n();

  return (
    <section className="section" aria-labelledby="final-cta-title">
      <div className="container">
        <motion.div
          className="card"
          style={{
            padding: 'clamp(2rem, 5vw, 3rem)',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(201,169,176,0.14), rgba(255,228,232,0.55))',
          }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="final-cta-title" className="display-title">
            {t('cta.title')}
          </h2>
          <p className="lead" style={{ margin: '0.75rem auto 0', maxWidth: '560px' }}>
            {t('cta.subtitle')}
          </p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary">
              {t('cta.button')}
            </Link>
            <a href="#ai-chat" className="btn btn-secondary">
              {t('cta.secondary')}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
