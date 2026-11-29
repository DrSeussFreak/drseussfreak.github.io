// Checkbox selection for lists that support "Delete selected" and "Delete all".

export function createSelection() {
  const picked = new Set();
  return {
    has: (id) => picked.has(id),
    toggle(id) { if (picked.has(id)) picked.delete(id); else picked.add(id); },
    /** Selects every id, or clears the selection. */
    setAll(ids, on) { picked.clear(); if (on) for (const id of ids) picked.add(id); },
    /** Drops ids that are no longer listed, so a deleted item can't stay selected. */
    keepOnly(ids) { const live = new Set(ids); for (const id of [...picked]) if (!live.has(id)) picked.delete(id); },
    ids: () => [...picked],
    get size() { return picked.size; },
  };
}

export const allSelected = (selection, ids) => ids.length > 0 && ids.every((id) => selection.has(id));

export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
