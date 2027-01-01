/**
 * Elifsu'ya Özel Ses Motoru (v3 — Modern Türkçe Pop 110 BPM)
 * - Saf Web Audio API ile canlı çalan enerjik Türkçe Pop altyapısı
 *   (Am7 -> Fmaj7 -> Cmaj7 -> G6 • Davul, bas, off-beat akor, synth lead)
 * - CONFIG.customAudioUrl alanına gerçek vokalli bir MP3 yolu yazılırsa
 *   (ör: "elifsu-sarki.mp3") otomatik olarak HTML5 <audio> kullanır.
 * - Takımyıldız çan sesi (playChime) ve Date Çarkı tık sesi (playTick) içerir.
 */
(function (window) {
  "use strict";

  const BPM = 110;
  const BEAT_SEC = 60 / BPM; // 0.54545s
  const STEP_SEC = BEAT_SEC / 4; // 16'lık adım
  const STEPS_PER_BAR = 16;
  const TOTAL_BARS = 44; // 44 ölçü @ 110 BPM = tam 96.0 saniye
  const DEFAULT_DURATION = TOTAL_BARS * STEPS_PER_BAR * STEP_SEC;

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // Modern Türkçe Pop akor dizilimi: Am7 -> Fmaj7 -> Cmaj7 -> G6
  const CHORD_BANK = {
    Am7:   { bass: 45, notes: [57, 60, 64, 67], arp: [69, 72, 76, 79] },
    Fmaj7: { bass: 41, notes: [53, 57, 60, 64], arp: [65, 69, 72, 76] },
    Cmaj7: { bass: 48, notes: [55, 59, 60, 64], arp: [67, 71, 72, 76] },
    G6:    { bass: 43, notes: [55, 59, 62, 64], arp: [67, 71, 74, 76] },
  };
  const CHORD_ORDER = ["Am7", "Fmaj7", "Cmaj7", "G6"];

  // Akılda kalıcı Intro Pluck Hook (4 ölçü, her ölçü 16 adım)
  const INTRO_HOOK = [
    [76, null, null, 76, null, null, 74, null, 72, null, null, 74, null, null, 72, null],
    [72, null, null, 72, null, null, 74, null, 76, null, null, null, 72, null, null, null],
    [79, null, null, 76, null, null, 74, null, 72, null, null, 74, null, null, 76, null],
    [74, null, null, 74, null, null, 72, null, 71, null, null, null, 74, null, null, null],
  ];

  // Enerjik Nakarat Pop Lead Melodisi (4 ölçü)
  const CHORUS_LEAD = [
    [81, null, 79, null, 76, null, 76, null, 79, null, 76, null, 74, null, 72, null],
    [77, null, 76, null, 72, null, 72, null, 76, null, 74, null, 72, null, null, null],
    [84, null, 83, null, 79, null, 76, null, 79, null, 81, null, 79, null, 76, null],
    [74, null, 76, null, 79, null, 74, null, 72, null, 71, null, 74, null, null, null],
  ];

  // Kıta içi neşeli synth dolgusu (4 ölçü)
  const VERSE_PLUCK = [
    [null, null, 72, null, null, null, 76, null, null, null, 72, null, 74, null, null, null],
    [null, null, 69, null, null, null, 72, null, null, null, 76, null, 74, null, null, null],
    [null, null, 76, null, null, null, 79, null, null, null, 76, null, 74, null, null, null],
    [null, null, 74, null, null, null, 71, null, null, null, 74, null, 72, null, null, null],
  ];

  // Takımyıldız çan notaları (C majör / A minör pentatonik)
  const CHIME_MIDI = [69, 72, 74, 76, 79, 81];

  class ElifsuAudioEngine {
    constructor(options) {
      this.customUrl = (options && options.customUrl) || "";
      this.totalDuration = Math.max(
        30,
        Number(options && options.totalDuration) || DEFAULT_DURATION
      );
      this.onUpdate = (options && options.onUpdate) || function () {};
      this.onStateChange = (options && options.onStateChange) || function () {};

      this.volume = 0.76;
      this.isPlaying = false;
      this.position = 0;
      this.useCustomAudio = Boolean(this.customUrl && this.customUrl.trim().length > 0);

      this.audioEl = null;

      this.ctx = null;
      this.masterGain = null;
      this.compressor = null;
      this.musicBus = null;
      this.delayNode = null;
      this.noiseBuffer = null;

      this.nextNoteTime = 0;
      this.currentStep = 0;
      this.schedulerTimer = null;
      this.uiTimer = null;
      this.startedAtCtxTime = 0;
      this.startedAtPos = 0;

      if (this.useCustomAudio) {
        this._initCustomAudio();
      }
    }

    _initCustomAudio() {
      const audio = new Audio(this.customUrl);
      audio.preload = "auto";
      audio.volume = this.volume;

      audio.addEventListener("loadedmetadata", () => {
        this.onUpdate(this.getCurrentTime(), this.getDuration());
      });
      audio.addEventListener("timeupdate", () => {
        this.position = audio.currentTime;
        this.onUpdate(this.getCurrentTime(), this.getDuration());
      });
      audio.addEventListener("ended", () => {
        this.isPlaying = false;
        this.position = 0;
        audio.currentTime = 0;
        this.onStateChange(false);
        this.onUpdate(0, this.getDuration());
      });

      this.audioEl = audio;
    }

    _ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") {
          return this.ctx.resume();
        }
        return Promise.resolve();
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        return Promise.reject(new Error("Web Audio desteklenmiyor"));
      }

      const ctx = new AudioCtx();

      // Master zincir: musicBus -> DynamicsCompressor -> masterGain -> destination
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.14;

      const masterGain = ctx.createGain();
      masterGain.gain.value = this.volume * 0.72;

      const musicBus = ctx.createGain();
      musicBus.gain.value = 1.0;

      // Pop yankı (tempo senkronlu dotted-8th delay)
      const delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = STEP_SEC * 3;
      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = "highpass";
      delayFilter.frequency.value = 420;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.24;
      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.22;

      musicBus.connect(compressor);
      musicBus.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delayNode);
      delayFilter.connect(wetGain);
      wetGain.connect(compressor);

      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Davul/clap/hi-hat için tek seferlik beyaz gürültü tamponu
      const sampleRate = ctx.sampleRate;
      const bufferLen = sampleRate * 1.0;
      const noiseBuffer = ctx.createBuffer(1, bufferLen, sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferLen; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.compressor = compressor;
      this.musicBus = musicBus;
      this.delayNode = delayNode;
      this.noiseBuffer = noiseBuffer;

      return ctx.state === "suspended" ? ctx.resume() : Promise.resolve();
    }

    _updateFadeOut(currentSec) {
      if (!this.masterGain || !this.ctx) return;
      const baseGain = this.volume * 0.72;
      const remaining = this.totalDuration - currentSec;
      if (remaining < 3.0) {
        const ratio = Math.max(0.015, remaining / 3.0);
        this.masterGain.gain.setTargetAtTime(baseGain * ratio, this.ctx.currentTime, 0.08);
      } else {
        this.masterGain.gain.setTargetAtTime(baseGain, this.ctx.currentTime, 0.08);
      }
    }

    getModeLabel() {
      return this.useCustomAudio
        ? "Elifsu'ya özel Türkçe Pop şarkı • Stüdyo mix"
        : "Modern Türkçe Pop altyapı • Tarayıcıda canlı çalar";
    }

    getDuration() {
      if (
        this.useCustomAudio &&
        this.audioEl &&
        Number.isFinite(this.audioEl.duration) &&
        this.audioEl.duration > 0
      ) {
        return this.audioEl.duration;
      }
      return this.totalDuration;
    }

    getCurrentTime() {
      if (this.useCustomAudio && this.audioEl) {
        return this.audioEl.currentTime || 0;
      }
      if (this.isPlaying && this.ctx) {
        const elapsed = this.ctx.currentTime - this.startedAtCtxTime;
        return Math.min(this.getDuration(), Math.max(0, this.startedAtPos + elapsed));
      }
      return this.position;
    }

    setVolume(val) {
      const clamped = Math.max(0, Math.min(1, Number(val) || 0));
      this.volume = clamped;
      if (this.useCustomAudio && this.audioEl) {
        this.audioEl.volume = clamped;
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(clamped * 0.72, this.ctx.currentTime, 0.04);
      }
    }

    play() {
      if (this.isPlaying) return Promise.resolve();

      if (this.useCustomAudio && this.audioEl) {
        return this.audioEl.play().then(() => {
          this.isPlaying = true;
          this.onStateChange(true);
        });
      }

      return this._ensureContext().then(() => {
        if (this.position >= this.totalDuration - 0.15) {
          this.position = 0;
        }
        this.isPlaying = true;
        this.startedAtPos = this.position;
        this.startedAtCtxTime = this.ctx.currentTime;
        this.currentStep = Math.floor(this.position / STEP_SEC);
        this.nextNoteTime = this.ctx.currentTime + 0.04;

        this._updateFadeOut(this.position);
        this._startTimers();
        this.onStateChange(true);
      });
    }

    pause() {
      if (!this.isPlaying) return;

      if (this.useCustomAudio && this.audioEl) {
        this.audioEl.pause();
        this.position = this.audioEl.currentTime;
        this.isPlaying = false;
        this.onStateChange(false);
        return;
      }

      this.position = this.getCurrentTime();
      this.isPlaying = false;
      this._stopTimers();
      this.onStateChange(false);
    }

    toggle() {
      return this.isPlaying ? Promise.resolve(this.pause()) : this.play();
    }

    seek(seconds) {
      const duration = this.getDuration();
      const target = Math.max(0, Math.min(duration, Number(seconds) || 0));

      if (this.useCustomAudio && this.audioEl) {
        try {
          this.audioEl.currentTime = target;
        } catch {
          // metadata henüz yüklenmediyse sessizce geç
        }
        this.position = target;
        this.onUpdate(target, duration);
        return;
      }

      this.position = target;
      if (this.isPlaying && this.ctx) {
        this.startedAtPos = target;
        this.startedAtCtxTime = this.ctx.currentTime;
        this.currentStep = Math.floor(target / STEP_SEC);
        this.nextNoteTime = this.ctx.currentTime + 0.04;
        this._updateFadeOut(target);
      }
      this.onUpdate(target, duration);
    }

    restart() {
      this.seek(0);
      if (!this.isPlaying) {
        return this.play();
      }
      return Promise.resolve();
    }

    // Takımyıldız için kristal çan / arp sesi
    playChime(stepIndex) {
      this._ensureContext()
        .then(() => {
          const midi = CHIME_MIDI[Math.abs(stepIndex || 0) % CHIME_MIDI.length];
          const freq = midiToFreq(midi);
          const now = this.ctx.currentTime;

          const osc = this.ctx.createOscillator();
          const over = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const oGain = this.ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          over.type = "triangle";
          over.frequency.setValueAtTime(freq * 2, now);
          oGain.gain.value = 0.22;

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.014);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);

          osc.connect(gain);
          over.connect(oGain);
          oGain.connect(gain);
          gain.connect(this.masterGain);

          osc.start(now);
          over.start(now);
          osc.stop(now + 1.3);
          over.stop(now + 1.3);
        })
        .catch(() => {});
    }

    // Date Çarkı segment geçişi için hafif tık sesi
    playTick() {
      if (!this.ctx || this.ctx.state !== "running") return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.03);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      } catch {
        // sessizce geç
      }
    }

    _startTimers() {
      this._stopTimers();
      const lookahead = 0.16;
      const maxSteps = TOTAL_BARS * STEPS_PER_BAR;

      this.schedulerTimer = window.setInterval(() => {
        if (!this.isPlaying || !this.ctx) return;
        while (this.nextNoteTime < this.ctx.currentTime + lookahead && this.currentStep < maxSteps) {
          this._scheduleStep(this.currentStep, this.nextNoteTime);
          this.nextNoteTime += STEP_SEC;
          this.currentStep += 1;
        }
      }, 30);

      this.uiTimer = window.setInterval(() => {
        if (!this.isPlaying) return;
        const t = this.getCurrentTime();
        this._updateFadeOut(t);
        this.onUpdate(t, this.totalDuration);
        if (t >= this.totalDuration) {
          this.isPlaying = false;
          this.position = 0;
          this._stopTimers();
          this.onStateChange(false);
          this.onUpdate(0, this.totalDuration);
        }
      }, 100);
    }

    _stopTimers() {
      if (this.schedulerTimer) {
        window.clearInterval(this.schedulerTimer);
        this.schedulerTimer = null;
      }
      if (this.uiTimer) {
        window.clearInterval(this.uiTimer);
        this.uiTimer = null;
      }
    }

    _getSection(bar) {
      if (bar < 4) return "intro";          // 0:00 - 0:08.7
      if (bar < 11) return "verse1";        // 0:08.7 - 0:24.0
      if (bar < 19) return "chorus1";       // 0:24.0 - 0:41.5
      if (bar < 26) return "verse2";        // 0:41.5 - 0:56.7
      if (bar < 33) return "bridge";        // 0:56.7 - 1:12.0
      return "chorus2";                     // 1:12.0 - 1:36.0
    }

    _scheduleStep(step, time) {
      const bar = Math.floor(step / STEPS_PER_BAR);
      const s = step % STEPS_PER_BAR;
      if (bar >= TOTAL_BARS) return;

      const section = this._getSection(bar);
      const chordName = CHORD_ORDER[bar % 4];
      const chord = CHORD_BANK[chordName];
      const localBar = bar % 4;

      if (section === "intro") {
        // Parlak pop pluck hook + hafif snap ve hi-hat
        if (s === 0) this._playPad(chord.notes, time, STEPS_PER_BAR * STEP_SEC, 0.032);
        const note = INTRO_HOOK[localBar][s];
        if (note) this._playPluck(note, time, 0.34, 0.14);
        if (bar >= 2 && (s === 4 || s === 12)) this._playClap(time, 0.12);
        if (s % 4 === 2) this._playHat(time, 0.04, 0.04);
        return;
      }

      if (section === "verse1" || section === "verse2") {
        // Groove pop davul: 1, 5, 9, 11 (hafif sekme), 13
        if (s === 0 || s === 4 || s === 8 || s === 12) this._playKick(time, 0.56);
        if (section === "verse2" && s === 10) this._playKick(time, 0.35);
        if (s === 4 || s === 12) this._playClap(time, 0.24);
        if (s % 2 === 0) this._playHat(time, s % 4 === 2 ? 0.075 : 0.042, s % 4 === 2 ? 0.07 : 0.035);

        // Senkoplu sıcak pop bas
        if (s === 0 || s === 3 || s === 6 || s === 8 || s === 11 || s === 14) {
          this._playBass(chord.bass, time, STEP_SEC * 1.9, 0.24);
        }

        // Off-beat gitar/synth-pluck akorları
        if (s === 2 || s === 6 || s === 10 || s === 14) {
          this._playChordPluck(chord.notes, time, STEP_SEC * 1.5, 0.055);
        }

        // Neşeli ara melodik dokunuşlar
        const pNote = VERSE_PLUCK[localBar][s];
        if (pNote) this._playPluck(pNote, time, 0.26, section === "verse2" ? 0.11 : 0.08);
        return;
      }

      if (section === "bridge") {
        // Duygusal pad kırılımı + final nakarata yükselen snare build-up
        if (s === 0) {
          this._playPad(chord.notes, time, STEPS_PER_BAR * STEP_SEC, 0.068);
          this._playBass(chord.bass, time, STEPS_PER_BAR * STEP_SEC * 0.9, 0.18);
        }
        const arpNote = chord.arp[s % 4];
        if (s % 2 === 0) this._playPluck(arpNote, time, 0.32, 0.075);

        // Son 3 ölçüde (30, 31, 32) artan clap/snare build-up
        if (bar >= 30 && bar < 32 && s % 4 === 0) {
          this._playClap(time, 0.14 + (bar - 30) * 0.06);
          this._playKick(time, 0.36);
        } else if (bar === 32) {
          if (s % 2 === 0 && s < 12) this._playClap(time, 0.2 + s * 0.01);
          if (s >= 12) this._playClap(time, 0.32);
          if (s % 4 === 0 && s < 12) this._playKick(time, 0.44);
        }
        return;
      }

      // CHORUS 1 & FINAL CHORUS 2 — Tam enerji Türkçe Pop drop!
      const isFinale = section === "chorus2";
      if (s === 0 || s === 4 || s === 8 || s === 12) this._playKick(time, isFinale ? 0.68 : 0.62);
      if (s === 4 || s === 12) this._playClap(time, 0.32);
      // 16'lık enerjik hi-hat groove
      this._playHat(time, s % 4 === 2 ? 0.095 : s % 2 === 0 ? 0.058 : 0.028, s % 4 === 2 ? 0.09 : 0.032);

      // Driving pop bas (8'lik pumping groove)
      if (s % 2 === 0) {
        const oct = s % 4 === 2 ? 12 : 0;
        this._playBass(chord.bass + oct, time, STEP_SEC * 1.45, s % 4 === 2 ? 0.17 : 0.26);
      }

      // Geniş parlak pop pad & ritmik akor
      if (s === 0) {
        this._playPad(chord.notes, time, STEPS_PER_BAR * STEP_SEC, isFinale ? 0.058 : 0.048);
      }
      if (s === 0 || s === 3 || s === 6 || s === 8 || s === 11 || s === 14) {
        this._playChordPluck(chord.notes, time, STEP_SEC * 1.6, 0.058);
      }

      // Parıldayan yüksek arpej
      if (isFinale && s % 2 === 0) {
        this._playPluck(chord.arp[(s / 2) % 4] + 12, time, 0.2, 0.045);
      }

      // Akılda kalıcı Pop Synth Lead
      const leadMidi = CHORUS_LEAD[localBar][s];
      if (leadMidi) {
        this._playLead(leadMidi, time, STEP_SEC * 2.1, isFinale ? 0.15 : 0.13);
      }
    }

    _playKick(time, vol) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(148, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.13);

      gain.gain.setValueAtTime(vol, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

      osc.connect(gain);
      gain.connect(this.musicBus);
      osc.start(time);
      osc.stop(time + 0.24);
    }

    _playClap(time, vol) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1550, time);
      filter.Q.value = 1.25;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.004);
      gain.gain.exponentialRampToValueAtTime(vol * 0.35, time + 0.032);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);
      src.start(time);
      src.stop(time + 0.14);
    }

    _playHat(time, vol, dur) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(7800, time);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);
      src.start(time);
      src.stop(time + dur + 0.01);
    }

    _playBass(midi, time, dur, vol) {
      const osc = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      const freq = midiToFreq(midi);
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, time);
      sub.type = "sine";
      sub.frequency.setValueAtTime(freq, time);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(640, time);
      filter.frequency.exponentialRampToValueAtTime(210, time + dur);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);

      osc.start(time);
      sub.start(time);
      osc.stop(time + dur + 0.02);
      sub.stop(time + dur + 0.02);
    }

    _playPad(notes, time, dur, vol) {
      notes.forEach((midi, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(midiToFreq(midi), time);
        osc.detune.setValueAtTime((idx - 1.5) * 6, time);

        filter.type = "lowpass";
        filter.frequency.value = 1800;

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(vol, time + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur + 0.12);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicBus);
        osc.start(time);
        osc.stop(time + dur + 0.15);
      });
    }

    _playChordPluck(notes, time, dur, vol) {
      notes.forEach((midi) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(midiToFreq(midi), time);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(2800, time);
        filter.frequency.exponentialRampToValueAtTime(900, time + dur);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(vol, time + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicBus);
        osc.start(time);
        osc.stop(time + dur + 0.02);
      });
    }

    _playPluck(midi, time, dur, vol) {
      const osc = this.ctx.createOscillator();
      const over = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      const oGain = this.ctx.createGain();

      const freq = midiToFreq(midi);
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);
      over.type = "sine";
      over.frequency.setValueAtTime(freq * 2, time);
      oGain.gain.value = 0.25;

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3400, time);
      filter.frequency.exponentialRampToValueAtTime(1100, time + dur);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc.connect(filter);
      over.connect(oGain);
      oGain.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);

      osc.start(time);
      over.start(time);
      osc.stop(time + dur + 0.02);
      over.stop(time + dur + 0.02);
    }

    _playLead(midi, time, dur, vol) {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      const freq = midiToFreq(midi);
      osc1.type = "sawtooth";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(freq, time);
      osc2.frequency.setValueAtTime(freq, time);
      osc1.detune.setValueAtTime(-7, time);
      osc2.detune.setValueAtTime(7, time);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3200, time);
      filter.frequency.exponentialRampToValueAtTime(1450, time + dur);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.018);
      gain.gain.exponentialRampToValueAtTime(vol * 0.45, time + dur * 0.55);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);

      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + dur + 0.04);
      osc2.stop(time + dur + 0.04);
    }
  }

  window.ElifsuAudioEngine = ElifsuAudioEngine;
})(window);
