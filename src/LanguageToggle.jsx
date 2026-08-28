/**
 * Developer: SkyTech Developers Group
 * Website: https://ambhutan.com
 */

import { useTranslation } from 'react-i18next';
import { setLanguage } from './i18n.js';
import './language-toggle.css';

const languages = [
  { code: 'en', label: 'EN', accessibleLabel: 'Use English' },
  { code: 'dz', label: 'རྫོང་ཁ', accessibleLabel: 'Use Dzongkha' },
];

export default function LanguageToggle({ className = '' }) {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage?.startsWith('dz') ? 'dz' : 'en';

  return (
    <div
      className={`language-toggle ${className}`.trim()}
      role="group"
      aria-label="Interface language"
    >
      {languages.map(language => (
        <button
          key={language.code}
          type="button"
          className={`language-toggle__button ${currentLanguage === language.code ? 'is-active' : ''}`}
          aria-label={language.accessibleLabel}
          aria-pressed={currentLanguage === language.code}
          onClick={() => setLanguage(language.code)}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
