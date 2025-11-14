import { I18n } from 'i18n-js';
import * as Localization from 'expo-localization';

import en from './en.json';
import hi from './hi.json';

const i18n = new I18n({
  en,
  hi,
});

// Set the locale once at the beginning.
// We'll use the setting from context, but default to device locale.
i18n.locale = Localization.locale;
i18n.enableFallback = true;
i18n.defaultLocale = 'en';

export const setLocale = (locale: string) => {
  i18n.locale = locale;
};

export default i18n;