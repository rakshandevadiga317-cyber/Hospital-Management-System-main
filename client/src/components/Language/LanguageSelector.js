import React from 'react';
import { useLanguage } from '../../Context/LanguageContext';
import styles from './LanguageSelector.module.css';

export default function LanguageSelector({ variant = 'pills', showLabel = false }) {
  const { language, setLanguage, t } = useLanguage();

  const languages = [
    { code: 'en', label: 'English', short: 'EN', native: 'English' },
    { code: 'kn', label: 'ಕನ್ನಡ', short: 'ಕನ್ನಡ', native: 'ಕನ್ನಡ (Kannada)' },
    { code: 'hi', label: 'हिन्दी', short: 'हिन्दी', native: 'हिन्दी (Hindi)' },
  ];

  if (variant === 'compact') {
    return (
      <div className={styles.compactContainer}>
        <i className="fa-solid fa-language text-emerald-600 me-1.5" style={{ color: '#0d9488' }}></i>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className={styles.compactSelect}
          aria-label="Select portal language"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.native}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className={styles.selectorWrapper}>
      {showLabel && (
        <span className={styles.langLabel}>
          <i className="fa-solid fa-language me-1"></i>
          {t('language')}:
        </span>
      )}
      <div className={styles.pillGroup}>
        {languages.map((lang) => {
          const isActive = language === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={`${styles.pillBtn} ${isActive ? styles.pillBtnActive : ''}`}
              title={lang.native}
            >
              <span className={styles.pillText}>{lang.label}</span>
              {isActive && <span className={styles.activeDot}></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
