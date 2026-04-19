import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from '@locales/en.json';
import pl from '@locales/pl.json';
import ua from '@locales/ua.json';
import { getLang, setLang as persistLang } from '@/scripts/storage.js';

const DICTS = { en, pl, ua };

const I18nContext = createContext(null);

function getByPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(() => getLang());

  const setLocale = useCallback((code) => {
    if (!DICTS[code]) return;
    setLocaleState(code);
    persistLang(code);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-lang', locale);
    html.lang = locale === 'ua' ? 'uk' : locale;
  }, [locale]);

  const dict = DICTS[locale] || DICTS.en;

  const t = useCallback(
    (key) => {
      const v = getByPath(dict, key);
      if (v !== undefined) return v;
      const fb = getByPath(DICTS.en, key);
      if (fb !== undefined) return fb;
      return key;
    },
    [dict],
  );

  const value = useMemo(() => ({ locale, setLocale, t, dict }), [locale, setLocale, t, dict]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
