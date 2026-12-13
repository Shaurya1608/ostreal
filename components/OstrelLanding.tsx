'use client';

import React, { useEffect, useRef, useState } from 'react';

const CLIP_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_070502_bacae70d-69f5-465a-a251-724e51cef5d2.mp4';
const STILL_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_070316_b451f241-844e-4014-9990-8d306472fdfd.png&w=900&q=90';

const WIRE_PATHS = [
  // left top: left edge y262 -> x140 -> y444 -> x296
  'M0 262 L124 262 Q140 262 140 278 L140 428 Q140 444 156 444 L296 444',
  // left: left edge y318 -> x280 -> down to bottom at x296
  'M0 318 L280 318 Q296 318 296 334 L296 860',
  // long line 1: left edge y500 -> step up y452 at x86 -> x1136
  'M0 500 L70 500 Q86 500 86 484 L86 468 Q86 452 102 452 L1136 452',
  // long line 2: left edge y556 -> step up y510 at x114 -> x1300 -> step down y564 -> right edge
  'M0 556 L98 556 Q114 556 114 540 L114 526 Q114 510 130 510 L1284 510 Q1300 510 1300 526 L1300 548 Q1300 564 1316 564 L1432 564',
  // stub: left edge y618 -> x120
  'M0 618 L120 618',
  // rising: x140,y606 -> y556 -> x1280 -> step down y622 -> right edge
  'M140 606 L140 572 Q140 556 156 556 L1264 556 Q1280 556 1280 572 L1280 606 Q1280 622 1296 622 L1432 622',
  // right top mirror: right edge y262 -> x1290 -> y444 -> x1136
  'M1432 262 L1306 262 Q1290 262 1290 278 L1290 428 Q1290 444 1274 444 L1136 444',
  // right: right edge y318 -> x1152 -> down to bottom at x1136
  'M1432 318 L1152 318 Q1136 318 1136 334 L1136 860',
  // short step right: x1340,y452 -> y500 -> right edge
  'M1340 452 L1340 484 Q1340 500 1356 500 L1432 500',
];

const PULSE_CONFIG = [
  { pathIdx: 0, dur: '7s', delay: '-1.4s' },
  { pathIdx: 2, dur: '8s', delay: '-3.8s' },
  { pathIdx: 3, dur: '9s', delay: '-5.2s' },
  { pathIdx: 6, dur: '11s', delay: '-7.9s' },
];

const STATEMENT_BEFORE = ['Ostrel'];
const STATEMENT_AFTER = [
  'helps',
  'finance',
  'managers',
  'eliminate',
  'manual',
  'work,',
  'gain',
  'real-time',
  'visibility',
  'into',
  'financial',
  'performance,',
  'and',
  'make',
  'faster,',
  'data-driven',
  'decisions',
  'through',
  'intelligent',
  'AI',
  'automation.',
];

const PLATFORM_MODULES = [
  {
    num: '01',
    name: 'Treasury & Cash Flow',
    brief: 'Sweep multi-currency balances and view consolidated liquidity across every entity.',
    title: 'Global Liquidity',
    date: 'Q1 Live Feed · Consolidated',
    kpi: '$ 48,290,400',
    badge: '14.2%',
    bars: [54, 62, 58, 76, 84, 92, 88],
    hi: 5,
    metrics: [
      ['Operating Sweep', '$28.4M'],
      ['Reserve Treasury', '$14.1M'],
      ['FX Buffer', '$5.79M'],
    ],
  },
  {
    num: '02',
    name: 'Automated Reconciliation',
    brief: 'Match bank feeds, ERP entries, and card settlements in seconds without manual CSV checks.',
    title: 'Reconciliation Rate',
    date: 'Last 7 Close Cycles',
    kpi: '99.84%',
    badge: '0.4% faster',
    bars: [78, 84, 88, 91, 95, 97, 99],
    hi: 6,
    metrics: [
      ['Auto-Matched', '184,210'],
      ['Exception Queue', '14'],
      ['Mean Match Time', '110 ms'],
    ],
  },
  {
    num: '03',
    name: 'Multi-Entity Ledger',
    brief: 'Standardize tax rules, intercompany eliminations, and audit trails across subsidiaries.',
    title: 'Close Velocity',
    date: '18 Active Subsidiaries',
    kpi: '1.4 Days',
    badge: '80% shorter',
    bars: [42, 48, 60, 72, 86, 94, 79],
    hi: 5,
    metrics: [
      ['Eliminations', 'Automated'],
      ['Journal Rules', '312 active'],
      ['Audit Readiness', '100%'],
    ],
  },
  {
    num: '04',
    name: 'Real-Time Forecasting',
    brief: 'Model runway, scenario shocks, and capital commitments with board-ready variance tracking.',
    title: 'Forecast Accuracy',
    date: 'Rolling 12-Month Window',
    kpi: '98.8%',
    badge: '±1.2% var',
    bars: [65, 70, 68, 82, 89, 91, 96],
    hi: 6,
    metrics: [
      ['Base Runway', '34 mos'],
      ['Capex Variance', '-0.8%'],
      ['Next Close', 'T-3 hrs'],
    ],
  },
];

const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

