import { formatDate } from '../utils/calculations';

/**
 * Survival Plan - displays the day-by-day study schedule.
 * Shows daily task allocations sorted by priority.
 */
export default function SurvivalPlan({ plan }) {
    if (!plan || plan.length === 0) {
        return null;
    }

    const riskColors = {
        high: 'var(--color-risk-high)',
        medium: 'var(--color-risk-medium)',
        low: 'var(--color-risk-low)',
    };

    return (
        <div className="glass-card p-6 md:p-8 animate-fade-in-up" id="survival-plan">
            {/* Section header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-brand-500)]/15 text-[var(--color-brand-400)]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
                <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">Survival Plan</h2>
            </div>

            {/* Day timeline */}
            <div className="relative">
                {/* Vertical timeline line */}
                <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-brand-400)] via-[var(--color-surface-border)] to-transparent" />

                <div className="space-y-4">
                    {plan.map((day, dayIndex) => (
                        <div
                            key={day.day}
                            className={`relative pl-12 animate-slide-in stagger-${Math.min(dayIndex + 1, 5)}`}
                            id={`plan-day-${day.day}`}
                        >
                            {/* Timeline dot */}
                            <div
                                className="absolute left-[12px] top-2 w-[16px] h-[16px] rounded-full border-[3px] border-[var(--color-surface-base)]"
                                style={{ background: dayIndex === 0 ? 'var(--color-brand-400)' : 'var(--color-surface-border)' }}
                            />

                            {/* Day card */}
                            <div className="rounded-xl p-4 bg-[var(--color-surface-card)] border border-[var(--color-surface-border)]/50 hover:border-[var(--color-brand-500)]/30 transition-colors duration-200">
                                {/* Day header */}
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-[var(--color-brand-400)] bg-[var(--color-brand-500)]/10 px-2 py-0.5 rounded-md">
                                            Day {day.day}
                                        </span>
                                        <span className="text-xs text-[var(--color-text-secondary)]">
                                            {day.dayName}, {formatDate(day.date)}
                                        </span>
                                    </div>
                                    <span className="text-xs text-[var(--color-text-muted)] font-mono">
                                        {day.totalHours}h total
                                    </span>
                                </div>

                                {/* Tasks for this day */}
                                <div className="space-y-2">
                                    {day.tasks.map((task, taskIndex) => (
                                        <div
                                            key={`${task.id}-${taskIndex}`}
                                            className="flex items-center gap-3 p-2.5 rounded-lg bg-[var(--color-surface-elevated)]/50"
                                        >
                                            {/* Risk indicator dot */}
                                            <div
                                                className="w-2 h-2 rounded-full shrink-0"
                                                style={{ background: riskColors[task.riskLevel] }}
                                            />
                                            {/* Task info */}
                                            <div className="flex-1 min-w-0">
                                                <span className="text-xs font-medium text-[var(--color-text-primary)] truncate block">
                                                    {task.subject}
                                                </span>
                                                <span className="text-[10px] text-[var(--color-text-muted)] truncate block">
                                                    {task.title}
                                                </span>
                                            </div>
                                            {/* Hours badge */}
                                            <span
                                                className="text-xs font-bold px-2 py-0.5 rounded-md shrink-0"
                                                style={{
                                                    backgroundColor: `color-mix(in oklch, ${riskColors[task.riskLevel]}, transparent 88%)`,
                                                    color: riskColors[task.riskLevel],
                                                }}
                                            >
                                                {task.hours}h
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
