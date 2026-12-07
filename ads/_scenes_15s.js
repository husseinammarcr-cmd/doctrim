<script>
/* =========================================================================
   DocTrim — 15s cut. Same visual system, retimed: five beats instead of six.
   Every state is still a pure function of t (deterministic frame capture).
   ========================================================================= */
const $ = (id) => document.getElementById(id);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = {
  lin: (t) => t,
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
};
const kf = (t, a, b, e = ease.inOut) => e(cl((t - a) / (b - a)));

const T = 15;
const SC = { s1: [0, 3.5], s2: [3.5, 5.0], s3: [5.0, 10.2], s5: [10.2, 12.9], s6: [12.9, 15.0] };

const COLORS = ['#FF5400','#FF8E00','#FFD200','#00C0FF','#00D267','#81E650','#8B48FE','#CA41FC','#FF46FB'];
function buildLogo(id, gap, radius) {
  const el = $(id);
  el.style.display = 'grid';
  el.style.gridTemplateColumns = 'repeat(3,1fr)';
  el.style.gridTemplateRows = 'repeat(3,1fr)';
  el.style.gap = gap + 'px';
  el.innerHTML = '';
  COLORS.forEach((c, i) => {
    const s = document.createElement('i');
    s.style.background = c;
    s.style.borderRadius = radius + 'px';
    s.dataset.i = i;
    s.style.transformOrigin = '50% 50%';
    el.appendChild(s);
  });
}
buildLogo('s2-logo', 8, 9);
buildLogo('s6-logo', 7, 8);

(function buildTiles() {
  const host = $('tg');
  const cols = 5, size = 118, gap = 30;
  const names = ['Compress','Merge','Split','Rotate','Preview','PDF→Word','PDF→JPG','JPG→PDF','Sign','Watermark',
                 'Protect','Unlock','Numbers','Crop','Extract','Reorder','Page count','Flatten','OCR','Redact',
                 'Compare','N-up','Booklet','Repair','Metadata','Resize','HTML→PDF'];
  for (let i = 0; i < 27; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    const d = document.createElement('div');
    d.className = 'tile';
    d.style.width = size + 'px'; d.style.height = size + 'px';
    d.style.left = (c * (size + gap)) + 'px';
    d.style.top = (r * (size + gap)) + 'px';
    d.style.display = 'flex'; d.style.alignItems = 'center'; d.style.justifyContent = 'center';
    d.dataset.k = i;
    d.dataset.name = names[i];
    d.innerHTML = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none">
      <path d="M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5l-5-5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M14 2.5v5h5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M9 12.5h6M9 16h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    host.appendChild(d);
  }
})();

// Visibility is decided once per frame by setTime(); with a lead-in, the
// incoming scene is already drawing while the outgoing one finishes, so a cut
// never leaves the canvas blank.
const LEAD = 0.22;
function showSec() {}
function setOp(el, v) { el.style.opacity = v.toFixed(4); }
function place(el, dx, dy, s, rot, op) {
  el.style.transform = `translate3d(${dx.toFixed(2)}px,${dy.toFixed(2)}px,0) scale(${s.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`;
  el.style.opacity = op.toFixed(4);
}

/* ---------- S1 (0.0–3.5) three problems, hammered home ---------- */
const s1Cards = [['c1', 0.00], ['c2', 0.14], ['c3', 0.28]];
function scene1(t) {
  showSec('s1');
  $('s1-kicker').style.opacity = kf(t, -0.20, 0.10, ease.out).toFixed(3);
  const hp = kf(t, -0.15, 0.20, ease.out);
  $('s1-h').style.opacity = hp.toFixed(3);
  $('s1-h').style.transform = `translateY(${lerp(22, 0, hp).toFixed(2)}px)`;
  $('grid-bg').style.transform = `translateY(${lerp(0, -26, cl(t / 3.5)).toFixed(2)}px)`;

  s1Cards.forEach(([id, delay]) => {
    const el = $(id);
    const p = kf(t, 0.05 + delay, 0.60 + delay, ease.back);
    const out = kf(t, 3.14, 3.50, ease.inOut);
    place(el, 0, lerp(90, 0, p) - out * 60, lerp(0.94, 1, p), lerp(-3.5, 0, p), cl(p, 0, 1) * (1 - out));
  });

  [['st1', 1.28], ['st2', 1.42], ['st3', 1.56]].forEach(([id, a]) => {
    const p = kf(t, a, a + 0.30, ease.out);
    const el = $(id);
    el.style.transform = `rotate(-1.6deg) scaleX(${p.toFixed(3)})`;
    el.style.opacity = p > 0.02 ? 0.95 : 0;
  });
  $('cur').style.opacity = (Math.floor(t * 2.6) % 2 === 0) ? 0.9 : 0.05;

  const sh = kf(t, 1.62, 1.95, ease.out) * (1 - kf(t, 2.25, 2.6, ease.out));
  ['c1','c2','c3'].forEach((id) => {
    const b = $(id);
    b.style.boxShadow = `0 18px 60px rgba(16,24,40,${(0.10 + 0.06 * sh).toFixed(3)}), 0 2px 6px rgba(16,24,40,.05)`;
  });

  setOp($('s1-cap'), kf(t, 1.70, 2.10, ease.out) * (1 - kf(t, 3.20, 3.48)));
}

