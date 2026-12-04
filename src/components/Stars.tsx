import { Studs } from './paper';
import { useT } from '../i18n';

/**
 * Three-star rating (Truth · Proof · Clock). W27-A: on the shell the stars are brass studs pressed into the file, and a
 * star not yet earned is the punched hole waiting for its stud (not a vector ★).
 */
export function Stars({ count, size = 14, max = 3 }: { count: number; size?: number; max?: number }) {
  const t = useT();
  return <Studs count={count} max={max} size={size} label={t('common.stars', { n: count, max })} />;
}
