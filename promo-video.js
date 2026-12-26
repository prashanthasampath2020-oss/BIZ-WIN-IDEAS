/**
 * BIZ WIN IDEAS — Cinematic HD Promotion Video Engine & WebM Exporter
 * Renders a 1280×720 animated promotional film showcasing 8 authentic Sri Lankan MSME
 * business ideas with Ken Burns motion, crossfades, lower-third kinetic titles,
 * official BIZ WIN IDEAS shield logo watermark, uplifting synthesized Web Audio soundtrack,
 * and one-click Download (.webm) via Canvas captureStream + MediaRecorder.
 */

const BizPromoVideo = (() => {
  'use strict';

  const W = 1280;
  const H = 720;

  const SCENES = [
    {
      type: 'intro',
      duration: 3800,
      label: 'Intro',
      kicker: 'BIZ WIN IDEAS  ·  SRI LANKA',
      title: 'Turn Local Ideas Into\nThriving MSMEs',
      subtitle: 'Training & Development  ·  BIZ Counselling  ·  Market Linkages'
    },
    {
      type: 'photo',
      duration: 3800,
      num: '01',
      label: 'Mushroom',
      src: 'assets/msme-mushroom.jpg',
      kicker: 'SRI LANKAN MSME  ·  LOW STARTUP CAPITAL',
      title: 'Oyster Mushroom Cultivation',
      subtitle: 'Year-round income from compact backyard shade houses & fresh market linkages.',
      tag: 'Business Idea & Training',
      zoomFrom: 1.0, zoomTo: 1.1, panX: -0.02, panY: 0.01
    },
    {
      type: 'photo',
      duration: 3800,
      num: '02',
      label: 'Bakery',
      src: 'assets/msme-bakery.jpg',
      kicker: 'HOME ENTERPRISE  ·  DAILY DEMAND',
      title: 'Home Bakery & Local Snacks',
      subtitle: 'Hygienic fresh bakes & subscription snack boxes serving schools and offices.',
      tag: 'New Business Model Development',
      zoomFrom: 1.08, zoomTo: 1.0, panX: 0.02, panY: -0.01
    },
    {
      type: 'photo',
      duration: 3800,
      num: '03',
      label: 'Honey',
      src: 'assets/msme-honey.jpg',
      kicker: 'RURAL NATURAL GOODS  ·  HIGH MARGIN',
      title: 'Pure Bee Honey & Branding',
      subtitle: 'Quality glass bottling & natural eco-storytelling raise producer income.',
      tag: 'Business Information & Pricing',
      zoomFrom: 1.0, zoomTo: 1.11, panX: 0.018, panY: 0.01
    },
    {
      type: 'photo',
      duration: 3800,
      num: '04',
      label: 'Linkages',
      src: 'assets/gallery-market-linkage.jpg',
      kicker: 'WHOLESALE & RETAIL  ·  VALUE ADDITION',
      title: 'Market Linkages & Packaging',
      subtitle: 'Connecting local producers, spices & crafts directly to reliable retail buyers.',
      tag: 'Market Linkages',
      zoomFrom: 1.09, zoomTo: 1.0, panX: -0.018, panY: 0.01
    },
    {
      type: 'photo',
      duration: 3800,
      num: '05',
      label: 'Training',
      src: 'assets/gallery-training.jpg',
      kicker: 'SKILLS & COACHING  ·  ALL STAGES',
      title: 'Training & Development',
      subtitle: 'Hands-on entrepreneurship, bookkeeping, pricing & digital marketing workshops.',
      tag: 'Training & Development',
      zoomFrom: 1.0, zoomTo: 1.1, panX: -0.01, panY: -0.015
    },
    {
      type: 'photo',
      duration: 3800,
      num: '06',
      label: 'Mentoring',
      src: 'assets/gallery-mentoring.jpg',
      kicker: '1-ON-1 ADVISORY  ·  GROWTH TRACKING',
      title: 'Follow-up & BIZ Mentoring',
      subtitle: 'Personal counselling check-ins, cashflow coaching & M&E dashboard reviews.',
      tag: 'Follow-up & Mentoring',
      zoomFrom: 1.08, zoomTo: 1.0, panX: 0.015, panY: 0.012
    },
    {
      type: 'photo',
      duration: 3800,
      num: '07',
      label: 'Strategy',
      src: 'assets/hero-consulting.jpg',
      kicker: 'IDEA  ·  START  ·  IMPROVE',
      title: 'From Idea to Thriving Business',
      subtitle: 'End-to-end consultation helping Sri Lankan MSMEs grow stronger every month.',
      tag: 'Monitoring & Evaluation',
      zoomFrom: 1.0, zoomTo: 1.09, panX: 0.02, panY: -0.01
    },
    {
      type: 'outro',
      duration: 5000,
      label: 'Contact',
      kicker: 'START · IMPROVE · SUCCEED',
      title: 'BIZ WIN IDEAS',
      subtitle: 'Your Partner for Idea Generation, Business Starting & Growth',
      phone: '+94 77 913 9766  (Call / WhatsApp)',
      emails: 'rapskandy@yahoo.com  ·  prashantha.sampath2020@gmail.com'
    }
  ];

  const TOTAL_MS = SCENES.reduce((acc, s) => acc + s.duration, 0);

  let canvas = null;
  let ctx = null;
  let logoImg = null;
  const imgCache = {};
  let playing = false;
  let elapsedMs = 0;
  let lastTs = 0;
  let rafId = null;
  let soundOn = true;
  let recording = false;

  // Web Audio lightweight uplifting synth loop
  let audioCtx = null;
  let musicDest = null;
  let musicTimer = null;
  let musicGain = null;
  let noteStep = 0;
  // Warm major pentatonic uplifting chords / melody (Hz)
  const MELODY = [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 440.00, 392.00,
                  293.66, 349.23, 440.00, 587.33, 440.00, 392.00, 329.63, 293.66];
  const BASS = [130.81, 130.81, 146.83, 164.81, 174.61, 174.61, 196.00, 146.83];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      audioCtx = new AC();
      musicGain = audioCtx.createGain();
      musicGain.gain.value = soundOn ? 0.16 : 0;
      musicGain.connect(audioCtx.destination);
      musicDest = audioCtx.createMediaStreamDestination();
      musicGain.connect(musicDest);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return true;
  }

  function playNote(freq, dur, vol, type = 'triangle') {
    if (!audioCtx || !musicGain) return;
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(musicGain);
    osc.start(t);
    osc.stop(t + dur + 0.04);
  }

  function startMusic() {
    if (!ensureAudio()) return;
    if (musicTimer) return;
    musicGain.gain.value = soundOn ? 0.18 : 0;
    musicTimer = setInterval(() => {
      if (!playing) return;
      const m = MELODY[noteStep % MELODY.length];
      playNote(m, 0.42, 0.28, 'triangle');
      if (noteStep % 2 === 0) {
        const b = BASS[Math.floor(noteStep / 2) % BASS.length];
        playNote(b, 0.85, 0.22, 'sine');
      }
      if (noteStep % 4 === 0) {
        playNote(m * 1.5, 0.5, 0.09, 'sine');
      }
      noteStep++;
    }, 340);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      if (imgCache[src]) return resolve(imgCache[src]);
      const img = new Image();
      img.onload = () => { imgCache[src] = img; resolve(img); };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  }

  function drawParticles(tSec) {
    ctx.save();
    for (let i = 0; i < 24; i++) {
      const px = ((i * 173 + tSec * (18 + (i % 5) * 6)) % (W + 40)) - 20;
      const py = H - (((i * 97 + tSec * (26 + (i % 4) * 9)) % (H + 60)) - 20);
      const r = 1.5 + (i % 3) * 1.1;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(231,164,78,0.28)' : 'rgba(88,196,169,0.24)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLogoBadge(x, y, size) {
    ctx.save();
    // Soft glow behind badge
    ctx.shadowColor = 'rgba(217,138,43,0.45)';
    ctx.shadowBlur = 18;
    roundRect(ctx, x, y, size, size, Math.round(size * 0.22));
    ctx.fillStyle = '#e8ef31';
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#E7A44E';
    ctx.stroke();

    if (logoImg) {
      ctx.save();
      roundRect(ctx, x + 2, y + 2, size - 4, size - 4, Math.round(size * 0.2));
      ctx.clip();
      ctx.drawImage(logoImg, x + 2, y + 2, size - 4, size - 4);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawIntro(scene, p, tSec) {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#071f1a');
    grad.addColorStop(0.55, '#0F3D34');
    grad.addColorStop(1, '#18594a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle concentric rings
    ctx.save();
    ctx.translate(W / 2, H / 2 - 40);
    for (let i = 1; i <= 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(231,164,78,0.14)' : 'rgba(88,196,169,0.12)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 120 + i * 76 + Math.sin(tSec * 1.4 + i) * 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    drawParticles(tSec);

    const a = easeOutCubic(Math.min(1, p / 0.28));
    ctx.save();
    ctx.globalAlpha = a;
    const logoSize = 118;
    drawLogoBadge(W / 2 - logoSize / 2, 118 - (1 - a) * 24, logoSize);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E7A44E';
    ctx.font = '700 18px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.kicker, W / 2, 290);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 58px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    const lines = scene.title.split('\n');
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, 368 + idx * 68 + (1 - a) * 20);
    });

    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '500 22px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.subtitle, W / 2, 505);

    // Accent bar
    ctx.fillStyle = '#D98A2B';
    roundRect(ctx, W / 2 - 90 * a, 535, 180 * a, 5, 3);
    ctx.fill();
    ctx.restore();
  }

  function drawOutro(scene, p, tSec) {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#061b16');
    grad.addColorStop(0.5, '#0F3D34');
    grad.addColorStop(1, '#124a3e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    drawParticles(tSec);

    const a = easeOutCubic(Math.min(1, p / 0.24));
    ctx.save();
    ctx.globalAlpha = a;

    drawLogoBadge(W / 2 - 64, 92 - (1 - a) * 18, 128);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E7A44E';
    ctx.font = '700 18px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.kicker, W / 2, 268);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 62px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.title, W / 2, 338);

    ctx.fillStyle = 'rgba(255,255,255,0.84)';
    ctx.font = '500 23px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.subtitle, W / 2, 388);

    // Contact Pill Card
    roundRect(ctx, W / 2 - 390, 434, 780, 148, 22);
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(231,164,78,0.48)';
    ctx.stroke();

    ctx.fillStyle = '#F2C17A';
    ctx.font = '800 32px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.phone, W / 2, 496);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 20px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.emails, W / 2, 544);

    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.font = '500 16px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText('Market Linkages · Business Info · Training · Counselling · M&E · New Models · Mentoring', W / 2, 646);
    ctx.restore();
  }

  function drawPhotoScene(scene, p, tSec) {
    const img = imgCache[scene.src];
    ctx.fillStyle = '#071f1a';
    ctx.fillRect(0, 0, W, H);

    if (img) {
      const zoom = scene.zoomFrom + (scene.zoomTo - scene.zoomFrom) * p;
      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const canvasAspect = W / H;
      let drawW, drawH;
      if (imgAspect > canvasAspect) {
        drawH = H * zoom;
        drawW = drawH * imgAspect;
      } else {
        drawW = W * zoom;
        drawH = drawW / imgAspect;
      }
      const offX = (W - drawW) / 2 + scene.panX * W * (p - 0.5);
      const offY = (H - drawH) / 2 + scene.panY * H * (p - 0.5);
      ctx.drawImage(img, offX, offY, drawW, drawH);
    }

    // Cinematic dark gradient vignette bottom + subtle top
    const topV = ctx.createLinearGradient(0, 0, 0, 140);
    topV.addColorStop(0, 'rgba(6, 26, 21, 0.62)');
    topV.addColorStop(1, 'rgba(6, 26, 21, 0)');
    ctx.fillStyle = topV;
    ctx.fillRect(0, 0, W, 140);

    const botV = ctx.createLinearGradient(0, H - 300, 0, H);
    botV.addColorStop(0, 'rgba(6, 26, 21, 0)');
    botV.addColorStop(0.55, 'rgba(6, 26, 21, 0.68)');
    botV.addColorStop(1, 'rgba(6, 26, 21, 0.94)');
    ctx.fillStyle = botV;
    ctx.fillRect(0, H - 300, W, 300);

    drawParticles(tSec);

    // Top-left Idea Counter Pill
    const enter = easeOutCubic(Math.min(1, p / 0.22));
    ctx.save();
    ctx.globalAlpha = enter;
    roundRect(ctx, 42, 32, 232, 42, 21);
    ctx.fillStyle = 'rgba(9, 38, 32, 0.80)';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(231, 164, 78, 0.65)';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#E7A44E';
    ctx.font = '800 15px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(`MSME SHOWCASE  ${scene.num} / 07`, 64, 58);

    // Top-right persistent BIZ WIN IDEAS watermark
    drawLogoBadge(W - 98, 28, 56);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 18px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText('BIZ WIN IDEAS', W - 110, 52);
    ctx.fillStyle = '#F2C17A';
    ctx.font = '600 12px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText('+94 77 913 9766', W - 110, 72);

    // Lower-third Kinetic Title Block
    const slideY = (1 - enter) * 32;
    ctx.fillStyle = '#D98A2B';
    roundRect(ctx, 44, H - 208 + slideY, 6, 134, 3);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#E7A44E';
    ctx.font = '700 15px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.kicker, 68, H - 184 + slideY);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.title, 68, H - 132 + slideY);

    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = '500 20px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillText(scene.subtitle, 68, H - 92 + slideY);

    // Support Tag Pill
    const tagText = '✓  ' + scene.tag;
    ctx.font = '700 14px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    const tw = ctx.measureText(tagText).width + 30;
    roundRect(ctx, W - tw - 44, H - 116 + slideY, tw, 36, 18);
    ctx.fillStyle = 'rgba(25, 122, 99, 0.90)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(tagText, W - tw - 29, H - 93 + slideY);

    ctx.restore();
  }

  function findScene(ms) {
    let acc = 0;
    for (let i = 0; i < SCENES.length; i++) {
      const s = SCENES[i];
      if (ms < acc + s.duration || i === SCENES.length - 1) {
        return { scene: s, index: i, localMs: Math.max(0, ms - acc), progress: Math.min(1, (ms - acc) / s.duration) };
      }
      acc += s.duration;
    }
    return { scene: SCENES[0], index: 0, localMs: 0, progress: 0 };
  }

  function renderFrame() {
    if (!ctx) return;
    const tSec = elapsedMs / 1000;
    const cur = findScene(elapsedMs);

    if (cur.scene.type === 'intro') drawIntro(cur.scene, cur.progress, tSec);
    else if (cur.scene.type === 'outro') drawOutro(cur.scene, cur.progress, tSec);
    else drawPhotoScene(cur.scene, cur.progress, tSec);

    // Smooth dark crossfade between scenes
    const fadeWindow = 420;
    let fadeAlpha = 0;
    if (cur.localMs < fadeWindow && cur.index > 0) fadeAlpha = 1 - cur.localMs / fadeWindow;
    else if (cur.scene.duration - cur.localMs < fadeWindow && cur.index < SCENES.length - 1) fadeAlpha = 1 - (cur.scene.duration - cur.localMs) / fadeWindow;
    if (fadeAlpha > 0) {
      ctx.fillStyle = `rgba(7, 31, 26, ${fadeAlpha * 0.65})`;
      ctx.fillRect(0, 0, W, H);
    }

    // Bottom film progress bar
    const overall = Math.min(1, elapsedMs / TOTAL_MS);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(0, H - 6, W, 6);
    ctx.fillStyle = '#E7A44E';
    ctx.fillRect(0, H - 6, W * overall, 6);

    // Update UI controls
    const timeLbl = document.getElementById('promoTimeText');
    if (timeLbl) {
      const fmt = (ms) => {
        const s = Math.floor(ms / 1000);
        return `0:${String(s).padStart(2, '0')}`;
      };
      timeLbl.textContent = `${fmt(elapsedMs)} / ${fmt(TOTAL_MS)}`;
    }
    document.querySelectorAll('.promo-dot-btn').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === cur.index);
    });
  }

  function tick(ts) {
    if (!playing) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(100, ts - lastTs);
    lastTs = ts;
    elapsedMs += dt;
    if (elapsedMs >= TOTAL_MS) {
      if (recording) {
        elapsedMs = TOTAL_MS;
        renderFrame();
        stopRecording();
        return;
      }
      elapsedMs = 0; // loop smoothly in normal preview
    }
    renderFrame();
    rafId = requestAnimationFrame(tick);
  }

  let mediaRecorder = null;
  let recChunks = [];

  function stopRecording() {
    recording = false;
    playing = false;
    stopMusic();
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    updatePlayBtn();
  }

  function updatePlayBtn() {
    const playBtn = document.getElementById('btnPromoPlay');
    if (playBtn) playBtn.innerHTML = playing
      ? '⏸ Pause'
      : '▶ Play Promo';
  }

  async function downloadWebM() {
    const btn = document.getElementById('btnPromoDownload');
    if (recording) return;
    if (!canvas.captureStream || !window.MediaRecorder) {
      alert('Your browser does not support built-in video recording. Try Google Chrome or Microsoft Edge.');
      return;
    }

    recording = true;
    elapsedMs = 0;
    lastTs = 0;
    noteStep = 0;
    playing = true;
    updatePlayBtn();

    if (btn) {
      btn.disabled = true;
      btn.textContent = `Recording Video… (0:00 / 0:${Math.floor(TOTAL_MS / 1000)})`;
    }

    const stream = canvas.captureStream(30);
    if (soundOn && ensureAudio() && musicDest) {
      musicDest.stream.getAudioTracks().forEach(t => stream.addTrack(t));
      startMusic();
    }

    const mimeCandidates = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    const mimeType = mimeCandidates.find(m => MediaRecorder.isTypeSupported(m)) || '';
    recChunks = [];
    mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType, videoBitsPerSecond: 3500000 } : undefined);

    const statusInterval = setInterval(() => {
      if (!recording || !btn) { clearInterval(statusInterval); return; }
      const s = Math.floor(elapsedMs / 1000);
      btn.textContent = `Recording… (0:${String(s).padStart(2, '0')} / 0:${Math.floor(TOTAL_MS / 1000)})`;
    }, 350);

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) recChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      clearInterval(statusInterval);
      const blob = new Blob(recChunks, { type: mimeType || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'BIZ_WIN_IDEAS_SriLankan_MSME_Promo.webm';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (btn) {
        btn.disabled = false;
        btn.textContent = '⬇ Download Video (.webm)';
      }
      elapsedMs = 0;
      renderFrame();
    };

    mediaRecorder.start(200);
    rafId = requestAnimationFrame(tick);
  }

  async function init() {
    canvas = document.getElementById('promoCanvas');
    if (!canvas) return;
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext('2d');

    // Render scene chapter buttons
    const dotsWrap = document.getElementById('promoSceneDots');
    if (dotsWrap) {
      let acc = 0;
      dotsWrap.innerHTML = '';
      SCENES.forEach((s, idx) => {
        const startMs = acc;
        acc += s.duration;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'promo-dot-btn' + (idx === 0 ? ' active' : '');
        btn.textContent = s.label;
        btn.addEventListener('click', () => {
          if (recording) return;
          elapsedMs = startMs + 450;
          lastTs = 0;
          renderFrame();
        });
        dotsWrap.appendChild(btn);
      });
    }

    // Preload logo + all 8 MSME images
    logoImg = await loadImage('assets/bizwin-logo.jpg');
    await Promise.all(SCENES.filter(s => s.src).map(s => loadImage(s.src)));

    // Initial preview frame (show vibrant Mushroom Cultivation slide cleanly)
    elapsedMs = 4600;
    renderFrame();

    // Wire buttons
    const playBtn = document.getElementById('btnPromoPlay');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (recording) return;
        playing = !playing;
        lastTs = 0;
        if (playing) {
          if (elapsedMs >= TOTAL_MS - 100) elapsedMs = 0;
          startMusic();
          rafId = requestAnimationFrame(tick);
        } else {
          stopMusic();
          if (rafId) cancelAnimationFrame(rafId);
        }
        updatePlayBtn();
      });
    }

    const restartBtn = document.getElementById('btnPromoRestart');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        if (recording) return;
        elapsedMs = 0;
        lastTs = 0;
        noteStep = 0;
        playing = true;
        startMusic();
        updatePlayBtn();
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      });
    }

    const muteBtn = document.getElementById('btnPromoSound');
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        soundOn = !soundOn;
        if (musicGain) musicGain.gain.value = soundOn ? 0.18 : 0;
        muteBtn.textContent = soundOn ? '🔊 Music: On' : '🔇 Music: Off';
      });
    }

    const dlBtn = document.getElementById('btnPromoDownload');
    if (dlBtn) {
      dlBtn.addEventListener('click', downloadWebM);
    }

    const fsBtn = document.getElementById('btnPromoFullscreen');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => {
        const stage = document.getElementById('promoStage');
        if (!stage) return;
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else stage.requestFullscreen?.().catch(() => {});
      });
    }

    // Tap directly on canvas to toggle Play/Pause
    canvas.addEventListener('click', () => {
      if (playBtn) playBtn.click();
    });
  }

  return { init, SCENES };
})();
window.BizPromoVideo = BizPromoVideo;
