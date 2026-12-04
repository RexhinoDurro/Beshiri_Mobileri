/**
 * The moving strip under the home opening: brands or materials the store works with.
 * Mobileri Beshiri names none (the "Italian mattresses" on its sign carry no brand), so the strip
 * is empty and off (config.sections.marquee = false).
 */
import type { Text } from "./categories";

export const marquee: { name: string; note: Text | null; logo: string | null }[] = [];
