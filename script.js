/* =========================================================
   ANIMAL PARTY WEBSITE — VANILLA JAVASCRIPT ENGINE
   100% Pure Vanilla JS | Organized Sound Paths + Web Audio Synth
   ========================================================= */

"use strict";

// Organized authentic animal recording paths (downloaded from Wikimedia Commons)
const SOUND_PATHS = {
  lion: "assets/sounds/lion.ogg",
  monkey: "assets/sounds/monkey.ogg",
  elephant: "assets/sounds/elephant.ogg",
  dog: "assets/sounds/dog.ogg",
  cat: "assets/sounds/cat.ogg",
  cow: "assets/sounds/cow.ogg",
  frog: "assets/sounds/frog.oga",
  duck: "assets/sounds/duck.ogg",
  rooster: "assets/sounds/rooster.ogg",
  horse: "assets/sounds/horse.ogg",
  sheep: "assets/sounds/sheep.ogg",
  tiger: "assets/sounds/tiger.wav",
  chaii: "assets/sounds/panda.ogg",
  chotii: "assets/sounds/cat.ogg",
  lavanya: "assets/sounds/monkey.ogg",
  riya: "assets/sounds/dog.ogg",
};

const AUDIO_CREDITS = {
  lion: { title: "File:Lion raring-sound1TamilNadu178.ogg", artist: "த*உழவன்", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Lion_raring-sound1TamilNadu178.ogg" },
  monkey: { title: "File:Howler monkey.ogg", artist: "David O'Hara", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Howler_monkey.ogg" },
  elephant: { title: "File:Elephant voice - trumpeting.ogg", artist: "தகவலுழவன்", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Elephant_voice_-_trumpeting.ogg" },
  dog: { title: "File:Barking of a dog.ogg", artist: "Amada44", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Barking_of_a_dog.ogg" },
  cat: { title: "File:Felis silvestris catus meows.ogg", artist: "Tobias Puderer", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Felis_silvestris_catus_meows.ogg" },
  cow: { title: "File:Mudchute cow 1.ogg", artist: "Secretlondon", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg" },
  frog: { title: "File:Single Frog Croak.oga", artist: "MichaeltheFox8621", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Single_Frog_Croak.oga" },
  duck: { title: "File:Anas platyrhynchos - Mallard - XC62258.ogg", artist: "Jonathon Jongsma", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_-_Mallard_-_XC62258.ogg" },
  rooster: { title: "File:Rooster crowing.ogg", artist: "Filo gèn'", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Rooster_crowing.ogg" },
  horse: { title: "File:Wiehern.ogg", artist: "Hü.", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Wiehern.ogg" },
  sheep: { title: "File:Mudchute sheep 1.ogg", artist: "Secretlondon", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Mudchute_sheep_1.ogg" },
  tiger: { title: "File:439280 schots angry-tiger.wav", artist: "schots", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:439280_schots_angry-tiger.wav" },
};

// Helper to create a crisp colorful SVG fallback if an external photo fails to load
function makeFallbackPhoto(emoji, bg1, bg2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/>
    </linearGradient></defs>
    <rect width="400" height="300" fill="url(#g)"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="120">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// 12 Party Animals Dataset
const ANIMALS = [
  {
    id: "lion",
    name: "Lion",
    emoji: "🦁",
    photo: "assets/images/lion.jpg",
    fallbackColors: ["#f59e0b", "#b91c1c"],
    description: "Sleeps 20 hours a day, still expects VIP bottle service at the jungle club.",
    popup: "KING MODE ACTIVATED!",
    danceClass: "dance-1",
    color: "#ff7b00",
    personalityTitle: "The Dramatic Jungle Royalty",
    personalityBadge: "👑 100% Main Character Energy",
    personalityDesc: "You walk into every room like background music is playing. You love naps, grand entrances, and taking credit for the group project.",
    stats: ["Leadership: 99%", "Nap Skill: 100%", "Volume: LOUD"],
  },
  {
    id: "monkey",
    name: "Monkey",
    emoji: "🐵",
    photo: "assets/images/monkey.jpg",
    fallbackColors: ["#a855f7", "#ec4899"],
    description: "Zero impulse control, maximum parkour, and will 100% steal your fries.",
    popup: "WHO STOLE MY BANANA?",
    danceClass: "dance-2",
    color: "#ff2e93",
    personalityTitle: "The Chaotic Snack Thief",
    personalityBadge: "🍌 Certified Party Menace",
    personalityDesc: "You are the reason the party never ends! Hyperactive, hilarious, and somehow hanging from the ceiling fan by 1 AM.",
    stats: ["Chaos: 100%", "Parkour: 95%", "Chill: 2%"],
  },
  {
    id: "elephant",
    name: "Elephant",
    emoji: "🐘",
    photo: "assets/images/elephant.jpg",
    fallbackColors: ["#0284c7", "#6366f1"],
    description: "Walks in with built-in subwoofers. Never forgets who didn't invite him.",
    popup: "BIG BOSS HAS ARRIVED!",
    danceClass: "dance-3",
    color: "#00d4ff",
    personalityTitle: "The Unstoppable Bass Drop",
    personalityBadge: "🎺 Heavyweight Party Legend",
    personalityDesc: "Loyal, unforgettable, and impossible to ignore. When you stomp onto the dance floor, the whole building vibes.",
    stats: ["Memory: 100%", "Vibe: Colossal", "Snack Capacity: 500kg"],
  },
  {
    id: "dog",
    name: "Dog",
    emoji: "🐶",
    photo: "assets/images/dog.jpg",
    fallbackColors: ["#f97316", "#eab308"],
    description: "Excited about literally everything: doorbells, squirrels, and stale pizza.",
    popup: "WHO IS AT THE DOOR?",
    danceClass: "dance-4",
    color: "#ffd93d",
    personalityTitle: "The Ultimate Hype Bestie",
    personalityBadge: "🐾 200% Wholesome Energy",
    personalityDesc: "You greet everyone like they've been gone for 10 years. Zero haters, infinite tail wags, always down for a road trip.",
    stats: ["Loyalty: 1000%", "Hype: 99%", "Focus on Squirrels: Yes"],
  },
  {
    id: "cat",
    name: "Cat",
    emoji: "🐱",
    photo: "assets/images/cat.jpg",
    fallbackColors: ["#7c3aed", "#ec4899"],
    description: "Judges your outfit from across the room, then knocks your cup off the table.",
    popup: "I AM THE REAL BOSS!",
    danceClass: "dance-5",
    color: "#a855f7",
    personalityTitle: "The Sassy VIP Critic",
    personalityBadge: "😼 Effortlessly Unbothered",
    personalityDesc: "You show up late, look fabulous, judge everyone silently, and leave without saying goodbye. Icon behavior.",
    stats: ["Sass: 100%", "Gravity Testing: 98%", "Caring: 0%"],
  },
  {
    id: "cow",
    name: "Cow",
    emoji: "🐮",
    photo: "assets/images/cow.jpg",
    fallbackColors: ["#10b981", "#0284c7"],
    description: "Just vibing in slow motion. Powered by grass and unbothered energy.",
    popup: "MOOO-VE OVER, I'M DANCING!",
    danceClass: "dance-6",
    color: "#00f59b",
    personalityTitle: "The Zen Midnight Snacker",
    personalityBadge: "🥛 Moo-d Stabilizer",
    personalityDesc: "Nothing stresses you out. While everyone else panics, you're calmly chewing snacks and dropping accidental wisdom.",
    stats: ["Chill: 100%", "Snack Time: 24/7", "Drama: 0%"],
  },
  {
    id: "frog",
    name: "Frog",
    emoji: "🐸",
    photo: "assets/images/frog.jpg",
    fallbackColors: ["#16a34a", "#84cc16"],
    description: "Runs on pure caffeine and questionable late-night decisions.",
    popup: "RIBBIT! LET'S PARTY!",
    danceClass: "dance-7",
    color: "#22c55e",
    personalityTitle: "The Bouncing Rave Gremlin",
    personalityBadge: "🐸 Boing-Boing Superstar",
    personalityDesc: "You appear out of nowhere, drop a legendary meme, jump three feet in the air, and vanish into the mist.",
    stats: ["Jump: 99%", "Meme IQ: 100%", "Volume: Ribbit"],
  },
  {
    id: "duck",
    name: "Duck",
    emoji: "🦆",
    photo: "assets/images/duck.jpg",
    fallbackColors: ["#0ea5e9", "#14b8a6"],
    description: "Looks calm on the surface, furiously paddling like a maniac underneath.",
    popup: "QUACK ATTACK! DROP THE BREAD!",
    danceClass: "dance-8",
    color: "#38bdf8",
    personalityTitle: "The Chaotic Bread Hunter",
    personalityBadge: "🍞 Quack-Powered Genius",
    personalityDesc: "You wing literally every deadline and somehow still pull it off. Will negotiate anything for garlic bread.",
    stats: ["Waddle: 100%", "Bread Radar: 99%", "Plan: Improvised"],
  },
  {
    id: "rooster",
    name: "Rooster",
    emoji: "🐓",
    photo: "assets/images/rooster.jpg",
    fallbackColors: ["#ef4444", "#f97316"],
    description: "Your worst nightmare at 5:30 AM. Literally an alarm clock with feathers.",
    popup: "WAKE UP! PARTY TIME AT 5 AM!",
    danceClass: "dance-9",
    color: "#ef4444",
    personalityTitle: "The Morning Alarm Menace",
    personalityBadge: "📢 Zero Snooze Button",
    personalityDesc: "You have way too much energy before noon. You send 'GOOD MORNING!!' texts in all caps and genuinely mean it.",
    stats: ["Decibels: 110dB", "Early Bird: 100%", "Mercy: None"],
  },
  {
    id: "horse",
    name: "Horse",
    emoji: "🐴",
    photo: "assets/images/horse.jpg",
    fallbackColors: ["#d97706", "#78350f"],
    description: "Majestic hair flip, zero brakes, sprints across the room for no reason.",
    popup: "HOLD YOUR HORSES! YEEHAW!",
    danceClass: "dance-10",
    color: "#f59e0b",
    personalityTitle: "The Majestic Speed Demon",
    personalityBadge: "💨 Fabulous Mane Energy",
    personalityDesc: "You're always sprinting somewhere in dramatic slow motion. Hair on point, cardio unmatched, mildly dramatic.",
    stats: ["Speed: 98%", "Hair Flip: 100%", "Brakes: Missing"],
  },
  {
    id: "sheep",
    name: "Sheep",
    emoji: "🐑",
    photo: "assets/images/sheep.jpg",
    fallbackColors: ["#ec4899", "#8b5cf6"],
    description: "90% fluff, 10% pure rock-and-roll rebellion in a wool sweater.",
    popup: "BAAA-D TO THE BONE!",
    danceClass: "dance-11",
    color: "#e879f9",
    personalityTitle: "The Cozy Cloud Rebel",
    personalityBadge: "☁️ Soft Outside, Wild Inside",
    personalityDesc: "People think you're quiet and sweet until the DJ plays your song—then you turn into a fluffy tornado.",
    stats: ["Fluffiness: 100%", "Cozy Factor: 99%", "Secret Rebel: Yes"],
  },
  {
    id: "tiger",
    name: "Tiger",
    emoji: "🐯",
    photo: "assets/images/tiger.jpg",
    fallbackColors: ["#f97316", "#dc2626"],
    description: "Wears designer stripes 24/7 and treats every hallway like a runway.",
    popup: "EYE OF THE PARTY TIGER!",
    danceClass: "dance-12",
    color: "#fb923c",
    personalityTitle: "The Neon Runway Apex",
    personalityBadge: "🔥 Fierce & Unstoppable",
    personalityDesc: "Bold, competitive, and always dressed to steal the spotlight. If there's a trophy, you're taking it home.",
    stats: ["Fierceness: 100%", "Style: Striped", "Confidence: Max"],
  },
];

// =========================================================
// AUDIO MANAGER (Real Animal Recordings + Controls + Fallback)
// =========================================================
const MAX_VOICE_DURATION_MS = 10000;

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.currentAudio = null;
    this.currentAnimalId = null;
    this.maxDurationTimer = null;
    this.activeOscillators = new Set();
    this.danceInterval = null;
    this.muted = false;
    this.volume = 0.85;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(isMuted) {
    this.muted = isMuted;
    if (this.muted) {
      this.stopAll();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.currentAudio) {
      this.currentAudio.volume = this.volume;
    }
  }

  _clearWaveIndicators() {
    document.querySelectorAll(".sound-wave.active").forEach((el) => {
      if (el.id !== "quiz-wave") el.classList.remove("active");
    });
    document.querySelectorAll(".animal-card.playing").forEach((el) => {
      el.classList.remove("playing");
    });
  }

  _setWavePlaying(animalId, isPlaying) {
    const heroWave = document.getElementById("hero-wave");
    const cardWave = document.getElementById(`wave-${animalId}`);
    const card = document.getElementById(`card-${animalId}`);

    if (isPlaying) {
      if (heroWave) heroWave.classList.add("active");
      if (cardWave) cardWave.classList.add("active");
      if (card) card.classList.add("playing");
    } else {
      if (heroWave) heroWave.classList.remove("active");
      if (cardWave) cardWave.classList.remove("active");
      if (card) card.classList.remove("playing");
    }
  }

  stopAll() {
    if (this.maxDurationTimer) {
      clearTimeout(this.maxDurationTimer);
      this.maxDurationTimer = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (_) {}
      this.currentAudio = null;
    }
    this.currentAnimalId = null;
    this._clearWaveIndicators();

    this.activeOscillators.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch (_) {}
    });
    this.activeOscillators.clear();
  }

  playAnimal(animalId) {
    // Requirement 6: Stop the previous sound before playing another animal
    this.stopAll();

    if (this.muted) return;

    const path = SOUND_PATHS[animalId];
    if (!path) {
      this.playSynthAnimal(animalId);
      return;
    }

    const audio = new Audio(path);
    audio.volume = this.volume;
    this.currentAudio = audio;
    this.currentAnimalId = animalId;

    audio.addEventListener("play", () => {
      if (this.currentAudio === audio) {
        this._setWavePlaying(animalId, true);
        clearTimeout(this.maxDurationTimer);
        this.maxDurationTimer = setTimeout(() => {
          if (this.currentAudio === audio) {
            this.stopAll();
          }
        }, MAX_VOICE_DURATION_MS);
      }
    });

    const onDone = () => {
      if (this.currentAudio === audio) {
        clearTimeout(this.maxDurationTimer);
        this.maxDurationTimer = null;
        this._setWavePlaying(animalId, false);
        this.currentAudio = null;
        this.currentAnimalId = null;
      }
    };

    audio.addEventListener("ended", onDone);
    audio.addEventListener("pause", onDone);
    audio.addEventListener("error", () => {
      console.warn(`Audio file missing or unreadable for ${animalId}: ${path}.`);
      onDone();
      if (animalId === "chaii") {
        showFunnyPopup("🐼", "Chaii's audio file (assets/sounds/panda.ogg) is missing! Add it to play Panda voice.");
      } else {
        this.playSynthAnimal(animalId);
      }
    });

    audio.play().catch((err) => {
      console.warn(`Playback blocked/failed for ${animalId}:`, err);
      onDone();
      if (animalId === "chaii") {
        showFunnyPopup("🐼", "Could not play assets/sounds/panda.ogg. Make sure the file exists!");
      }
    });
  }

  _osc(type, freq, start, dur, gainVal = 0.25, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.03, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + dur + 0.02);
    this.activeOscillators.add(osc);
    osc.onended = () => this.activeOscillators.delete(osc);
    return osc;
  }

  playSynthAnimal(id) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    switch (id) {
      case "lion": // Deep rumbling roar
        this._osc("sawtooth", 140, 0, 0.75, 0.28, 65);
        this._osc("triangle", 95, 0.05, 0.7, 0.25, 52);
        break;
      case "monkey": // Rapid "oo-oo-aa-aa" chatter
        [0, 0.14, 0.28, 0.44].forEach((t, i) => {
          const f = i % 2 === 0 ? 520 : 760;
          this._osc("triangle", f, t, 0.11, 0.25, f * 1.28);
        });
        break;
      case "elephant": // Brassy trumpet sweep
        this._osc("sawtooth", 240, 0, 0.22, 0.22, 540);
        this._osc("sawtooth", 540, 0.2, 0.45, 0.24, 380);
        break;
      case "dog": // Crisp two-bark "woof woof!"
        this._osc("sawtooth", 260, 0, 0.12, 0.24, 130);
        this._osc("sawtooth", 290, 0.18, 0.14, 0.26, 120);
        break;
      case "cat": // Expressive "meee-oww"
        this._osc("sine", 520, 0, 0.22, 0.24, 780);
        this._osc("triangle", 780, 0.2, 0.35, 0.2, 410);
        break;
      case "cow": // Long resonant "moooooo"
        this._osc("sawtooth", 135, 0, 0.85, 0.2, 110);
        this._osc("sine", 135, 0, 0.85, 0.18, 112);
        break;
      case "frog": // Double ribbit
        this._osc("square", 180, 0, 0.09, 0.18, 360);
        this._osc("square", 190, 0.16, 0.11, 0.2, 420);
        break;
      case "duck": // Nasal quack-quack-quack
        [0, 0.16, 0.32].forEach((t) => {
          this._osc("sawtooth", 420, t, 0.1, 0.22, 290);
        });
        break;
      case "rooster": // Cock-a-doodle-doo cadence
        this._osc("sawtooth", 520, 0, 0.11, 0.2, 620);
        this._osc("sawtooth", 620, 0.13, 0.11, 0.2, 540);
        this._osc("sawtooth", 660, 0.26, 0.12, 0.22, 760);
        this._osc("sawtooth", 780, 0.4, 0.35, 0.24, 590);
        break;
      case "horse": // Vibrato whinny
        [0, 0.09, 0.18, 0.27, 0.36].forEach((t, i) => {
          this._osc("sawtooth", 680 - i * 55, t, 0.08, 0.18, 520 - i * 40);
        });
        break;
      case "sheep": // Tremolo "baaaa"
        [0, 0.08, 0.16, 0.24, 0.32].forEach((t) => {
          this._osc("triangle", 330, t, 0.07, 0.22, 290);
        });
        break;
      case "tiger": // Fierce double snarl
        this._osc("sawtooth", 170, 0, 0.32, 0.26, 85);
        this._osc("sawtooth", 210, 0.34, 0.4, 0.24, 70);
        break;
      default:
        this._osc("sine", 440, 0, 0.25, 0.2, 660);
    }
  }

  playTick() {
    if (this.muted) return;
    this._osc("triangle", 880, 0, 0.03, 0.12 * this.volume, 440);
  }

  playSuccess() {
    if (this.muted) return;
    this._osc("triangle", 523.25, 0, 0.12, 0.22 * this.volume);
    this._osc("triangle", 659.25, 0.11, 0.12, 0.22 * this.volume);
    this._osc("triangle", 783.99, 0.22, 0.22, 0.24 * this.volume);
  }

  playWrong() {
    if (this.muted) return;
    this._osc("sawtooth", 220, 0, 0.18, 0.2 * this.volume, 160);
    this._osc("sawtooth", 160, 0.18, 0.25, 0.2 * this.volume, 110);
  }

  startDanceBeat() {
    this.stopDanceBeat();
    const sfxEnabled = document.getElementById("dance-sfx-checkbox")?.checked;
    if (!sfxEnabled) return;

    const triggerDanceSound = () => {
      if (!document.getElementById("dance-sfx-checkbox")?.checked) return;
      const pick = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
      this.playAnimal(pick.id);
    };
    triggerDanceSound();
    this.danceInterval = setInterval(triggerDanceSound, 2200);
  }

  stopDanceBeat() {
    if (this.danceInterval) {
      clearInterval(this.danceInterval);
      this.danceInterval = null;
    }
    this.stopAll();
  }
}

const soundEngine = new SoundEngine();

// Master Sound ON/OFF, Volume & Cancel All Sounds Controls
const soundToggleBtn = document.getElementById("sound-toggle-btn");
const volumeSlider = document.getElementById("volume-slider");
const cancelSoundsBtn = document.getElementById("cancel-sounds-btn");

soundToggleBtn.addEventListener("click", () => {
  const nextMuted = !soundEngine.muted;
  soundEngine.setMuted(nextMuted);
  soundToggleBtn.textContent = nextMuted ? "🔇" : "🔊";
  soundToggleBtn.classList.toggle("muted", nextMuted);
  showFunnyPopup(nextMuted ? "🔇" : "🔊", nextMuted ? "Sound Muted! Shhh..." : "Sound ON! Let's Party!");
});

volumeSlider.addEventListener("input", (e) => {
  const val = Number(e.target.value) / 100;
  soundEngine.setVolume(val);
  if (val === 0 && !soundEngine.muted) {
    soundEngine.setMuted(true);
    soundToggleBtn.textContent = "🔇";
    soundToggleBtn.classList.add("muted");
  } else if (val > 0 && soundEngine.muted) {
    soundEngine.setMuted(false);
    soundToggleBtn.textContent = "🔊";
    soundToggleBtn.classList.remove("muted");
  }
});

function cancelAllSounds() {
  soundEngine.stopAll();
  soundEngine.stopDanceBeat();
  if (typeof stopVipDanceParty === "function") {
    stopVipDanceParty();
  }
  const danceSfxCheckbox = document.getElementById("dance-sfx-checkbox");
  if (danceSfxCheckbox && danceSfxCheckbox.checked) {
    danceSfxCheckbox.checked = false;
  }
  if (typeof chaosAudioSilenced !== "undefined") {
    chaosAudioSilenced = true;
  }
  showFunnyPopup("🔇", "ALL SOUNDS CANCELLED! Jungle silence restored.");
}

cancelSoundsBtn.addEventListener("click", cancelAllSounds);

// Render Audio Source Credits in Footer
(function renderAudioCredits() {
  const grid = document.getElementById("audio-credits-grid");
  if (!grid) return;
  grid.innerHTML = ANIMALS.map((animal) => {
    const c = AUDIO_CREDITS[animal.id];
    if (!c) return "";
    return `
      <div class="credit-item">
        <div><strong>${animal.emoji} ${animal.name}</strong> — ${c.license}</div>
        <div>By: ${c.artist}</div>
        <a href="${c.url}" target="_blank" rel="noopener noreferrer">Wikimedia Commons Source ↗</a>
      </div>
    `;
  }).join("");
})();

// =========================================================
// GLOBAL STATE & DOM REFERENCES
// =========================================================
let totalInteractions = 0;
const animalClickCounts = {};
ANIMALS.forEach((a) => (animalClickCounts[a.id] = 0));

const navInteractionCountEl = document.getElementById("nav-interaction-count");
const heroInteractionCountEl = document.getElementById("hero-interaction-count");
const heroWaveEl = document.getElementById("hero-wave");
const popupContainer = document.getElementById("popup-container");

function incrementInteraction(animalId = null) {
  totalInteractions++;
  navInteractionCountEl.textContent = totalInteractions;
  heroInteractionCountEl.textContent = totalInteractions;

  if (animalId && animalClickCounts[animalId] !== undefined) {
    animalClickCounts[animalId]++;
    const badge = document.getElementById(`count-${animalId}`);
    if (badge) badge.textContent = `${animalClickCounts[animalId]} clicks`;
  }

  heroWaveEl.classList.add("active");
  clearTimeout(heroWaveEl._t);
  heroWaveEl._t = setTimeout(() => heroWaveEl.classList.remove("active"), 700);
}

function showFunnyPopup(emoji, message) {
  const popup = document.createElement("div");
  popup.className = "funny-popup";
  popup.innerHTML = `<span class="pop-emoji">${emoji}</span><span>${message}</span>`;
  popupContainer.appendChild(popup);
  setTimeout(() => popup.remove(), 2900);
}

// =========================================================
// PRELOADER, THEME TOGGLE, NAVBAR & BACKGROUND DECOR
// =========================================================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("fade-out");
  }, 900);
});

const themeToggleBtn = document.getElementById("theme-toggle");
themeToggleBtn.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  themeToggleBtn.querySelector(".theme-icon").textContent = isDark ? "☀️" : "🌙";
});

const navToggleBtn = document.getElementById("nav-toggle");
const navLinksEl = document.getElementById("nav-links");
navToggleBtn.addEventListener("click", () => {
  navLinksEl.classList.toggle("open");
});
navLinksEl.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinksEl.classList.remove("open"));
});

