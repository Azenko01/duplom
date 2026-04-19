import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '@/contexts/I18nContext.jsx';
import { getSimulatedReply } from '@/scripts/chatBot.js';

export function ChatSection() {
  const { t, locale } = useI18n();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    setMessages([{ role: 'assistant', text: t('chat.welcome') }]);
  }, [locale, t]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  function send() {
    const text = input.trim();
    if (!text || thinking) return;
    setInput('');
    setMessages((m) => [...m, { role: 'user', text }]);
    setThinking(true);
    window.setTimeout(() => {
      const reply = getSimulatedReply(text, locale);
      setMessages((m) => [...m, { role: 'assistant', text: reply }]);
      setThinking(false);
    }, 520 + Math.random() * 260);
  }

  return (
    <section id="ai-chat" className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">{t('chat.eyebrow')}</p>
          <h2 className="display-title">{t('chat.sectionTitle')}</h2>
          <p className="lead">{t('chat.sectionSubtitle')}</p>
        </header>

        <div className="card chat-box" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="chat-scroll" role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((m, i) => (
              <motion.div
                key={`${i}-${m.role}`}
                className={`chat-msg ${m.role === 'user' ? 'chat-msg--user' : 'chat-msg--bot'}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="chat-meta">{m.role === 'user' ? t('chat.you') : t('chat.assistant')}</div>
                {m.text}
              </motion.div>
            ))}
            {thinking ? (
              <div className="chat-msg chat-msg--bot" aria-busy="true">
                <div className="chat-meta">{t('chat.assistant')}</div>
                {t('chat.thinking')}
              </div>
            ) : null}
            <div ref={endRef} />
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              {t('chat.placeholder')}
            </label>
            <input
              id="chat-input"
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chat.placeholder')}
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary" disabled={thinking || !input.trim()}>
              {t('chat.send')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
