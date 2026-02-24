import { motion, AnimatePresence } from 'framer-motion';

export default function ScoreHUD({ score, timeLeft, combo }) {
    const totalSeconds = Math.ceil(timeLeft);
    const isUrgent = totalSeconds <= 10;
    const isCritical = totalSeconds <= 5;

    const timerColor = isCritical
        ? 'text-red-400'
        : isUrgent
            ? 'text-amber-400'
            : 'text-cyan-400';

    const timerGlow = isCritical
        ? 'text-glow-magenta'
        : '';

    return (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between px-4 py-3 sm:px-6 sm:py-4">
            {/* Score */}
            <div className="glass-card px-4 py-2 sm:px-5 sm:py-3">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">Score</p>
                <motion.p
                    key={score}
                    initial={{ scale: 1.3, color: '#00f5ff' }}
                    animate={{ scale: 1, color: '#f0f4ff' }}
                    transition={{ duration: 0.3 }}
                    className="font-display text-xl font-bold sm:text-2xl"
                >
                    {score.toLocaleString()}
                </motion.p>
            </div>

            {/* Timer */}
            <div className={`glass-card px-4 py-2 sm:px-5 sm:py-3 ${isCritical ? 'border-red-500/30' : ''}`}>
                <p className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">Time</p>
                <motion.p
                    className={`font-display text-2xl font-bold sm:text-3xl ${timerColor} ${timerGlow}`}
                    animate={isCritical ? { scale: [1, 1.08, 1] } : {}}
                    transition={isCritical ? { duration: 1, repeat: Infinity } : {}}
                >
                    {totalSeconds}
                </motion.p>
            </div>

            {/* Combo */}
            <div className="glass-card px-4 py-2 sm:px-5 sm:py-3">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">Combo</p>
                <AnimatePresence mode="wait">
                    <motion.p
                        key={combo}
                        initial={{ scale: 1.4, y: -5, color: '#fbbf24' }}
                        animate={{ scale: 1, y: 0, color: combo >= 5 ? '#fbbf24' : '#f0f4ff' }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="font-display text-xl font-bold sm:text-2xl"
                    >
                        {combo > 0 ? `${combo}×` : '—'}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    );
}
