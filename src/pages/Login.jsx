import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useI18n } from '@/contexts/I18nContext.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const { t } = useI18n();
  const { session, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (session) return <Navigate to="/dashboard" replace />;

  function submit(e) {
    e.preventDefault();
    setError('');
    if (!EMAIL_RE.test(email.trim())) {
      setError(t('auth.emailInvalid'));
      return;
    }
    if (password.length < 8) {
      setError(t('auth.passwordShort'));
      return;
    }
    const r = login(email, password);
    if (!r.ok) setError(t('auth.loginFailed'));
    else navigate(from, { replace: true });
  }

  return (
    <>
      <Helmet>
        <title>{t('nav.login')} — {t('nav.brand')}</title>
        <meta name="description" content={t('meta.description')} />
      </Helmet>

      <main id="main-content" className="auth-page page-fade" tabIndex={-1}>
        <motion.div className="card auth-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="display-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            {t('auth.loginTitle')}
          </h1>
          <p style={{ marginTop: 0, color: 'var(--muted)' }}>
            {t('auth.noAccount')}{' '}
            <Link to="/register">{t('auth.signupLink')}</Link>
          </p>

          <form className="auth-form" onSubmit={submit} noValidate>
            <div>
              <label className="field-label" htmlFor="login-email">
                {t('auth.email')}
              </label>
              <input
                id="login-email"
                className="input"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="login-password">
                {t('auth.password')}
              </label>
              <input
                id="login-password"
                className="input"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {t('auth.submitLogin')}
            </button>
          </form>
        </motion.div>
      </main>
    </>
  );
}
