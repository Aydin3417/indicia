// W29-T: Android's hardware back (and the back gesture) closes what is open on top of a screen first: a document
// reader, a close-up, a detail sheet, a pending cost card. Only when nothing is open does back reach the navigator.
// iOS and the web have no hardware back, so these are no-ops there.
//
// Handlers registered later run first (BackHandler is a stack), so a sheet opened over a reader closes before it.
import { useEffect, useRef } from 'react';
import { BackHandler, Platform } from 'react-native';
import { router, useIsFocused } from 'expo-router';

function useFocusedSafe(): boolean {
  // outside a navigator (a modal sheet, a test) the screen counts as in front
  try { return useIsFocused(); } catch { return true; }
}

/**
 * While `open` (and the screen is the one in front: a desk tab behind another keeps its state mounted), the hardware
 * back calls `onClose` instead of leaving the screen.
 */
export function useBackClose(open: boolean, onClose: () => void) {
  const cb = useRef(onClose);
  cb.current = onClose;
  const focused = useFocusedSafe();
  useEffect(() => {
    if (!open || !focused || Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { cb.current(); return true; });
    return () => sub.remove();
  }, [open, focused]);
}

/**
 * At the bottom of the stack (an investigation opened from a notification, a link or a cold start) back used to close
 * the app mid-case. Here it goes to headquarters instead; with something under it, the navigator's own back runs.
 * `enabled` lets a screen turn it off while it shows its own overlay (its useBackClose handles that one).
 */
export function useBackToHq(enabled = true) {
  useEffect(() => {
    if (!enabled || Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (router.canGoBack()) return false;
      router.replace('/hq');
      return true;
    });
    return () => sub.remove();
  }, [enabled]);
}
