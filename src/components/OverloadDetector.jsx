/**
 * Overload Detection Dashboard.
 * Displays risk analysis, required vs available hours, and risk percentage indicator.
 */
export default function OverloadDetector({ analysis }) {
    if (!analysis || analysis.totalHoursNeeded === 0) {
        return null;
    }

    const { isOverloaded, totalHoursNeeded, daysUntilLastDeadline, requiredHoursPerDay, availableHoursPerDay, riskPercentage } = analysis;

    // Clamp visual risk to 100% for display
    const visualRisk = Math.min(riskPercentage, 100);

    // Determine ring color based on risk
    const getRiskColor = () => {
        if (riskPercentage > 100) return 'var(--color-risk-high)';
        if (riskPercentage > 70) return 'var(--color-risk-medium)';
        return 'var(--color-risk-low)';
    };

    const ringColor = getRiskColor();

    // SVG circle properties for the risk gauge
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (visualRisk / 100) * circumference;

    return (
        <div className={`glass-card p-6 md:p-8 animate-fade-in-up ${isOverloaded ? 'animate-pulse-glow' : ''}`} id="overload-detector">
            {/* Section header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg"
                    style={{ backgroundColor: `color-mix(in oklch, ${ringColor}, transparent 85%)`, color: ringColor }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                </div>
                <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">Overload Detection</h2>
            </div>

            {/* 1. FULL WIDTH STATUS MESSAGE */}
            <div
                className="w-full px-4 py-3 rounded-xl text-sm font-bold border-2 mb-6"
                style={{
                    backgroundColor: `color-mix(in oklch, ${ringColor}, transparent 92%)`,
                    borderColor: ringColor,
                    color: ringColor,
                }}
            >
                {analysis.message}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
                {/* 2. GAUGE (Left / Top) */}
                <div className="relative shrink-0">
                    <svg width="140" height="140" className="-rotate-90">
                        {/* Background circle */}
                        <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--color-surface-elevated)" strokeWidth="8" />
                        {/* Progress circle */}
                        <circle
                            cx="70" cy="70" r={radius}
                            fill="none"
                            stroke={ringColor}
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="transition-all duration-1000"
                            style={{ filter: `drop-shadow(0 0 6px ${ringColor})` }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-byte pt-2" style={{ color: ringColor }}>
                            {riskPercentage}%
                        </span>
                        <span className="text-[10px] font-bold text-gray-500 mt-1">RISK</span>
                    </div>
                </div>

                {/* 3. STATS GRID (Right / Bottom) */}
                <div className="flex-1 w-full space-y-4">
                    {/* Grid of rectangular cards */}
                    <div className="grid grid-cols-2 gap-3">
                        <StatCard label="Total Hours" value={`${totalHoursNeeded}h`} />
                        <StatCard label="Days Left" value={`${daysUntilLastDeadline}d`} />
                        <StatCard label="Need/Day" value={`${requiredHoursPerDay}h`} highlight={isOverloaded} color={ringColor} />
                        <StatCard label="Available" value={`${availableHoursPerDay}h`} />
                    </div>

                    {/* Hours comparison bar */}
                    <div>
                        <div className="flex justify-between text-[10px] uppercase font-bold text-gray-500 mb-1 tracking-wider">
                            <span>Required vs Available (daily)</span>
                            <span className="font-byte text-xs">{requiredHoursPerDay}h / {availableHoursPerDay}h</span>
                        </div>
                        <div className="relative h-5 rounded-md bg-white border-2 border-black overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            {/* Available hours (background) */}
                            <div
                                className="absolute inset-0 h-full opacity-30"
                                style={{ background: 'var(--color-risk-low)', width: '100%' }}
                            />
                            {/* Required hours (foreground) */}
                            <div
                                className="absolute left-0 top-0 h-full border-r-2 border-black transition-all duration-700"
                                style={{
                                    width: `${Math.min((requiredHoursPerDay / availableHoursPerDay) * 100, 100)}%`,
                                    background: ringColor,
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Rectangular stat card sub-component.
 */
function StatCard({ label, value, highlight = false, color }) {
    return (
        <div
            className="rounded-lg p-2 md:p-3 flex flex-col items-center justify-center bg-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            style={{
                borderColor: highlight ? color : 'black',
            }}
        >
            <div className="text-xs md:text-xs font-byte mb-1 break-words leading-tight text-center" style={highlight ? { color } : { color: 'black' }}>
                {value}
            </div>
            <div className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-widest text-center">{label}</div>
        </div>
    );
}
