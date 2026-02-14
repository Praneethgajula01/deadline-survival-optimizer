import { useEffect, useState } from 'react';

/**
 * Gen-Z Urban Hero Section - Full Screen Cinematic.
 * The Strategist image covers the entire viewport.
 */
export default function HeroSection({ onStart }) {
    const [scrollY, setScrollY] = useState(0);

    // Parallax effect on scroll
    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">

            {/* ===== BACKGROUND IMAGE (Full Screen) ===== */}
            <div
                className="absolute inset-0 z-0 w-full h-full"
                style={{
                    transform: `scale(${1 + scrollY * 0.0005})`, // Subtle zoom on scroll
                }}
            >
                {/* The Strategist Image */}
                <img
                    src="/hero-image.jpg"
                    alt="The Strategist"
                    className="w-full h-full object-cover object-center opacity-70 filter contrast-110 saturate-110"
                />

                {/* Cinematic Overlays to ensure text is readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>

                {/* Funky Yellow Grain Overlay */}
                <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay"></div>
            </div>

            {/* ===== CONTENT ===== */}
            <div
                className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center"
                style={{
                    transform: `translateY(${scrollY * 0.3}px)`,
                    opacity: Math.max(0, 1 - scrollY * 0.002)
                }}
            >
                {/* Main Title Stack */}
                {/* Main Title Stack */}
                <div className="flex flex-col items-center animate-fade-in-up drop-shadow-2xl">
                    <h1 className="text-4xl md:text-7xl font-byte tracking-tighter text-white leading-[1.2] italic transform -rotate-2 mix-blend-hard-light mb-2">
                        DEADLINE
                    </h1>
                    <h1 className="text-5xl md:text-8xl font-byte tracking-tighter text-[#FFD026] leading-[1.2] text-shadow-neon z-10 scale-110 my-4 transform rotate-1">
                        SURVIVAL
                    </h1>
                    <h1 className="text-4xl md:text-7xl font-byte tracking-tighter text-white leading-[1.2] italic transform rotate-2 mix-blend-hard-light mt-2">
                        OPTIMIZER
                    </h1>
                </div>

                {/* Subtitle with Neo-Brutalist Box */}
                <div className="mt-12 animate-fade-in-up stagger-1 relative group">
                    <div className="absolute top-1 left-1 w-full h-full bg-[#FFD026] rounded-sm -z-10 group-hover:top-2 group-hover:left-2 transition-all"></div>
                    <div className="bg-white border-2 border-black px-8 py-4 rotate-1 group-hover:rotate-0 transition-transform">
                        <p className="text-xl md:text-2xl text-black font-bold uppercase tracking-widest">
                            "Academic battles are won with strategy."
                        </p>
                    </div>
                </div>

                {/* CTA Button */}
                <div className="mt-12 animate-fade-in-up stagger-2">
                    <button
                        onClick={onStart}
                        className="group relative inline-flex items-center gap-3 px-10 py-5 bg-[#FFD026] border-[3px] border-black text-black font-black text-xl uppercase tracking-wider hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 cursor-pointer"
                    >
                        <span>Enter Command Center</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </div>
            </div>


        </section>
    );
}
