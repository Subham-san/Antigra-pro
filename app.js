/**
 * ANTIGRAVITY PERFORMANCE HUB — 3D SPATIAL & TELEMETRY ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const stage = document.getElementById('dashboardStage');
  const viewport = document.getElementById('viewportWrapper');
  const refreshRateSlider = document.getElementById('refreshRateSlider');
  const refreshRateVal = document.getElementById('refreshRateVal');
  const glowIntensitySlider = document.getElementById('glowIntensitySlider');
  const glowIntensityVal = document.getElementById('glowIntensityVal');
  const spatialDepthSlider = document.getElementById('spatialDepthSlider');
  const spatialDepthVal = document.getElementById('spatialDepthVal');
  const btnLiveStream = document.getElementById('btnLiveStream');
  const btnRecenter3D = document.getElementById('btnRecenter3D');
  const sportSelect = document.getElementById('sportSelect');
  const athleteSelect = document.getElementById('athleteSelect');
  const athleteList = document.getElementById('athleteList');
  const chatInputBox = document.getElementById('chatInputBox');
  const btnSendChat = document.getElementById('btnSendChat');
  const chatStream = document.getElementById('chatStream');

  // KPI elements
  const kpiElevation = document.getElementById('kpiElevation');
  const kpiSpeed = document.getElementById('kpiSpeed');
  const kpiPower = document.getElementById('kpiPower');
  const hudLatency = document.getElementById('hudLatency');
  const hudFps = document.getElementById('hudFps');

  // SVG Chart Paths
  const cyanPath = document.getElementById('cyanPath');
  const cyanArea = document.getElementById('cyanArea');
  const magentaPath = document.getElementById('magentaPath');
  const magentaArea = document.getElementById('magentaArea');
  const chartTrackerPoint = document.getElementById('chartTrackerPoint');

  // State
  let isLive = true;
  let depthMultiplier = 1.0;
  let targetRotX = 3;
  let targetRotY = -5;
  let currentRotX = 3;
  let currentRotY = -5;
  let refreshIntervalMs = 1000 / 60; // 60Hz default
  let timerId = null;

  // Chart Data Buffers
  const maxPoints = 9;
  let cyanPoints = [35, 52, 44, 98, 70, 135, 110, 122, 105];
  let magentaPoints = [50, 65, 80, 120, 95, 160, 140, 155, 138];

  // -------------------------------------------------------------
  // 1. 3D SPATIAL PARALLAX & TILT TRACKING
  // -------------------------------------------------------------
  window.addEventListener('mousemove', (e) => {
    if (depthMultiplier === 0) return;
    const { innerWidth, innerHeight } = window;
    const normX = (e.clientX / innerWidth) - 0.5; // -0.5 to 0.5
    const normY = (e.clientY / innerHeight) - 0.5; // -0.5 to 0.5

    // Invert Y for intuitive 3D rotation, clamp angles
    targetRotY = (normX * 18) * depthMultiplier;
    targetRotX = (-normY * 16) * depthMultiplier;
  });

  // Smooth lerp rendering loop for 3D stage
  function render3DLoop() {
    currentRotX += (targetRotX - currentRotX) * 0.08;
    currentRotY += (targetRotY - currentRotY) * 0.08;

    stage.style.transform = `rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg)`;
    requestAnimationFrame(render3DLoop);
  }
  requestAnimationFrame(render3DLoop);

  // Recenter Button
  btnRecenter3D.addEventListener('click', () => {
    targetRotX = 0;
    targetRotY = 0;
  });

  // -------------------------------------------------------------
  // 2. SLIDERS & CONTROLS BINDINGS
  // -------------------------------------------------------------
  // Spatial Depth Slider
  spatialDepthSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    depthMultiplier = val / 100;
    spatialDepthVal.textContent = `${depthMultiplier.toFixed(1)}x`;
  });

  // Glow Intensity Slider
  glowIntensitySlider.addEventListener('input', (e) => {
    const val = e.target.value;
    glowIntensityVal.textContent = `${val}%`;
    const opacity = (val / 100);
    document.documentElement.style.setProperty('--neon-cyan-glow', `rgba(0, 242, 254, ${0.5 * opacity})`);
    document.documentElement.style.setProperty('--neon-magenta-glow', `rgba(255, 0, 127, ${0.5 * opacity})`);
  });

  // Refresh Rate Slider
  refreshRateSlider.addEventListener('input', (e) => {
    const hz = parseInt(e.target.value, 10);
    refreshRateVal.textContent = `${hz} Hz`;
    refreshIntervalMs = 1000 / hz;
    resetTelemetryTimer();
  });

  // Live Stream Toggle Button
  btnLiveStream.addEventListener('click', () => {
    isLive = !isLive;
    if (isLive) {
      btnLiveStream.classList.add('active');
      btnLiveStream.innerHTML = `<span class="live-indicator"></span> LIVE STREAM`;
      resetTelemetryTimer();
    } else {
      btnLiveStream.classList.remove('active');
      btnLiveStream.innerHTML = `<i data-lucide="pause"></i> STREAM PAUSED`;
      lucide.createIcons();
      clearInterval(timerId);
    }
  });

  // -------------------------------------------------------------
  // 3. SVG CHART PATH GENERATOR (Smooth Bezier Curves)
  // -------------------------------------------------------------
  function generateSvgPath(points, height = 150, width = 700) {
    const stepX = width / (points.length - 1);
    const coords = points.map((val, idx) => {
      // val ranges approx 0 - 200, height is 150
      const y = height - (val / 200) * height + 10;
      return { x: idx * stepX, y: Math.max(8, Math.min(height, y)) };
    });

    if (coords.length === 0) return { pathD: '', areaD: '' };

    let pathD = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i];
      const p1 = coords[i + 1];
      const cpX = (p0.x + p1.x) / 2;
      pathD += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`;
    }

    const areaD = `${pathD} L ${width} 150 L 0 150 Z`;
    return { pathD, areaD, lastPoint: coords[coords.length - 1], midPoint: coords[5] };
  }

  function updateCharts() {
    const cyanData = generateSvgPath(cyanPoints);
    cyanPath.setAttribute('d', cyanData.pathD);
    cyanArea.setAttribute('d', cyanData.areaD);

    const magentaData = generateSvgPath(magentaPoints);
    magentaPath.setAttribute('d', magentaData.pathD);
    magentaArea.setAttribute('d', magentaData.areaD);

    // Update tracking point position
    if (cyanData.midPoint) {
      chartTrackerPoint.setAttribute('transform', `translate(${cyanData.midPoint.x.toFixed(1)}, ${cyanData.midPoint.y.toFixed(1)})`);
    }
  }

  // -------------------------------------------------------------
  // 4. LIVE TELEMETRY SIMULATION
  // -------------------------------------------------------------
  function simulateTick() {
    if (!isLive) return;

    // Shift arrays & append subtle dynamic noise
    const lastCyan = cyanPoints[cyanPoints.length - 1];
    const newCyan = Math.max(30, Math.min(185, lastCyan + (Math.random() * 24 - 11.5)));
    cyanPoints.shift();
    cyanPoints.push(newCyan);

    const lastMagenta = magentaPoints[magentaPoints.length - 1];
    const newMagenta = Math.max(40, Math.min(195, lastMagenta + (Math.random() * 30 - 14.5)));
    magentaPoints.shift();
    magentaPoints.push(newMagenta);

    updateCharts();

    // Update KPIs with dynamic numbers
    const elev = Math.round(410 + (newCyan * 0.45));
    const speed = (10.5 + (newCyan / 60)).toFixed(2);
    const power = Math.round(1680 + (newMagenta * 1.6));

    kpiElevation.textContent = elev;
    kpiSpeed.textContent = speed;
    kpiPower.textContent = power.toLocaleString();

    // Update HUD Stats
    hudLatency.textContent = `${(0.9 + Math.random() * 0.6).toFixed(1)} ms`;
    hudFps.textContent = `${(118.5 + Math.random() * 2.2).toFixed(1)} FPS`;
  }

  function resetTelemetryTimer() {
    clearInterval(timerId);
    timerId = setInterval(simulateTick, Math.max(100, refreshIntervalMs * 4));
  }
  resetTelemetryTimer();
  updateCharts();

  // -------------------------------------------------------------
  // 5. ATHLETE STATUS FILTER TAGS & SELECTION
  // -------------------------------------------------------------
  const statusTags = document.querySelectorAll('.status-tag');
  const athleteRows = document.querySelectorAll('.athlete-card-row');

  statusTags.forEach(tag => {
    tag.addEventListener('click', () => {
      statusTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');

      const filter = tag.dataset.filter;
      athleteRows.forEach(row => {
        const chip = row.querySelector('.tag-status-chip');
        if (chip.classList.contains(`chip-${filter}`)) {
          row.style.display = 'flex';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  athleteRows.forEach(row => {
    row.addEventListener('click', () => {
      athleteRows.forEach(r => r.classList.remove('active'));
      row.classList.add('active');
      const id = row.dataset.id;
      athleteSelect.value = id;

      // Trigger quick chart flash
      cyanPoints = cyanPoints.map(p => Math.max(25, Math.min(190, p + (Math.random() * 40 - 20))));
      updateCharts();
    });
  });

  athleteSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    athleteRows.forEach(r => {
      r.classList.toggle('active', r.dataset.id === val);
      if (r.dataset.id === val) r.style.display = 'flex';
    });
  });

  // -------------------------------------------------------------
  // 6. METRIC LEGEND CHIPS TOGGLE
  // -------------------------------------------------------------
  const legendChips = document.querySelectorAll('.legend-chip');
  legendChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      const metric = chip.dataset.metric;
      if (metric === 'elevation' || metric === 'speed') {
        const isAct = chip.classList.contains('active');
        cyanPath.style.opacity = isAct ? '1' : '0.1';
        cyanArea.style.opacity = isAct ? '1' : '0.0';
      } else if (metric === 'power') {
        const isAct = chip.classList.contains('active');
        magentaPath.style.opacity = isAct ? '1' : '0.1';
        magentaArea.style.opacity = isAct ? '1' : '0.0';
      }
    });
  });

  // -------------------------------------------------------------
  // 7. FACEBOOK COMMUNITY QUICK CHAT SENDER
  // -------------------------------------------------------------
  function sendChatMessage() {
    const text = chatInputBox.value.trim();
    if (!text) return;

    const row = document.createElement('div');
    row.className = 'chat-bubble-row';
    row.innerHTML = `
      <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80" alt="Me" class="chat-avatar">
      <div class="chat-bubble">
        <div class="chat-sender-info">
          <span class="chat-sender">You (Analyst)</span>
          <span class="chat-time">Just now</span>
        </div>
        <p class="chat-text">${escapeHtml(text)}</p>
      </div>
    `;

    chatStream.appendChild(row);
    chatInputBox.value = '';
    chatStream.scrollTop = chatStream.scrollHeight;
  }

  btnSendChat.addEventListener('click', sendChatMessage);
  chatInputBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendChatMessage();
  });

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // -------------------------------------------------------------
  // 8. LIVE VIDEO PLAY BUTTON INTERACTION
  // -------------------------------------------------------------
  const playBtnHub = document.getElementById('playBtnHub');
  let isPlaying = false;
  if (playBtnHub) {
    playBtnHub.addEventListener('click', () => {
      isPlaying = !isPlaying;
      playBtnHub.innerHTML = isPlaying ? `<i data-lucide="pause"></i>` : `<i data-lucide="play"></i>`;
      playBtnHub.style.boxShadow = isPlaying ? '0 0 35px #ff007f, 0 0 60px #ff007f' : '0 0 25px var(--neon-cyan)';
      playBtnHub.style.background = isPlaying ? '#ff007f' : 'rgba(0, 242, 254, 0.85)';
      lucide.createIcons();
    });
  }
});

