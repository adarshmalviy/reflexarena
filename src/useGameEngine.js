import { useCallback, useEffect, useRef, useState } from 'react';

// ── Constants ──
const GAME_DURATION = 60;
const INITIAL_SPAWN_INTERVAL = 1200;
const MIN_SPAWN_INTERVAL = 400;
const INITIAL_TARGET_LIFETIME = 2200;
const MIN_TARGET_LIFETIME = 800;
const INITIAL_TARGET_SIZE = 64;
const MIN_TARGET_SIZE = 32;
const MAX_TARGETS = 5;

const NEON_COLORS = [
    { bg: 'radial-gradient(circle, #00f5ff 0%, #0099aa 60%, transparent 100%)', glow: '#00f5ff' },
    { bg: 'radial-gradient(circle, #ff00e5 0%, #aa0099 60%, transparent 100%)', glow: '#ff00e5' },
    { bg: 'radial-gradient(circle, #8b5cf6 0%, #5b3aaf 60%, transparent 100%)', glow: '#8b5cf6' },
    { bg: 'radial-gradient(circle, #fbbf24 0%, #b8860b 60%, transparent 100%)', glow: '#fbbf24' },
    { bg: 'radial-gradient(circle, #10b981 0%, #0a7c5a 60%, transparent 100%)', glow: '#10b981' },
    { bg: 'radial-gradient(circle, #f97316 0%, #b85c10 60%, transparent 100%)', glow: '#f97316' },
];

let targetIdCounter = 0;

function getComboMultiplier(combo) {
    if (combo >= 20) return 4;
    if (combo >= 10) return 3;
    if (combo >= 5) return 2;
    if (combo >= 3) return 1.5;
    return 1;
}

function getDifficulty(elapsed) {
    const progress = Math.min(elapsed / GAME_DURATION, 1);
    const eased = progress * progress;
    return {
        spawnInterval: Math.max(MIN_SPAWN_INTERVAL, INITIAL_SPAWN_INTERVAL - eased * (INITIAL_SPAWN_INTERVAL - MIN_SPAWN_INTERVAL)),
        targetLifetime: Math.max(MIN_TARGET_LIFETIME, INITIAL_TARGET_LIFETIME - eased * (INITIAL_TARGET_LIFETIME - MIN_TARGET_LIFETIME)),
        targetSize: Math.max(MIN_TARGET_SIZE, INITIAL_TARGET_SIZE - eased * (INITIAL_TARGET_SIZE - MIN_TARGET_SIZE)),
    };
}

function createTarget(arenaWidth, arenaHeight, difficulty) {
    const size = difficulty.targetSize + Math.random() * 12 - 6;
    const padding = size + 20;
    const colorSet = NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)];
    return {
        id: ++targetIdCounter,
        x: padding + Math.random() * Math.max(10, arenaWidth - 2 * padding),
        y: padding + 80 + Math.random() * Math.max(10, arenaHeight - 2 * padding - 120),
        size: Math.round(size),
        color: colorSet,
        spawnedAt: Date.now(),
        lifetime: difficulty.targetLifetime,
    };
}

function getGrade(score) {
    if (score >= 8000) return { letter: 'S', color: '#fbbf24', label: 'Legendary' };
    if (score >= 5000) return { letter: 'A', color: '#10b981', label: 'Excellent' };
    if (score >= 3000) return { letter: 'B', color: '#00f5ff', label: 'Great' };
    if (score >= 1500) return { letter: 'C', color: '#8b5cf6', label: 'Good' };
    return { letter: 'D', color: '#ef4444', label: 'Keep Practicing' };
}

