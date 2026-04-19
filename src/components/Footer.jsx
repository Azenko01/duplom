import { Link } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext.jsx';
import { NavAnchor } from '@/components/NavAnchor.jsx';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 650, fontSize: '1.15rem', marginBottom: '0.5rem' }}>
            {t('nav.brand')}
          </div>
          <p style={{ margin: 0, color: 'var(--muted)', maxWidth: '320px' }}>{t('footer.tagline')}</p>
          <div className="social-row" style={{ marginTop: '1rem' }} aria-label={t('footer.socialLabel')}>
            <a className="social-link" href="https://twitter.com" target="_blank" rel="noreferrer noopener" aria-label="Twitter">
              𝕏
            </a>
            <a className="social-link" href="https://instagram.com" target="_blank" rel="noreferrer noopener" aria-label="Instagram">
              ◎
            </a>
            <a className="social-link" href="https://linkedin.com" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
              in
            </a>
          </div>
        </div>

        <div>
          <h3 className="footer-heading">{t('footer.product')}</h3>
          <ul className="footer-list">
            <li>
              <NavAnchor id="features">{t('nav.features')}</NavAnchor>
            </li>
            <li>
              <NavAnchor id="interactive-demo">{t('nav.demo')}</NavAnchor>
            </li>
            <li>
              <NavAnchor id="pricing">{t('nav.pricing')}</NavAnchor>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">{t('footer.company')}</h3>
          <ul className="footer-list">
            <li>
              <a href="#">{t('footer.about')}</a>
            </li>
            <li>
              <a href="#">{t('footer.careers')}</a>
            </li>
            <li>
              <a href={`mailto:${t('footer.email')}`}>{t('footer.contact')}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">{t('footer.legal')}</h3>
          <ul className="footer-list">
            <li>
              <a href="#">{t('footer.terms')}</a>
            </li>
            <li>
              <a href="#">{t('footer.privacy')}</a>
            </li>
            <li>
              <Link to="/login">{t('nav.login')}</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
          © {year} {t('nav.brand')}. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
