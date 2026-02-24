import { motion } from 'framer-motion';

export default function Target({ target, onHit }) {
    const handleClick = (e) => {
        e.stopPropagation();
        if (onHit) {
            onHit(target.id);
        }
    };

    return (
        <motion.button
            type="button"
            className="target-orb"
            style={{
                left: target.x,
                top: target.y,
                width: target.size,
                height: target.size,
                background: target.color.bg,
                boxShadow: `0 0 20px ${target.color.glow}40, 0 0 40px ${target.color.glow}20, inset 0 0 15px rgba(255,255,255,0.15)`,
                zIndex: 20,
                border: 'none',
                outline: 'none',
                padding: 0,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
            }}
            exit={{
                scale: 0,
                opacity: 0,
            }}
            transition={{ duration: 0.2 }}
            onClick={handleClick}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
        >
            {/* Inner glow - pointer-events none so clicks pass through */}
            <div
                className="absolute inset-[25%] rounded-full pointer-events-none"
                style={{
                    background: `radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)`,
                }}
            />
        </motion.button>
    );
}
