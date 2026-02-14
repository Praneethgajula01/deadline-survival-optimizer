/**
 * Study Hours Input + Workload distribution bar chart.
 * User sets available hours/day. Chart shows per-assignment workload.
 */
export default function StudyHoursInput({ studyHours, onChange, assignments }) {
    // Calculate max hours for chart scaling
    const maxHours = assignments.length > 0
        ? Math.max(...assignments.map((a) => a.estimatedHours))
        : 1;

    const riskColors = {
        high: 'var(--color-risk-high)',
        medium: 'var(--color-risk-medium)',
        low: 'var(--color-risk-low)',
    };

    return (
        <div className="glass-card p-6 md:p-8 animate-fade-in-up" id="study-hours-input">
            {/* Section header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-brand-500)]/15 text-[var(--color-brand-400)]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">Study Availability</h2>
            </div>

            {/* Hours input */}
            <div className="mb-6">
                <label htmlFor="study-hours" className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 uppercase tracking-wider">
                    Available Study Hours Per Day
                </label>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        id="study-hours"
                        value={studyHours}
                        onChange={(e) => onChange(parseFloat(e.target.value))}
                        min="1"
                        max="16"
                        step="0.5"
                        className="flex-1"
                    />
                    <div className="flex items-center gap-1 bg-[var(--color-surface-elevated)] px-3 py-1.5 rounded-lg min-w-[80px] justify-center">
                        <span className="text-lg font-bold text-[var(--color-brand-400)]">{studyHours}</span>
                        <span className="text-xs text-[var(--color-text-muted)]">hrs</span>
                    </div>
                </div>
            </div>

            {/* Workload distribution bar chart */}
            {assignments.length > 0 && (
                <div>
                    <h3 className="text-xs font-medium text-[var(--color-text-secondary)] mb-3 uppercase tracking-wider">
                        Workload Distribution
                    </h3>
                    <div className="flex items-end gap-2 h-[140px] p-3 bg-[var(--color-surface-elevated)]/30 rounded-xl border border-[var(--color-surface-border)]/30">
                        {assignments.map((assignment) => {
                            const heightPercent = (assignment.estimatedHours / maxHours) * 100;
                            const color = riskColors[assignment.riskLevel] || 'var(--color-brand-400)';

                            return (
                                <div
                                    key={assignment.id}
                                    className="flex-1 flex flex-col items-center justify-end h-full group relative"
                                >
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                                        <div className="bg-[var(--color-surface-card)] border border-[var(--color-surface-border)] rounded-lg p-2 shadow-xl text-center whitespace-nowrap">
                                            <div className="text-[10px] font-medium text-[var(--color-text-primary)]">
                                                {assignment.subject}
                                            </div>
                                            <div className="text-[10px] text-[var(--color-text-muted)]">
                                                {assignment.estimatedHours}h
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bar */}
                                    <div
                                        className="chart-bar w-full max-w-[40px] transition-all duration-500"
                                        style={{
                                            height: `${heightPercent}%`,
                                            background: `linear-gradient(to top, ${color}, color-mix(in oklch, ${color}, transparent 40%))`,
                                        }}
                                    />

                                    {/* Label */}
                                    <div className="mt-1.5 text-[9px] text-[var(--color-text-muted)] truncate max-w-full text-center">
                                        {assignment.subject.substring(0, 6)}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
