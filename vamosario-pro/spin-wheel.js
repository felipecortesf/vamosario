/* ════════════════════════════════════════════════════════
   VAMOSARIO — RUEDA DE DESCUENTOS
   Spin Wheel + Email Capture + Supabase Lead

   IMPORTANTE — En Supabase debes habilitar RLS y crear
   una política INSERT para la tabla leads:

   1. Ve a Authentication → Policies
   2. Selecciona la tabla "leads"
   3. Enable Row Level Security
   4. New Policy → "Allow anonymous inserts"
   5. Operación: INSERT
   6. Target roles: anon
   7. USING expression: true

   Sin esto el INSERT fallará con error 401
   ════════════════════════════════════════════════════════ */

(function() {
  'use strict';

  /* ─── CONFIG ─── */
  const SPIN_KEY       = 'vamosario_spin_done';
  const DELAY_MS       = 1500;
  const SPIN_DURATION  = 4000; // ms
  const WA_NUMBER      = '56971092149';
  const SUPABASE_URL   = 'https://fldsxxubnezqicxkgffu.supabase.co';
  const SUPABASE_KEY   = 'sb_publishable_CiqartdGCpvk1g9Fvaze3w_-JVACwJO';

  /* ─── SEGMENTOS ─── */
  const SEGMENTS = [
    { label: '10% OFF', color: '#1A6B3A', textColor: '#A8FFD0', code: 'RIO10',  desc: '10% de descuento' },
    { label: 'SUERTE',  color: '#1C1C1A', textColor: '#888888', code: null,     desc: 'Mejor suerte' },
    { label: '15% OFF', color: '#0F4D2A', textColor: '#A8FFD0', code: 'RIO15',  desc: '15% de descuento' },
    { label: '10% OFF', color: '#1A6B3A', textColor: '#A8FFD0', code: 'RIO10',  desc: '10% de descuento' },
    { label: 'SUERTE',  color: '#1C1C1A', textColor: '#888888', code: null,     desc: 'Mejor suerte' },
    { label: '20% OFF', color: '#0A3D1F', textColor: '#A8FFD0', code: 'RIO20',  desc: '20% de descuento' },
    { label: '10% OFF', color: '#1A6B3A', textColor: '#A8FFD0', code: 'RIO10',  desc: '10% de descuento' },
    { label: 'SUERTE',  color: '#1C1C1A', textColor: '#888888', code: null,     desc: 'Mejor suerte' },
  ];

  /* Pesos (deben sumar 100) */
  const WEIGHTS = [35, 2, 20, 25, 1, 10, 5, 2];

  /* ─── ESTADO ─── */
  let currentRotation = 0;
  let userEmail = '';
  let isSpinning = false;
  let canvas, ctx;

  /* ─── ARRANQUE ─── */
  function init() {
    if (localStorage.getItem(SPIN_KEY)) return; // ya participó
    setTimeout(showPopup, DELAY_MS);
  }

  /* ─── CREAR Y MOSTRAR POPUP ─── */
  function showPopup() {
    injectHTML();
    canvas = document.getElementById('spin-canvas');
    ctx    = canvas ? canvas.getContext('2d') : null;
    if (ctx) drawWheel(0);
    goStep(1);

    document.getElementById('spin-overlay').addEventListener('click', function(e) {
      if (e.target === this) closePopup();
    });
    document.getElementById('spin-close-btn').addEventListener('click', closePopup);
  }

  function closePopup() {
    const overlay = document.getElementById('spin-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    }
    localStorage.setItem(SPIN_KEY, '1');
  }

  /* ─── PASOS ─── */
  function goStep(n) {
    document.querySelectorAll('.spin-step').forEach(el => el.style.display = 'none');
    const step = document.getElementById(`spin-step-${n}`);
    if (step) step.style.display = 'block';
  }

  /* ─── STEP 1: EMAIL ─── */
  function handleEmailSubmit() {
    const input = document.getElementById('spin-email-input');
    const email = input ? input.value.trim() : '';
    if (!isValidEmail(email)) {
      input.style.borderColor = '#FF6055';
      input.style.animation   = 'shake 0.3s ease';
      setTimeout(() => { input.style.animation = ''; }, 400);
      return;
    }
    userEmail = email;
    goStep(2);
  }

  function isValidEmail(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  /* ─── STEP 2: SPIN ─── */
  function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;
    document.getElementById('spin-btn').disabled = true;
    document.getElementById('spin-btn').textContent = '⏳ Girando...';

    const winningIndex = weightedRandom(WEIGHTS);
    const finalAngle   = getStopAngle(winningIndex);
    const totalAngle   = currentRotation + finalAngle;

    animateSpin(currentRotation, totalAngle, SPIN_DURATION, function() {
      currentRotation = totalAngle % 360;
      isSpinning = false;
      showResult(winningIndex);
    });
  }

  function getStopAngle(segIndex) {
    /* Segment center in canvas coords (0° = right, clockwise) */
    const segCenter   = segIndex * 45 + 22.5;
    /* Pointer is at 270° (12 o'clock in canvas coord system) */
    const pointerPos  = 270;
    let offset = (pointerPos - segCenter) % 360;
    if (offset < 0) offset += 360;
    /* Add jitter within segment (±12°) and 6-8 full rotations */
    const jitter   = (Math.random() - 0.5) * 24;
    const rotations = 6 + Math.floor(Math.random() * 3);
    return offset + rotations * 360 + jitter;
  }

  function animateSpin(from, to, duration, onDone) {
    const start = performance.now();
    function frame(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      /* Easing: ease-out cubic */
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = from + (to - from) * eased;
      drawWheel(current);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        drawWheel(to);
        onDone();
      }
    }
    requestAnimationFrame(frame);
  }

  /* ─── DRAW WHEEL ─── */
  function drawWheel(rotation) {
    if (!ctx) return;
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2, r = cx - 8;
    ctx.clearRect(0, 0, W, H);

    const rotRad = (rotation - 90) * Math.PI / 180;
    const segAngle = (2 * Math.PI) / SEGMENTS.length;

    /* Segments */
    SEGMENTS.forEach((seg, i) => {
      const startAngle = rotRad + i * segAngle;
      const endAngle   = startAngle + segAngle;

      /* Fill */
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();

      /* Stroke */
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth   = 1.5;
      ctx.stroke();

      /* Text */
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startAngle + segAngle / 2);
      ctx.textAlign    = 'right';
      ctx.fillStyle    = seg.textColor;
      ctx.font         = 'bold 11px Inter, sans-serif';
      ctx.letterSpacing = '1px';
      ctx.fillText(seg.label, r - 12, 4);
      ctx.restore();
    });

    /* Outer ring */
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(0,200,120,0.4)';
    ctx.lineWidth   = 3;
    ctx.stroke();

    /* Center circle */
    ctx.beginPath();
    ctx.arc(cx, cy, 26, 0, 2 * Math.PI);
    ctx.fillStyle = '#080B14';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,200,120,0.6)';
    ctx.lineWidth   = 2;
    ctx.stroke();

    /* Center text */
    ctx.fillStyle  = '#00C878';
    ctx.font       = 'bold 7px Inter, sans-serif';
    ctx.textAlign  = 'center';
    ctx.fillText('VAMOSARIO', cx, cy + 2.5);

    /* Pointer (green neon triangle at top) */
    const py = 6;
    ctx.beginPath();
    ctx.moveTo(cx, py + 14);
    ctx.lineTo(cx - 10, py);
    ctx.lineTo(cx + 10, py);
    ctx.closePath();
    ctx.fillStyle = '#00C964';
    ctx.fill();
    ctx.shadowColor = '#00C964';
    ctx.shadowBlur  = 12;
    ctx.fill();
    ctx.shadowBlur  = 0;
  }

  /* ─── STEP 3: RESULTADO ─── */
  function showResult(segIndex) {
    const seg = SEGMENTS[segIndex];
    const won = seg.code !== null;

    /* Save to Supabase */
    saveToSupabase(userEmail, seg.desc, seg.code);

    goStep(3);

    const resultEl = document.getElementById('spin-result-content');
    if (!resultEl) return;

    if (won) {
      const waMsg = encodeURIComponent(`Hola! 👋 Quiero reservar con mi descuento ${seg.code}\n📅 Fecha: \n👥 Personas: \n📝 Consulta:`);
      resultEl.innerHTML = `
        <div style="font-size:52px;margin-bottom:8px">🎉</div>
        <h3 style="font-size:22px;color:#F0F6FF;margin-bottom:4px">¡Felicitaciones!</h3>
        <div style="font-size:52px;font-weight:800;color:#00C878;font-family:'Syne',sans-serif;line-height:1;margin:12px 0">${seg.label}</div>
        <p style="color:#8B96AE;font-size:14px;margin-bottom:20px">Tu código de descuento:</p>
        <div class="spin-code-box" onclick="copyCode('${seg.code}')" title="Click para copiar">
          <span id="spin-code-text">${seg.code}</span>
          <span class="spin-copy-icon">📋</span>
        </div>
        <p id="spin-copied" style="color:#00C878;font-size:12px;height:16px;margin:6px 0 16px;opacity:0;transition:opacity 0.3s">¡Código copiado!</p>
        <p style="color:#8B96AE;font-size:13px;margin-bottom:20px">Usá este código al escribirnos por WhatsApp</p>
        <a href="https://wa.me/${WA_NUMBER}?text=${waMsg}" target="_blank" rel="noopener"
           style="display:flex;align-items:center;gap:10px;justify-content:center;background:#25D366;color:#fff;padding:14px 28px;border-radius:50px;font-weight:600;font-size:15px;text-decoration:none;box-shadow:0 4px 20px rgba(37,211,102,0.4)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Reservar ahora con ${seg.code}
        </a>
        <p style="color:#566177;font-size:11px;margin-top:12px">Válido por 72 horas · Se enviará a tu email</p>
      `;
    } else {
      const waMsg = encodeURIComponent('Hola! 👋 Quiero saber más sobre los tours de Vamosario 🌴');
      resultEl.innerHTML = `
        <div style="font-size:52px;margin-bottom:8px">😅</div>
        <h3 style="font-size:22px;color:#F0F6FF;margin-bottom:8px">¡Esta vez no fue!</h3>
        <p style="color:#8B96AE;font-size:14px;margin-bottom:24px">Pero nuestros tours ya tienen los mejores precios del mercado. ¡Escríbenos!</p>
        <a href="https://wa.me/${WA_NUMBER}?text=${waMsg}" target="_blank" rel="noopener"
           style="display:flex;align-items:center;gap:10px;justify-content:center;background:#25D366;color:#fff;padding:14px 28px;border-radius:50px;font-weight:600;font-size:15px;text-decoration:none;box-shadow:0 4px 20px rgba(37,211,102,0.3)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Consultar tours →
        </a>
      `;
    }
  }

  /* ─── SUPABASE SAVE ─── */
  async function saveToSupabase(email, descuento, codigo) {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
        method: 'POST',
        headers: {
          'Content-Type':  'application/json',
          'apikey':        SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Prefer':        'return=minimal'
        },
        body: JSON.stringify({
          email:    email,
          descuento: descuento,
          codigo:   codigo || null,
          origen:   'rueda_descuento'
        })
      });
      if (!response.ok) {
        console.error('[Vamosario Spin] Supabase error:', response.status, await response.text());
      }
    } catch (err) {
      /* Silencioso — no interrumpir la experiencia del usuario */
      console.error('[Vamosario Spin] Fetch error:', err.message);
    }
  }

  /* ─── RANDOM PONDERADO ─── */
  function weightedRandom(weights) {
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < weights.length; i++) {
      r -= weights[i];
      if (r <= 0) return i;
    }
    return weights.length - 1;
  }

  /* ─── COPY CODE ─── */
  window.copyCode = function(code) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => fallbackCopy(code));
    } else {
      fallbackCopy(code);
    }
    const copied = document.getElementById('spin-copied');
    if (copied) { copied.style.opacity = '1'; setTimeout(() => { copied.style.opacity = '0'; }, 2000); }
  };

  function fallbackCopy(text) {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed'; el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
  }

  /* ─── HTML DEL POPUP ─── */
  function injectHTML() {
    const el = document.createElement('div');
    el.innerHTML = `
<div id="spin-overlay" style="
  position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:9999;
  display:flex;align-items:center;justify-content:center;padding:16px;
  opacity:0;transition:opacity 0.4s;
">
  <div style="
    background:#0A0A08;border:1px solid rgba(255,255,255,0.1);
    border-radius:24px;padding:32px;max-width:480px;width:100%;
    position:relative;box-shadow:0 24px 80px rgba(0,0,0,0.7);
  ">
    <!-- Close -->
    <button id="spin-close-btn" style="
      position:absolute;top:16px;right:16px;background:none;border:none;
      color:rgba(255,255,255,0.4);font-size:22px;cursor:pointer;line-height:1;
    ">✕</button>

    <!-- Badge -->
    <div style="
      display:inline-flex;align-items:center;gap:6px;
      background:rgba(0,200,120,0.12);border:1px solid rgba(0,200,120,0.3);
      padding:5px 14px;border-radius:50px;font-size:12px;font-weight:600;
      color:#00C878;margin-bottom:16px;letter-spacing:0.5px;
    ">🎉 Oferta especial — solo hoy</div>

    <!-- STEP 1: EMAIL -->
    <div class="spin-step" id="spin-step-1">
      <h2 style="font-family:'Syne',sans-serif;font-size:24px;color:#F0F6FF;margin-bottom:8px;line-height:1.2">
        ¡Girá la rueda y<br>ganate un descuento!
      </h2>
      <p style="color:#8B96AE;font-size:14px;margin-bottom:24px">
        Podés ganar hasta un 20% OFF en cualquier tour.
      </p>
      <!-- Wheel preview (faded) -->
      <div style="display:flex;justify-content:center;margin-bottom:24px;opacity:0.4;filter:blur(1px)">
        <canvas id="spin-canvas-preview" width="200" height="200"></canvas>
      </div>
      <p style="color:#F0F6FF;font-size:14px;font-weight:500;margin-bottom:10px">
        Ingresá tu email para participar
      </p>
      <input id="spin-email-input" type="email" placeholder="tu@email.com"
        style="width:100%;padding:13px 16px;background:rgba(255,255,255,0.06);
        border:1.5px solid rgba(255,255,255,0.12);border-radius:10px;
        color:#F0F6FF;font-size:15px;font-family:'Inter',sans-serif;
        outline:none;transition:border-color 0.2s;margin-bottom:6px;"
        oninput="document.getElementById('spin-go-btn').disabled=!this.value.includes('@')"
        onkeydown="if(event.key==='Enter')document.getElementById('spin-go-btn').click()"
      />
      <p style="color:#566177;font-size:12px;margin-bottom:16px">✉️ Te enviamos tu código de descuento</p>
      <button id="spin-go-btn"
        onclick="window._spinHandleEmail()"
        disabled
        style="width:100%;padding:14px;background:#00C878;color:#070B14;
        border-radius:50px;font-size:15px;font-weight:700;font-family:'Inter',sans-serif;
        cursor:pointer;border:none;transition:opacity 0.2s;
        opacity:0.5;"
        onmouseover="if(!this.disabled)this.style.background='#00e68a'"
        onmouseout="this.style.background='#00C878'"
      >Continuar →</button>
      <style>
        #spin-go-btn:not([disabled]){opacity:1!important;}
        #spin-email-input:focus{border-color:#00C878!important;}
        @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
      </style>
    </div>

    <!-- STEP 2: WHEEL -->
    <div class="spin-step" id="spin-step-2" style="display:none;text-align:center;">
      <h2 style="font-family:'Syne',sans-serif;font-size:22px;color:#F0F6FF;margin-bottom:6px">
        ¡Girá la rueda!
      </h2>
      <p style="color:#8B96AE;font-size:13px;margin-bottom:20px">Hacé click para descubrir tu descuento</p>
      <div style="display:flex;justify-content:center;margin-bottom:20px">
        <canvas id="spin-canvas" width="280" height="280" style="border-radius:50%;box-shadow:0 0 32px rgba(0,200,120,0.25)"></canvas>
      </div>
      <button id="spin-btn"
        onclick="window._spinWheel()"
        style="padding:14px 36px;background:#00C878;color:#070B14;
        border-radius:50px;font-size:16px;font-weight:700;font-family:'Inter',sans-serif;
        cursor:pointer;border:none;box-shadow:0 4px 20px rgba(0,200,120,0.35);
        transition:opacity 0.2s,background 0.2s;"
        onmouseover="this.style.background='#00e68a'"
        onmouseout="this.style.background='#00C878'"
      >🎰 Girar la rueda</button>
    </div>

    <!-- STEP 3: RESULT -->
    <div class="spin-step" id="spin-step-3" style="display:none;text-align:center;">
      <div id="spin-result-content"></div>
      <button onclick="window._closePopup()"
        style="margin-top:16px;background:none;border:none;color:#566177;
        font-size:13px;cursor:pointer;font-family:'Inter',sans-serif;text-decoration:underline;"
      >Cerrar</button>
    </div>

  </div>
</div>`;
    document.body.appendChild(el.firstChild);

    // Animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const overlay = document.getElementById('spin-overlay');
        if (overlay) overlay.style.opacity = '1';
      });
    });

    // Draw preview wheel
    const previewCanvas = document.getElementById('spin-canvas-preview');
    if (previewCanvas) {
      const pCtx = previewCanvas.getContext('2d');
      const W = previewCanvas.width, cx = W/2, r = cx - 6;
      const segAngle = (2 * Math.PI) / SEGMENTS.length;
      SEGMENTS.forEach((seg, i) => {
        const start = i * segAngle - Math.PI / 2;
        pCtx.beginPath();
        pCtx.moveTo(cx, cx);
        pCtx.arc(cx, cx, r, start, start + segAngle);
        pCtx.closePath();
        pCtx.fillStyle = seg.color;
        pCtx.fill();
        pCtx.strokeStyle = 'rgba(255,255,255,0.1)';
        pCtx.lineWidth = 1;
        pCtx.stroke();
      });
      // Pointer
      pCtx.beginPath();
      pCtx.moveTo(cx, 5); pCtx.lineTo(cx-7, 0); pCtx.lineTo(cx+7, 0);
      pCtx.closePath();
      pCtx.fillStyle = '#00C964';
      pCtx.fill();
    }

    // Expose handlers
    window._spinHandleEmail = handleEmailSubmit;
    window._spinWheel       = spinWheel;
    window._closePopup      = closePopup;
  }

  /* ─── INIT ─── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ─── SPIN CODE BOX STYLES ─── */
(function injectStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .spin-code-box {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: rgba(0,200,120,0.1);
      border: 2px dashed rgba(0,200,120,0.5);
      padding: 12px 24px;
      border-radius: 12px;
      cursor: pointer;
      transition: background 0.2s, border-color 0.2s;
      margin-bottom: 4px;
    }
    .spin-code-box:hover {
      background: rgba(0,200,120,0.18);
      border-color: #00C878;
    }
    #spin-code-text {
      font-family: 'Syne', monospace;
      font-size: 26px;
      font-weight: 800;
      color: #00C878;
      letter-spacing: 3px;
    }
    .spin-copy-icon {
      font-size: 18px;
    }
  `;
  if (document.head) {
    document.head.appendChild(style);
  } else {
    document.addEventListener('DOMContentLoaded', () => document.head.appendChild(style));
  }
})();