// Generate floating bubbles & stars in the background
(function initBackgroundDecor() {
  const bubblesEl = document.getElementById("floating-bubbles");
  const starsEl = document.getElementById("floating-stars");

  for (let i = 0; i < 16; i++) {
    const b = document.createElement("div");
    b.className = "bg-bubble";
    const size = 18 + Math.random() * 42;
    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${Math.random() * 100}%`;
    b.style.animationDuration = `${8 + Math.random() * 10}s`;
    b.style.animationDelay = `${Math.random() * 8}s`;
    bubblesEl.appendChild(b);
  }

  const starIcons = ["✨", "⭐", "🌟", "💫"];
  for (let i = 0; i < 20; i++) {
    const s = document.createElement("span");
    s.className = "bg-star";
    s.textContent = starIcons[i % starIcons.length];
    s.style.top = `${Math.random() * 95}%`;
    s.style.left = `${Math.random() * 95}%`;
    s.style.animationDelay = `${Math.random() * 3}s`;
    starsEl.appendChild(s);
  }
})();

// =========================================================
// CONFETTI ENGINE (CANVAS)
// =========================================================
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiParticles = [];
let confettiAnimId = null;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function launchConfetti(amount = 90) {
  const colors = ["#ffd93d", "#ff2e93", "#00d4ff", "#00f59b", "#a855f7", "#ff7b00"];
  for (let i = 0; i < amount; i++) {
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: -15 - Math.random() * 120,
      w: 8 + Math.random() * 8,
      h: 6 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 6,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
  if (!confettiAnimId) animateConfetti();
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vRot;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.restore();
  });

  confettiParticles = confettiParticles.filter((p) => p.y < confettiCanvas.height + 30);
  if (confettiParticles.length > 0) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimId = null;
  }
}

// =========================================================
// 3. ANIMAL SOUND PLAYGROUND
// =========================================================
const animalGridEl = document.getElementById("animal-grid");

function triggerAnimalCard(animal) {
  soundEngine.playAnimal(animal.id);
  incrementInteraction(animal.id);
  showFunnyPopup(animal.emoji, `${animal.name.toUpperCase()}: "${animal.popup}"`);

  const card = document.getElementById(`card-${animal.id}`);
  const wave = document.getElementById(`wave-${animal.id}`);
  if (card) {
    card.classList.add("playing");
    clearTimeout(card._t);
    card._t = setTimeout(() => card.classList.remove("playing"), 650);
  }
  if (wave) {
    wave.classList.add("active");
    clearTimeout(wave._t);
    wave._t = setTimeout(() => wave.classList.remove("active"), 750);
  }
}

function renderAnimalCards() {
  animalGridEl.innerHTML = "";
  
  ANIMALS.forEach((animal) => {
    const card = document.createElement("article");
    card.className = "animal-card";
    card.id = `card-${animal.id}`;
    card.setAttribute("tabindex", "0");

    const fallbackSrc = makeFallbackPhoto(animal.emoji, animal.fallbackColors[0], animal.fallbackColors[1]);

    card.innerHTML = `
      <div class="card-media">
        <img class="card-photo" src="${animal.photo}" alt="${animal.name}" loading="lazy" />
        <div class="card-photo-overlay"></div>
        <span class="card-emoji-badge">${animal.emoji}</span>
        <span class="card-click-badge" id="count-${animal.id}">0 clicks</span>
      </div>
      <div class="card-body">
        <div class="card-header-row">
          <h3 class="card-title">${animal.name}</h3>
          <div class="sound-wave" id="wave-${animal.id}">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
        <p class="card-desc">${animal.description}</p>
        <button type="button" class="card-play-btn">🔊 Play ${animal.name} Sound</button>
      </div>
    `;

    const img = card.querySelector(".card-photo");
    img.addEventListener("error", () => {
      if (img.src !== fallbackSrc) img.src = fallbackSrc;
    });

    card.addEventListener("click", () => triggerAnimalCard(animal));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerAnimalCard(animal);
      }
    });

    animalGridEl.appendChild(card);
  });
}
renderAnimalCards();

// Hero Buttons
document.getElementById("hero-random-btn").addEventListener("click", () => {
  const randomAnimal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  triggerAnimalCard(randomAnimal);
});

// 5 Jungle Bosses Dock in Hero
document.querySelectorAll(".boss-mini-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    const animalId = btn.getAttribute("data-animal");
    const animal = ANIMALS.find((a) => a.id === animalId);
    if (animal) triggerAnimalCard(animal);
  });
});

// Exclusive Animals: CHAII Profile Card
let chaiiClicks = 0;
const chaiiCard = document.getElementById("card-chaii");
const chaiiPlayBtn = document.getElementById("chaii-play-btn");
const chaiiCancelBtn = document.getElementById("chaii-cancel-btn");
const chaiiCountBadge = document.getElementById("count-chaii");

function triggerChaiiCard() {
  chaiiClicks++;
  if (chaiiCountBadge) chaiiCountBadge.textContent = `${chaiiClicks} clicks`;
  incrementInteraction();
  soundEngine.playAnimal("chaii");
  showFunnyPopup("🐼", "CHAII (Panda): \"Chai Break & Panda Hugs Activated! ☕🐼\"");
  startVipDanceParty("Chaii ☕");
}

if (chaiiCard) {
  chaiiCard.addEventListener("click", (e) => {
    if (e.target.closest("#chaii-cancel-btn")) return;
    triggerChaiiCard();
  });
  chaiiCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerChaiiCard();
    }
  });
}

if (chaiiPlayBtn) {
  chaiiPlayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerChaiiCard();
  });
}

if (chaiiCancelBtn) {
  chaiiCancelBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    soundEngine.stopAll();
    showFunnyPopup("🔇", "Chaii's voice cancelled!");
  });
}

// Exclusive Animals: CHOTII Profile Card
let chotiiClicks = 0;
const chotiiCard = document.getElementById("card-chotii");
const chotiiPlayBtn = document.getElementById("chotii-play-btn");
const chotiiCancelBtn = document.getElementById("chotii-cancel-btn");
const chotiiCountBadge = document.getElementById("count-chotii");

function triggerChotiiCard() {
  chotiiClicks++;
  if (chotiiCountBadge) chotiiCountBadge.textContent = `${chotiiClicks} clicks`;
  incrementInteraction();
  soundEngine.playAnimal("chotii");
  showFunnyPopup("😼", "CHUMAN: \"Royal Cat Mode Activated! Bring treats!\"");
  startVipDanceParty("Chuman 🐱");
}

if (chotiiCard) {
  chotiiCard.addEventListener("click", (e) => {
    if (e.target.closest("#chotii-cancel-btn")) return;
    triggerChotiiCard();
  });
  chotiiCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerChotiiCard();
    }
  });
}

if (chotiiPlayBtn) {
  chotiiPlayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerChotiiCard();
  });
}

if (chotiiCancelBtn) {
  chotiiCancelBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    soundEngine.stopAll();
    showFunnyPopup("🔇", "Chuman's voice cancelled!");
  });
}

// Exclusive Animals: LAVANYA Profile Card
let lavanyaClicks = 0;
const lavanyaCard = document.getElementById("card-lavanya");
const lavanyaPlayBtn = document.getElementById("lavanya-play-btn");
const lavanyaCancelBtn = document.getElementById("lavanya-cancel-btn");
const lavanyaCountBadge = document.getElementById("count-lavanya");

function triggerLavanyaCard() {
  lavanyaClicks++;
  if (lavanyaCountBadge) lavanyaCountBadge.textContent = `${lavanyaClicks} clicks`;
  incrementInteraction();
  soundEngine.playAnimal("lavanya");
  showFunnyPopup("🐒", "LAVANYA: \"Chaos & Giggles Mode Activated!\"");
  startVipDanceParty("Lavanya 🐒");
}

if (lavanyaCard) {
  lavanyaCard.addEventListener("click", (e) => {
    if (e.target.closest("#lavanya-cancel-btn")) return;
    triggerLavanyaCard();
  });
  lavanyaCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerLavanyaCard();
    }
  });
}

if (lavanyaPlayBtn) {
  lavanyaPlayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerLavanyaCard();
  });
}

if (lavanyaCancelBtn) {
  lavanyaCancelBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    soundEngine.stopAll();
    showFunnyPopup("🔇", "Lavanya's voice cancelled!");
  });
}

// Exclusive Animals: RIYA Profile Card
let riyaClicks = 0;
const riyaCard = document.getElementById("card-riya");
const riyaPlayBtn = document.getElementById("riya-play-btn");
const riyaCancelBtn = document.getElementById("riya-cancel-btn");
const riyaCountBadge = document.getElementById("count-riya");

function triggerRiyaCard() {
  riyaClicks++;
  if (riyaCountBadge) riyaCountBadge.textContent = `${riyaClicks} clicks`;
  incrementInteraction();
  soundEngine.playAnimal("riya");
  showFunnyPopup("🐶", "RIYA: \"Happy Puppy Energy Mode Activated! 🐾\"");
  startVipDanceParty("Riya 🐶");
}

if (riyaCard) {
  riyaCard.addEventListener("click", (e) => {
    if (e.target.closest("#riya-cancel-btn")) return;
    triggerRiyaCard();
  });
  riyaCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerRiyaCard();
    }
  });
}

if (riyaPlayBtn) {
  riyaPlayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerRiyaCard();
  });
}

if (riyaCancelBtn) {
  riyaCancelBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    soundEngine.stopAll();
    showFunnyPopup("🔇", "Riya's voice cancelled!");
  });
}

// =========================================================
// 3B. EXCLUSIVE VIP DANCE PARTY — "PATLI KAMARIYA MORI"
// https://youtu.be/o5vBCsINPTs (Cute Cats Dance Edition)
// =========================================================
let isVipDancing = false;
let ytDancePlayer = null;
let ytDanceReady = false;

// YouTube IFrame API Callback
window.onYouTubeIframeAPIReady = function () {
  initYouTubeDancePlayer();
};

function initYouTubeDancePlayer() {
  if (ytDancePlayer || typeof YT === "undefined" || !YT.Player) return;
  try {
    ytDancePlayer = new YT.Player("yt-dance-player", {
      height: "100%",
      width: "100%",
      videoId: "o5vBCsINPTs",
      playerVars: {
        autoplay: 0,
        controls: 1,
        modestbranding: 1,
        rel: 0,
        loop: 1,
        playlist: "o5vBCsINPTs",
        playsinline: 1,
      },
      events: {
        onReady: (event) => {
          ytDanceReady = true;
          if (isVipDancing) {
            playYouTubeSong();
          }
        },
      },
    });
  } catch (err) {
    console.warn("YouTube player initialization failed, fallback iframe will be used:", err);
  }
}

// Fallback if window.YT is already loaded
if (typeof YT !== "undefined" && YT.Player) {
  initYouTubeDancePlayer();
}

function playYouTubeSong() {
  const container = document.getElementById("youtube-dance-container");
  if (ytDancePlayer && ytDanceReady && typeof ytDancePlayer.playVideo === "function") {
    try {
      ytDancePlayer.unMute();
      ytDancePlayer.setVolume(Math.round(soundEngine.volume * 100));
      ytDancePlayer.playVideo();
      return;
    } catch (e) {
      console.warn("ytDancePlayer.playVideo failed, using fallback iframe:", e);
    }
  }

  // Fallback: Inject responsive autoplay iframe
  if (container) {
    container.innerHTML = `<iframe id="fallback-yt-iframe" style="width:100%;height:100%;border:none;border-radius:10px;" src="https://www.youtube.com/embed/o5vBCsINPTs?autoplay=1&enablejsapi=1&loop=1&playlist=o5vBCsINPTs" title="Patli Kamariya Mori Cute Cats Dance" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
}

function pauseYouTubeSong() {
  if (ytDancePlayer && typeof ytDancePlayer.pauseVideo === "function") {
    try {
      ytDancePlayer.pauseVideo();
    } catch (e) {}
  }
  const fallbackIframe = document.getElementById("fallback-yt-iframe");
  if (fallbackIframe) {
    try {
      fallbackIframe.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    } catch (e) {}
    fallbackIframe.src = "about:blank";
  }
}

function startVipDanceParty(sourceName = "Exclusive Animals") {
  if (isVipDancing) {
    launchConfetti(45);
    showFunnyPopup("😻", `🎉 Dance Party already buzzing! ${sourceName} keeps the beat rolling! 🔥`);
    return;
  }
  isVipDancing = true;

  // 1. Update UI Elements
  const vipBtn = document.getElementById("vip-dance-trigger-btn");
  const stopBtn = document.getElementById("vip-dance-stop-btn");
  const statusBadge = document.getElementById("vip-dance-badge");
  const dock = document.getElementById("vip-dance-player-dock");

  if (vipBtn) vipBtn.classList.add("hidden");
  if (stopBtn) stopBtn.classList.remove("hidden");
  if (statusBadge) statusBadge.classList.remove("hidden");
  if (dock) {
    dock.classList.remove("hidden");
    dock.classList.remove("minimized");
  }

  // 2. Start Dancing for ALL 12 Playground Animals
  ANIMALS.forEach((animal) => {
    const card = document.getElementById(`card-${animal.id}`);
    if (card) {
      card.classList.add(animal.danceClass, "vip-dancing-glow");
    }
  });

  // 3. Start Dancing for ALL 4 Exclusive Animals (Activate Cartoon Dancers!)
  const chaii = document.getElementById("card-chaii");
  if (chaii) chaii.classList.add("dance-exclusive-chaii", "dancing", "cartoon-mode");

  const chotii = document.getElementById("card-chotii");
  if (chotii) chotii.classList.add("dance-exclusive-chotii", "dancing", "cartoon-mode");

  const lavanya = document.getElementById("card-lavanya");
  if (lavanya) lavanya.classList.add("dance-exclusive-lavanya", "dancing", "cartoon-mode");

  const riya = document.getElementById("card-riya");
  if (riya) riya.classList.add("dance-exclusive-riya", "dancing", "cartoon-mode");

  // Also dance the main stage if present
  const danceStage = document.getElementById("dance-stage-card");
  if (danceStage) danceStage.classList.add("dancing");

  // 4. Start the Music (Patli Kamariya Mori)
  playYouTubeSong();

  // 5. FX: Confetti & Funny Announcement
  launchConfetti(90);
  showFunnyPopup("😻💃", "🔥 ALL ANIMALS ARE DANCING TO PATLI KAMARIYA MORI! 🐱🔥");
}

function stopVipDanceParty() {
  if (!isVipDancing) return;
  isVipDancing = false;

  const vipBtn = document.getElementById("vip-dance-trigger-btn");
  const stopBtn = document.getElementById("vip-dance-stop-btn");
  const statusBadge = document.getElementById("vip-dance-badge");
  const dock = document.getElementById("vip-dance-player-dock");

  if (vipBtn) vipBtn.classList.remove("hidden");
  if (stopBtn) stopBtn.classList.add("hidden");
  if (statusBadge) statusBadge.classList.add("hidden");
  if (dock) dock.classList.add("hidden");

  // Remove dance from 12 playground animals
  ANIMALS.forEach((animal) => {
    const card = document.getElementById(`card-${animal.id}`);
    if (card) {
      card.classList.remove(animal.danceClass, "vip-dancing-glow");
    }
  });

  // Remove dance from exclusive animals
  const chaii = document.getElementById("card-chaii");
  if (chaii) {
    chaii.classList.remove("dance-exclusive-chaii", "dancing");
    if (!manualCartoonMode) chaii.classList.remove("cartoon-mode");
  }

  const chotii = document.getElementById("card-chotii");
  if (chotii) {
    chotii.classList.remove("dance-exclusive-chotii", "dancing");
    if (!manualCartoonMode) chotii.classList.remove("cartoon-mode");
  }

  const lavanya = document.getElementById("card-lavanya");
  if (lavanya) {
    lavanya.classList.remove("dance-exclusive-lavanya", "dancing");
    if (!manualCartoonMode) lavanya.classList.remove("cartoon-mode");
  }

  const riya = document.getElementById("card-riya");
  if (riya) {
    riya.classList.remove("dance-exclusive-riya", "dancing");
    if (!manualCartoonMode) riya.classList.remove("cartoon-mode");
  }

  const danceStage = document.getElementById("dance-stage-card");
  if (danceStage && !isDancing) danceStage.classList.remove("dancing");

  pauseYouTubeSong();
  showFunnyPopup("🛑", "VIP Dance Party stopped! The animals are taking a quick water break. 💧");
}

// Attach VIP Dance Event Listeners
const vipDanceTriggerBtn = document.getElementById("vip-dance-trigger-btn");
const vipDanceStopBtn = document.getElementById("vip-dance-stop-btn");
const vipDockMinimizeBtn = document.getElementById("vip-dock-minimize-btn");
const vipDockCloseBtn = document.getElementById("vip-dock-close-btn");
const vipDockStopAction = document.getElementById("vip-dock-stop-action");

let manualCartoonMode = false;
const cartoonToggleBtn = document.getElementById("cartoon-toggle-btn");
if (cartoonToggleBtn) {
  cartoonToggleBtn.addEventListener("click", () => {
    manualCartoonMode = !manualCartoonMode;
    ["chaii", "chotii", "lavanya", "riya"].forEach((id) => {
      const card = document.getElementById(`card-${id}`);
      if (card) {
        card.classList.toggle("cartoon-mode", manualCartoonMode);
      }
    });
    cartoonToggleBtn.textContent = manualCartoonMode
      ? "📸 Switch to Photo View"
      : "🎭 Switch to Cartoon Dancers View";
    showFunnyPopup(
      manualCartoonMode ? "🎭" : "📸",
      manualCartoonMode
        ? "CARTOON DANCERS ACTIVATED! Real faces on dancing cartoon bodies! 🕺✨"
        : "Switched back to original photos."
    );
  });
}

if (vipDanceTriggerBtn) {
  vipDanceTriggerBtn.addEventListener("click", () => startVipDanceParty("VIP Dance Button"));
}
if (vipDanceStopBtn) {
  vipDanceStopBtn.addEventListener("click", stopVipDanceParty);
}
if (vipDockCloseBtn) {
  vipDockCloseBtn.addEventListener("click", stopVipDanceParty);
}
if (vipDockStopAction) {
  vipDockStopAction.addEventListener("click", stopVipDanceParty);
}
if (vipDockMinimizeBtn) {
  vipDockMinimizeBtn.addEventListener("click", () => {
    const dock = document.getElementById("vip-dance-player-dock");
    if (dock) dock.classList.toggle("minimized");
  });
}

// =========================================================
// 4. CRAZY ANIMAL CHAOS BUTTON
// =========================================================
const activateChaosBtn = document.getElementById("activate-chaos-btn");
const heroChaosBtn = document.getElementById("hero-chaos-btn");
const stopChaosBtn = document.getElementById("stop-chaos-btn");
const chaosBanner = document.getElementById("chaos-banner");
const chaosTimerEl = document.getElementById("chaos-timer");
const chaosStatusText = document.getElementById("chaos-status-text");
const chaosEmojiLayer = document.getElementById("chaos-emoji-layer");

let chaosActive = false;
let chaosAudioSilenced = false;
let chaosInterval = null;
let chaosCountdownInterval = null;
let chaosEndTimeout = null;

function spawnChaosEmoji() {
  const el = document.createElement("span");
  el.className = "chaos-floater";
  const randomAnimal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  el.textContent = randomAnimal.emoji;
  el.style.left = `${Math.random() * 94}%`;
  chaosEmojiLayer.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function startChaosMode() {
  if (chaosActive) return;
  chaosActive = true;
  chaosAudioSilenced = false;
  let secondsLeft = 8;

  document.body.classList.add("chaos-active");
  chaosBanner.classList.remove("hidden");
  stopChaosBtn.classList.remove("hidden");
  activateChaosBtn.disabled = true;
  chaosTimerEl.textContent = secondsLeft;
  chaosStatusText.textContent = "Status: 🔥 TOTAL JUNGLE MAYHEM IN PROGRESS! 🔥";

  document.querySelectorAll(".animal-card").forEach((c) => c.classList.add("chaos-mode"));
  launchConfetti(130);

  const chaosStep = () => {
    const pick = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    if (!chaosAudioSilenced) {
      soundEngine.playAnimal(pick.id);
    }
    incrementInteraction(pick.id);
    showFunnyPopup(pick.emoji, pick.popup);
    spawnChaosEmoji();
    spawnChaosEmoji();
  };

  chaosStep();
  chaosInterval = setInterval(chaosStep, 750);

  chaosCountdownInterval = setInterval(() => {
    secondsLeft--;
    chaosTimerEl.textContent = Math.max(0, secondsLeft);
  }, 1000);

  chaosEndTimeout = setTimeout(stopChaosMode, 8000);
}

function stopChaosMode() {
  if (!chaosActive) return;
  chaosActive = false;

  clearInterval(chaosInterval);
  clearInterval(chaosCountdownInterval);
  clearTimeout(chaosEndTimeout);
  chaosInterval = null;
  chaosCountdownInterval = null;
  chaosEndTimeout = null;

  soundEngine.stopAll();
  document.body.classList.remove("chaos-active");
  chaosBanner.classList.add("hidden");
  stopChaosBtn.classList.add("hidden");
  activateChaosBtn.disabled = false;
  chaosStatusText.textContent = "Status: Chaos survived! Jungle is resting... for now.";

  document.querySelectorAll(".animal-card").forEach((c) => c.classList.remove("chaos-mode"));
}

activateChaosBtn.addEventListener("click", startChaosMode);
heroChaosBtn.addEventListener("click", () => {
  document.getElementById("playground").scrollIntoView({ behavior: "smooth" });
  startChaosMode();
});
stopChaosBtn.addEventListener("click", stopChaosMode);

// =========================================================
// 5. ANIMAL DANCE PARTY
// =========================================================
const startDanceBtn = document.getElementById("start-dance-btn");
const stopDanceBtn = document.getElementById("stop-dance-btn");
const danceStageCard = document.getElementById("dance-stage-card");
const danceHeadline = document.getElementById("dance-headline");
const danceBanner = document.getElementById("dance-banner");

let isDancing = false;

function startDanceParty() {
  if (isDancing) return;
  isDancing = true;

  danceStageCard.classList.add("dancing");
  danceBanner.classList.remove("hidden");
  stopDanceBtn.classList.remove("hidden");
  startDanceBtn.classList.add("hidden");
  danceHeadline.textContent = "🔥 THE JUNGLE IS ON FIRE! 🔥";

  ANIMALS.forEach((animal) => {
    const card = document.getElementById(`card-${animal.id}`);
    if (card) card.classList.add(animal.danceClass);
  });

  soundEngine.startDanceBeat();
  launchConfetti(70);
  showFunnyPopup("💃", "THE JUNGLE IS ON FIRE! ALL 12 ANIMALS ARE GROOVING!");
}

function stopDanceParty() {
  if (!isDancing) return;
  isDancing = false;

  danceStageCard.classList.remove("dancing");
  danceBanner.classList.add("hidden");
  stopDanceBtn.classList.add("hidden");
  startDanceBtn.classList.remove("hidden");
  danceHeadline.textContent = "Ready to drop the jungle beat?";

  ANIMALS.forEach((animal) => {
    const card = document.getElementById(`card-${animal.id}`);
    if (card) card.classList.remove(animal.danceClass);
  });

  soundEngine.stopDanceBeat();
}

startDanceBtn.addEventListener("click", startDanceParty);
stopDanceBtn.addEventListener("click", stopDanceParty);

// =========================================================
// 6. GUESS THE ANIMAL SOUND GAME
// =========================================================
const QUIZ_TOTAL_ROUNDS = 6;
const quizStartScreen = document.getElementById("quiz-start-screen");
const quizPlayScreen = document.getElementById("quiz-play-screen");
const quizResultScreen = document.getElementById("quiz-result-screen");

const quizCurrentNumEl = document.getElementById("quiz-current-num");
const quizTotalNumEl = document.getElementById("quiz-total-num");
const quizTimerEl = document.getElementById("quiz-timer");
const quizTimerPill = document.getElementById("quiz-timer-pill");
const quizScoreEl = document.getElementById("quiz-score");
const quizProgressFill = document.getElementById("quiz-progress-fill");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");

let quizQuestions = [];
let quizRoundIndex = 0;
let quizScore = 0;
let quizTimerInterval = null;
let quizTimeLeft = 15;
let quizLocked = false;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  quizQuestions = shuffle(ANIMALS).slice(0, QUIZ_TOTAL_ROUNDS);
  quizRoundIndex = 0;
  quizScore = 0;

  quizTotalNumEl.textContent = QUIZ_TOTAL_ROUNDS;
  quizScoreEl.textContent = "0";
  quizStartScreen.classList.add("hidden");
  quizResultScreen.classList.add("hidden");
  quizPlayScreen.classList.remove("hidden");

  loadQuizRound();
}

function loadQuizRound() {
  clearInterval(quizTimerInterval);
  quizLocked = false;
  quizTimeLeft = 15;
  quizTimerEl.textContent = quizTimeLeft;
  quizTimerPill.classList.remove("danger");
  quizFeedbackEl.classList.add("hidden");

  const currentAnimal = quizQuestions[quizRoundIndex];
  quizCurrentNumEl.textContent = quizRoundIndex + 1;
  quizProgressFill.style.width = `${(quizRoundIndex / QUIZ_TOTAL_ROUNDS) * 100}%`;

  const distractors = shuffle(ANIMALS.filter((a) => a.id !== currentAnimal.id)).slice(0, 3);
  const options = shuffle([currentAnimal, ...distractors]);

  quizOptionsEl.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.innerHTML = `<span>${opt.emoji}</span><span>${opt.name}</span>`;
    btn.addEventListener("click", () => handleQuizAnswer(opt, btn, currentAnimal));
    quizOptionsEl.appendChild(btn);
  });

  soundEngine.playAnimal(currentAnimal.id);

  quizTimerInterval = setInterval(() => {
    quizTimeLeft--;
    quizTimerEl.textContent = quizTimeLeft;
    if (quizTimeLeft <= 5) quizTimerPill.classList.add("danger");
    if (quizTimeLeft <= 0) {
      clearInterval(quizTimerInterval);
      handleQuizTimeout(currentAnimal);
    }
  }, 1000);
}

