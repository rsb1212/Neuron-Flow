/* ============================================================
   Neuron Flow — Interactive ML Lab Demos (Canvas & DOM)
   Responsive, HiDPI-sharp, live light/dark theme aware.
   ============================================================ */

const DemoUtils = {
  col(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  },
  dot(ctx, x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  },
  createCanvas(box, height = 260, padOffset = 28) {
    const canvas = document.createElement('canvas');
    canvas.style.height = height + 'px';
    box.prepend(canvas);

    const state = { c: canvas, x: canvas.getContext('2d'), W: 300, H: height };

    const resize = () => {
      const rect = box.getBoundingClientRect();
      const targetW = Math.max(220, Math.floor(rect.width - padOffset));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.W = targetW;
      state.H = height;
      canvas.width = targetW * dpr;
      canvas.height = height * dpr;
      state.x.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(resize);
      ro.observe(box);
    } else {
      window.addEventListener('resize', resize);
    }

    state.dispose = () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
    };
    return state;
  },
  loop(fn) {
    let active = true;
    let rafId = 0;
    const tick = (t) => {
      if (!active) return;
      fn(t);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
    };
  },
  addControls(box, html) {
    const div = document.createElement('div');
    div.className = 'ctl';
    div.innerHTML = html;
    box.appendChild(div);
    return div;
  },
  addTip(box, text) {
    const div = document.createElement('div');
    div.className = 'demo-tip';
    div.textContent = text;
    box.appendChild(div);
  },
  drawGrid(ctx, W, H, cols = 6, rows = 4) {
    ctx.save();
    ctx.strokeStyle = DemoUtils.col('--line');
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.55;
    for (let i = 1; i < cols; i++) {
      const gx = (W / cols) * i;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const gy = (H / rows) * j;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
    ctx.restore();
  }
};

/* ---------- Demo: AI / ML / DL Nested Rings ---------- */
function demoMap(box) {
  box.innerHTML = `
    <div class="rg">
      <div class="r1">
        <b>AI<small>Smart systems</small></b>
        <div class="r2">
          <b>Machine learning<small>Learns from data</small></b>
          <div class="r3">
            Deep learning<small>Neural networks</small>
          </div>
        </div>
      </div>
    </div>`;
  return () => {};
}

/* ---------- Demo: 7-Step ML Project Pipeline ---------- */
function demoSteps(box) {
  const steps = [
    ['1. Ask', 'Define one clear question. Example: will this customer cancel next month?'],
    ['2. Collect', 'Gather historical examples where the true outcome is already known.'],
    ['3. Clean', 'Fix missing values, remove duplicates, and catch obvious outliers.'],
    ['4. Split', 'Set aside a held-out test set that the model never sees during training.'],
    ['5. Train', 'Let the algorithm adjust its parameters to minimize error on training data.'],
    ['6. Test', 'Score the trained model on the hidden test set to measure real generalization.'],
    ['7. Use', 'Deploy the model, then monitor its accuracy as real-world data shifts.']
  ];

  box.innerHTML = `
    <div class="pipeline-steps" id="pl-btns"></div>
    <div class="pipeline-detail" id="pl-detail"></div>`;

  const btns = box.querySelector('#pl-btns');
  const detail = box.querySelector('#pl-detail');
  let current = 0;

  const setActive = (idx) => {
    current = idx;
    Array.from(btns.children).forEach((el, k) => {
      el.className = 'btn sm ' + (k === idx ? '' : 'ghost');
    });
    detail.innerHTML = `<strong>${steps[idx][0]}</strong> ${steps[idx][1]}`;
  };

  const timer = setInterval(() => setActive((current + 1) % steps.length), 2800);

  steps.forEach((s, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = s[0];
    b.onclick = () => {
      clearInterval(timer);
      setActive(idx);
    };
    btns.appendChild(b);
  });

  setActive(0);
  return () => clearInterval(timer);
}

