import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { playGameOver } from '../useSoundEngine';

function AnimatedCounter({ value, duration = 1.5 }) {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        const startTime = Date.now();
        const tick = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
        };
        tick();
    }, [value, duration]);

    return <>{display.toLocaleString()}</>;
}

function StatCard({ label, value, unit, delay, color }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay, duration: 0.4, ease: 'easeOut' }}
            className="glass-card p-4 text-center"
        >
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">{label}</p>
            <p className="mt-1 font-display text-2xl font-bold" style={{ color: color || '#f0f4ff' }}>
                {value}
                {unit && <span className="ml-1 text-sm text-white/40">{unit}</span>}
            </p>
        </motion.div>
    );
}

export default function ResultScreen({ stats, bestScore, onRestart }) {
    useEffect(() => {
        const timer = setTimeout(() => playGameOver(), 300);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-8">
            {/* Background effects */}
            <div className="arena-bg" />
            <div className="arena-grid" />

            <div className="relative z-10 w-full max-w-lg">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-white/30">Game Over</p>

                    {/* Grade Badge */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
                        className="mx-auto mt-4 flex h-24 w-24 items-center justify-center rounded-full border-2 sm:h-28 sm:w-28"
                        style={{
                            borderColor: stats.grade.color,
                            boxShadow: `0 0 30px ${stats.grade.color}40, 0 0 60px ${stats.grade.color}20`,
                        }}
                    >
                        <span
                            className="font-display text-5xl font-black sm:text-6xl"
                            style={{
                                color: stats.grade.color,
                                textShadow: `0 0 20px ${stats.grade.color}80`,
                            }}
                        >
                            {stats.grade.letter}
                        </span>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-3 text-sm text-white/50"
                        style={{ color: stats.grade.color + 'cc' }}
                    >
                        {stats.grade.label}
                    </motion.p>

                    {/* Score */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="mt-5"
                    >
                        <p className="font-display text-5xl font-black text-white sm:text-6xl">
                            <AnimatedCounter value={stats.score} />
                        </p>
                        <p className="mt-1 text-sm text-white/40">points</p>
                    </motion.div>

                    {/* New Best */}
                    {stats.score >= bestScore && stats.score > 0 && (
                        <motion.p
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.2, type: 'spring' }}
                            className="mt-2 font-display text-sm font-bold text-amber-400"
                            style={{ textShadow: '0 0 12px rgba(251,191,36,0.5)' }}
                        >
                            ✨ NEW BEST SCORE!
                        </motion.p>
                    )}
                </motion.div>

                {/* Stats Grid */}
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <StatCard label="Accuracy" value={`${stats.accuracy}%`} delay={0.7} color={stats.accuracy >= 70 ? '#10b981' : '#ef4444'} />
                    <StatCard label="Targets Hit" value={stats.hits} delay={0.8} />
                    <StatCard label="Targets Missed" value={stats.misses} delay={0.9} color="#ef4444" />
                    <StatCard label="Best Combo" value={`${stats.bestCombo}×`} delay={1.0} color="#fbbf24" />
                    <StatCard label="Avg Reaction" value={stats.avgReaction} unit="ms" delay={1.1} color="#00f5ff" />
                    <StatCard label="Best Reaction" value={stats.bestReaction} unit="ms" delay={1.2} color="#10b981" />
                </div>

                {/* Play Again */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.4 }}
                    className="mt-8 flex justify-center"
                >
                    <motion.button
                        onClick={onRestart}
                        className="group relative overflow-hidden rounded-full px-10 py-4 font-display text-base font-bold uppercase tracking-wider text-white"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 opacity-80 transition-opacity group-hover:opacity-100" />
                        <div className="absolute inset-[2px] rounded-full bg-[#0a0d1a]" />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20" />
                        <span className="relative z-10">Play Again</span>
                    </motion.button>
                </motion.div>

                {/* Best Score */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                    className="mt-5 text-center font-display text-xs text-white/25"
                >
                    Best Score: <span className="text-amber-400/60">{Math.max(bestScore, stats.score).toLocaleString()}</span>
                </motion.p>
            </div>
        </div>
    );
}
