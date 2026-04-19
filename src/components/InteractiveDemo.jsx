import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/contexts/I18nContext.jsx';
import { analyzeSkinInput } from '@/scripts/fakeAnalysis.js';

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function InteractiveDemo() {
  const { t } = useI18n();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusKey, setFocusKey] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);

  const loadingSteps = t('demo.loadingSteps');
  const stepsArr = Array.isArray(loadingSteps) ? loadingSteps : [];

  useEffect(() => {
    if (!loading || !stepsArr.length) return undefined;
    setStepIdx(0);
    const id = window.setInterval(() => {
      setStepIdx((s) => (s + 1) % stepsArr.length);
    }, 520);
    return () => clearInterval(id);
  }, [loading, stepsArr.length]);

  async function runAnalysis() {
    const { waitMs, focusKey: key } = analyzeSkinInput(input);
    setLoading(true);
    setFocusKey(null);
    await delay(waitMs);
    setFocusKey(key);
    setLoading(false);
  }

  const focusTitle = focusKey ? t(`demo.results.${focusKey}.focus`) : '';
  const itemsRaw = focusKey ? t(`demo.results.${focusKey}.items`) : null;
  const items = Array.isArray(itemsRaw) ? itemsRaw : [];

  return (
    <section id="interactive-demo" className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">{t('demo.eyebrow')}</p>
          <h2 className="display-title">{t('demo.sectionTitle')}</h2>
          <p className="lead">{t('demo.sectionSubtitle')}</p>
        </header>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <label className="field-label" htmlFor="skin-input">
              {t('demo.label')}
            </label>
            <textarea
              id="skin-input"
              className="textarea"
              rows={5}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('demo.placeholder')}
              aria-describedby="demo-hint"
            />
            <p id="demo-hint" style={{ marginTop: '0.65rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
              {t('demo.hint')}
            </p>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={runAnalysis} disabled={loading}>
                {loading ? t('demo.analyzing') : t('demo.analyze')}
              </button>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', minHeight: '260px' }}>
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="load" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="field-label">{t('demo.analyzing')}</p>
                  <div style={{ marginTop: '1rem', display: 'grid', gap: '0.65rem' }}>
                    <div className="skeleton" style={{ height: '14px' }} />
                    <div className="skeleton" style={{ height: '14px', width: '78%' }} />
                    <div className="skeleton" style={{ height: '14px', width: '62%' }} />
                  </div>
                  {stepsArr.length ? (
                    <p style={{ marginTop: '1rem', fontSize: '0.92rem', color: 'var(--muted)' }}>
                      {stepsArr[stepIdx]}
                    </p>
                  ) : null}
                </motion.div>
              ) : focusKey ? (
                <motion.div key="res" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="field-label">{t('demo.resultTitle')}</p>
                  <div className="demo-result">
                    <strong style={{ fontSize: '1.05rem' }}>{focusTitle}</strong>
                    <ul className="demo-list">
                      {items.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--muted)' }}>{t('demo.routineTitle')}</p>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="lead" style={{ margin: 0 }}>
                    {t('demo.idlePanel')}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
