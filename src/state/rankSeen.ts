// W18-J / W23: the last rank this device showed the player. The verdict's rank bar stamps PROMOTED when the profile
// comes back a rank higher than this. It used to be written only by the verdict, so on a fresh install the first
// promotion (the one most players get, on their first case) found nothing to compare with and passed in silence.
// HQ now notes the rank it shows when nothing is noted yet.
import AsyncStorage from '@react-native-async-storage/async-storage';

export const RANK_SEEN = 'indicia.rankSeen.v1';

/** Note the rank HQ is showing, unless a rank is already noted (the verdict moves it on). */
export async function noteRankShown(rankIndex: number): Promise<void> {
  try {
    if ((await AsyncStorage.getItem(RANK_SEEN)) == null) await AsyncStorage.setItem(RANK_SEEN, String(rankIndex));
  } catch { /* storage is a nicety here */ }
}
