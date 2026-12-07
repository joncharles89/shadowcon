/**
 * Escape a value for safe insertion into HTML (text or attribute values).
 * Use this on ANY user- or database-supplied value placed into innerHTML
 * or a template string, e.g. player names, army names, team names.
 */
export function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
