/**
 * Developer: SkyTech Developers Group
 * Website: https://ambhutan.com
 */

import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { resources } from './translations.js';

export const SUPPORTED_LANGUAGES = ['en', 'dz'];
export const LANGUAGE_STORAGE_KEY = 'interface_language';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES,
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
    },
  });

function normalizeLanguage(language) {
  return language?.startsWith('dz') ? 'dz' : 'en';
}

function syncDocumentLanguage(language) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalizeLanguage(language);
  }
}

syncDocumentLanguage(i18n.resolvedLanguage || i18n.language);
i18n.on('languageChanged', syncDocumentLanguage);

export function getLanguage() {
  return normalizeLanguage(i18n.resolvedLanguage || i18n.language);
}

export async function setLanguage(language) {
  if (!SUPPORTED_LANGUAGES.includes(language)) {
    throw new TypeError(`Unsupported language: ${language}`);
  }

  await i18n.changeLanguage(language);
  return getLanguage();
}

export async function toggleLanguage() {
  return setLanguage(getLanguage() === 'en' ? 'dz' : 'en');
}

export default i18n;