function handleQuizAnswer(selected, btn, correctAnimal) {
  if (quizLocked) return;
  quizLocked = true;
  clearInterval(quizTimerInterval);

  const allBtns = quizOptionsEl.querySelectorAll(".quiz-option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  quizFeedbackEl.classList.remove("hidden", "good", "bad");
  if (selected.id === correctAnimal.id) {
    quizScore++;
    quizScoreEl.textContent = quizScore;
    btn.classList.add("correct");
    quizFeedbackEl.classList.add("good");
    quizFeedbackEl.textContent = `🎉 Nailed it! ${correctAnimal.emoji} ${correctAnimal.name} says: "${correctAnimal.popup}"`;
    soundEngine.playSuccess();
    incrementInteraction(correctAnimal.id);
  } else {
    btn.classList.add("wrong");
    allBtns.forEach((b) => {
      if (b.textContent.includes(correctAnimal.name)) b.classList.add("correct");
    });
    quizFeedbackEl.classList.add("bad");
    quizFeedbackEl.textContent = `😅 Oops! That was ${correctAnimal.emoji} ${correctAnimal.name}!`;
    soundEngine.playWrong();
  }

  setTimeout(advanceQuiz, 1500);
}

function handleQuizTimeout(correctAnimal) {
  if (quizLocked) return;
  quizLocked = true;
  const allBtns = quizOptionsEl.querySelectorAll(".quiz-option-btn");
  allBtns.forEach((b) => {
    b.disabled = true;
    if (b.textContent.includes(correctAnimal.name)) b.classList.add("correct");
  });
  quizFeedbackEl.classList.remove("hidden", "good", "bad");
  quizFeedbackEl.classList.add("bad");
  quizFeedbackEl.textContent = `⏱️ Time's up! It was ${correctAnimal.emoji} ${correctAnimal.name}!`;
  soundEngine.playWrong();
  setTimeout(advanceQuiz, 1500);
}

function advanceQuiz() {
  quizRoundIndex++;
  if (quizRoundIndex < QUIZ_TOTAL_ROUNDS) {
    loadQuizRound();
  } else {
    showQuizResults();
  }
}

function showQuizResults() {
  quizProgressFill.style.width = "100%";
  quizPlayScreen.classList.add("hidden");
  quizResultScreen.classList.remove("hidden");

  document.getElementById("quiz-final-score").textContent = quizScore;
  document.getElementById("quiz-final-total").textContent = QUIZ_TOTAL_ROUNDS;

  const emojiEl = document.getElementById("quiz-result-emoji");
  const titleEl = document.getElementById("quiz-result-title");
  const msgEl = document.getElementById("quiz-result-message");

  if (quizScore === QUIZ_TOTAL_ROUNDS) {
    emojiEl.textContent = "👑🦁🏆";
    titleEl.textContent = "SUPREME JUNGLE DJ!";
    msgEl.textContent = "6/6! You speak fluent Lion, Frog, AND Rooster. Pure legend!";
    launchConfetti(100);
  } else if (quizScore >= 4) {
    emojiEl.textContent = "🎉🐵✨";
    titleEl.textContent = "CERTIFIED PARTY ANIMAL!";
    msgEl.textContent = "Great ears! The jungle council officially invites you to the VIP branch.";
    launchConfetti(60);
  } else if (quizScore >= 2) {
    emojiEl.textContent = "🦆🌴😅";
    titleEl.textContent = "JUNGLE TOURIST!";
    msgEl.textContent = "Not bad, though the Duck and Frog definitely tricked you a bit!";
  } else {
    emojiEl.textContent = "🙉🔇😂";
    titleEl.textContent = "DID YOU MUTE YOUR SPEAKERS?!";
    msgEl.textContent = "Even the Cow is laughing! Turn up the volume and redeem yourself!";
  }
}

document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);
document.getElementById("restart-quiz-btn").addEventListener("click", startQuiz);
document.getElementById("quiz-replay-btn").addEventListener("click", () => {
  if (quizQuestions[quizRoundIndex]) {
    soundEngine.playAnimal(quizQuestions[quizRoundIndex].id);
  }
});