export function useGameEngine() {
    const [phase, setPhase] = useState('landing');
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
    const [targets, setTargets] = useState([]);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [bestCombo, setBestCombo] = useState(0);
    const [hits, setHits] = useState(0);
    const [misses, setMisses] = useState(0);
    const [totalTargets, setTotalTargets] = useState(0);
    const [reactionTimes, setReactionTimes] = useState([]);
    const [explosions, setExplosions] = useState([]);
    const [scorePopups, setScorePopups] = useState([]);
    const [bestScore, setBestScore] = useState(() => {
        try { return Number(localStorage.getItem('reflexArena_bestScore')) || 0; } catch (e) { return 0; }
    });

    const arenaRef = useRef(null);
    const gameStartRef = useRef(null);
    const frameRef = useRef(null);
    const lastSpawnRef = useRef(0);
    const comboRef = useRef(0);
    const phaseRef = useRef('landing');

    // Keep combo ref in sync for the game loop
    useEffect(() => { comboRef.current = combo; }, [combo]);
    useEffect(() => { phaseRef.current = phase; }, [phase]);

    // ── Game Loop ──
    const gameLoop = useCallback(() => {
        if (!gameStartRef.current || phaseRef.current !== 'playing') return;

        const now = Date.now();
        const elapsed = (now - gameStartRef.current) / 1000;
        const remaining = Math.max(0, GAME_DURATION - elapsed);

        setTimeLeft(remaining);

        if (remaining <= 0) {
            setPhase('results');
            setTargets([]);
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
            gameStartRef.current = null;
            return;
        }

        const arena = arenaRef.current;
        if (!arena) {
            frameRef.current = requestAnimationFrame(gameLoop);
            return;
        }

        const difficulty = getDifficulty(elapsed);

        // Remove expired targets and count misses using functional updater
        setTargets(prev => {
            const expired = prev.filter(t => now - t.spawnedAt >= t.lifetime);
            if (expired.length > 0) {
                setMisses(m => m + expired.length);
                setCombo(0);
                return prev.filter(t => now - t.spawnedAt < t.lifetime);
            }
            return prev;
        });

        // Spawn new target using functional updater to read current count
        setTargets(prev => {
            if (now - lastSpawnRef.current >= difficulty.spawnInterval && prev.length < MAX_TARGETS) {
                const rect = arena.getBoundingClientRect();
                const newTarget = createTarget(rect.width, rect.height, difficulty);
                setTotalTargets(tt => tt + 1);
                lastSpawnRef.current = now;
                return [...prev, newTarget];
            }
            return prev;
        });

        frameRef.current = requestAnimationFrame(gameLoop);
    }, []);

    // ── Start ──
    const startGame = useCallback(() => {
        targetIdCounter = 0;
        setPhase('playing');
        setScore(0);
        setCombo(0);
        setBestCombo(0);
        setHits(0);
        setMisses(0);
        setTotalTargets(0);
        setReactionTimes([]);
        setTargets([]);
        setExplosions([]);
        setScorePopups([]);
        setTimeLeft(GAME_DURATION);

        setTimeout(() => {
            gameStartRef.current = Date.now();
            lastSpawnRef.current = 0;
            phaseRef.current = 'playing';
            frameRef.current = requestAnimationFrame(gameLoop);
        }, 50);
    }, [gameLoop]);

    // Save best score when game ends
    useEffect(() => {
        if (phase === 'results') {
            setBestScore(prev => {
                const best = Math.max(prev, score);
                try { localStorage.setItem('reflexArena_bestScore', String(best)); } catch (e) { }
                return best;
            });
        }
    }, [phase, score]);

    // Cleanup
    useEffect(() => {
        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, []);

    // ── Hit Target ──
    // Uses functional updater on setTargets to read current state (not stale ref)
    const hitTarget = useCallback((targetId) => {
        setTargets(prevTargets => {
            const target = prevTargets.find(t => t.id === targetId);
            if (!target) return prevTargets; // target already gone

            const reactionTime = Date.now() - target.spawnedAt;

            // Schedule state updates outside of this updater
            setTimeout(() => {
                setReactionTimes(prev => [...prev, reactionTime]);
                setHits(prev => prev + 1);

                // Use comboRef for fresh value
                const newCombo = comboRef.current + 1;
                setCombo(newCombo);
                comboRef.current = newCombo;
                setBestCombo(prev => Math.max(prev, newCombo));

                const speedBonus = Math.max(0, 1 - reactionTime / target.lifetime);
                const basePoints = 100;
                const multiplier = getComboMultiplier(newCombo);
                const points = Math.round(basePoints * (0.5 + speedBonus) * multiplier);
                setScore(prev => prev + points);

                // Explosion
                const explosion = {
                    id: Date.now() + Math.random(),
                    x: target.x + target.size / 2,
                    y: target.y + target.size / 2,
                    color: target.color.glow,
                };
                setExplosions(prev => [...prev, explosion]);
                setTimeout(() => setExplosions(prev => prev.filter(e => e.id !== explosion.id)), 600);

                // Score popup
                const popup = {
                    id: Date.now() + Math.random(),
                    x: target.x + target.size / 2,
                    y: target.y,
                    points,
                    multiplier,
                };
                setScorePopups(prev => [...prev, popup]);
                setTimeout(() => setScorePopups(prev => prev.filter(p => p.id !== popup.id)), 900);
            }, 0);

            // Remove the hit target
            return prevTargets.filter(t => t.id !== targetId);
        });
    }, []);

    // ── Miss Click ──
    const missClick = useCallback(() => {
        setCombo(0);
        comboRef.current = 0;
        setMisses(prev => prev + 1);
    }, []);

    // ── Restart ──
    const restart = useCallback(() => {
        setPhase('landing');
        setTargets([]);
        setExplosions([]);
        setScorePopups([]);
        if (frameRef.current) cancelAnimationFrame(frameRef.current);
        gameStartRef.current = null;
    }, []);

    // ── Stats ──
    const stats = {
        score,
        hits,
        misses,
        totalTargets,
        combo,
        bestCombo,
        accuracy: totalTargets > 0 ? Math.round((hits / totalTargets) * 100) : 0,
        avgReaction: reactionTimes.length > 0
            ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
            : 0,
        bestReaction: reactionTimes.length > 0 ? Math.min(...reactionTimes) : 0,
        grade: getGrade(score),
    };

    return {
        phase, timeLeft, targets, score, combo, bestCombo,
        explosions, scorePopups, bestScore, stats, arenaRef,
        startGame, hitTarget, missClick, restart,
    };
}
