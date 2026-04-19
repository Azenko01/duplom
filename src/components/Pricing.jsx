import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext.jsx';

export function Pricing() {
  const { t } = useI18n();

  const tiers = [
    { id: 'free', popular: false },
    { id: 'pro', popular: true },
    { id: 'premium', popular: false },
  ];

  return (
    <section id="pricing" className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">{t('pricing.eyebrow')}</p>
          <h2 className="display-title">{t('pricing.sectionTitle')}</h2>
          <p className="lead">{t('pricing.sectionSubtitle')}</p>
        </header>

        <div className="grid-3">
          {tiers.map(({ id, popular }, i) => {
            const name = t(`pricing.${id}.name`);
            const price = t(`pricing.${id}.price`);
            const period = t(`pricing.${id}.period`);
            const cta = t(`pricing.${id}.cta`);
            const feats = t(`pricing.${id}.features`);
            const list = Array.isArray(feats) ? feats : [];

            return (
              <motion.article
                key={id}
                className={`card pricing-card ${popular ? 'popular' : ''}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                {popular ? <span className="badge">{t('pricing.pro.badge')}</span> : null}
                <h3 className="feature-title" style={{ marginBottom: '0.25rem' }}>
                  {name}
                </h3>
                <div className="price-tag">
                  {price}
                  <span className="price-period">{period}</span>
                </div>
                <ul className="check-list">
                  {list.map((f) => (
                    <li key={f} className="check-item">
                      <span className="check-dot" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '1.25rem' }}>
                  <Link to="/register" className={`btn ${popular ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                    {cta}
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--muted)', fontSize: '0.95rem' }}>
          {t('pricing.comparison')}: Free · Pro · Premium — {t('pricing.featureCol')}: AI depth, exports, concierge.
        </p>
      </div>
    </section>
  );
}
