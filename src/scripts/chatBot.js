/**
 * Simulated chat — pattern-matched replies. Replace with streaming API.
 * @param {string} userMessage
 * @param {string} lang
 */
export function getSimulatedReply(userMessage, lang = 'en') {
  const m = (userMessage || '').toLowerCase();
  const isPl = lang === 'pl';
  const isUa = lang === 'ua';

  const R = (en, pl, ua) => (isPl ? pl : isUa ? ua : en);

  if (/hello|hi\b|cześć|czesc|привіт|вітаю|hey/i.test(m)) {
    return R(
      'Hello — tell me your skin goals or sensitivity triggers.',
      'Cześć — opisz cele skóry lub czynniki podrażniające.',
      'Привіт — розкажіть про цілі або тригери чутливості.'
    );
  }

  if (/spf|sun|sunscreen|за\s?сонц/i.test(m)) {
    return R(
      'Use SPF 30+ daily (50+ outdoors). Reapply every 2 hours when exposed.',
      'SPF 30+ codziennie (50+ na dworze). Ponawiaj co 2 godziny przy ekspozycji.',
      'SPF 30+ щодня (50+ на вулиці). Оновлюйте кожні 2 години на сонці.'
    );
  }

  if (/retin|vitamin\s*a|retinoid|tre/i.test(m)) {
    return R(
      'Introduce retinoids slowly: 1×/week PM, buffer with moisturizer. Always SPF AM.',
      'Retinoidy powoli: 1×/tydz. wieczorem, nałóż krem jako buffer. Zawsze SPF rano.',
      'Ретиноїди повільно: 1×/тиж. ввечері, під крем-буфер. Завжди SPF вранці.'
    );
  }

  if (/niacinamide|vitamin\s*b3/i.test(m)) {
    return R(
      'Niacinamide pairs well with most actives — great for pores and barrier tone.',
      'Niacynamid pasuje do większości aktywów — świetny na pory i barierę.',
      'Ніацинамід добре поєднується з активами — для порів і бар’єра.'
    );
  }

  if (/dry|dryness|such|сух/i.test(m)) {
    return R(
      'Prioritize ceramides + hyaluronic layering; skip harsh sulfates.',
      'Priorytet: ceramidy + warstwowanie HA; unikaj ostrych sulfatów.',
      'Пріоритет: кераміди + шари HA; без агресивних сульфатів.'
    );
  }

  if (/acne|pimple|akne|trądzik/i.test(m)) {
    return R(
      'Consider salicylic PM, benzoyl spot treatment, and non-occlusive SPF.',
      'Zastanów się nad kwasem salicylowym wieczorem, benzoylem punktowo i SPF.',
      'Розгляньте саліциловий PM, бензоїл точково та SPF без оклюзії.'
    );
  }

  return R(
    'I can help compare routines, decode ingredients, or tune SPF strategy — what matters most?',
    'Pomogę porównać rutyny, rozłożyć INCI lub dostroić SPF — co jest najważniejsze?',
    'Допоможу порівняти рутини, розібрати INCI чи налаштувати SPF — що для вас головне?'
  );
}
