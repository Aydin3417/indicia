// W24: one-shot deep-link params for desk screens (the board's buttons: `/deductions?open=<id>`,
// `/people?focus=<id>`, `/scene/<loc>?zone=<id>`). The param is read once and then cleared, so coming back to the
// screen later shows it as the player left it. `n` changes on every arrival, so the same id can be asked for twice.
import { useEffect, useRef, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';

export interface DeepLink { id: string; n: number }

export function useDeepLink(param: string): DeepLink | undefined {
  const params = useLocalSearchParams<Record<string, string | string[] | undefined>>();
  const raw = params[param];
  const value = Array.isArray(raw) ? raw[0] : raw;
  const [link, setLink] = useState<DeepLink | undefined>(undefined);
  const n = useRef(0);
  useEffect(() => {
    if (!value) return;
    n.current += 1;
    setLink({ id: String(value), n: n.current });
    router.setParams({ [param]: undefined });
  }, [value, param]);
  return link;
}
