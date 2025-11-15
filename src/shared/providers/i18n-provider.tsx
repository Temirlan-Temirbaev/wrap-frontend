"use client";

import { createContext, useContext, useState, useEffect, Suspense } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import i18next from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import enCommon from '../../locales/en/common.json';
import ruCommon from '../../locales/ru/common.json';

i18next
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon,
      },
      ru: {
        common: ruCommon,
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    ns: ['common'],
    defaultNS: 'common',
  });

type I18nContextType = {
  language: string;
  changeLanguage: (lang: string) => void;
};

const I18nContext = createContext<I18nContextType>({
  language: 'en',
  changeLanguage: () => {},
});

export const useI18n = () => useContext(I18nContext);

export const I18nProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState('en');
  const router = useRouter();
  const pathname = usePathname();
  const { i18n } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);
    i18n.changeLanguage(savedLanguage);
  }, [i18n]);

  const changeLanguage = (lang: string) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return (
    <I18nContext.Provider value={{ language, changeLanguage }}>
      <Suspense>{children}</Suspense>
    </I18nContext.Provider>
  );
}; 