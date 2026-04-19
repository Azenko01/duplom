import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext.jsx';
import { useTheme } from '@/contexts/ThemeContext.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { NavAnchor } from '@/components/NavAnchor.jsx';

export function Navbar() {
  const { t, locale, setLocale } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { session, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-brand" onClick={close}>
          {t('nav.brand')}
        </Link>

        <nav className="nav-links nav-links--desktop" aria-label={t('nav.brand')}>
          <NavAnchor id="features" className="nav-link">
            {t('nav.features')}
          </NavAnchor>
          <NavAnchor id="how-it-works" className="nav-link">
            {t('nav.howItWorks')}
          </NavAnchor>
          <NavAnchor id="interactive-demo" className="nav-link">
            {t('nav.demo')}
          </NavAnchor>
          <NavAnchor id="ai-chat" className="nav-link">
            {t('nav.chat')}
          </NavAnchor>
          <NavAnchor id="pricing" className="nav-link">
            {t('nav.pricing')}
          </NavAnchor>
        </nav>

        <div className="nav-actions">
          <div role="group" aria-label={t('a11y.langSwitcher')}>
            {['en', 'pl', 'ua'].map((code) => (
              <button
                key={code}
                type="button"
                className="lang-btn"
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t('a11y.themeDark') : t('a11y.themeLight')}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <div className="nav-auth-desktop">
            {!session ? (
              <>
                <Link to="/login" className="btn btn-ghost">
                  {t('nav.login')}
                </Link>
                <Link to="/register" className="btn btn-primary">
                  {t('nav.register')}
                </Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className="btn btn-secondary">
                  {t('nav.dashboard')}
                </Link>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                >
                  {t('nav.logout')}
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t('nav.menuClose') : t('nav.menuOpen')}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden', borderBottom: '1px solid var(--border)' }}
          >
            <div className="container mobile-panel">
              <NavAnchor id="features" className="nav-link" onClick={close}>
                {t('nav.features')}
              </NavAnchor>
              <NavAnchor id="how-it-works" className="nav-link" onClick={close}>
                {t('nav.howItWorks')}
              </NavAnchor>
              <NavAnchor id="interactive-demo" className="nav-link" onClick={close}>
                {t('nav.demo')}
              </NavAnchor>
              <NavAnchor id="ai-chat" className="nav-link" onClick={close}>
                {t('nav.chat')}
              </NavAnchor>
              <NavAnchor id="pricing" className="nav-link" onClick={close}>
                {t('nav.pricing')}
              </NavAnchor>

              {!session ? (
                <>
                  <Link to="/login" className="btn btn-secondary" onClick={close}>
                    {t('nav.login')}
                  </Link>
                  <Link to="/register" className="btn btn-primary" onClick={close}>
                    {t('nav.register')}
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/dashboard" className="btn btn-primary" onClick={close}>
                    {t('nav.dashboard')}
                  </Link>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      logout();
                      close();
                      navigate('/');
                    }}
                  >
                    {t('nav.logout')}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function MoonIcon() {
  return (
    <svg className="icon-moon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 14.5A7.5 7.5 0 0 1 9.5 3 7.5 7.5 0 1 0 21 14.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className="icon-sun" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
