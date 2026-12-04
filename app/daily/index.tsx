// Wave 11: the daily cold case (src/features/daily). Free for everyone; reached from the HQ card.
// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../src/components/Crash';
import { DailyScreen } from '../../src/features/daily';

export default function Daily() {
  return <DailyScreen />;
}