/* ---------- S2 (3.5–5.0) name reveal ---------- */
function scene2(t) {
  showSec('s2');
  const q = $('s2-logo').querySelectorAll('i');
  q.forEach((el, i) => {
    const d = i * 0.02;
    const p = kf(t, -0.20 + d, 0.12 + d, ease.back);
    el.style.transform = `scale(${cl(p, 0, 1.12).toFixed(3)})`;
    el.style.opacity = cl(p * 2, 0, 1).toFixed(3);
  });
  const wp = kf(t, 0.05, 0.45, ease.out);
  $('s2-word').style.opacity = wp.toFixed(3);
  $('s2-word').style.transform = `translateY(${lerp(16, 0, wp).toFixed(2)}px)`;
  const tp = kf(t, 0.25, 0.60, ease.out);
  $('s2-tag').style.opacity = tp.toFixed(3);
  const o = kf(t, 1.20, 1.50, ease.inOut);
  $('s2').style.transform = `scale(${lerp(1, 1.06, o).toFixed(3)})`;
  $('s2').style.opacity = (1 - o).toFixed(3);
  $('s2').style.transformOrigin = '50% 50%';
}

/* ---------- S3 (5.0–10.2) the payoff: 48.2 → 1.8 ---------- */
function scene3(t) {
  showSec('s3');
  $('s3-kicker').style.opacity = kf(t, -0.20, 0.05, ease.out).toFixed(3);
  const hp = kf(t, -0.15, 0.20, ease.out);
  $('s3-h').style.opacity = hp.toFixed(3);
  $('s3-h').style.transform = `translateY(${lerp(20, 0, hp).toFixed(2)}px)`;
  $('s3').style.opacity = '1';

  const dp = kf(t, 0.00, 0.45, ease.out);
  $('dz').style.opacity = dp.toFixed(3);
  $('dz').style.transform = `scale(${lerp(0.96, 1, dp).toFixed(4)})`;
  const active = kf(t, 1.10, 1.36, ease.out);
  $('dz').style.borderColor = active > 0.5 ? '#0055FF' : '#C9CEDA';
  $('dz').style.background = active > 0.5 ? '#F7FAFF' : '#fff';

  const cp = kf(t, 0.50, 1.00, ease.back);
  place($('chip'), 0, lerp(-130, 0, cp), lerp(0.94, 1, cp), lerp(3.5, 0, cp), cl(cp, 0, 1));
  const hint = kf(t, 0.80, 1.12, ease.out);
  $('dz-hint').style.opacity = (kf(t, 0.10, 0.40, ease.out) * (1 - hint)).toFixed(3);

  const pr = kf(t, 1.45, 3.55, ease.inOut);
  $('bar').style.width = (pr * 100).toFixed(2) + '%';
  const size = lerp(48.2, 1.8, pr);
  $('chip-size').textContent = size.toFixed(1) + ' MB';
  const done = t > 3.62;
  $('chip-state').textContent = done ? 'Done' : 'Compressing…';
  $('chip-state').style.color = done ? '#00B45A' : '#0055FF';

  const rp = kf(t, 3.72, 4.30, ease.out);
  setOp($('res'), rp);
  $('res').style.transform = `translateY(${lerp(26, 0, rp).toFixed(2)}px)`;
  $('res-strike').style.transform = `rotate(-1.2deg) scaleX(${kf(t, 4.22, 4.52, ease.out).toFixed(3)})`;
  $('res-note').style.opacity = kf(t, 4.18, 4.62, ease.out).toFixed(3);

  const o = kf(t, 4.90, 5.20, ease.inOut);
  $('s3').style.opacity = (1 - o).toFixed(3);
}

