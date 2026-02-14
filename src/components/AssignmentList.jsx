import { formatDate, getDaysLeft } from '../utils/calculations';

/**
 * Displays the list of all added assignments with priority rankings,
 * risk badges, countdown displays, and delete functionality.
 */
export default function AssignmentList({ assignments, onDelete }) {
    if (assignments.length === 0) {
        return (
            <div className="glass-card p-8 text-center animate-fade-in-up" id="assignment-list-empty">
                <div className="text-4xl mb-3">📋</div>
                <p className="text-[var(--color-text-secondary)] text-sm">
                    No assignments yet. Add your first assignment to get started.
                </p>
            </div>
        );
    }

    const riskConfig = {
        high: {
            badge: '🔴 High Risk',
            bg: 'bg-[var(--color-risk-high-bg)]',
            text: 'text-[var(--color-risk-high)]',
            border: 'border-[var(--color-risk-high)]/30',
            accent: 'var(--color-risk-high)',
        },
        medium: {
            badge: '🟡 Medium',
            bg: 'bg-[var(--color-risk-medium-bg)]',
            text: 'text-[var(--color-risk-medium)]',
            border: 'border-[var(--color-risk-medium)]/30',
            accent: 'var(--color-risk-medium)',
        },
        low: {
            badge: '🟢 Safe',
            bg: 'bg-[var(--color-risk-low-bg)]',
            text: 'text-[var(--color-risk-low)]',
            border: 'border-[var(--color-risk-low)]/30',
            accent: 'var(--color-risk-low)',
        },
    };

    return (
        <div className="glass-card p-6 md:p-8 animate-fade-in-up" id="assignment-list">
            {/* Section header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-brand-500)]/15 text-[var(--color-brand-400)]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                    <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                        Priority Rankings
                    </h2>
                </div>
                <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-surface-elevated)] px-3 py-1 rounded-full">
                    {assignments.length} assignment{assignments.length !== 1 ? 's' : ''}
                </span>
            </div>

            {/* Assignment cards */}
            <div className="space-y-3">
                {assignments.map((assignment, index) => {
                    const config = riskConfig[assignment.riskLevel];
                    const daysLeftRaw = getDaysLeft(assignment.deadline);
                    const daysLeft = Math.ceil(daysLeftRaw);
                    const isOverdue = daysLeft < 0;
                    const isDueToday = daysLeft === 0;

                    return (
                        <div
                            key={assignment.id}
                            className={`relative rounded-xl p-4 border-2 border-black bg-black transition-all duration-300 hover:scale-[1.01] hover:shadow-[4px_4px_0px_0px_rgba(255,208,38,1)] animate-slide-in stagger-${Math.min(index + 1, 5)}`}
                            id={`assignment-${assignment.id}`}
                        >
                            {/* Priority rank badge */}
                            <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black text-black border-2 border-black z-10"
                                style={{ background: config.accent }}>
                                {index + 1}
                            </div>

                            <div className="flex items-start justify-between gap-3 ml-2">
                                <div className="flex-1 min-w-0">
                                    {/* Subject & Title */}
                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                        <h3 className="font-bold text-white text-lg truncate uppercase tracking-wide">
                                            {assignment.subject}
                                        </h3>
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-black border border-black uppercase`}
                                            style={{ backgroundColor: config.accent, color: 'black' }}>
                                            {config.badge}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-400 font-medium truncate mb-3">
                                        {assignment.title}
                                    </p>

                                    {/* Meta info */}
                                    <div className="flex items-center gap-1 text-xsfont-bold text-gray-300">
                                        <span className="inline-flex items-center gap-1">
                                            📅 {formatDate(assignment.deadline)}
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            ⏱️ {assignment.estimatedHours}h
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            📊 Diff: {assignment.difficulty}/5
                                        </span>
                                    </div>
                                </div>

                                {/* Right side: Countdown + Delete */}
                                <div className="flex flex-col items-end gap-2 shrink-0">
                                    {/* Countdown */}
                                    <div className={`text-right ${isOverdue || isDueToday ? 'rounded-lg px-2 py-1 bg-white/10' : ''}`}>
                                        <div className={`text-2xl font-black ${isOverdue ? 'text-red-500' : isDueToday ? 'text-[#FFD026]' : 'text-white'}`}>
                                            {isOverdue ? 'OVERDUE' : isDueToday ? 'TODAY' : `${daysLeft}d`}
                                        </div>
                                        <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                                            {isOverdue || isDueToday ? 'DEADLINE' : 'REMAINING'}
                                        </div>
                                    </div>

                                    {/* Delete button */}
                                    <button
                                        onClick={() => onDelete(assignment.id)}
                                        className="p-2 rounded text-gray-500 hover:text-red-500 hover:bg-white/10 transition-all duration-200 cursor-pointer"
                                        id={`delete-${assignment.id}`}
                                        title="Delete assignment"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Priority score bar */}
                            <div className="mt-4 ml-2">
                                <div className="flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">
                                    <span>Priority Score</span>
                                    <span className="font-mono text-[#FFD026]">{assignment.priorityScore.toFixed(2)}</span>
                                </div>
                                <div className="h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                                    <div
                                        className="h-full rounded-full transition-all duration-700"
                                        style={{
                                            width: `${Math.min(assignment.priorityScore * 20, 100)}%`,
                                            background: config.accent,
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
