/**
 * ===== PRIORITY CALCULATION ENGINE =====
 * Core logic for the Deadline Survival Optimizer.
 * Implements the priority scoring formula and overload detection.
 */

/**
 * Calculate the number of days remaining until a deadline.
 * @param {string} deadline - ISO date string
 * @returns {number} Days remaining
 */
export function getDaysLeft(deadline) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    const diffMs = deadlineDate - now;
    return diffMs / (1000 * 60 * 60 * 24);
}

/**
 * Calculate priority score for a single assignment.
 * Formula: priority_score = urgency * (difficulty_weight + workload_weight)
 *   where urgency = 1 / days_left
 *         difficulty_weight = difficulty * 2
 *         workload_weight = estimated_hours
 * @param {Object} assignment - Assignment object
 * @returns {number} Priority score (higher = more urgent)
 */
export function calculatePriorityScore(assignment) {
    // Clamp days to minimum 0.1 for calculation to avoid Infinity or negative priority
    const daysLeft = Math.max(getDaysLeft(assignment.deadline), 0.1);
    const urgency = 1 / daysLeft;
    const difficultyWeight = assignment.difficulty * 2;
    const workloadWeight = assignment.estimatedHours;
    return urgency * (difficultyWeight + workloadWeight);
}

/**
 * Sort assignments by priority score (highest first) and assign risk levels.
 * @param {Array} assignments - Array of assignment objects
 * @returns {Array} Sorted assignments with priority scores and risk levels
 */
export function rankAssignments(assignments) {
    const scored = assignments.map((a) => ({
        ...a,
        priorityScore: calculatePriorityScore(a),
        daysLeft: getDaysLeft(a.deadline),
    }));

    scored.sort((a, b) => b.priorityScore - a.priorityScore);

    // Assign risk levels based on position in sorted list
    return scored.map((a, index, arr) => {
        // Immediate high risk for overdue or due soon
        if (a.daysLeft <= 1) return { ...a, riskLevel: 'high' };

        const ratio = arr.length > 1 ? index / (arr.length - 1) : 0;
        let riskLevel;
        if (ratio < 0.33 || a.daysLeft <= 3) {
            riskLevel = 'high';
        } else if (ratio < 0.66 || a.daysLeft <= 6) {
            riskLevel = 'medium';
        } else {
            riskLevel = 'low';
        }
        return { ...a, riskLevel };
    });
}

/**
 * ===== OVERLOAD DETECTION ENGINE =====
 * Analyzes whether the student can realistically complete all assignments.
 */

/**
 * Detect if the student is at risk of overload.
 * @param {Array} assignments - Array of assignment objects
 * @param {number} availableHoursPerDay - Hours available for studying per day
 * @returns {Object} Overload analysis result
 */
export function detectOverload(assignments, availableHoursPerDay) {
    if (assignments.length === 0) {
        return {
            isOverloaded: false,
            totalHoursNeeded: 0,
            daysUntilLastDeadline: 0,
            requiredHoursPerDay: 0,
            availableHoursPerDay,
            riskPercentage: 0,
            message: 'No assignments added yet.',
        };
    }

    const totalHoursNeeded = assignments.reduce(
        (sum, a) => sum + a.estimatedHours,
        0
    );

    // Find the latest deadline
    const latestDeadline = assignments.reduce((latest, a) => {
        const d = new Date(a.deadline);
        return d > latest ? d : latest;
    }, new Date(assignments[0].deadline));

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    latestDeadline.setHours(0, 0, 0, 0);
    const daysUntilLastDeadline = Math.max(
        (latestDeadline - now) / (1000 * 60 * 60 * 24),
        0.1
    );

    const requiredHoursPerDay = totalHoursNeeded / daysUntilLastDeadline;
    const isOverloaded = requiredHoursPerDay > availableHoursPerDay;

    // Calculate risk percentage (0-100)
    const riskPercentage = Math.min(
        Math.round((requiredHoursPerDay / availableHoursPerDay) * 100),
        200
    );

    return {
        isOverloaded,
        totalHoursNeeded,
        daysUntilLastDeadline: Math.ceil(daysUntilLastDeadline),
        requiredHoursPerDay: Math.round(requiredHoursPerDay * 10) / 10,
        availableHoursPerDay,
        riskPercentage,
        message: isOverloaded
            ? `🚨 You need ${requiredHoursPerDay.toFixed(1)} hours/day but only have ${availableHoursPerDay} hours available.`
            : `✅ You are on track. ${requiredHoursPerDay.toFixed(1)} hours/day needed, ${availableHoursPerDay} available.`,
    };
}

/**
 * ===== SURVIVAL PLAN GENERATOR =====
 * Creates a day-by-day study schedule based on priority rankings.
 */

/**
 * Generate a daily study survival plan.
 * Assigns highest priority tasks first, distributing work across available days.
 * @param {Array} assignments - Ranked assignments (should be pre-sorted by priority)
 * @param {number} availableHoursPerDay - Hours available per day
 * @returns {Array} Array of day plans, each with tasks and hours
 */
export function generateSurvivalPlan(assignments, availableHoursPerDay) {
    if (assignments.length === 0 || availableHoursPerDay <= 0) return [];

    // Rank assignments by priority
    const ranked = rankAssignments(assignments);

    // Create a work queue with remaining hours for each assignment
    const workQueue = ranked.map((a) => ({
        ...a,
        remainingHours: a.estimatedHours,
    }));

    // Find latest deadline to know plan duration
    const latestDeadline = assignments.reduce((latest, a) => {
        const d = new Date(a.deadline);
        return d > latest ? d : latest;
    }, new Date(assignments[0].deadline));

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    latestDeadline.setHours(0, 0, 0, 0);
    // Add 1 to include the deadline day itself
    const totalDays = Math.max(
        Math.ceil((latestDeadline - now) / (1000 * 60 * 60 * 24)) + 1,
        1
    );

    const plan = [];

    for (let day = 0; day < totalDays; day++) {
        const currentDate = new Date(now);
        currentDate.setDate(currentDate.getDate() + day);

        let hoursRemaining = availableHoursPerDay;
        const dayTasks = [];

        // Assign tasks for this day, prioritizing highest priority first
        for (const task of workQueue) {
            if (hoursRemaining <= 0) break;
            if (task.remainingHours <= 0) continue;

            // Check if this task's deadline has passed (strictly greater)
            // Allow working on the day of the deadline
            const taskDeadline = new Date(task.deadline);
            taskDeadline.setHours(0, 0, 0, 0);
            if (currentDate > taskDeadline) continue;

            const hoursToAssign = Math.min(task.remainingHours, hoursRemaining);
            if (hoursToAssign > 0) {
                dayTasks.push({
                    id: task.id,
                    subject: task.subject,
                    title: task.title,
                    hours: Math.round(hoursToAssign * 10) / 10,
                    riskLevel: task.riskLevel,
                });
                task.remainingHours -= hoursToAssign;
                hoursRemaining -= hoursToAssign;
            }
        }

        if (dayTasks.length > 0) {
            plan.push({
                day: day + 1,
                date: currentDate.toISOString().split('T')[0],
                dayName: currentDate.toLocaleDateString('en-US', { weekday: 'short' }),
                tasks: dayTasks,
                totalHours: dayTasks.reduce((sum, t) => sum + t.hours, 0),
            });
        }
    }

    return plan;
}

/**
 * Format a date string to a user-friendly format.
 * @param {string} dateStr - ISO date string
 * @returns {string} Formatted date string
 */
export function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
    });
}

/**
 * Generate a unique ID for assignments.
 * @returns {string} Unique identifier
 */
export function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
}