// =========================================================
// 7. CRAZY ANIMAL ROULETTE
// =========================================================
const rouletteCanvas = document.getElementById("roulette-canvas");
const rCtx = rouletteCanvas.getContext("2d");
const spinWheelBtn = document.getElementById("spin-wheel-btn");
const spinTriggerBtn = document.getElementById("spin-trigger-btn");
const spinAgainBtn = document.getElementById("spin-again-btn");
const rouletteIdle = document.getElementById("roulette-idle");
const rouletteWinner = document.getElementById("roulette-winner");
const rouletteWinnerImg = document.getElementById("roulette-winner-img");
const rouletteWinnerName = document.getElementById("roulette-winner-name");
const rouletteWinnerDesc = document.getElementById("roulette-winner-desc");
const rouletteSoundBtn = document.getElementById("roulette-sound-btn");

let wheelAngle = 0; // radians
let wheelSpinning = false;
let currentRouletteAnimal = null;

function drawWheel(angle) {
  const cx = rouletteCanvas.width / 2;
  const cy = rouletteCanvas.height / 2;
  const radius = cx - 8;
  const sliceCount = ANIMALS.length;
  const sliceArc = (Math.PI * 2) / sliceCount;

  rCtx.clearRect(0, 0, rouletteCanvas.width, rouletteCanvas.height);

  ANIMALS.forEach((animal, i) => {
    const start = angle + i * sliceArc;
    const end = start + sliceArc;

    rCtx.beginPath();
    rCtx.moveTo(cx, cy);
    rCtx.arc(cx, cy, radius, start, end);
    rCtx.closePath();
    rCtx.fillStyle = animal.color;
    rCtx.fill();
    rCtx.lineWidth = 2.5;
    rCtx.strokeStyle = "#ffffff";
    rCtx.stroke();

    // Draw emoji + short name along slice
    rCtx.save();
    rCtx.translate(cx, cy);
    rCtx.rotate(start + sliceArc / 2);
    rCtx.textAlign = "right";
    rCtx.fillStyle = "#120726";
    rCtx.font = "bold 24px sans-serif";
    rCtx.fillText(animal.emoji, radius - 18, 8);
    rCtx.font = "bold 12px Fredoka, sans-serif";
    rCtx.fillText(animal.name.toUpperCase(), radius - 52, 5);
    rCtx.restore();
  });
}
drawWheel(wheelAngle);

