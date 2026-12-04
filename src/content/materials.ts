import type { Text } from "./categories";

/**
 * Materials and finishes, shown as a hairline list on the How-we-work page.
 * Mobileri Beshiri names no materials, finishes or fittings in its posts, signs or bio, so the
 * list is empty and the section does not appear. TODO(client): add only what the store names.
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