const ARCH_CARDS = [
  { num: 'SYS // 01', stat: '42 ms', title: 'Live Ledger Sync', desc: 'Continuous two-way streaming across banking rails and ERP instances.' },
  { num: 'SYS // 02', stat: '100%', title: 'Policy Guardrails', desc: 'Approval matrices and anomaly thresholds enforced prior to payout.' },
  { num: 'SYS // 03', stat: 'SOC 2', title: 'Verifiable Trails', desc: 'Immutable cryptographic provenance linked to every journal entry.' },
];

const PRICING_TIERS = [
  {
    name: 'Growth',
    tag: 'TEAM',
    price: '$890',
    unit: '/mo',
    desc: 'For scaling finance teams replacing manual spreadsheets.',
    bullets: ['Up to 3 subsidiaries', 'Automated bank reconciliation', 'Real-time expense analytics', 'ERP core connectors'],
    featured: false,
    cta: 'Get started',
  },
  {
    name: 'Scale',
    tag: 'POPULAR',
    price: '$2,400',
    unit: '/mo',
    desc: 'Full multi-entity automation and continuous close controls.',
    bullets: ['Up to 25 subsidiaries', 'Automated intercompany eliminations', 'Custom AI policy guardrails', 'Dedicated onboarding lead'],
    featured: true,
    cta: 'Request demo',
  },
  {
    name: 'Enterprise',
    tag: 'GLOBAL',
    price: 'Custom',
    unit: '',
    desc: 'Tailored treasury infrastructure with SLA-backed uptime.',
    bullets: ['Unlimited global entities', 'Private cloud & SSO / SAML', 'Custom webhook & API throughput', '24/7 institutional support'],
    featured: false,
    cta: 'Request demo',
  },
];