function spinRoulette() {
  if (wheelSpinning) return;
  wheelSpinning = true;
  spinWheelBtn.disabled = true;
  spinTriggerBtn.disabled = true;

  const sliceArc = (Math.PI * 2) / ANIMALS.length;
  const chosenIndex = Math.floor(Math.random() * ANIMALS.length);

  // Pointer is at top (-PI / 2). We want slice center to align with -PI / 2.
  const targetSliceCenter = chosenIndex * sliceArc + sliceArc / 2;
  const extraSpins = (5 + Math.floor(Math.random() * 3)) * Math.PI * 2;
  const finalAngleMod = -Math.PI / 2 - targetSliceCenter;
  const startAngle = wheelAngle;
  // Ensure positive forward rotation
  let delta = finalAngleMod - (startAngle % (Math.PI * 2));
  if (delta < 0) delta += Math.PI * 2;
  const totalDelta = extraSpins + delta;

  const duration = 3600;
  const startTime = performance.now();
  let lastTickSlice = -1;

  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const easeOut = 1 - Math.pow(1 - t, 3);
    wheelAngle = startAngle + totalDelta * easeOut;
    drawWheel(wheelAngle);

    const currentSlice = Math.floor((((-Math.PI / 2 - wheelAngle) % (Math.PI * 2)) + Math.PI * 2) / sliceArc) % ANIMALS.length;
    if (currentSlice !== lastTickSlice) {
      lastTickSlice = currentSlice;
      soundEngine.playTick();
    }

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      wheelSpinning = false;
      spinWheelBtn.disabled = false;
      spinTriggerBtn.disabled = false;
      showRouletteResult(ANIMALS[chosenIndex]);
    }
  }

  requestAnimationFrame(step);
}

