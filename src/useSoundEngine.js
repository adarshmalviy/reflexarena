// Lightweight Web Audio API sound synthesizer — no external audio files needed

let audioCtx = null;

function getCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

function playTone(freq, duration, type = 'sine', volume = 0.15, ramp = true) {
    try {
        const ctx = getCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(volume, ctx.currentTime);

        if (ramp) {
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        }

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + duration);
    } catch {
        // silently fail if audio isn't available
    }
}

export function playHit() {
    playTone(880, 0.12, 'sine', 0.18);
    setTimeout(() => playTone(1320, 0.08, 'sine', 0.1), 40);
}

export function playCombo() {
    playTone(660, 0.1, 'sine', 0.15);
    setTimeout(() => playTone(880, 0.1, 'sine', 0.15), 80);
    setTimeout(() => playTone(1100, 0.15, 'sine', 0.2), 160);
}

export function playMiss() {
    playTone(200, 0.2, 'sawtooth', 0.08);
    playTone(150, 0.25, 'sawtooth', 0.06);
}

export function playTimeout() {
    playTone(300, 0.15, 'square', 0.06);
    setTimeout(() => playTone(220, 0.2, 'square', 0.06), 120);
}

export function playStart() {
    playTone(440, 0.1, 'sine', 0.12);
    setTimeout(() => playTone(550, 0.1, 'sine', 0.12), 100);
    setTimeout(() => playTone(660, 0.1, 'sine', 0.12), 200);
    setTimeout(() => playTone(880, 0.2, 'sine', 0.15), 300);
}

export function playCountdownTick() {
    playTone(600, 0.06, 'sine', 0.08);
}

export function playGameOver() {
    playTone(440, 0.2, 'sine', 0.15);
    setTimeout(() => playTone(350, 0.2, 'sine', 0.12), 200);
    setTimeout(() => playTone(280, 0.3, 'sine', 0.1), 400);
    setTimeout(() => playTone(220, 0.5, 'sine', 0.08), 600);
}

export function initAudio() {
    try {
        const ctx = getCtx();
        if (ctx.state === 'suspended') ctx.resume();
    } catch {
        // silent
    }
}
