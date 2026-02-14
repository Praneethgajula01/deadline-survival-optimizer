/**
 * ===== LOCAL STORAGE PERSISTENCE =====
 * Handles saving and loading data from browser localStorage.
 * Provides automatic data persistence across page refreshes.
 */

const STORAGE_KEYS = {
    ASSIGNMENTS: 'dso_assignments',
    STUDY_HOURS: 'dso_study_hours',
};

/**
 * Save assignments to localStorage.
 * @param {Array} assignments - Array of assignment objects
 */
export function saveAssignments(assignments) {
    try {
        localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(assignments));
    } catch (error) {
        console.error('Failed to save assignments:', error);
    }
}

/**
 * Load assignments from localStorage.
 * @returns {Array} Array of assignment objects, or empty array if none
 */
export function loadAssignments() {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load assignments:', error);
        return [];
    }
}

/**
 * Save available study hours per day to localStorage.
 * @param {number} hours - Available study hours per day
 */
export function saveStudyHours(hours) {
    try {
        localStorage.setItem(STORAGE_KEYS.STUDY_HOURS, JSON.stringify(hours));
    } catch (error) {
        console.error('Failed to save study hours:', error);
    }
}

/**
 * Load study hours from localStorage.
 * @returns {number} Study hours per day, default 4
 */
export function loadStudyHours() {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.STUDY_HOURS);
        return data ? JSON.parse(data) : 4;
    } catch (error) {
        console.error('Failed to load study hours:', error);
        return 4;
    }
}