/* ---------- Demo 1: Traditional Programming vs ML ---------- */
function demoMLvsCode(box) {
  box.innerHTML = `
    <div class="flow">
      <div class="col" id="flow-in"></div>
      <div class="ar"></div>
      <div class="bx m" id="flow-mid"></div>
      <div class="ar"></div>
      <div class="bx o" id="flow-out"></div>
    </div>`;

  const ctl = DemoUtils.addControls(
    box,
    `<button type="button" class="btn sm" id="sw-btn"></button>
     <span class="st" id="sw-cap"></span>`
  );

  let isML = false;
  const render = () => {
    box.querySelector('#flow-in').innerHTML = isML
      ? '<div class="bx">Data (examples)</div><div class="bx o">Known Answers</div>'
      : '<div class="bx">Data (inputs)</div><div class="bx">Human Rules</div>';
    box.querySelector('#flow-mid').textContent = isML ? 'Learning algorithm' : 'Computer program';
    box.querySelector('#flow-out').textContent = isML ? 'Rules (Model)' : 'Answers';
    box.querySelector('#sw-cap').textContent = isML
      ? 'Examples + answers go in → computer learns the rules.'
      : 'Data + hand-written rules go in → computer outputs answers.';
    box.querySelector('#sw-btn').textContent = isML
      ? '⇄ Switch to Normal Programming'
      : '⇄ Switch to Machine Learning';
  };

  box.querySelector('#sw-btn').onclick = () => {
    isML = !isML;
    render();
  };
  render();
  return () => {};
}

/* ---------- Demo 2: Linear Regression (Interactive Add Points) ---------- */
function demoRegression(box) {
  const cv = DemoUtils.createCanvas(box, 250);
  const pad = 26;
  let points = [];

  const seedPoints = () => {
    points = [];
    for (let i = 0; i < 20; i++) {
      const a = 0.05 + Math.random() * 0.9;
      const y = Math.min(0.95, Math.max(0.05, 0.78 * a + 0.1 + (Math.random() - 0.5) * 0.24));
      points.push([a, y]);
    }
  };
  seedPoints();

  let w = -0.35;
  let b = 0.88;
  let running = false;
  let epoch = 0;

  const toX = (a) => pad + a * (cv.W - pad * 2);
  const toY = (v) => cv.H - pad - v * (cv.H - pad * 2);

  cv.c.style.cursor = 'crosshair';
  cv.c.onpointerdown = (e) => {
    const r = cv.c.getBoundingClientRect();
    const nx = (e.clientX - r.left - pad) / (cv.W - pad * 2);
    const ny = 1 - (e.clientY - r.top - pad) / (cv.H - pad * 2);
    if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
      points.push([nx, ny]);
    }
  };

  const ctl = DemoUtils.addControls(
    box,
    `<button type="button" class="btn sm" id="rg-play">▶ Train</button>
     <button type="button" class="btn sm ghost" id="rg-reset">Reset line</button>
     <button type="button" class="btn sm ghost" id="rg-data">New data</button>
     <span class="st" id="rg-stat"></span>`
  );
  DemoUtils.addTip(box, 'Tip: click anywhere inside the graph to add your own data points.');

  const playBtn = ctl.querySelector('#rg-play');
  const statEl = ctl.querySelector('#rg-stat');

  playBtn.onclick = () => {
    running = !running;
    playBtn.textContent = running ? '❚❚ Pause' : '▶ Train';
  };
  ctl.querySelector('#rg-reset').onclick = () => {
    w = -0.35;
    b = 0.88;
    epoch = 0;
    running = false;
    playBtn.textContent = '▶ Train';
  };
  ctl.querySelector('#rg-data').onclick = () => {
    seedPoints();
    w = -0.35;
    b = 0.88;
    epoch = 0;
  };

  const stop = DemoUtils.loop(() => {
    if (running && points.length > 0) {
      for (let k = 0; k < 2; k++) {
        let dw = 0;
        let db = 0;
        for (const [a, y] of points) {
          const err = w * a + b - y;
          dw += err * a;
          db += err;
        }
        w -= 0.45 * (2 * dw / points.length);
        b -= 0.45 * (2 * db / points.length);
        epoch++;
      }
    }

    const loss = points.length
      ? points.reduce((s, [a, y]) => s + (w * a + b - y) ** 2, 0) / points.length
      : 0;

    const ctx = cv.x;
    ctx.clearRect(0, 0, cv.W, cv.H);
    DemoUtils.drawGrid(ctx, cv.W, cv.H, 6, 4);

    // Residuals
    ctx.strokeStyle = DemoUtils.col('--ac2');
    ctx.lineWidth = 1.8;
    ctx.globalAlpha = 0.6;
    for (const [a, y] of points) {
      ctx.beginPath();
      ctx.moveTo(toX(a), toY(y));
      ctx.lineTo(toX(a), toY(w * a + b));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Best fit line
    ctx.strokeStyle = DemoUtils.col('--ac');
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(b));
    ctx.lineTo(toX(1), toY(w + b));
    ctx.stroke();

    // Data points
    const ink = DemoUtils.col('--ink');
    const bg = DemoUtils.col('--bg-elev');
    for (const [a, y] of points) {
      DemoUtils.dot(ctx, toX(a), toY(y), 5.5, ink);
      DemoUtils.dot(ctx, toX(a), toY(y), 2.2, bg);
    }

    statEl.textContent = `y=${w.toFixed(2)}x+${b.toFixed(2)} · step ${epoch} · MSE ${loss.toFixed(4)}`;
  });

  return () => {
    stop();
    cv.dispose();
  };
}

