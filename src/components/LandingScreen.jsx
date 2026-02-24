import { motion } from 'framer-motion';
import { initAudio, playStart } from '../useSoundEngine';

const featurePills = [
    { icon: '⏱️', text: '60s Rounds' },
    { icon: '🎯', text: 'Click Targets' },
    { icon: '🔥', text: 'Combo Streaks' },
    { icon: '⚡', text: 'Speed Bonus' },
];


export default function LandingScreen({ onStart, bestScore }) {
    return (
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
            {/* Decorative Rings */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                    className="h-[300px] w-[300px] rounded-full border border-white/[0.03] sm:h-[400px] sm:w-[400px]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                    className="absolute inset-8 rounded-full border border-white/[0.05]"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                />
            </div>

            {/* Title */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-center"
            >
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.4em] text-white/30">
                    Test Your Reflexes
                </p>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.8, rotateX: -40 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    className="shimmer-text font-display text-5xl font-black leading-tight whitespace-nowrap sm:text-7xl"
                >
                    REFLEX ARENA
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="mx-auto mt-5 max-w-md text-base text-white/50 sm:text-lg"
                >
                    Click the glowing targets before they vanish. Speed matters.
                    Combos multiply your score. How fast are you?
                </motion.p>
            </motion.div>

            {/* Feature Pills */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="mt-8 flex flex-wrap justify-center gap-3"
            >
                {featurePills.map((pill, i) => (
                    <motion.div
                        key={pill.text}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.1 + i * 0.1 }}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60"
                    >
                        <span>{pill.icon}</span>
                        <span>{pill.text}</span>
                    </motion.div>
                ))}
            </motion.div>

            {/* Start Button */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="mt-10"
            >
                <motion.button
                    onClick={() => {
                        initAudio();
                        playStart();
                        setTimeout(onStart, 400);
                    }}
                    className="group relative overflow-hidden rounded-full px-10 py-4 font-display text-lg font-bold uppercase tracking-wider text-white"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    {/* Button glow background */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 opacity-80 transition-opacity group-hover:opacity-100" />
                    <div className="absolute inset-[2px] rounded-full bg-[#0a0d1a]" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20" />
                    <span className="relative z-10">Start Game</span>

                    {/* Shimmer sweep */}
                    <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                    />
                </motion.button>
            </motion.div>

            {/* Best Score */}
            {bestScore > 0 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                    className="mt-6 font-display text-sm text-white/30"
                >
                    Best Score: <span className="text-amber-400/80">{bestScore.toLocaleString()}</span>
                </motion.p>
            )}

            {/* Bottom Decoration */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 2 }}
                className="absolute bottom-6 text-xs text-white/20"
            >
                🎯 Click targets • ⚡ Be fast • 🔥 Build combos
            </motion.div>
        </div>
    );
}
