import { AnimatePresence, motion } from 'framer-motion';
import { useGameEngine } from './useGameEngine';
import ParticleBackground from './components/ParticleBackground';
import LandingScreen from './components/LandingScreen';
import GameArena from './components/GameArena';
import ResultScreen from './components/ResultScreen';

export default function App() {
  const {
    phase,
    timeLeft,
    targets,
    score,
    combo,
    bestCombo,
    explosions,
    scorePopups,
    bestScore,
    stats,
    arenaRef,
    startGame,
    hitTarget,
    missClick,
    restart,
  } = useGameEngine();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient particles (all screens) */}
      {phase !== 'playing' && <ParticleBackground />}

      <AnimatePresence mode="wait">
        {phase === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <LandingScreen onStart={startGame} bestScore={bestScore} />
          </motion.div>
        )}

        {phase === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <GameArena
              targets={targets}
              score={score}
              timeLeft={timeLeft}
              combo={combo}
              bestCombo={bestCombo}
              explosions={explosions}
              scorePopups={scorePopups}
              arenaRef={arenaRef}
              onHit={hitTarget}
              onMiss={missClick}
            />
          </motion.div>
        )}

        {phase === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <ResultScreen stats={stats} bestScore={bestScore} onRestart={restart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