/* ---------- Demo 3: Gradient Descent (Click to Drop Ball) ---------- */
function demoGradientDescent(box) {
  const cv = DemoUtils.createCanvas(box, 240);
  const padX = 28;
  const f = (t) => t * t / 4 - t + 1 + 0.32 * Math.sin(3 * t);
  const g = (t) => t / 2 - 1 + 0.96 * Math.cos(3 * t);

  const toX = (t) => padX + (t / 4) * (cv.W - padX * 2);
  const toY = (v) => cv.H - 34 - ((v + 0.55) / 2.5) * (cv.H - 64);

  let pos = 0.25;
  let running = false;
  let lr = 0.14;
  let frame = 0;
  let steps = 0;
  let trail = [];

  cv.c.style.cursor = 'pointer';
  cv.c.onpointerdown = (e) => {
    const r = cv.c.getBoundingClientRect();
    const nt = ((e.clientX - r.left - padX) / (cv.W - padX * 2)) * 4;
    pos = Math.max(0.05, Math.min(3.95, nt));
    trail = [];
    steps = 0;
  };

  const ctl = DemoUtils.addControls(
    box,
    `<button type="button" class="btn sm" id="gd-play">▶ Roll downhill</button>
     <button type="button" class="btn sm ghost" id="gd-reset">Reset</button>
     <label>Step size <input type="range" id="gd-lr" min="2" max="95" value="14"></label>
     <span class="st" id="gd-stat"></span>`
  );
  DemoUtils.addTip(box, 'Tip: click anywhere along the curve to drop the ball at a new starting spot.');

  const playBtn = ctl.querySelector('#gd-play');
  const statEl = ctl.querySelector('#gd-stat');

  playBtn.onclick = () => {
    running = !running;
    playBtn.textContent = running ? '❚❚ Pause' : '▶ Roll downhill';
  };
  ctl.querySelector('#gd-reset').onclick = () => {
    pos = 0.25;
    running = false;
    trail = [];
    steps = 0;
    playBtn.textContent = '▶ Roll downhill';
  };
  ctl.querySelector('#gd-lr').oninput = (e) => {
    lr = Number(e.target.value) / 100;
  };

  const stop = DemoUtils.loop(() => {
    if (running && ++frame % 5 === 0) {
      trail.push(pos);
      if (trail.length > 36) trail.shift();
      pos = Math.max(0.02, Math.min(3.98, pos - lr * g(pos)));
      steps++;
    }

    const ctx = cv.x;
    ctx.clearRect(0, 0, cv.W, cv.H);
    DemoUtils.drawGrid(ctx, cv.W, cv.H, 6, 4);

    // Loss curve
    const ac = DemoUtils.col('--ac');
    const ac2 = DemoUtils.col('--ac2');
    ctx.strokeStyle = ac;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * 4;
      if (i === 0) ctx.moveTo(toX(t), toY(f(t)));
      else ctx.lineTo(toX(t), toY(f(t)));
    }
    ctx.stroke();

    // Tangent slope indicator under ball
    const slope = g(pos);
    const dt = 0.35;
    ctx.save();
    ctx.strokeStyle = DemoUtils.col('--ok');
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(toX(pos - dt), toY(f(pos) - slope * dt));
    ctx.lineTo(toX(pos + dt), toY(f(pos) + slope * dt));
    ctx.stroke();
    ctx.restore();

    // Trail
    trail.forEach((t, idx) => {
      ctx.globalAlpha = ((idx + 1) / trail.length) * 0.45;
      DemoUtils.dot(ctx, toX(t), toY(f(t)), 5, ac2);
    });
    ctx.globalAlpha = 1;

    // Ball
    const bx = toX(pos);
    const by = toY(f(pos)) - 9;
    DemoUtils.dot(ctx, bx, by, 9.5, ac2);
    ctx.strokeStyle = DemoUtils.col('--bg-elev');
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, 9.5, 0, Math.PI * 2);
    ctx.stroke();

    const hint = lr < 0.08 ? 'tiny' : lr > 0.55 ? 'overshooting!' : 'smooth';
    statEl.textContent = `lr ${lr.toFixed(2)} (${hint}) · loss ${f(pos).toFixed(3)} · step ${steps}`;
  });

  return () => {
    stop();
    cv.dispose();
  };
}