function showRouletteResult(animal) {
  currentRouletteAnimal = animal;
  rouletteIdle.classList.add("hidden");
  rouletteWinner.classList.remove("hidden");

  const fallback = makeFallbackPhoto(animal.emoji, animal.fallbackColors[0], animal.fallbackColors[1]);
  rouletteWinnerImg.src = animal.photo;
  rouletteWinnerImg.onerror = () => {
    if (rouletteWinnerImg.src !== fallback) rouletteWinnerImg.src = fallback;
  };

  rouletteWinnerName.textContent = `${animal.emoji} ${animal.name}`;
  rouletteWinnerDesc.textContent = `${animal.description} — "${animal.popup}"`;

  soundEngine.playAnimal(animal.id);
  incrementInteraction(animal.id);
  launchConfetti(55);
  showFunnyPopup(animal.emoji, `ROULETTE PICK: ${animal.name.toUpperCase()}!`);
}

spinWheelBtn.addEventListener("click", spinRoulette);
spinTriggerBtn.addEventListener("click", spinRoulette);
spinAgainBtn.addEventListener("click", spinRoulette);
rouletteSoundBtn.addEventListener("click", () => {
  if (currentRouletteAnimal) soundEngine.playAnimal(currentRouletteAnimal.id);
});

// =========================================================
// 8. ANIMAL PERSONALITY SCANNER
// =========================================================
const SCANNER_QUESTIONS = [
  {
    q: "1. It's 2:00 AM at the Jungle Party. Where are we finding you?",
    options: [
      { label: "👑 Giving a dramatic speech on a table", animals: ["lion", "tiger", "rooster"] },
      { label: "🍌 Stealing snacks from the VIP kitchen", animals: ["monkey", "duck", "dog"] },
      { label: "🪩 Owning the dance floor in slow-mo", animals: ["elephant", "horse", "frog"] },
      { label: "🛋️ Judging everyone from the cozy corner", animals: ["cat", "cow", "sheep"] },
    ],
  },
  {
    q: "2. Someone accidentally steps on your favorite shoes. Your reaction?",
    options: [
      { label: "😤 Dramatic roar, then forgive them for cake", animals: ["lion", "tiger"] },
      { label: "🤪 Laugh and challenge them to a dance battle", animals: ["monkey", "frog", "dog"] },
      { label: "😒 Silent stare of eternal judgment", animals: ["cat", "cow"] },
      { label: "📢 Announce it to the entire room at 110dB", animals: ["rooster", "elephant", "duck"] },
    ],
  },
  {
    q: "3. Pick your ultimate party fuel:",
    options: [
      { label: "🍕 Garlic bread & unlimited fries", animals: ["duck", "dog", "monkey"] },
      { label: "☕ Triple espresso shot at midnight", animals: ["frog", "rooster", "horse"] },
      { label: "🍓 Fancy fruit platter (VIP only)", animals: ["lion", "tiger", "cat"] },
      { label: "🥛 Midnight cereal & cozy vibes", animals: ["cow", "sheep", "elephant"] },
    ],
  },
  {
    q: "4. Choose your signature entrance move:",
    options: [
      { label: "💨 Sprinting in with wind-blown hair", animals: ["horse", "tiger"] },
      { label: "🐸 Doing a random backflip for no reason", animals: ["frog", "monkey"] },
      { label: "🎺 Making the floor shake with bass", animals: ["elephant", "cow"] },
      { label: "☁️ Arriving fashionably late in cozy style", animals: ["sheep", "cat", "duck"] },
    ],
  },
];

