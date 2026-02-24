import { useEffect, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Target from './Target';
import ScoreHUD from './ScoreHUD';
import ComboIndicator from './ComboIndicator';
import { playHit, playMiss, playCombo, playTimeout } from '../useSoundEngine';

export default function GameArena({
    targets,
    score,
    timeLeft,
    combo,
    bestCombo,
    explosions,
    scorePopups,
    arenaRef,
    onHit,
    onMiss,
}) {
    const prevComboRef = useRef(combo);

    // Play sounds based on combo changes
    useEffect(() => {
        if (combo > prevComboRef.current && combo > 0) {
            if (combo >= 3 && combo % 5 === 0) {
                playCombo();
            } else {
                playHit();
            }
        } else if (combo === 0 && prevComboRef.current > 0) {
            playMiss();
        }
        prevComboRef.current = combo;
    }, [combo]);

    const handleArenaClick = useCallback((e) => {
        // only count as miss if clicking directly on arena (not on a target)
        if (e.target === arenaRef.current || e.target.classList.contains('arena-surface')) {
            onMiss();
            playMiss();
        }
    }, [onMiss, arenaRef]);

    return (
        <div className="relative h-screen w-screen select-none overflow-hidden">
            {/* Arena Background */}
            <div className="arena-bg" />
            <div className="arena-grid" />

            {/* HUD */}
            <ScoreHUD score={score} timeLeft={timeLeft} combo={combo} />

            {/* Combo Indicator */}
            <ComboIndicator combo={combo} bestCombo={bestCombo} />

            {/* Play Area */}
            <div
                ref={arenaRef}
                className="arena-surface absolute inset-0 z-10 cursor-crosshair"
                onClick={handleArenaClick}
                style={{ paddingTop: '80px' }}
            >
                <AnimatePresence>
                    {targets.map(target => (
                        <Target key={target.id} target={target} onHit={onHit} />
                    ))}
                </AnimatePresence>

                {/* Explosions */}
                {explosions.map(exp => (
                    <div key={exp.id} className="pointer-events-none absolute z-20" style={{ left: exp.x, top: exp.y }}>
                        {Array.from({ length: 8 }).map((_, i) => {
                            const angle = (i / 8) * Math.PI * 2;
                            const dist = 30 + Math.random() * 40;
                            return (
                                <div
                                    key={i}
                                    className="explosion-particle"
                                    style={{
                                        width: 4 + Math.random() * 4,
                                        height: 4 + Math.random() * 4,
                                        background: exp.color,
                                        boxShadow: `0 0 8px ${exp.color}`,
                                        '--tx': `${Math.cos(angle) * dist}px`,
                                        '--ty': `${Math.sin(angle) * dist}px`,
                                        left: 0,
                                        top: 0,
                                    }}
                                />
                            );
                        })}
                        {/* Center flash */}
                        <div
                            className="explosion-particle"
                            style={{
                                width: 20,
                                height: 20,
                                background: `radial-gradient(circle, ${exp.color} 0%, transparent 70%)`,
                                '--tx': '0px',
                                '--ty': '0px',
                                left: -10,
                                top: -10,
                            }}
                        />
                    </div>
                ))}

                {/* Score Popups */}
                {scorePopups.map(popup => (
                    <div
                        key={popup.id}
                        className="score-popup absolute z-30 text-center"
                        style={{
                            left: popup.x,
                            top: popup.y,
                            color: popup.multiplier >= 2 ? '#fbbf24' : '#00f5ff',
                            textShadow: `0 0 10px ${popup.multiplier >= 2 ? '#fbbf2480' : '#00f5ff80'}`,
                            fontSize: popup.multiplier >= 2 ? '1.5rem' : '1.1rem',
                        }}
                    >
                        +{popup.points}
                        {popup.multiplier > 1 && (
                            <span className="ml-1 text-xs opacity-70">×{popup.multiplier}</span>
                        )}
                    </div>
                ))}
            </div>

            {/* Bottom hint */}
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 text-center">
                <p className="text-xs text-white/20">Click targets • Don't miss!</p>
            </div>
        </div>
    );
}
