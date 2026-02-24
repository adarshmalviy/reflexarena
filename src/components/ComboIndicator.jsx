import { motion, AnimatePresence } from 'framer-motion';

export default function ComboIndicator({ combo, bestCombo }) {
    const milestones = [
        { threshold: 20, label: 'UNSTOPPABLE!', size: 'text-2xl', color: '#fbbf24' },
        { threshold: 10, label: 'ON FIRE! 🔥', size: 'text-xl', color: '#f97316' },
        { threshold: 5, label: 'COMBO!', size: 'text-lg', color: '#10b981' },
        { threshold: 3, label: 'Nice!', size: 'text-base', color: '#8b5cf6' },
    ];

    const current = milestones.find(m => combo >= m.threshold);
    if (!current) return null;

    return (
        <AnimatePresence>
            <motion.div
                key={current.threshold}
                initial={{ scale: 0.3, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.5, opacity: 0, y: -20 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                className="pointer-events-none absolute bottom-16 left-1/2 z-30 -translate-x-1/2"
            >
                <motion.p
                    className={`font-display ${current.size} font-black uppercase tracking-wider`}
                    style={{
                        color: current.color,
                        textShadow: `0 0 20px ${current.color}80, 0 0 40px ${current.color}40`,
                    }}
                    animate={{
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                >
                    {current.label}
                </motion.p>
                <p className="mt-1 text-center text-sm text-white/40">
                    {combo}× multiplier
                </p>
            </motion.div>
        </AnimatePresence>
    );
}
