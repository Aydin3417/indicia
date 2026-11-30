// Share the daily result: the platform share sheet on iOS / Android; on the web the Web Share API when the browser
// has it, else the clipboard. The text comes from the server, already spoiler-free and in the right language.
import { Platform, Share } from 'react-native';

export type ShareOutcome = 'shared' | 'copied' | 'failed';

export async function shareResult(text: string): Promise<ShareOutcome> {
  if (Platform.OS === 'web') {
    const nav = typeof navigator !== 'undefined' ? navigator : undefined;
    try {
      if (nav && typeof nav.share === 'function') {
        await nav.share({ text });
        return 'shared';
      }
    } catch (e) {
      // the player closed the sheet: not a failure worth a toast; anything else falls through to the clipboard
      if ((e as { name?: string })?.name === 'AbortError') return 'shared';
    }
    try {
      await nav?.clipboard?.writeText(text);
      return nav?.clipboard ? 'copied' : 'failed';
    } catch {
      return 'failed';
    }
  }
  try {
    await Share.share({ message: text });
    return 'shared';
  } catch {
    return 'failed';
  }
}

/** "07:42" until the next case (hours:minutes, rounded up to the minute). */
export function hhmm(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 60_000));
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
