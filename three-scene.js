/**
 * BIZ WIN IDEAS — Interactive Three.js 3D Creative Engine
 * 1) Hero 3D "Idea-to-Impact" Constellation & Market Linkages Network
 * 2) Interactive 3D Business Growth Ecosystem (Core Idea + 3 Stages + 7 Orbiting Services)
 *    with drag-to-rotate 360°, camera presets, projected clickable HTML labels & smart offline fallback.
 * 3) Subtle CSS 3D perspective card tilt.
 */

const BizThree = (() => {
  'use strict';

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ECOSYSTEM_SERVICES = [
    { id: 'market-linkages', label: 'Market Linkages', color: '#E7A44E', angle: 0.15, radius: 5.2, y: 0.9 },
    { id: 'business-info', label: 'Business Info', color: '#58C4A9', angle: 1.05, radius: 4.8, y: -0.6 },
    { id: 'training', label: 'Training & Dev', color: '#E7A44E', angle: 1.95, radius: 5.4, y: 1.15 },
    { id: 'followup', label: 'Counselling', color: '#58C4A9', angle: 2.85, radius: 5.0, y: -0.45 },
    { id: 'me', label: 'M&E Dashboards', color: '#F2C17A', angle: 3.75, radius: 5.3, y: 0.8 },
    { id: 'business-model', label: 'New Models', color: '#4EA892', angle: 4.65, radius: 4.9, y: -0.8 },
    { id: 'mentoring', label: 'Mentoring', color: '#D98A2B', angle: 5.55, radius: 5.1, y: 0.65 }
  ];

  const STAGE_PILLARS = [
    { stage: 'idea', label: '1. Idea', color: '#E7A44E', x: -2.55, z: 2.2, h: 1.25 },
    { stage: 'starting', label: '2. Start', color: '#4EA892', x: 0, z: -2.9, h: 1.95 },
    { stage: 'improvement', label: '3. Improve', color: '#F2C17A', x: 2.65, z: 2.1, h: 2.65 }
  ];

  const CAMERA_PRESETS = {
    overview: { theta: 0.45, phi: 0.36, dist: 12.2, label: 'Overview' },
    idea: { theta: -0.62, phi: 0.30, dist: 9.2, label: 'Idea Spark' },
    launch: { theta: 2.45, phi: 0.42, dist: 9.6, label: 'Market Launch' },
    scale: { theta: 0.88, phi: 0.25, dist: 9.0, label: 'Scale & M&E' }
  };

  /* ============================================================================
     1. HERO 3D CONSTELLATION & IDEA CORE
     ============================================================================ */
  function initHeroConstellation() {
    const canvas = document.getElementById('heroThreeCanvas');
    if (!canvas) return;
    const container = canvas.parentElement;

    if (!window.THREE) {
      initHeroFallback(canvas, container);
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      initHeroFallback(canvas, container);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0, 14);

    // Subtle glowing lighting
    const amb = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(amb);
    const goldLight = new THREE.PointLight(0xe7a44e, 2.2, 40);
    goldLight.position.set(6, 5, 8);
    scene.add(goldLight);
    const emLight = new THREE.PointLight(0x4ea892, 1.8, 40);
    emLight.position.set(-7, -4, 6);
    scene.add(emLight);

    const root = new THREE.Group();
    scene.add(root);

    // Floating geodesic Idea Core on the right side
    const coreGroup = new THREE.Group();
    coreGroup.position.set(5.2, 0.6, -2.5);
    root.add(coreGroup);

    const icoGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const icoWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(icoGeo),
      new THREE.LineBasicMaterial({ color: 0xe7a44e, transparent: true, opacity: 0.28 })
    );
    coreGroup.add(icoWire);

    const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
    const innerMesh = new THREE.Mesh(
      innerGeo,
      new THREE.MeshStandardMaterial({
        color: 0xd98a2b,
        emissive: 0x8a4e0c,
        emissiveIntensity: 0.55,
        metalness: 0.72,
        roughness: 0.28,
        transparent: true,
        opacity: 0.34,
        wireframe: false
      })
    );
    coreGroup.add(innerMesh);

    const ringGeo1 = new THREE.TorusGeometry(3.25, 0.025, 12, 96);
    const ring1 = new THREE.Mesh(ringGeo1, new THREE.MeshBasicMaterial({ color: 0xe7a44e, transparent: true, opacity: 0.32 }));
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.9, 0.018, 10, 96);
    const ring2 = new THREE.Mesh(ringGeo2, new THREE.MeshBasicMaterial({ color: 0x4ea892, transparent: true, opacity: 0.26 }));
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.2;
    coreGroup.add(ring2);

    // Market Linkages 3D Constellation Nodes
    const nodeCount = 72;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities = [];
    const nodeColors = new Float32Array(nodeCount * 3);
    const cGold = new THREE.Color(0xe7a44e);
    const cMint = new THREE.Color(0x58c4a9);

    for (let i = 0; i < nodeCount; i++) {
      nodePositions[i * 3] = (Math.random() - 0.5) * 24;
      nodePositions[i * 3 + 1] = (Math.random() - 0.5) * 13;
      nodePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.008 + 0.002,
        z: (Math.random() - 0.5) * 0.004
      });
      const col = Math.random() > 0.45 ? cMint : cGold;
      nodeColors[i * 3] = col.r;
      nodeColors[i * 3 + 1] = col.g;
      nodeColors[i * 3 + 2] = col.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    root.add(points);

    // Dynamic connecting lines for nearby nodes
    const maxLines = nodeCount * 6;
    const linePos = new Float32Array(maxLines * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x76c7b2,
      transparent: true,
      opacity: 0.15,
      depthWrite: false
    });
    const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
    root.add(lineMesh);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(container);
    } else {
      window.addEventListener('resize', resize);
    }

    let rafId = null;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = performance.now() * 0.001;

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      const scrollFactor = Math.min(1, window.scrollY / 650);
      root.rotation.y = mouse.x * 0.14 + Math.sin(t * 0.18) * 0.05;
      root.rotation.x = mouse.y * 0.08 + scrollFactor * 0.16;
      root.position.y = scrollFactor * 1.1;

      coreGroup.rotation.y = t * 0.18;
      coreGroup.rotation.x = Math.sin(t * 0.25) * 0.12;
      innerMesh.rotation.y = -t * 0.42;
      innerMesh.rotation.z = t * 0.24;
      ring1.rotation.z = t * 0.16;
      ring2.rotation.y = -t * 0.14;

      // Update constellation positions
      const arr = pointsGeo.attributes.position.array;
      for (let i = 0; i < nodeCount; i++) {
        const ix = i * 3;
        arr[ix] += nodeVelocities[i].x;
        arr[ix + 1] += nodeVelocities[i].y;
        arr[ix + 2] += nodeVelocities[i].z;
        if (arr[ix] > 12) arr[ix] = -12;
        if (arr[ix] < -12) arr[ix] = 12;
        if (arr[ix + 1] > 6.8) arr[ix + 1] = -6.8;
        if (arr[ix + 1] < -6.8) arr[ix + 1] = 6.8;
      }
      pointsGeo.attributes.position.needsUpdate = true;

      // Recompute linkage edges
      let ptr = 0;
      const thresholdSq = 3.6 * 3.6;
      for (let i = 0; i < nodeCount && ptr < linePos.length - 6; i++) {
        const ax = arr[i * 3], ay = arr[i * 3 + 1], az = arr[i * 3 + 2];
        for (let j = i + 1; j < nodeCount && ptr < linePos.length - 6; j++) {
          const dx = ax - arr[j * 3];
          const dy = ay - arr[j * 3 + 1];
          const dz = az - arr[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < thresholdSq) {
            linePos[ptr++] = ax; linePos[ptr++] = ay; linePos[ptr++] = az;
            linePos[ptr++] = arr[j * 3]; linePos[ptr++] = arr[j * 3 + 1]; linePos[ptr++] = arr[j * 3 + 2];
          }
        }
      }
      lineGeo.setDrawRange(0, ptr / 3);
      lineGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  /* Graceful 2D-projected constellation fallback (only used when offline / CDN blocked) */
  function initHeroFallback(canvas, container) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const nodes = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0007,
      vy: (Math.random() - 0.5) * 0.0007,
      r: 1.5 + Math.random() * 2.2,
      gold: Math.random() > 0.5
    }));
    const resize = () => {
      canvas.width = container.clientWidth || 1200;
      canvas.height = container.clientHeight || 620;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * w;
          const dy = (nodes[i].y - nodes[j].y) * h;
          const d = Math.hypot(dx, dy);
          if (d < 150) {
            ctx.strokeStyle = `rgba(118, 199, 178, ${(1 - d / 150) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x * w, nodes[i].y * h);
            ctx.lineTo(nodes[j].x * w, nodes[j].y * h);
            ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.fillStyle = n.gold ? 'rgba(231, 164, 78, 0.72)' : 'rgba(88, 196, 169, 0.65)';
        ctx.beginPath();
        ctx.arc(n.x * w, n.y * h, n.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!prefersReduced) requestAnimationFrame(draw);
    };
    draw();
  }

  /* ============================================================================
     2. INTERACTIVE 3D BUSINESS GROWTH ECOSYSTEM STUDIO
     ============================================================================ */
  function initEcosystem3D(onSelectService, onSelectStage) {
    const stage = document.getElementById('ecosystemThreeStage');
    const canvas = document.getElementById('ecosystemCanvas');
    const labelsWrap = document.getElementById('ecosystemLabels');
    if (!stage || !canvas || !labelsWrap) return;

    // Build clickable projected HTML labels
    labelsWrap.innerHTML = '';
    const serviceLabelEls = ECOSYSTEM_SERVICES.map(s => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'eco-label eco-label--service';
      btn.innerHTML = `<span class="eco-dot" style="background:${s.color}"></span>${s.label}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof onSelectService === 'function') onSelectService(s.id);
      });
      labelsWrap.appendChild(btn);
      return btn;
    });

    const stageLabelEls = STAGE_PILLARS.map(p => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'eco-label eco-label--stage';
      btn.innerHTML = p.label;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof onSelectStage === 'function') onSelectStage(p.stage);
      });
      labelsWrap.appendChild(btn);
      return btn;
    });

    let autoOrbit = true;
    let camState = { theta: CAMERA_PRESETS.overview.theta, phi: CAMERA_PRESETS.overview.phi, dist: CAMERA_PRESETS.overview.dist };
    let targetState = { ...camState };
    let dragging = false, lastX = 0, lastY = 0;

    // Wire up preset buttons & auto-rotate toggle
    document.querySelectorAll('[data-eco-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = CAMERA_PRESETS[btn.dataset.ecoPreset];
        if (!preset) return;
        targetState = { theta: preset.theta, phi: preset.phi, dist: preset.dist };
        document.querySelectorAll('[data-eco-preset]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    const autoBtn = document.getElementById('btnEcoAutoRotate');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        autoOrbit = !autoOrbit;
        autoBtn.classList.toggle('active', autoOrbit);
        autoBtn.textContent = autoOrbit ? 'Auto-Orbit: On' : 'Auto-Orbit: Off';
      });
    }

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.eco-label') || e.target.closest('button')) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.classList.add('dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetState.theta -= dx * 0.008;
      targetState.phi = Math.max(-0.18, Math.min(1.02, targetState.phi + dy * 0.006));
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
      stage.classList.remove('dragging');
    });

    if (!window.THREE) {
      initEcosystemFallback(stage, canvas, serviceLabelEls, stageLabelEls, () => ({ camState, targetState, autoOrbit, dragging }));
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      initEcosystemFallback(stage, canvas, serviceLabelEls, stageLabelEls, () => ({ camState, targetState, autoOrbit, dragging }));
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);

    // Rich three-point studio lighting
    scene.add(new THREE.AmbientLight(0xdff5ee, 0.65));
    const keyLight = new THREE.PointLight(0xe7a44e, 3.0, 40);
    keyLight.position.set(8, 9, 8);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x4ea892, 2.2, 40);
    fillLight.position.set(-9, 3, -7);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.8);
    rimLight.position.set(0, 12, -10);
    scene.add(rimLight);

    // Subtle circular grid floor
    const gridHelper = new THREE.GridHelper(16, 16, 0x3b8c78, 0x1e5245);
    gridHelper.position.y = -2.1;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.25;
    scene.add(gridHelper);

    // Base orbital floor rings
    [3.1, 5.2].forEach((r, idx) => {
      const floorRing = new THREE.Mesh(
        new THREE.RingGeometry(r - 0.03, r + 0.03, 96),
        new THREE.MeshBasicMaterial({ color: idx === 0 ? 0xe7a44e : 0x4ea892, transparent: true, opacity: 0.26, side: THREE.DoubleSide })
      );
      floorRing.rotation.x = -Math.PI / 2;
      floorRing.position.y = -2.06;
      scene.add(floorRing);
    });

    // Central luminous "BIZ WIN IDEAS" core
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 1),
      new THREE.MeshStandardMaterial({
        color: 0xd98a2b,
        emissive: 0x99590e,
        emissiveIntensity: 0.45,
        metalness: 0.72,
        roughness: 0.22
      })
    );
    coreGroup.add(coreMesh);

    const coreShell = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.55, 1)),
      new THREE.LineBasicMaterial({ color: 0xf2c17a, transparent: true, opacity: 0.55 })
    );
    coreGroup.add(coreShell);

    const halo1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.032, 12, 80),
      new THREE.MeshBasicMaterial({ color: 0xe7a44e, transparent: true, opacity: 0.55 })
    );
    halo1.rotation.x = Math.PI * 0.42;
    coreGroup.add(halo1);

    const halo2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.022, 12, 80),
      new THREE.MeshBasicMaterial({ color: 0x58c4a9, transparent: true, opacity: 0.45 })
    );
    halo2.rotation.x = -Math.PI * 0.34;
    halo2.rotation.y = Math.PI * 0.22;
    coreGroup.add(halo2);

    // 3 Ascending Growth Pillars (Idea -> Start -> Improve)
    const pillarMeshes = STAGE_PILLARS.map((p) => {
      const grp = new THREE.Group();
      const baseY = -2.05 + p.h / 2;
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.55, p.h, 6),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(p.color),
          emissive: new THREE.Color(p.color),
          emissiveIntensity: 0.16,
          metalness: 0.55,
          roughness: 0.32,
          transparent: true,
          opacity: 0.85
        })
      );
      body.position.set(p.x, baseY, p.z);
      grp.add(body);

      const capRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.58, 0.035, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })
      );
      capRing.rotation.x = Math.PI / 2;
      capRing.position.set(p.x, -2.05 + p.h + 0.06, p.z);
      grp.add(capRing);

      scene.add(grp);
      return { data: p, topVec: new THREE.Vector3(p.x, -2.05 + p.h + 0.52, p.z) };
    });

    // 7 Orbiting Service Satellites + Linkage Beams
    const satNodes = ECOSYSTEM_SERVICES.map((s) => {
      const geo = new THREE.OctahedronGeometry(0.36, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(s.color),
        emissive: new THREE.Color(s.color),
        emissiveIntensity: 0.38,
        metalness: 0.6,
        roughness: 0.25
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);

      // Orbit ring glow around satellite
      const sRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.56, 0.018, 8, 36),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(s.color), transparent: true, opacity: 0.55 })
      );
      mesh.add(sRing);

      // Linkage beam from core to satellite
      const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0)]);
      const beam = new THREE.Line(
        beamGeo,
        new THREE.LineBasicMaterial({ color: new THREE.Color(s.color), transparent: true, opacity: 0.36 })
      );
      scene.add(beam);

      return { data: s, mesh, beam, beamGeo, ring: sRing };
    });

    // Ambient floating dust particles
    const dustCount = 130;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 20;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf2c17a, size: 0.08, transparent: true, opacity: 0.45 }));
    scene.add(dust);

    const resize = () => {
      const w = Math.max(1, stage.clientWidth);
      const h = Math.max(1, stage.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(stage);
    } else {
      window.addEventListener('resize', resize);
    }

    const tmpVec = new THREE.Vector3();

    const projectLabel = (vec3, el, w, h) => {
      tmpVec.copy(vec3).project(camera);
      const x = (tmpVec.x * 0.5 + 0.5) * w;
      const y = (-tmpVec.y * 0.5 + 0.5) * h;
      const visible = tmpVec.z < 1 && x > -20 && x < w + 20 && y > -20 && y < h + 20;
      el.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0)`;
      el.style.opacity = visible ? (tmpVec.z > 0.9 ? '0.6' : '1') : '0';
      el.style.zIndex = String(Math.round((1 - tmpVec.z) * 100));
    };

    const animate = () => {
      requestAnimationFrame(animate);
      const t = performance.now() * 0.001;

      if (autoOrbit && !dragging && !prefersReduced) {
        targetState.theta += 0.0022;
      }

      camState.theta += (targetState.theta - camState.theta) * 0.07;
      camState.phi += (targetState.phi - camState.phi) * 0.07;
      camState.dist += (targetState.dist - camState.dist) * 0.07;

      camera.position.x = Math.sin(camState.theta) * Math.cos(camState.phi) * camState.dist;
      camera.position.y = Math.sin(camState.phi) * camState.dist + 0.4;
      camera.position.z = Math.cos(camState.theta) * Math.cos(camState.phi) * camState.dist;
      camera.lookAt(0, -0.1, 0);

      // Animate core
      coreMesh.rotation.y = t * 0.35;
      coreMesh.rotation.x = Math.sin(t * 0.3) * 0.2;
      coreShell.rotation.y = -t * 0.22;
      halo1.rotation.z = t * 0.32;
      halo2.rotation.x = -Math.PI * 0.34 + Math.sin(t * 0.35) * 0.14;
      halo2.rotation.z = -t * 0.26;
      dust.rotation.y = t * 0.025;

      const w = stage.clientWidth;
      const h = stage.clientHeight;

      // Update orbiting satellites + projected labels
      satNodes.forEach((sat, idx) => {
        const a = sat.data.angle + t * 0.14;
        const x = Math.cos(a) * sat.data.radius;
        const z = Math.sin(a) * sat.data.radius;
        const y = sat.data.y + Math.sin(t * 1.15 + idx) * 0.32;
        sat.mesh.position.set(x, y, z);
        sat.mesh.rotation.y = t * 0.7 + idx;
        sat.ring.rotation.x = t * 0.6 + idx;

        const posArr = sat.beamGeo.attributes.position.array;
        posArr[3] = x; posArr[4] = y; posArr[5] = z;
        sat.beamGeo.attributes.position.needsUpdate = true;

        projectLabel(new THREE.Vector3(x, y + 0.68, z), serviceLabelEls[idx], w, h);
      });

      pillarMeshes.forEach((p, idx) => {
        projectLabel(p.topVec, stageLabelEls[idx], w, h);
      });

      renderer.render(scene, camera);
    };

    animate();
  }

  /* Pure-JS 3D perspective fallback for Ecosystem Stage when offline */
  function initEcosystemFallback(stage, canvas, serviceLabelEls, stageLabelEls, getState) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = stage.clientWidth || 960;
      canvas.height = stage.clientHeight || 460;
    };
    resize();
    window.addEventListener('resize', resize);

    const project = (x, y, z, theta, w, h) => {
      const cos = Math.cos(theta), sin = Math.sin(theta);
      const rx = x * cos - z * sin;
      const rz = x * sin + z * cos;
      const fov = 560;
      const scale = fov / (fov + (rz + 10) * 42);
      return { x: w / 2 + rx * 68 * scale, y: h / 2 - y * 58 * scale + 10, scale, z: rz };
    };

    const loop = () => {
      const { camState, targetState, autoOrbit, dragging } = getState();
      if (autoOrbit && !dragging) targetState.theta += 0.0025;
      camState.theta += (targetState.theta - camState.theta) * 0.08;

      const t = performance.now() * 0.001;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Draw orbit ellipse
      ctx.strokeStyle = 'rgba(231, 164, 78, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2 + 12, Math.min(w * 0.36, 320), Math.min(h * 0.22, 95), 0, 0, Math.PI * 2);
      ctx.stroke();

      // Core glow
      const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, 68);
      grad.addColorStop(0, 'rgba(242, 193, 122, 0.92)');
      grad.addColorStop(0.5, 'rgba(217, 138, 43, 0.35)');
      grad.addColorStop(1, 'rgba(217, 138, 43, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 68, 0, Math.PI * 2);
      ctx.fill();

      ECOSYSTEM_SERVICES.forEach((s, idx) => {
        const a = s.angle + t * 0.14;
        const p = project(Math.cos(a) * s.radius, s.y + Math.sin(t + idx) * 0.28, Math.sin(a) * s.radius, camState.theta, w, h);
        ctx.strokeStyle = s.color + '55';
        ctx.beginPath();
        ctx.moveTo(w / 2, h / 2);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7 * p.scale, 0, Math.PI * 2);
        ctx.fill();

        const el = serviceLabelEls[idx];
        el.style.transform = `translate(-50%, -50%) translate3d(${p.x}px, ${p.y - 24}px, 0)`;
        el.style.opacity = '1';
      });

      STAGE_PILLARS.forEach((pl, idx) => {
        const p = project(pl.x, -1.6 + pl.h * 0.7, pl.z, camState.theta, w, h);
        const el = stageLabelEls[idx];
        el.style.transform = `translate(-50%, -50%) translate3d(${p.x}px, ${p.y}px, 0)`;
        el.style.opacity = '0.95';
      });

      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ============================================================================
     3. SUBTLE 3D PERSPECTIVE TILT ON CARDS
     ============================================================================ */
  function initCard3DTilt() {
    if (prefersReduced) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.service-card, .hero-photo-frame');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * 5.5).toFixed(2);
      const ry = (px * 6.5).toFixed(2);
      card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });

    document.addEventListener('pointerout', (e) => {
      const card = e.target.closest('.service-card, .hero-photo-frame');
      if (!card || card.contains(e.relatedTarget)) return;
      card.style.transform = '';
    });
  }

  return {
    initHeroConstellation,
    initEcosystem3D,
    initCard3DTilt
  };
})();
window.BizThree = BizThree;
