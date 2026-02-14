/**
 * Progress Overview component.
 * Shows total workload completion progress and a summary of overall status.
 */
export default function ProgressOverview({ assignments, plan }) {
    if (assignments.length === 0) return null;

    const totalHours = assignments.reduce((sum, a) => sum + a.estimatedHours, 0);
    const totalAssignments = assignments.length;

    // Count by risk level
    const riskCounts = assignments.reduce(
        (acc, a) => {
            acc[a.riskLevel] = (acc[a.riskLevel] || 0) + 1;
            return acc;
        },
        { high: 0, medium: 0, low: 0 }
    );

    // Calculate plan coverage (how many hours are scheduled)
    const scheduledHours = plan
        ? plan.reduce((sum, day) => sum + day.totalHours, 0)
        : 0;
    const coveragePercent = Math.min(
        Math.round((scheduledHours / totalHours) * 100),
        100
    );

    return (
        <div className="glass-card p-6 md:p-8 animate-fade-in-up" id="progress-overview">
            {/* Section header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-brand-500)]/15 text-[var(--color-brand-400)]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                </div>
                <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">Progress Overview</h2>
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="rounded-xl p-3 bg-[var(--color-surface-elevated)] text-center">
                    <div className="text-xl font-bold text-[var(--color-text-primary)]">{totalAssignments}</div>
                    <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Assignments</div>
                </div>
                <div className="rounded-xl p-3 bg-[var(--color-surface-elevated)] text-center">
                    <div className="text-xl font-bold text-[var(--color-text-primary)]">{totalHours}h</div>
                    <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Total Work</div>
                </div>
                <div className="rounded-xl p-3 text-center"
                    style={{
                        background: `color-mix(in oklch, var(--color-risk-high), transparent 90%)`,
                    }}>
                    <div className="text-xl font-bold text-[var(--color-risk-high)]">{riskCounts.high}</div>
                    <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">High Risk</div>
                </div>
                <div className="rounded-xl p-3 text-center"
                    style={{
                        background: `color-mix(in oklch, var(--color-risk-low), transparent 90%)`,
                    }}>
                    <div className="text-xl font-bold text-[var(--color-risk-low)]">{riskCounts.low}</div>
                    <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Safe</div>
                </div>
            </div>

            {/* Workload completion progress */}
            <div>
                <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)] mb-2">
                    <span>Plan Coverage</span>
                    <span className="font-mono text-[var(--color-brand-400)]">{coveragePercent}%</span>
                </div>
                <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: `${coveragePercent}%` }} />
                </div>
                <p className="mt-2 text-[10px] text-[var(--color-text-muted)]">
                    {scheduledHours}h of {totalHours}h scheduled in your survival plan
                </p>
            </div>
        </div>
    );
}
