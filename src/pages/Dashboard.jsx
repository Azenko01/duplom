import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useI18n } from '@/contexts/I18nContext.jsx';
import { getNotes, saveNotes } from '@/scripts/storage.js';

export function DashboardPage() {
  const { t } = useI18n();
  const { session } = useAuth();
  const [notes, setNotes] = useState('');
  const [savedFlash, setSavedFlash] = useState(false);

  const morning = t('dashboard.routineMorningItems');
  const evening = t('dashboard.routineEveningItems');
  const morningList = Array.isArray(morning) ? morning : [];
  const eveningList = Array.isArray(evening) ? evening : [];

  useEffect(() => {
    if (!session?.id) return;
    setNotes(getNotes(session.id));
  }, [session?.id]);

  useEffect(() => {
    if (!session?.id) return undefined;
    const id = window.setTimeout(() => {
      saveNotes(session.id, notes);
      setSavedFlash(true);
    }, 500);
    return () => clearTimeout(id);
  }, [notes, session?.id]);

  useEffect(() => {
    if (!savedFlash) return undefined;
    const id = window.setTimeout(() => setSavedFlash(false), 1000);
    return () => clearTimeout(id);
  }, [savedFlash]);

  if (!session) return null;

  return (
    <>
      <Helmet>
        <title>
          {t('dashboard.title')} — {t('nav.brand')}
        </title>
        <meta name="description" content={t('meta.description')} />
      </Helmet>

      <main id="main-content" tabIndex={-1} className="container section page-fade" style={{ paddingBottom: '4rem' }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <p className="eyebrow">{t('nav.dashboard')}</p>
          <h1 className="display-title" style={{ marginBottom: '0.5rem' }}>
            {t('dashboard.greeting')},{' '}
            <span style={{ color: 'var(--muted)', fontWeight: 500 }}>{session.email.split('@')[0]}</span>
          </h1>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>
            {t('dashboard.emailLabel')}: <strong style={{ color: 'var(--text)' }}>{session.email}</strong>
          </p>

          <div className="grid-2" style={{ marginTop: '2rem', alignItems: 'start' }}>
            <section className="card" style={{ padding: '1.5rem' }} aria-labelledby="routine-title">
              <h2 id="routine-title" className="feature-title">
                {t('dashboard.routineTitle')}
              </h2>
              <div style={{ marginTop: '1rem' }}>
                <h3
                  style={{
                    margin: '0 0 0.5rem',
                    fontSize: '0.95rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                  }}
                >
                  {t('dashboard.routineMorning')}
                </h3>
                <ul className="demo-list" style={{ color: 'var(--text)' }}>
                  {morningList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div style={{ marginTop: '1.25rem' }}>
                <h3
                  style={{
                    margin: '0 0 0.5rem',
                    fontSize: '0.95rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                  }}
                >
                  {t('dashboard.routineEvening')}
                </h3>
                <ul className="demo-list" style={{ color: 'var(--text)' }}>
                  {eveningList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="card" style={{ padding: '1.5rem' }} aria-labelledby="notes-title">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap' }}>
                <h2 id="notes-title" className="feature-title" style={{ margin: 0 }}>
                  {t('dashboard.notesTitle')}
                </h2>
                {savedFlash ? (
                  <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }} role="status" aria-live="polite">
                    {t('dashboard.notesSaved')}
                  </span>
                ) : null}
              </div>
              <label className="sr-only" htmlFor="dash-notes">
                {t('dashboard.notesTitle')}
              </label>
              <textarea
                id="dash-notes"
                className="textarea"
                style={{ marginTop: '1rem', minHeight: '200px' }}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t('dashboard.notesPlaceholder')}
              />
              <p style={{ marginTop: '0.85rem', fontSize: '0.9rem', color: 'var(--muted)' }}>{t('dashboard.futureApi')}</p>
            </section>
          </div>

          <p style={{ marginTop: '2rem' }}>
            <Link to="/" className="btn btn-secondary">
              ← {t('nav.brand')}
            </Link>
          </p>
        </motion.div>
      </main>
    </>
  );
}
