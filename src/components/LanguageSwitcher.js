import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <div style={{ margin: '1rem', textAlign: 'right' }}>
      <button onClick={() => i18n.changeLanguage('en')}>English</button>
      <button onClick={() => i18n.changeLanguage('mr')} style={{ marginLeft: '8px' }}>मराठी</button>
    </div>
  );
};

export default LanguageSwitcher;