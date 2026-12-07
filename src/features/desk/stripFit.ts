// W33-QA (RC2): what the desk strip's clock gives up when the time left does not fit beside the chips. RC1-05 let the
// small clock face go first; on a 360 pt Android phone at 1.35x text that was not enough beside "★ 13:07" and
// "1 ready" (the time left showed as a cut "2"). Second step: the lab chip says only the count ("1"), the way the
// collapsed strip already does. Each step comes back only once there is room for it again (no flicker).

export interface StripFit {
  /** the small clock face is hidden */
  faceOff: boolean;
  /** the lab chip shows the bare count of results ready */
  labShort: boolean;
}

export function stripFit(now: StripFit, m: {
  /** the width the time left has */
  room: number;
  /** the width the time left needs */
  need: number;
  /** what hiding the face gives back */
  face: number;
  /** what shortening the lab chip gives back (0 = not measured yet) */
  labDrop: number;
  /** the lab chip has a "N ready" label it can shorten */
  canShort: boolean;
}): StripFit {
  const { room, need, face, labDrop, canShort } = m;
  if (!room || !need) return now;
  if (room < need) {
    if (!now.faceOff) return { ...now, faceOff: true };
    if (!now.labShort && canShort) return { ...now, labShort: true };
    return now;
  }
  // there is room: give back the last thing taken first, only when it would still fit afterwards
  if (now.labShort) {
    if (!canShort) return { ...now, labShort: false };
    return labDrop > 0 && room - labDrop >= need ? { ...now, labShort: false } : now;
  }
  if (now.faceOff && room - face >= need) return { ...now, faceOff: false };
  return now;
}
