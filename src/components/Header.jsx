import { useState, useEffect } from 'react';

/**
 * Header component with animated title, tagline, and welcome-back message.
 * Displays assignment count if returning user has data.
 */
export default function Header({ assignmentCount }) {
    const [showWelcome, setShowWelcome] = useState(false);

    useEffect(() => {
        if (assignmentCount > 0) {
            setShowWelcome(true);
            const timer = setTimeout(() => setShowWelcome(false), 8000);
            return () => clearTimeout(timer);
        }
    }, []);

    return (
        <header className="relative text-center py-10 md:py-14 px-4">
            {/* Ambient glow effect */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[500px] h-[300px] rounded-full bg-[oklch(0.5_0.15_265_/_0.12)] blur-[100px]" />
            </div>

            <div className="relative z-10 animate-fade-in-up">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-brand-400)] to-[var(--color-brand-700)] mb-5 shadow-lg shadow-[oklch(0.5_0.2_265_/_0.3)]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div className="text-center md:text-center">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-black mb-2 italic">
                        DEADLINE <span className="text-black">SURVIVAL</span> OPTIMIZER
                    </h1>
                    <p className="text-black font-medium uppercase tracking-widest text-sm">
                        Strategy Mode: <span className="font-bold underline">ACTIVE</span>
                    </p>
                </div>

                <p className="mt-3 text-base md:text-lg text-[var(--color-text-secondary)] font-medium max-w-xl mx-auto">
                    Prevent Academic Overload Before It's Too Late.
                </p>

                {/* Welcome back notification */}
                {showWelcome && (
                    <div className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[oklch(0.2_0.02_265_/_0.8)] border border-[var(--color-surface-border)] text-sm text-[var(--color-text-secondary)] animate-fade-in-up">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-brand-400)] animate-pulse" />
                        Welcome back. You have <strong className="text-[var(--color-text-primary)]">{assignmentCount}</strong> upcoming deadline{assignmentCount !== 1 ? 's' : ''}.
                    </div>
                )}
            </div>
        </header>
    );
}
