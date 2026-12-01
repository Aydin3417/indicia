// Font roles on a card → the families the app loads (tokens.font). Shared by the SVG preview and the web canvas.
import { font } from '../../theme/tokens';
import type { FontRole } from './layout';

export const FAMILY: Record<FontRole, string> = {
  serif: font.serif, serifBold: font.serifBold, serifItalic: font.serifItalic,
  sans: font.sans, sansMedium: font.sansMedium, mono: font.mono, monoMedium: font.monoMedium,
};
