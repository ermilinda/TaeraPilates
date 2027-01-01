import { useEffect, useState } from 'react';

export const LANGUAGES = ['de', 'en'];
const STORAGE_KEY = 'taera-language';

/** What the visitor picked last time, else English on devices set to English, else German. */
function startLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch { /* storage is blocked: go by the device */ }
  const device = navigator.languages?.[0] ?? navigator.language ?? '';
  return /^en\b/i.test(device) ? 'en' : 'de';
}

/** The page language and a function to change it. A change is remembered for the next visit. */
export default function useLanguage() {
  const [language, setLanguage] = useState(startLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const chooseLanguage = (next) => {
    setLanguage(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch { /* storage is blocked: the choice lasts for this visit */ }
  };

  return [language, chooseLanguage];
}