function Asterisk({ size = '100%' }: { size?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M16 15.2 C14.5 11 13.7 7.2 14.3 4.4 C14.7 2.8 15.4 2.1 16 2.1 C16.6 2.1 17.3 2.8 17.7 4.4 C18.3 7.2 17.5 11 16 15.2 Z"
          transform={`rotate(${deg} 16 16)`}
        />
      ))}
    </svg>
  );
}

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export default function OstrelLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModIdx, setActiveModIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const wiresRef = useRef<SVGSVGElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const nodeWrapRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const handWrapRef = useRef<HTMLDivElement>(null);
  const handCvRef = useRef<HTMLCanvasElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const stmtRef = useRef<HTMLParagraphElement>(null);
  const statsRowRef = useRef<HTMLDivElement>(null);
  const bronzeStreakRef = useRef<HTMLDivElement>(null);
  const closingStreakRef = useRef<HTMLDivElement>(null);
  const wbCardRef = useRef<HTMLDivElement>(null);
  const platWiresRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const heroEl = heroRef.current;
    const wiresEl = wiresRef.current;
    const chipsEl = chipsRef.current;
    const nodeWrapEl = nodeWrapRef.current;
    const nodeEl = nodeRef.current;
    const headlineEl = headlineRef.current;
    const infoEl = infoRef.current;
    const handWrapEl = handWrapRef.current;
    const canvas = handCvRef.current;
    const card1El = card1Ref.current;
    const card2El = card2Ref.current;
    const stmtEl = stmtRef.current;
    const statsRowEl = statsRowRef.current;
    const bronzeStreakEl = bronzeStreakRef.current;

    if (
      !root ||
      !heroEl ||
      !wiresEl ||
      !chipsEl ||
      !nodeWrapEl ||
      !nodeEl ||
      !headlineEl ||
      !infoEl ||
      !handWrapEl ||
      !canvas ||
      !card1El ||
      !card2El ||
      !stmtEl ||
      !statsRowEl ||
      !bronzeStreakEl
    ) {
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let destroyed = false;

    // Configure exact wire dash lengths on SVG pulses across the page
    root.querySelectorAll<SVGPathElement>('.wire-pulse').forEach((p) => {
      const len = Math.ceil(p.getTotalLength());
      p.style.strokeDasharray = `60 ${len}`;
      p.style.setProperty('--end', `${-len}`);
    });

    // Setup WebGL chroma-key renderer
    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      preserveDrawingBuffer: false,
    });

    let program: WebGLProgram | null = null;
    let quadBuf: WebGLBuffer | null = null;
    let stillTex: WebGLTexture | null = null;
    let stillReady = false;
    const frameTextures: WebGLTexture[] = [];
    let clipCachedDone = false;

    if (gl) {
      const vsSrc = `
        attribute vec2 aPos;
        varying vec2 vUv;
        void main() {
          vUv = vec2(aPos.x * 0.5 + 0.5, 1.0 - (aPos.y * 0.5 + 0.5));
          gl_Position = vec4(aPos, 0.0, 1.0);
        }
      `;
      const fsSrc = `
        precision mediump float;
        uniform sampler2D uTex;
        varying vec2 vUv;
        void main() {
          vec4 c = texture2D(uTex, vUv);
          float mx = max(c.r, c.b);
          float d = c.g - mx;
          float alpha = 1.0 - smoothstep(0.10, 0.38, d);
          float spill = smoothstep(0.05, 0.16, d);
          float g = mix(c.g, min(c.g, mx * 0.96), spill);
          gl_FragColor = vec4(vec3(c.r, g, c.b) * alpha, alpha);
        }
      `;

      const compile = (type: number, src: string) => {
        const sh = gl.createShader(type)!;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return sh;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      program = gl.createProgram()!;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );

      const loc = gl.getAttribLocation(program, 'aPos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(program);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function createTexFromSource(source: TexImageSource): WebGLTexture | null {
      if (!gl || destroyed) return null;
      const tex = gl.createTexture();
      if (!tex) return null;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      return tex;
    }

    function drawTexture(tex: WebGLTexture | null) {
      if (!gl || !tex || !program) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    // Load keyed still first
    const stillImg = new Image();
    stillImg.crossOrigin = 'anonymous';
    stillImg.onload = () => {
      if (destroyed) return;
      stillTex = createTexFromSource(stillImg);
      stillReady = true;
      drawTexture(stillTex);
    };
    stillImg.src = STILL_URL;

    // Off-screen video playback + frame texture caching (~0.068s cadence)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    let lastCapTime = -1;
    let videoStarted = false;
    let playbackFallbackAttached = false;

    const tryPlayClip = () => {
      if (destroyed || reduced || videoStarted) return;
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          videoStarted = true;
        }).catch(() => {
          if (!playbackFallbackAttached) {
            playbackFallbackAttached = true;
            window.addEventListener(
              'pointerdown',
              () => {
                if (!destroyed && !videoStarted) {
                  video.play().then(() => {
                    videoStarted = true;
                  }).catch(() => {});
                }
              },
              { once: true }
            );
          }
        });
      } else {
        videoStarted = true;
      }
    };

    const onVideoEnded = () => {
      if (!destroyed && frameTextures.length > 0) {
        clipCachedDone = true;
      }
    };

    if (!reduced) {
      video.addEventListener('ended', onVideoEnded);
      video.addEventListener('canplay', tryPlayClip, { once: true });
      video.src = CLIP_URL;
      video.load();
    }

    // Cursor & idle state
    let pointerX = 0.5;
    let pointerY = 0.5;
    let pointerActive = false;
    let lastMoveTime = 0;

    let smoothX = 0.5;
    let smoothY = 0.5;
    let pose = 0.5;
    let lastDrawnTex: WebGLTexture | null = null;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = clamp(e.clientX / Math.max(1, window.innerWidth));
      pointerY = clamp(e.clientY / Math.max(1, window.innerHeight));
      pointerActive = true;
      lastMoveTime = performance.now();
    };
    const onPointerLeave = () => {
      pointerActive = false;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    // About statement scroll lighting + stats counter
    const stmtWords = Array.from(stmtEl.querySelectorAll<HTMLElement>('.sw'));
    const updateStatement = () => {
      const r = stmtEl.getBoundingClientRect();
      const H = window.innerHeight;
      const p = clamp((0.95 * H - r.top) / (0.75 * H));
      const litCount = Math.round(p * stmtWords.length);
      stmtWords.forEach((w, i) => {
        w.classList.toggle('lit', i < litCount);
      });
    };

    let statsAnimated = false;
    const statItems = [
      { prefix: '', target: 500, suffix: '+' },
      { prefix: '', target: 80, suffix: '%' },
      { prefix: '$', target: 20, suffix: 'B+' },
    ];
    const statEls = Array.from(statsRowEl.querySelectorAll<HTMLElement>('.astat b'));
    let statsRaf = 0;

    function animateStats() {
      if (statsAnimated) return;
      statsAnimated = true;
      if (reduced) {
        statEls.forEach((el, i) => {
          const it = statItems[i];
          el.textContent = `${it.prefix}${it.target}${it.suffix}`;
        });
        return;
      }
      const t0 = performance.now();
      const step = (now: number) => {
        if (destroyed) return;
        const k = clamp((now - t0) / 1400);
        const e = 1 - Math.pow(1 - k, 3);
        statEls.forEach((el, i) => {
          const it = statItems[i];
          el.textContent = `${it.prefix}${Math.round(it.target * e)}${it.suffix}`;
        });
        if (k < 1) statsRaf = requestAnimationFrame(step);
      };
      statsRaf = requestAnimationFrame(step);
    }

    const statsIO = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animateStats();
          statsIO.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    statsIO.observe(statsRowEl);

    window.addEventListener('scroll', updateStatement, { passive: true });
    updateStatement();

    // Card 3D tilt helper
    const updateCard = (
      card: HTMLElement,
      rawPx: number,
      rawPy: number,
      dx: number,
      dy: number
    ) => {
      const r = card.getBoundingClientRect();
      const W = Math.max(1, window.innerWidth);
      const H = Math.max(1, window.innerHeight);
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;
      const ox = clamp((rawPx * W - cx) / W, -0.5, 0.5);
      const oy = clamp((rawPy * H - cy) / H, -0.5, 0.5);
      const ry = ox * 22;
      const rx = -oy * 18;
      card.style.transform = `translate3d(${(dx * 0.6).toFixed(3)}rem, ${(dy * 0.6).toFixed(3)}rem, 0) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
      const gx = clamp(((rawPx * W - r.left) / Math.max(1, r.width)) * 100, 0, 100);
      const gy = clamp(((rawPy * H - r.top) / Math.max(1, r.height)) * 100, 0, 100);
      card.style.setProperty('--gx', `${gx.toFixed(1)}%`);
      card.style.setProperty('--gy', `${gy.toFixed(1)}%`);
    };

    // Master animation loop
    let lastNow = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (destroyed) return;
      const dt = clamp((now - lastNow) / 1000, 0, 0.05);
      lastNow = now;

      // Sample frames from video while it plays once off-screen
      if (
        !reduced &&
        !clipCachedDone &&
        video.readyState >= 2 &&
        !video.paused &&
        video.currentTime >= 0
      ) {
        if (lastCapTime < 0 || video.currentTime - lastCapTime >= 0.068) {
          const tex = createTexFromSource(video);
          if (tex) {
            frameTextures.push(tex);
            lastCapTime = video.currentTime;
          }
        }
      }

      // Pointer / Idle target
      const isIdle = !pointerActive || now - lastMoveTime > 4000;
      const tSec = now / 1000;
      const targetX = isIdle ? 0.5 + 0.34 * Math.sin(0.7 * tSec) : pointerX;
      const targetY = isIdle ? 0.5 + 0.2 * Math.sin(0.45 * tSec) : pointerY;

      const rate = isIdle ? 2.2 : 7.0;
      const alpha = 1 - Math.exp(-rate * dt);
      smoothX += (targetX - smoothX) * alpha;
      smoothY += (targetY - smoothY) * alpha;

      const dx = smoothX - 0.5;
      const dy = smoothY - 0.5;

      // Update WebGL hand texture & 3D pose
      if (!reduced && clipCachedDone && frameTextures.length > 0) {
        pose += (smoothX - pose) * (1 - Math.exp(-9 * dt));
        const cx = clamp((pose - 0.5) * 1.12 + 0.5, 0, 1);
        const u = cx <= 0.5 ? (cx / 0.5) * 0.36 : 0.36 + ((cx - 0.5) / 0.5) * 0.64;
        const idx = clamp(
          Math.round(u * (frameTextures.length - 1)),
          0,
          frameTextures.length - 1
        );
        const tex = frameTextures[idx];
        if (tex !== lastDrawnTex) {
          drawTexture(tex);
          lastDrawnTex = tex;
        }
      } else if (stillReady && stillTex && lastDrawnTex !== stillTex) {
        drawTexture(stillTex);
        lastDrawnTex = stillTex;
      }

      if (!reduced) {
        const isMobile = window.innerWidth <= 760;

        if (isMobile) {
          handWrapEl.style.transform = '';
          wiresEl.style.transform = '';
          headlineEl.style.transform = '';
          infoEl.style.transform = '';
          chipsEl.style.transform = '';
          nodeWrapEl.style.transform = '';
          if (platWiresRef.current) platWiresRef.current.style.transform = '';
          card1El.style.transform = '';
          card2El.style.transform = '';
          if (wbCardRef.current) wbCardRef.current.style.transform = '';
          root.querySelectorAll<HTMLElement>('.tilt-card').forEach((tc) => {
            tc.style.transform = '';
          });
        } else {
          // Hand wrapper 3D turn
          const hx = dx * 1.6;
          const hy = dy * 0.8;
          const rx = -dy * 7.0;
          const rz = dx * 2.2;
          handWrapEl.style.transform = `translate3d(${hx.toFixed(3)}rem, ${hy.toFixed(3)}rem, 0) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;

          // Parallax layers (depths: wires -0.35, headline 0.25, info 0.45, chips 0.7, node 1.9)
          const setPar = (el: Element, depth: number, extra = '') => {
            const px = (-dx * depth * 1.6).toFixed(3);
            const py = (-dy * depth * 1.2).toFixed(3);
            (el as HTMLElement).style.transform = `${extra} translate3d(${px}rem, ${py}rem, 0)`;
          };
          setPar(wiresEl, -0.35);
          setPar(headlineEl, 0.25, 'translateX(-50%)');
          setPar(infoEl, 0.45);
          setPar(chipsEl, 0.7);
          setPar(nodeWrapEl, 1.9);

          const nry = dx * 34;
          const nrx = -dy * 30;
          nodeEl.style.transform = `translateZ(2rem) rotateY(${nry.toFixed(2)}deg) rotateX(${nrx.toFixed(2)}deg)`;

          // Finance cards + Workbench & Bronze cards 3D tilt + glare
          updateCard(card1El, smoothX, smoothY, dx, dy);
          updateCard(card2El, smoothX, smoothY, dx, dy);
          if (wbCardRef.current) {
            updateCard(wbCardRef.current, smoothX, smoothY, dx * 0.4, dy * 0.4);
          }
          root.querySelectorAll<HTMLElement>('.tilt-card').forEach((tc) => {
            updateCard(tc, smoothX, smoothY, dx * 0.35, dy * 0.35);
          });
          if (platWiresRef.current) {
            setPar(platWiresRef.current, -0.35);
          }
        }

        // Bronze light streaks (20% - 80%)
        const streakX = 20 + smoothX * 60;
        bronzeStreakEl.style.left = `${streakX.toFixed(2)}%`;
        if (closingStreakRef.current) {
          closingStreakRef.current.style.left = `${streakX.toFixed(2)}%`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(statsRaf);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', updateStatement);
      statsIO.disconnect();
      video.removeEventListener('ended', onVideoEnded);
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (gl) {
        if (stillTex) gl.deleteTexture(stillTex);
        frameTextures.forEach((t) => gl.deleteTexture(t));
        if (quadBuf) gl.deleteBuffer(quadBuf);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <div ref={rootRef}>
      <section className="hero" ref={heroRef}>
        {/* 1. Wire layer */}
        <svg
          ref={wiresRef}
          className="wires"
          viewBox="0 0 1432 860"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {WIRE_PATHS.map((d, i) => (
            <path
              key={`w-${i}`}
              d={d}
              fill="none"
              stroke="#cfcabb"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          ))}
          {PULSE_CONFIG.map((pc, i) => (
            <path
              key={`p-${i}`}
              className="wire-pulse"
              d={WIRE_PATHS[pc.pathIdx]}
              style={{
                animationDuration: pc.dur,
                animationDelay: pc.delay,
              }}
            />
          ))}
        </svg>

        {/* 2. Chip layer */}
        <div className="chips" ref={chipsRef} aria-hidden="true">
          <div className="chip" style={{ left: 'calc(50% - 64rem)', top: '30.5rem', width: '2.7rem', height: '2.7rem' }}>
            <i /><i />
          </div>
          <div className="chip col" style={{ left: 'calc(50% - 61.4rem)', top: '43.2rem', width: '2.2rem', height: '4.2rem' }}>
            <i /><i /><i />
          </div>
          <div className="chip" style={{ left: 'calc(50% - 34.2rem)', top: '44.1rem', width: '5.2rem', height: '2.3rem' }}>
            <i /><i /><i /><i />
          </div>
          <div className="chip" style={{ left: 'calc(50% + 29rem)', top: '44.1rem', width: '4.6rem', height: '2.3rem' }}>
            <i /><i /><i />
          </div>
          <div className="chip" style={{ left: 'calc(50% + 57rem)', top: '44.1rem', width: '5.6rem', height: '2.3rem' }}>
            <i /><i /><i /><i />
          </div>
          <div className="chip" style={{ left: 'calc(50% - 62.5rem)', top: '60.6rem', width: '5.2rem', height: '2.5rem' }}>
            <i /><i /><i /><i />
          </div>
          <div className="chip round" style={{ left: 'calc(50% + 60.4rem)', top: '30.5rem', width: '2.7rem', height: '2.7rem' }}>
            <i />
          </div>
          <div className="chip" style={{ left: 'calc(50% + 57.4rem)', top: '60.6rem', width: '3.2rem', height: '3.2rem' }}>
            <i /><i />
          </div>
        </div>

        {/* 3. Asterisk node */}
        <div className="node-wrap" ref={nodeWrapRef} aria-hidden="true">
          <div className="node" ref={nodeRef}>
            <Asterisk size="3.2rem" />
          </div>
        </div>

        {/* 4. Navigation */}
        <header className="nav">
          <div className="nav-bar-wrap">
            <div className="nav-bar">
              <div className="nav-tile">
                <Asterisk size="1.5rem" />
              </div>
              <span className="wordmark">ostrel.</span>
              <button
                type="button"
                className={`menu-btn ${menuOpen ? 'open' : ''}`}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span />
                <span />
              </button>
            </div>
            <nav className={`dropdown ${menuOpen ? 'open' : ''}`} aria-label="Primary">
              <a href="#product" onClick={() => setMenuOpen(false)}>
                <span>Product</span>
                <em>01</em>
              </a>
              <a href="#automation" onClick={() => setMenuOpen(false)}>
                <span>Automation</span>
                <em>02</em>
              </a>
              <a href="#pricing" onClick={() => setMenuOpen(false)}>
                <span>Pricing</span>
                <em>03</em>
              </a>
              <a href="#customers" onClick={() => setMenuOpen(false)}>
                <span>Customers</span>
                <em>04</em>
              </a>
            </nav>
          </div>
          <div className="nav-actions">
            <a href="#pricing" className="btn btn-maroon">
              Log in
            </a>
            <a href="#product" className="btn btn-white">
              Sign up
            </a>
          </div>
        </header>

        {/* 5. Headline block */}
        <div className="headline" ref={headlineRef}>
          <div className="backed">
            <span>Backed by</span>
            <span className="f-tile">F</span>
            <span>Fernhollow</span>
          </div>
          <h1>
            <span className="line">
              <span className="wmask">
                <span className="w" style={{ animationDelay: '0s' }}>
                  Smarter
                </span>
              </span>{' '}
              <span className="wmask">
                <span className="w taupe" style={{ animationDelay: '0.08s' }}>
                  Financial
                </span>
              </span>
            </span>
            <span className="line">
              <span className="wmask">
                <span className="w" style={{ animationDelay: '0.16s' }}>
                  Management
                </span>
              </span>
            </span>
          </h1>
          <p className="subcopy">
            Gain complete and confident control over each of your valuable assets with ease.
          </p>
          <div className="hero-ctas">
            <a href="#pricing" className="btn btn-lg btn-maroon">
              Get started
            </a>
            <a href="#product" className="btn btn-lg btn-white">
              Request demo
            </a>
          </div>
        </div>

        {/* 6. Hand WebGL canvas */}
        <div className="hand-wrap" ref={handWrapRef}>
          <canvas ref={handCvRef} width={660} height={880} />
        </div>

        {/* 7. Info block */}
        <div className="info" ref={infoRef}>
          <div className="info-tag">
            <Asterisk size="1.1rem" />
            <span>/Info/</span>
          </div>
          <p className="info-p">
            Ostrel helps finance managers automate manual work, gain real-time visibility into financial{' '}
            <span className="dim">
              performance, and make faster, data-driven decisions with intelligent AI-powered automation.
            </span>
          </p>
        </div>

        {/* 8. Finance cards */}
        <div className="cards">
          <div className="fcard" ref={card1Ref}>
            <div className="fcard-glare" />
            <div className="fc-top">
              <div>
                <div className="fc-title">Total Expenses</div>
                <div className="fc-date">Feb 01, 2025 - Feb 05, 2025</div>
              </div>
              <div className="fc-tools">
                <span className="fc-ico cream" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="8" cy="8" r="6" />
                    <path d="M8 4.5V8l2.5 1.5" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="fc-ico maroon" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                    <rect x="2" y="8" width="2.5" height="6" />
                    <rect x="6.7" y="4" width="2.5" height="10" />
                    <rect x="11.5" y="6" width="2.5" height="8" />
                  </svg>
                </span>
                <span className="fc-pill">
                  Total
                  <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M3 4.5 6 7.5l3-3" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="fc-mid">
              <div className="fc-amt">$ 678.23</div>
              <div className="fc-badge-row">
                <span className="fc-badge">
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M1.5 8.5 5 5l2 2 3.5-3.5M8 3.5h2.5V6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  10.5%
                </span>
                <span>from last month</span>
              </div>
            </div>
            <div className="fc-bot">
              <svg className="donut" viewBox="0 0 68 68" aria-hidden="true">
                <circle className="ring-bg" cx="34" cy="34" r="25" />
                <circle
                  className="ring-arc"
                  cx="34"
                  cy="34"
                  r="25"
                  style={{ '--arc': '42' } as React.CSSProperties}
                />
              </svg>
              <div className="fc-legend">
                <div className="fc-leg-head">All categories</div>
                <div className="fc-leg-row">
                  <span className="fc-leg-name"><i />Dining &amp; Drinks</span>
                  <span>$603.19</span>
                </div>
                <div className="fc-leg-row">
                  <span className="fc-leg-name"><i />Charity &amp; Donations</span>
                  <span>$44.70</span>
                </div>
                <div className="fc-leg-row">
                  <span className="fc-leg-name"><i />Uncategorized</span>
                  <span>$30.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="fcard" ref={card2Ref}>
            <div className="fcard-glare" />
            <div className="fc-top">
              <div>
                <div className="fc-title">Total Income</div>
                <div className="fc-date">Feb 01, 2025 - Feb 05, 2025</div>
              </div>
              <div className="fc-tools">
                <span className="fc-ico cream" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="8" cy="8" r="6" />
                    <path d="M8 4.5V8l2.5 1.5" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="fc-ico maroon" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                    <rect x="2" y="8" width="2.5" height="6" />
                    <rect x="6.7" y="4" width="2.5" height="10" />
                    <rect x="11.5" y="6" width="2.5" height="8" />
                  </svg>
                </span>
                <span className="fc-pill">
                  Total
                  <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M3 4.5 6 7.5l3-3" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="fc-mid">
              <div className="fc-amt">$ 15,000.00</div>
              <div className="fc-badge-row">
                <span className="fc-badge">
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M1.5 8.5 5 5l2 2 3.5-3.5M8 3.5h2.5V6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  9.5%
                </span>
                <span>from last month</span>
              </div>
            </div>
            <div className="fc-bot">
              <svg className="donut" viewBox="0 0 68 68" aria-hidden="true">
                <circle className="ring-bg" cx="34" cy="34" r="25" />
                <circle
                  className="ring-arc"
                  cx="34"
                  cy="34"
                  r="25"
                  style={{ '--arc': '58' } as React.CSSProperties}
                />
              </svg>
              <div className="fc-legend">
                <div className="fc-leg-head">All categories</div>
                <div className="fc-leg-row">
                  <span className="fc-leg-name"><i />Salary &amp; Wages</span>
                  <span>$7,000.00</span>
                </div>
                <div className="fc-leg-row">
                  <span className="fc-leg-name"><i />Freelance Income</span>
                  <span>$7,300.00</span>
                </div>
                <div className="fc-leg-row">
                  <span className="fc-leg-name"><i />Uncategorized</span>
                  <span>$700.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">
        <div className="about-pill">
          <Asterisk size="1.15rem" />
          <span>ABOUT US</span>
        </div>

        <p className="statement" ref={stmtRef}>
          {STATEMENT_BEFORE.map((w, i) => (
            <React.Fragment key={`sb-${i}`}>
              <span className="sw">{w}</span>{' '}
            </React.Fragment>
          ))}
          <span className="tri-tiles" aria-hidden="true">
            <span className="tri-tile t1">
              <Asterisk size="58%" />
            </span>
            <span className="tri-tile t2">
              <Asterisk size="58%" />
            </span>
            <span className="tri-tile t3">
              <Asterisk size="58%" />
            </span>
          </span>{' '}
          {STATEMENT_AFTER.map((w, i) => (
            <React.Fragment key={`sa-${i}`}>
              <span className="sw">{w}</span>
              {i < STATEMENT_AFTER.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </p>

        <div className="about-stats" ref={statsRowRef}>
          <div className="astat">
            <b>500+</b>
            <span>Companies Optimizing</span>
          </div>
          <div className="astat">
            <b>80%</b>
            <span>Faster Financial Reporting</span>
          </div>
          <div className="astat">
            <b>$20B+</b>
            <span>Financial Data Processed</span>
          </div>
        </div>

        <div className="bronze" id="automation">
          <div className="bronze-streak" ref={bronzeStreakRef} />
          <svg
            className="bronze-wires"
            viewBox="0 0 1432 440"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M0 90 L420 90 Q436 90 436 106 L436 220 Q436 236 452 236 L1432 236"
              fill="none"
              stroke="rgba(239,230,216,.24)"
              strokeWidth="1.5"
            />
            <path
              d="M0 340 L680 340 Q696 340 696 324 L696 140 Q696 124 712 124 L1432 124"
              fill="none"
              stroke="rgba(239,230,216,.18)"
              strokeWidth="1.5"
            />
            <path
              className="wire-pulse"
              d="M0 90 L420 90 Q436 90 436 106 L436 220 Q436 236 452 236 L1432 236"
              style={{ stroke: '#f3ebe3', animationDuration: '6s', animationDelay: '-1.5s' }}
            />
          </svg>
          <div className="bronze-inner">
            <div>
              <div className="bronze-tag">
                <Asterisk size="1.1rem" />
                <span>/Architecture/</span>
              </div>
              <h2 className="bronze-h">
                Continuous close.
                <br />
                <span className="soft">Zero spreadsheets.</span>
              </h2>
              <p className="bronze-p">
                Every bank transaction, intercompany transfer, and treasury sweep is normalized in real time before close even begins.
              </p>
            </div>
            <div className="arch-grid">
              {ARCH_CARDS.map((c) => (
                <div key={c.num} className="arch-card tilt-card">
                  <div className="fcard-glare" />
                  <div className="arch-num">{c.num}</div>
                  <div>
                    <div className="arch-stat">{c.stat}</div>
                    <div className="arch-title">{c.title}</div>
                    <p className="arch-desc">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WARM BEIGE PLATFORM SECTION (Echoes Top Hero Aesthetics) */}
      <section className="platform-sec" id="product">
        <svg
          ref={platWiresRef}
          className="wires"
          viewBox="0 0 1432 860"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M0 160 L190 160 Q206 160 206 176 L206 680 Q206 696 222 696 L1220 696 Q1236 696 1236 680 L1236 180 Q1236 164 1252 164 L1432 164"
            fill="none"
            stroke="#cfcabb"
            strokeWidth="1.6"
          />
          <path
            d="M0 780 L110 780 Q126 780 126 764 L126 420 Q126 404 142 404 L1432 404"
            fill="none"
            stroke="#cfcabb"
            strokeWidth="1.6"
          />
          <path
            className="wire-pulse"
            d="M0 160 L190 160 Q206 160 206 176 L206 680 Q206 696 222 696 L1220 696 Q1236 696 1236 680 L1236 180 Q1236 164 1252 164 L1432 164"
            style={{ animationDuration: '9.5s', animationDelay: '-2.2s' }}
          />
          <path
            className="wire-pulse"
            d="M0 780 L110 780 Q126 780 126 764 L126 420 Q126 404 142 404 L1432 404"
            style={{ animationDuration: '7.5s', animationDelay: '-4.8s' }}
          />
        </svg>

        <div className="chips" aria-hidden="true">
          <div className="chip" style={{ left: '5%', top: '14%', width: '4.6rem', height: '2.2rem' }}>
            <i /><i /><i />
          </div>
          <div className="chip round" style={{ right: '6%', top: '18%', width: '2.8rem', height: '2.8rem' }}>
            <i />
          </div>
          <div className="chip" style={{ left: '7.5%', bottom: '9%', width: '5.2rem', height: '2.3rem' }}>
            <i /><i /><i /><i />
          </div>
        </div>

        <div className="platform-inner">
          <div className="plat-head">
            <div>
              <div className="info-tag">
                <Asterisk size="1.1rem" />
                <span>/Platform/</span>
              </div>
              <h2 className="plat-title">
                Built for <span className="taupe">modern</span>
                <br />
                finance teams
              </h2>
            </div>
            <div>
              <p className="plat-sub">
                Four connected modules running off one real-time ledger — inspect liquidity, exceptions, and forecasts without exporting a single tab.
              </p>
              <div className="plat-actions">
                <a href="#pricing" className="btn btn-maroon">
                  Get started
                </a>
                <a href="#customers" className="btn btn-white">
                  Request demo
                </a>
              </div>
            </div>
          </div>

          {(() => {
            const activeMod = PLATFORM_MODULES[activeModIdx];
            return (
              <div className="workbench">
                <div className="wb-tabs" role="tablist" aria-label="Platform capabilities">
                  {PLATFORM_MODULES.map((m, i) => (
                    <button
                      key={m.num}
                      type="button"
                      role="tab"
                      aria-selected={i === activeModIdx}
                      className={`wb-tab ${i === activeModIdx ? 'active' : ''}`}
                      onClick={() => setActiveModIdx(i)}
                    >
                      <span className="wb-num">{m.num}</span>
                      <div>
                        <div className="wb-name">{m.name}</div>
                        <p className="wb-brief">{m.brief}</p>
                      </div>
                      <span className="wb-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  ))}
                </div>

                <div className="wb-card" ref={wbCardRef}>
                  <div className="fcard-glare" />
                  <div className="fc-top">
                    <div>
                      <div className="fc-title" style={{ fontSize: '1.25rem' }}>
                        {activeMod.title}
                      </div>
                      <div className="fc-date" style={{ fontSize: '.9rem' }}>
                        {activeMod.date}
                      </div>
                    </div>
                    <div className="fc-tools">
                      <span className="fc-ico cream" aria-hidden="true">
                        <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
                          <circle cx="8" cy="8" r="6" />
                          <path d="M8 4.5V8l2.5 1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span className="fc-pill" style={{ fontSize: '.85rem', height: '2.2rem', padding: '0 .9rem' }}>
                        Live
                      </span>
                    </div>
                  </div>

                  <div className="wb-kpi-row">
                    <div>
                      <div className="wb-kpi">{activeMod.kpi}</div>
                      <div className="fc-badge-row" style={{ marginTop: '.6rem', fontSize: '.9rem' }}>
                        <span className="fc-badge" style={{ fontSize: '.8rem', padding: '.25rem .6rem' }}>
                          {activeMod.badge}
                        </span>
                        <span>vs prior period</span>
                      </div>
                    </div>
                  </div>

                  <div className="wb-bars" aria-hidden="true">
                    {activeMod.bars.map((pct, bi) => (
                      <div key={WEEKDAYS[bi]} className="wb-col">
                        <div
                          className={`wb-bar ${bi === activeMod.hi ? 'hi' : ''}`}
                          style={{ height: `${pct}%` }}
                        />
                        <span className="wb-day">{WEEKDAYS[bi]}</span>
                      </div>
                    ))}
                  </div>

                  <div className="wb-foot">
                    {activeMod.metrics.map(([lbl, val]) => (
                      <div key={lbl}>
                        <div className="wb-meta-lbl">{lbl}</div>
                        <div className="wb-meta-val">{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* DARK OXBLOOD: CUSTOMERS, PRICING & CLOSING BRONZE HORIZON */}
      <section className="dark-ext">
        <div className="dark-inner">
          <div className="cust-wrap" id="customers">
            <div>
              <div className="about-pill">
                <Asterisk size="1.15rem" />
                <span>CUSTOMERS</span>
              </div>
              <blockquote className="cust-quote">
                &ldquo;Ostrel cut our month-end close from eleven days to under thirty-six hours{' '}
                <span className="dim">across fourteen operating subsidiaries.&rdquo;</span>
              </blockquote>
              <div className="cust-by">MAREN LINDQVIST · VP FINANCE, HALCYON GROUP</div>
            </div>

            <div className="cust-logos">
              <div className="cust-logo-row">
                <span className="cust-logo-name">
                  <Asterisk size="1.8rem" />
                  <span>Halcyon Group</span>
                </span>
                <span className="cust-logo-stat">-74% CLOSE TIME</span>
              </div>
              <div className="cust-logo-row">
                <span className="cust-logo-name">
                  <Asterisk size="1.8rem" />
                  <span>Northwind Logistics</span>
                </span>
                <span className="cust-logo-stat">99.9% MATCHED</span>
              </div>
              <div className="cust-logo-row">
                <span className="cust-logo-name">
                  <Asterisk size="1.8rem" />
                  <span>Paperfold Systems</span>
                </span>
                <span className="cust-logo-stat">$4.2B VOLUME</span>
              </div>
            </div>
          </div>

          <div className="pricing-sec" id="pricing">
            <div className="pricing-head">
              <div>
                <div className="about-pill">
                  <Asterisk size="1.15rem" />
                  <span>PRICING</span>
                </div>
                <h2 className="pricing-title">Transparent institutional infrastructure.</h2>
              </div>
              <p className="plat-sub" style={{ color: '#b9aaa2' }}>
                Flat predictable pricing per entity tier with full treasury support and zero hidden transaction fees.
              </p>
            </div>

            <div className="pricing-grid">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.name}
                  className={`pcard-tier tilt-card ${tier.featured ? 'featured' : ''}`}
                >
                  <div className="fcard-glare" />
                  <div>
                    <div className="tier-top">
                      <span className="tier-name">{tier.name}</span>
                      <span className="tier-tag">{tier.tag}</span>
                    </div>
                    <div className="tier-price">
                      {tier.price}
                      {tier.unit ? <small>{tier.unit}</small> : null}
                    </div>
                    <p className="tier-desc">{tier.desc}</p>
                    <ul className="tier-list">
                      {tier.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#automation"
                    className={`btn ${tier.featured ? 'btn-maroon' : 'btn-white'}`}
                    style={{ width: '100%' }}
                  >
                    {tier.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className="closing-bronze">
          <div className="bronze-streak" ref={closingStreakRef} />
          <div className="closing-inner">
            <div className="closing-top">
              <h2 className="closing-h">Take complete control of every asset.</h2>
              <div className="hero-ctas" style={{ marginTop: 0 }}>
                <a href="#pricing" className="btn btn-lg btn-maroon">
                  Get started
                </a>
                <a href="#product" className="btn btn-lg btn-white">
                  Request demo
                </a>
              </div>
            </div>
            <div className="closing-foot">
              <span className="closing-brand">
                <span className="nav-tile">
                  <Asterisk size="1.5rem" />
                </span>
                <span>ostrel.</span>
              </span>
              <nav className="closing-links" aria-label="Footer">
                <a href="#product">Product</a>
                <a href="#automation">Automation</a>
                <a href="#pricing">Pricing</a>
                <a href="#customers">Customers</a>
              </nav>
              <span>© 2026 Ostrel Financial Inc.</span>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
