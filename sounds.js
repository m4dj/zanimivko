// Zvočni pogon (Web Audio API) – deluje na iPhonu, Androidu in PC-ju tudi brez interneta
const SoundEngine = (function () {
  let audioCtx = null;
  let activeNodes = [];
  let activeTimer = null;
  let currentAudioEl = null;

  function getContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function track(node) {
    activeNodes.push(node);
    return node;
  }

  function stop() {
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }
    if (currentAudioEl) {
      currentAudioEl.pause();
      currentAudioEl.currentTime = 0;
      currentAudioEl = null;
    }
    activeNodes.forEach((n) => {
      try {
        if (typeof n.stop === "function") n.stop();
        if (typeof n.disconnect === "function") n.disconnect();
      } catch (e) {}
    });
    activeNodes = [];
  }

  function createNoiseBuffer(ctx, seconds) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function tone(ctx, freqStart, freqEnd, duration, type = "sine", vol = 0.22, delay = 0) {
    const now = ctx.currentTime + delay;
    const osc = track(ctx.createOscillator());
    const gain = track(ctx.createGain());
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + Math.min(0.03, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function noiseBurst(ctx, duration, filterFreqStart, filterFreqEnd, filterType = "bandpass", vol = 0.2, delay = 0) {
    const now = ctx.currentTime + delay;
    const src = track(ctx.createBufferSource());
    src.buffer = createNoiseBuffer(ctx, duration + 0.1);
    const filter = track(ctx.createBiquadFilter());
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreqStart, now);
    if (filterFreqEnd !== filterFreqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(30, filterFreqEnd), now + duration);
    }
    const gain = track(ctx.createGain());
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + Math.min(0.08, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  const EFFECTS = {
    whale(ctx) {
      // Globoko petje kita
      tone(ctx, 180, 125, 0.9, "sine", 0.26, 0);
      tone(ctx, 130, 210, 1.0, "sine", 0.22, 0.85);
      return 1900;
    },
    dolphin(ctx) {
      // Žvižgajoči klici delfina
      tone(ctx, 1100, 1850, 0.25, "sine", 0.18, 0);
      tone(ctx, 1750, 1350, 0.22, "sine", 0.16, 0.27);
      tone(ctx, 1400, 2200, 0.3, "sine", 0.18, 0.52);
      return 900;
    },
    bee(ctx) {
      // Brenčanje čebele
      const now = ctx.currentTime;
      const osc = track(ctx.createOscillator());
      const lfo = track(ctx.createOscillator());
      const lfoGain = track(ctx.createGain());
      const gain = track(ctx.createGain());

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.linearRampToValueAtTime(235, now + 0.6);
      osc.frequency.linearRampToValueAtTime(180, now + 1.3);

      lfo.frequency.setValueAtTime(26, now);
      lfoGain.gain.setValueAtTime(14, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      const filter = track(ctx.createBiquadFilter());
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(750, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 1.4);
      lfo.stop(now + 1.4);
      return 1450;
    },
    bird(ctx) {
      // Veselo žvrgolenje ptiča
      [0, 0.22, 0.55].forEach((d, i) => {
        tone(ctx, 1700 + i * 220, 2650 + i * 150, 0.14, "sine", 0.18, d);
        tone(ctx, 2500, 1850, 0.1, "sine", 0.14, d + 0.11);
      });
      return 950;
    },
    owl(ctx) {
      // Sova: hu-huuu
      tone(ctx, 430, 390, 0.25, "sine", 0.22, 0);
      tone(ctx, 420, 340, 0.65, "sine", 0.24, 0.36);
      return 1100;
    },
    bubbles(ctx) {
      // Podvodni mehurčki
      [0, 0.14, 0.26, 0.42, 0.58, 0.72].forEach((d, idx) => {
        const base = 360 + (idx % 3) * 140;
        tone(ctx, base, base * 1.9, 0.11, "sine", 0.18, d);
      });
      return 900;
    },
    ocean(ctx) {
      // Valovanje morja
      noiseBurst(ctx, 1.7, 220, 680, "lowpass", 0.24, 0);
      return 1750;
    },
    water(ctx) {
      // Vodne kapljice
      tone(ctx, 620, 1150, 0.12, "sine", 0.18, 0);
      tone(ctx, 740, 1320, 0.12, "sine", 0.18, 0.24);
      tone(ctx, 560, 1020, 0.14, "sine", 0.18, 0.5);
      return 750;
    },
    zap(ctx) {
      // Električna iskra
      tone(ctx, 900, 160, 0.18, "sawtooth", 0.15, 0);
      tone(ctx, 1200, 210, 0.15, "square", 0.11, 0.14);
      noiseBurst(ctx, 0.22, 1800, 500, "bandpass", 0.18, 0.04);
      return 450;
    },
    wind(ctx) {
      // Veter / puščava / vrh gore
      noiseBurst(ctx, 1.5, 320, 920, "bandpass", 0.2, 0);
      return 1550;
    },
    leaves(ctx) {
      // Šumenje listja
      noiseBurst(ctx, 1.1, 1400, 2200, "highpass", 0.12, 0);
      return 1150;
    },
    space(ctx) {
      // Vesoljski skrivnostni zvok
      tone(ctx, 220, 330, 1.3, "sine", 0.16, 0);
      tone(ctx, 330, 495, 1.3, "triangle", 0.1, 0.1);
      tone(ctx, 660, 880, 0.9, "sine", 0.09, 0.35);
      return 1450;
    },
    rocket(ctx) {
      // Vzlet rakete
      noiseBurst(ctx, 1.6, 120, 950, "lowpass", 0.32, 0);
      tone(ctx, 90, 240, 1.4, "sawtooth", 0.11, 0.1);
      return 1650;
    },
    solar(ctx) {
      // Topel sončni akord
      tone(ctx, 261.6, 261.6, 1.1, "sine", 0.15, 0);
      tone(ctx, 329.6, 329.6, 1.1, "sine", 0.13, 0.08);
      tone(ctx, 392.0, 392.0, 1.1, "sine", 0.13, 0.16);
      return 1300;
    },
    storm(ctx) {
      // Nevihta in grom
      noiseBurst(ctx, 1.5, 260, 60, "lowpass", 0.36, 0);
      return 1550;
    },
    boom(ctx) {
      // Težak topot / udarec
      tone(ctx, 140, 42, 0.45, "sine", 0.34, 0);
      noiseBurst(ctx, 0.35, 300, 80, "lowpass", 0.25, 0);
      return 550;
    },
    whoosh(ctx) {
      // Hiter prelet
      noiseBurst(ctx, 0.55, 300, 2400, "bandpass", 0.24, 0);
      tone(ctx, 400, 150, 0.4, "sine", 0.1, 0.1);
      return 600;
    },
    sparkle(ctx) {
      // Čarobno iskrenje
      [523, 659, 784, 1046, 1318].forEach((f, idx) => {
        tone(ctx, f, f * 1.02, 0.26, "triangle", 0.14, idx * 0.09);
      });
      return 750;
    },
    click(ctx) {
      // Klik računalniške miške
      tone(ctx, 1200, 400, 0.04, "square", 0.16, 0);
      tone(ctx, 900, 320, 0.04, "square", 0.14, 0.16);
      return 300;
    },
    beep(ctx) {
      // Digitalni pisk
      tone(ctx, 880, 880, 0.12, "sine", 0.16, 0);
      tone(ctx, 1175, 1175, 0.16, "sine", 0.16, 0.16);
      return 420;
    },
    computer(ctx) {
      // Retro računalnik
      [440, 587, 523, 659, 880].forEach((f, i) => {
        tone(ctx, f, f, 0.08, "square", 0.09, i * 0.09);
      });
      return 550;
    },
    robot(ctx) {
      // Prijazen robotek
      tone(ctx, 480, 820, 0.13, "triangle", 0.18, 0);
      tone(ctx, 720, 390, 0.16, "triangle", 0.18, 0.15);
      tone(ctx, 560, 980, 0.18, "sine", 0.18, 0.34);
      return 600;
    },
    radar(ctx) {
      // Satelitski/radarski ping
      tone(ctx, 1320, 1300, 0.45, "sine", 0.18, 0);
      tone(ctx, 1320, 1300, 0.45, "sine", 0.1, 0.52);
      return 1050;
    },
    chime(ctx) {
      // Nežen zvonček
      tone(ctx, 784, 780, 0.65, "sine", 0.18, 0);
      tone(ctx, 1175, 1170, 0.65, "sine", 0.12, 0.06);
      return 750;
    },
    bell(ctx) {
      // Otoški zvon (kot na Bledu!)
      tone(ctx, 392, 390, 1.3, "sine", 0.22, 0);
      tone(ctx, 784, 780, 1.0, "sine", 0.1, 0);
      tone(ctx, 587, 585, 1.1, "sine", 0.14, 0.55);
      return 1650;
    },
    plane(ctx) {
      // Letalski prelet
      tone(ctx, 160, 120, 1.1, "sawtooth", 0.1, 0);
      noiseBurst(ctx, 1.2, 420, 180, "lowpass", 0.18, 0);
      return 1250;
    },
    dino(ctx) {
      // Rjovenje dinozavra
      tone(ctx, 155, 65, 0.85, "sawtooth", 0.22, 0);
      noiseBurst(ctx, 0.9, 480, 140, "lowpass", 0.26, 0.05);
      return 1000;
    },
    trumpet(ctx) {
      // Trobenta mamuta
      tone(ctx, 320, 580, 0.35, "sawtooth", 0.16, 0);
      tone(ctx, 580, 290, 0.55, "sawtooth", 0.16, 0.34);
      return 950;
    },
    heartbeat(ctx) {
      // Pravi srčni utrip (lub-dub, lub-dub)
      [0, 0.72].forEach((offset) => {
        tone(ctx, 85, 45, 0.14, "sine", 0.35, offset);
        tone(ctx, 75, 40, 0.16, "sine", 0.28, offset + 0.18);
      });
      return 1200;
    },
    pop(ctx) {
      // Zabaven pok / mehurček
      tone(ctx, 320, 780, 0.1, "sine", 0.22, 0);
      tone(ctx, 420, 920, 0.1, "sine", 0.18, 0.2);
      return 380;
    },
    boing(ctx) {
      // Žgečkljiv vzmetni skok
      tone(ctx, 220, 620, 0.35, "sine", 0.2, 0);
      tone(ctx, 560, 320, 0.25, "sine", 0.16, 0.32);
      return 620;
    },
    squeak(ctx) {
      // Droben pisk netopirčka
      tone(ctx, 1900, 2800, 0.08, "sine", 0.14, 0);
      tone(ctx, 2100, 3000, 0.08, "sine", 0.14, 0.16);
      tone(ctx, 2000, 2600, 0.08, "sine", 0.14, 0.32);
      return 480;
    },
    fanfare(ctx) {
      // Zmagovalna fanfara za rekorde
      tone(ctx, 523.25, 523.25, 0.14, "triangle", 0.2, 0);
      tone(ctx, 659.25, 659.25, 0.14, "triangle", 0.2, 0.15);
      tone(ctx, 783.99, 783.99, 0.14, "triangle", 0.2, 0.3);
      tone(ctx, 1046.5, 1046.5, 0.45, "triangle", 0.24, 0.45);
      return 950;
    }
  };

  function play(soundType = "sparkle", customUrl = null, onEnded = null) {
    stop();

    if (customUrl) {
      try {
        currentAudioEl = new Audio(customUrl);
        currentAudioEl.onended = () => {
          if (onEnded) onEnded();
        };
        currentAudioEl.onerror = () => {
          play(soundType, null, onEnded);
        };
        currentAudioEl.play().catch(() => play(soundType, null, onEnded));
        return;
      } catch (e) {}
    }

    const ctx = getContext();
    if (!ctx) {
      if (onEnded) onEnded();
      return;
    }

    const fn = EFFECTS[soundType] || EFFECTS.sparkle;
    const durationMs = fn(ctx) || 800;

    activeTimer = setTimeout(() => {
      if (onEnded) onEnded();
    }, durationMs);
  }

  return { play, stop };
})();