/*
 * Business Rule | Table: incident | When: before | Insert, Update | Order: 100 | Filter: State changes to Resolved
 */
(function executeRule(current, previous) {
    var notes = String(current.close_notes || '').trim();
    if (current.close_code.nil() || notes.length < 20) {
        gs.addErrorMessage('Resolution code and resolution notes (at least 20 characters) are required.');
        current.setAbortAction(true);
    }
})(current, previous);