const scannerQuestionsEl = document.getElementById("scanner-questions");
const scannerQuizView = document.getElementById("scanner-quiz-view");
const scannerLoadingView = document.getElementById("scanner-loading-view");
const scannerResultView = document.getElementById("scanner-result-view");
let scannerResultAnimal = null;

function renderScannerQuestions() {
  scannerQuestionsEl.innerHTML = "";
  SCANNER_QUESTIONS.forEach((item, qIdx) => {
    const block = document.createElement("div");
    block.className = "scanner-q-block";
    block.innerHTML = `<h4>${item.q}</h4>`;

    const optsWrap = document.createElement("div");
    optsWrap.className = "scanner-q-options";

    item.options.forEach((opt, oIdx) => {
      const label = document.createElement("label");
      label.className = "scanner-opt-label";
      label.innerHTML = `
        <input type="radio" name="scan-q-${qIdx}" value="${oIdx}" ${oIdx === 0 ? "checked" : ""} />
        <span>${opt.label}</span>
      `;
      optsWrap.appendChild(label);
    });

    block.appendChild(optsWrap);
    scannerQuestionsEl.appendChild(block);
  });
}
renderScannerQuestions();

document.getElementById("run-scanner-btn").addEventListener("click", () => {
  const tally = {};
  ANIMALS.forEach((a) => (tally[a.id] = 0));

  SCANNER_QUESTIONS.forEach((item, qIdx) => {
    const checked = document.querySelector(`input[name="scan-q-${qIdx}"]:checked`);
    const optIdx = checked ? parseInt(checked.value, 10) : 0;
    item.options[optIdx].animals.forEach((id) => {
      tally[id] = (tally[id] || 0) + 1;
    });
  });

  // Pick highest scoring animal (break ties randomly for fun replayability)
  let maxScore = -1;
  let candidates = [];
  Object.entries(tally).forEach(([id, score]) => {
    if (score > maxScore) {
      maxScore = score;
      candidates = [id];
    } else if (score === maxScore) {
      candidates.push(id);
    }
  });
  const chosenId = candidates[Math.floor(Math.random() * candidates.length)];
  scannerResultAnimal = ANIMALS.find((a) => a.id === chosenId) || ANIMALS[0];

  // Run dramatic scan animation
  scannerQuizView.classList.add("hidden");
  scannerResultView.classList.add("hidden");
  scannerLoadingView.classList.remove("hidden");

  const progressEl = document.getElementById("scanner-progress");
  const statusMsgEl = document.getElementById("scanner-status-msg");
  const radarEmojiEl = document.getElementById("radar-emoji");
  const messages = [
    "Analyzing snack-stealing tendencies...",
    "Measuring dance-floor chaos levels...",
    "Consulting the Supreme Jungle Council...",
    "Match found! Preparing wild certificate...",
  ];

  let pct = 0;
  let msgIdx = 0;
  progressEl.style.width = "0%";

  const scanTimer = setInterval(() => {
    pct += 10;
    progressEl.style.width = `${pct}%`;
    radarEmojiEl.textContent = ANIMALS[Math.floor(Math.random() * ANIMALS.length)].emoji;
    if (pct % 30 === 0 && msgIdx < messages.length) {
      statusMsgEl.textContent = messages[msgIdx++];
    }
    if (pct >= 100) {
      clearInterval(scanTimer);
      revealScannerResult();
    }
  }, 150);
});