/* ---------- Demo 4: k-Nearest Neighbours with Decision Map ---------- */
function demoKNN(box) {
  const cv = DemoUtils.createCanvas(box, 260);
  const randn = () => (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
  const points = [];
  for (let i = 0; i < 16; i++) {
    points.push([Math.max(0.06, Math.min(0.94, 0.30 + randn() * 0.5)), Math.max(0.08, Math.min(0.92, 0.36 + randn() * 0.5)), 0]);
    points.push([Math.max(0.06, Math.min(0.94, 0.70 + randn() * 0.5)), Math.max(0.08, Math.min(0.92, 0.64 + randn() * 0.5)), 1]);
  }

  let q = [0.5, 0.5];
  let k = 3;
  let anim = 0;
  let showMap = true;
  const colors = ['--ac', '--ac2'];
  const pad = 16;

  const toX = (a) => pad + a * (cv.W - pad * 2);
  const toY = (v) => pad + v * (cv.H - pad * 2);

  const moveQuery = (e) => {
    const r = cv.c.getBoundingClientRect();
    q = [
      Math.max(0.02, Math.min(0.98, (e.clientX - r.left - pad) / (cv.W - pad * 2))),
      Math.max(0.02, Math.min(0.98, (e.clientY - r.top - pad) / (cv.H - pad * 2)))
    ];
    anim = 0;
  };
  cv.c.style.cursor = 'grab';
  cv.c.onpointerdown = (e) => {
    cv.c.setPointerCapture(e.pointerId);
    moveQuery(e);
    cv.c.onpointermove = moveQuery;
  };
  cv.c.onpointerup = () => {
    cv.c.onpointermove = null;
  };

  const ctl = DemoUtils.addControls(
    box,
    `<label>Neighbours (k) <input type="range" id="knn-k" min="1" max="11" step="2" value="3"></label>
     <button type="button" class="btn sm soft" id="knn-map">Decision map: ON</button>
     <span class="st" id="knn-stat"></span>`
  );
  DemoUtils.addTip(box, 'Tip: drag the ringed dot anywhere across the map to test live predictions.');

  const statEl = ctl.querySelector('#knn-stat');
  const mapBtn = ctl.querySelector('#knn-map');

  ctl.querySelector('#knn-k').oninput = (e) => {
    k = Number(e.target.value);
    anim = 0;
  };
  mapBtn.onclick = () => {
    showMap = !showMap;
    mapBtn.textContent = `Decision map: ${showMap ? 'ON' : 'OFF'}`;
    mapBtn.className = 'btn sm ' + (showMap ? 'soft' : 'ghost');
  };

  const classify = (px, py) => {
    const nearest = points
      .map((p) => [p, Math.hypot(p[0] - px, p[1] - py)])
      .sort((a, b) => a[1] - b[1])
      .slice(0, k);
    const votes = [0, 0];
    nearest.forEach(([p]) => votes[p[2]]++);
    return { nearest, votes, winner: votes[1] > votes[0] ? 1 : 0 };
  };

  const stop = DemoUtils.loop(() => {
    anim = Math.min(1, anim + 0.06);
    const ctx = cv.x;
    ctx.clearRect(0, 0, cv.W, cv.H);

    const c0 = DemoUtils.col(colors[0]);
    const c1 = DemoUtils.col(colors[1]);

    // Optional soft decision boundary heatmap
    if (showMap) {
      const cell = 14;
      ctx.save();
      ctx.globalAlpha = 0.13;
      for (let gx = 0; gx < cv.W; gx += cell) {
        for (let gy = 0; gy < cv.H; gy += cell) {
          const nx = (gx + cell / 2 - pad) / (cv.W - pad * 2);
          const ny = (gy + cell / 2 - pad) / (cv.H - pad * 2);
          const res = classify(nx, ny);
          ctx.fillStyle = res.winner ? c1 : c0;
          ctx.fillRect(gx, gy, cell, cell);
        }
      }
      ctx.restore();
    } else {
      DemoUtils.drawGrid(ctx, cv.W, cv.H, 6, 4);
    }

    const { nearest, votes, winner } = classify(q[0], q[1]);

    // Connection rays to k neighbours
    nearest.forEach(([p]) => {
      ctx.strokeStyle = p[2] ? c1 : c0;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(toX(q[0]), toY(q[1]));
      ctx.lineTo(
        toX(q[0] + (p[0] - q[0]) * anim),
        toY(q[1] + (p[1] - q[1]) * anim)
      );
      ctx.stroke();
    });

    // Training dots
    for (const p of points) {
      DemoUtils.dot(ctx, toX(p[0]), toY(p[1]), 5.5, p[2] ? c1 : c0);
    }

    // Query dot
    const qx = toX(q[0]);
    const qy = toY(q[1]);
    DemoUtils.dot(ctx, qx, qy, 11.5, winner ? c1 : c0);
    ctx.strokeStyle = DemoUtils.col('--ink');
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(qx, qy, 11.5, 0, Math.PI * 2);
    ctx.stroke();

    statEl.textContent = `k=${k} · blue ${votes[0]} vs orange ${votes[1]} → ${winner ? 'ORANGE' : 'BLUE'}`;
  });

  return () => {
    stop();
    cv.dispose();
  };
}

/* ---------- Demo 5: Interactive Neural Network Forward Pass ---------- */
function demoNeuralNet(box) {
  const cv = DemoUtils.createCanvas(box, 270);
  const layers = [3, 4, 4, 1];
  const labels = ['Input', 'Hidden 1', 'Hidden 2', 'Output'];
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;

  let weights = [];
  const inp = [0.8, -0.5, 0.3];

  const initWeights = () => {
    weights = layers.slice(1).map((n, l) =>
      Array.from({ length: n }, () =>
        Array.from({ length: layers[l] }, () => rand() * 1.55)
      )
    );
  };
  initWeights();

  const nodePos = (l, i) => [
    48 + (l * (cv.W - 96)) / 3,
    cv.H / 2 + 6 + (i - (layers[l] - 1) / 2) * 52
  ];

  const ctl = DemoUtils.addControls(
    box,
    `<label>In 1 <input type="range" id="nn-0" min="-100" max="100" value="80"></label>
     <label>In 2 <input type="range" id="nn-1" min="-100" max="100" value="-50"></label>
     <label>In 3 <input type="range" id="nn-2" min="-100" max="100" value="30"></label>
     <button type="button" class="btn sm ghost" id="nn-rw">New weights</button>
     <span class="st" id="nn-out"></span>`
  );

  [0, 1, 2].forEach((i) => {
    ctl.querySelector(`#nn-${i}`).oninput = (e) => {
      inp[i] = Number(e.target.value) / 100;
    };
  });
  ctl.querySelector('#nn-rw').onclick = () => {
    seed = Math.floor(Math.random() * 99999) + 1;
    initWeights();
  };
  const outEl = ctl.querySelector('#nn-out');

  const stop = DemoUtils.loop((t) => {
    const acts = [inp];
    for (let l = 0; l < 3; l++) {
      acts.push(
        weights[l].map((row) =>
          Math.tanh(row.reduce((sum, w, j) => sum + w * acts[l][j], 0))
        )
      );
    }

    const ctx = cv.x;
    ctx.clearRect(0, 0, cv.W, cv.H);

    const ac = DemoUtils.col('--ac');
    const ac2 = DemoUtils.col('--ac2');
    const ink = DemoUtils.col('--ink');
    const mut = DemoUtils.col('--mut');
    const phase = (t / 1500) % 3.6;

    // Layer headings
    ctx.font = '600 11px Figtree, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = mut;
    for (let l = 0; l < 4; l++) {
      ctx.fillText(labels[l], nodePos(l, 0)[0], 20);
    }

    // Connections & animated pulses
    for (let l = 0; l < 3; l++) {
      for (let j = 0; j < layers[l + 1]; j++) {
        for (let i = 0; i < layers[l]; i++) {
          const w = weights[l][j][i];
          const a = nodePos(l, i);
          const b = nodePos(l + 1, j);
          ctx.strokeStyle = w >= 0 ? ac : ac2;
          ctx.globalAlpha = 0.16 + 0.42 * Math.min(1, Math.abs(w) / 1.5);
          ctx.lineWidth = 1 + Math.abs(w) * 1.4;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
          ctx.globalAlpha = 1;

          const u = phase - l;
          if (u > 0 && u < 1) {
            DemoUtils.dot(ctx, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 3, ink);
          }
        }
      }
    }

    // Nodes
    const cardBg = DemoUtils.col('--bg-elev');
    acts.forEach((layerVals, l) => {
      layerVals.forEach((v, i) => {
        const [px, py] = nodePos(l, i);
        DemoUtils.dot(ctx, px, py, 16, cardBg);
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.75 * Math.abs(v);
        DemoUtils.dot(ctx, px, py, 16, v >= 0 ? ac : ac2);
        ctx.restore();

        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = Math.abs(v) > 0.55 ? '#ffffff' : ink;
        ctx.font = '600 10.5px "JetBrains Mono", ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(v.toFixed(2), px, py + 3.5);
      });
    });

    outEl.textContent = `output ${acts[3][0].toFixed(3)}`;
  });

  return () => {
    stop();
    cv.dispose();
  };
}

/* ---------- Hero Decorative Live Mini Network ---------- */
function demoHeroMiniNet(box) {
  const cv = DemoUtils.createCanvas(box, 210, 14);
  const layers = [3, 5, 4, 2];
  const seedWeights = [];
  let s = 42;
  const rn = () => (s = (s * 16807) % 2147483647) / 2147483647 * 2 - 1;
  for (let l = 0; l < 3; l++) {
    const arr = [];
    for (let j = 0; j < layers[l + 1]; j++) {
      for (let i = 0; i < layers[l]; i++) arr.push(rn());
    }
    seedWeights.push(arr);
  }
  const pos = (l, i) => [
    36 + (l * (cv.W - 72)) / 3,
    cv.H / 2 + (i - (layers[l] - 1) / 2) * 34
  ];

  const stop = DemoUtils.loop((t) => {
    const ctx = cv.x;
    ctx.clearRect(0, 0, cv.W, cv.H);
    const ac = DemoUtils.col('--ac');
    const ac2 = DemoUtils.col('--ac2');
    const ink = DemoUtils.col('--ink');
    const phase = (t / 1300) % 3.4;

    for (let l = 0; l < 3; l++) {
      let idx = 0;
      for (let j = 0; j < layers[l + 1]; j++) {
        for (let i = 0; i < layers[l]; i++) {
          const w = seedWeights[l][idx++];
          const a = pos(l, i);
          const b = pos(l + 1, j);
          ctx.strokeStyle = w > 0 ? ac : ac2;
          ctx.globalAlpha = 0.22 + Math.abs(w) * 0.28;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();

          const u = phase - l;
          if (u > 0 && u < 1 && Math.abs(w) > 0.22) {
            ctx.globalAlpha = 0.9;
            DemoUtils.dot(ctx, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 2.8, w > 0 ? ac : ac2);
          }
        }
      }
    }
    ctx.globalAlpha = 1;

    for (let l = 0; l < 4; l++) {
      for (let i = 0; i < layers[l]; i++) {
        const [px, py] = pos(l, i);
        const pulse = 0.5 + 0.5 * Math.sin(t / 600 + l * 0.9 + i * 0.7);
        DemoUtils.dot(ctx, px, py, 9 + pulse * 2.2, l === 3 ? ac2 : ac);
        ctx.strokeStyle = DemoUtils.col('--bg-elev');
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 9 + pulse * 2.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  });

  return () => {
    stop();
    cv.dispose();
  };
}

const DEMO_REGISTRY = {
  map: demoMap,
  steps: demoSteps,
  d1: demoMLvsCode,
  d2: demoRegression,
  d3: demoGradientDescent,
  d4: demoKNN,
  d5: demoNeuralNet,
  hero: demoHeroMiniNet
};