/* ---------- S5 (10.2–12.9) 27 tools + the four promises ---------- */
function scene5(t) {
  showSec('s5');
  const hp = kf(t, -0.20, 0.20, ease.out);
  $('s5-h').style.opacity = hp.toFixed(3);
  $('s5-h').style.transform = `translateY(${lerp(26, 0, hp).toFixed(2)}px)`;
  $('s5').style.opacity = '1';

  const tiles = $('tg').children;
  for (let i = 0; i < tiles.length; i++) {
    const el = tiles[i];
    const d = (i % 5) * 0.030 + Math.floor(i / 5) * 0.040;
    const p = kf(t, 0.00 + d, 0.40 + d, ease.out);
    const flash = kf(t, 0.02 + d, 0.27 + d, ease.out) * (1 - kf(t, 0.52 + d, 1.12 + d, ease.inOut));
    el.style.opacity = p.toFixed(3);
    el.style.transform = `translateY(${lerp(18, 0, p).toFixed(2)}px) scale(${lerp(0.94, 1, p).toFixed(3)})`;
    el.style.background = flash > 0.02 ? `rgba(0,85,255,${(flash * 0.10).toFixed(3)})` : '#fff';
    el.style.borderColor = flash > 0.25 ? 'rgba(0,85,255,.45)' : '#E8E8EC';
    el.style.color = flash > 0.25 ? '#0055FF' : '#8A8F9B';
  }

  const rows = $('s5-list').children;
  for (let i = 0; i < rows.length; i++) {
    const a = 1.16 + i * 0.26;
    const p = kf(t, a, a + 0.30, ease.out);
    rows[i].style.opacity = p.toFixed(3);
    rows[i].style.transform = `translateX(${lerp(-22, 0, p).toFixed(2)}px)`;
    const chk = rows[i].querySelector('.check');
    const s = kf(t, a, a + 0.26, ease.back);
    chk.style.transform = `scale(${cl(s, 0, 1.15).toFixed(3)})`;
    chk.style.opacity = cl(s * 2, 0, 1).toFixed(3);
  }

  const o = kf(t, 2.40, 2.70, ease.inOut);
  $('s5').style.opacity = (1 - o).toFixed(3);
}

/* ---------- S6 (12.9–15.0) end card ---------- */
function scene6(t) {
  showSec('s6');
  const q = $('s6-logo').querySelectorAll('i');
  q.forEach((el, i) => {
    const d = (i % 3 + Math.floor(i / 3)) * 0.03;
    const p = kf(t, -0.20 + d, 0.10 + d, ease.back);
    el.style.transform = `scale(${cl(p, 0, 1.1).toFixed(3)})`;
    el.style.opacity = cl(p * 2, 0, 1).toFixed(3);
  });
  const wp = kf(t, 0.05, 0.50, ease.out);
  $('s6-word').style.opacity = wp.toFixed(3);
  $('s6-word').style.transform = `translateY(${lerp(18, 0, wp).toFixed(2)}px)`;
  $('s6-tag').style.opacity = kf(t, 0.25, 0.65, ease.out).toFixed(3);
  const pp = cl(kf(t, 0.55, 0.95, ease.back), 0, 1);
  $('s6-pill').style.opacity = pp.toFixed(3);
  $('s6-pill').style.transform = `translateY(${lerp(22, 0, pp).toFixed(2)}px) scale(${lerp(0.94, 1, pp).toFixed(3)})`;
  $('s6-foot').style.opacity = kf(t, 0.80, 1.16, ease.out).toFixed(3);
  const breath = 0.82 + 0.18 * Math.sin((t - 0.3) * 2.0);
  $('s6-glow').style.opacity = (kf(t, -0.30, 0.20, ease.out) * breath).toFixed(3);
  $('s6-glow').style.transform = `translate(-50%,-50%) scale(${lerp(0.92, 1.03, 0.5 + 0.5 * Math.sin((t - 0.3) * 1.4)).toFixed(4)})`;
}

const DRAW = { s1: scene1, s2: scene2, s3: scene3, s5: scene5, s6: scene6 };
function setTime(t) {
  t = cl(t, 0, T);
  const active = [];
  for (const k of Object.keys(SC)) {
    const [a, b] = SC[k];
    const local = t - a;
    if (local >= -LEAD && local <= b - a + 0.001) active.push(k);
  }
  for (const k of Object.keys(SC)) $(k).classList.toggle('on', active.indexOf(k) >= 0);
  for (const k of active) {
    const [a] = SC[k];
    DRAW[k](t - a);
  }
  return t;
}
window.DT = { setTime, T };
setTime(0);
</script>
