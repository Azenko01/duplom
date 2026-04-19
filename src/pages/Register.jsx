import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useI18n } from '@/contexts/I18nContext.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegisterPage() {
  const { t } = useI18n();
  const { session, register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (session) return <Navigate to="/dashboard" replace />;

  function submit(e) {
    e.preventDefault();
    setError('');
    setSuccess(false);
    if (!EMAIL_RE.test(email.trim())) {
      setError(t('auth.emailInvalid'));
      return;
    }
    if (password.length < 8) {
      setError(t('auth.passwordShort'));
      return;
    }
    if (password !== confirm) {
      setError(t('auth.passwordMismatch'));
      return;
    }
    const r = register(email, password);
    if (!r.ok) {
      setError(r.code === 'exists' ? t('auth.registerExists') : t('auth.passwordMismatch'));
      return;
    }
    setSuccess(true);
    window.setTimeout(() => navigate('/login'), 900);
  }

  return (
    <>
      <Helmet>
        <title>{t('nav.register')} — {t('nav.brand')}</title>
        <meta name="description" content={t('meta.description')} />
      </Helmet>

      <main id="main-content" className="auth-page page-fade" tabIndex={-1}>
        <motion.div className="card auth-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="display-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            {t('auth.registerTitle')}
          </h1>
          <p style={{ marginTop: 0, color: 'var(--muted)' }}>
            {t('auth.hasAccount')}{' '}
            <Link to="/login">{t('auth.loginLink')}</Link>
          </p>

          <form className="auth-form" onSubmit={submit} noValidate>
            <div>
              <label className="field-label" htmlFor="reg-email">
                {t('auth.email')}
              </label>
              <input
                id="reg-email"
                className="input"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="reg-password">
                {t('auth.password')}
              </label>
              <input
                id="reg-password"
                className="input"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="reg-confirm">
                {t('auth.confirmPassword')}
              </label>
              <input
                id="reg-confirm"
                className="input"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>
            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            {success ? (
              <p className="form-success" role="status">
                {t('auth.successRegister')}
              </p>
            ) : null}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {t('auth.submitRegister')}
            </button>
          </form>
        </motion.div>
      </main>
    </>
  );
}
