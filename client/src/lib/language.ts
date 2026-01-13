import { create } from 'zustand';

type Language = 'en' | 'gu';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (en: string, gu: string) => string;
}

export const useLanguage = create<LanguageState>((set, get) => ({
  language: 'en',
  setLanguage: (lang: Language) => set({ language: lang }),
  t: (en: string, gu: string) => (get().language === 'gu' ? gu : en),
}));