function revealScannerResult() {
  const animal = scannerResultAnimal;
  const userName = document.getElementById("scanner-user-name").value.trim() || "Party Legend";

  scannerLoadingView.classList.add("hidden");
  scannerResultView.classList.remove("hidden");

  const imgEl = document.getElementById("scanner-result-img");
  const fallback = makeFallbackPhoto(animal.emoji, animal.fallbackColors[0], animal.fallbackColors[1]);
  imgEl.src = animal.photo;
  imgEl.onerror = () => {
    if (imgEl.src !== fallback) imgEl.src = fallback;
  };

  document.getElementById("scanner-greet").textContent = `${userName}, your Spirit Party Animal is:`;
  document.getElementById("scanner-animal-title").textContent = `${animal.emoji} ${animal.name} — ${animal.personalityTitle}`;
  document.getElementById("scanner-trait-badge").textContent = animal.personalityBadge;
  document.getElementById("scanner-result-desc").textContent = animal.personalityDesc;

  const statsEl = document.getElementById("scanner-stats");
  statsEl.innerHTML = animal.stats.map((s) => `<span class="stat-chip">${s}</span>`).join("");

  soundEngine.playAnimal(animal.id);
  incrementInteraction(animal.id);
  launchConfetti(65);
}

document.getElementById("scanner-play-sound").addEventListener("click", () => {
  if (scannerResultAnimal) soundEngine.playAnimal(scannerResultAnimal.id);
});

document.getElementById("scanner-retake-btn").addEventListener("click", () => {
  scannerResultView.classList.add("hidden");
  scannerQuizView.classList.remove("hidden");
});
