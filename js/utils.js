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

/**
 * Show a failed Supabase write to the admin instead of failing silently.
 * Returns true if there was an error, so callers can `if (reportError(...)) return;`
 */
export function reportError(error, action = 'save changes') {
    if (!error) return false;
    console.error(`Could not ${action}:`, error);
    alert(`Could not ${action}: ${error.message || 'unknown error'}`);
    return true;
}
