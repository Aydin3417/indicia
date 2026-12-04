// W29-M: translate for the paywall, privacy and account screens: src/purchases/strings.ts first, then the shell.
import { useCallback } from 'react';
import { useI18n, type Translate, type Vars } from '../i18n';
import { useShellT } from '../i18n/shell';
import { purchaseText } from './strings';

export function usePurchaseT(): Translate {
  const locale = useI18n((s) => s.locale);
  const shell = useShellT();
  return useCallback((key: string, vars?: Vars) => purchaseText(locale, key, vars) ?? shell(key, vars), [locale, shell]);
}
