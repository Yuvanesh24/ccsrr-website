"use client";

import { useEffect, useRef } from "react";

export default function ChristmasTrainBanner() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sc = rootRef.current;
    if (!sc) return;
    const art = sc.querySelector(".xm-art") as HTMLDivElement | null;
    const cv = sc.querySelector(".xm-snow") as HTMLCanvasElement | null;
    if (!art || !cv) return;

    // Reset in case of strict-mode re-run / fast refresh.
    art.innerHTML = "";
    const g = cv.getContext("2d");
    if (!g) return;

    const mk = (s: number) => () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const P = ["#e63946", "#2a9d8f", "#f4c430", "#3a86ff", "#9b5de5", "#ff8fab", "#fb8500"];
    const R = ["#ffffff", "#ffd166", "#f1faee", "#e63946"];

    const bauble: [number, number, string][] = [
      [46, 40, "#e63946"],
      [56, 50, "#ffd166"],
      [40, 72, "#4cc9f0"],
      [58, 66, "#e63946"],
      [68, 80, "#ffd166"],
      [44, 92, "#4cc9f0"],
      [30, 106, "#ffd166"],
      [50, 100, "#e63946"],
      [70, 108, "#4cc9f0"],
      [22, 136, "#e63946"],
      [42, 128, "#ffd166"],
      [62, 138, "#4cc9f0"],
      [80, 134, "#e63946"],
      [52, 118, "#ff8fab"],
    ];
    const lights = [
      [36, 52],
      [62, 60],
      [30, 96],
      [72, 98],
      [20, 128],
      [56, 126],
      [78, 142],
      [44, 142],
      [50, 26],
      [58, 74],
      [34, 76],
      [66, 88],
    ];
    const tiers: [number, number, number, number][] = [
      [50, 14, 56, 22],
      [50, 34, 86, 30],
      [50, 58, 118, 38],
      [50, 84, 146, 46],
    ];
    const snowE: [number, number, number, number][] = [
      [40, 52, 8, 3],
      [60, 56, 7, 3],
      [34, 82, 9, 3],
      [66, 84, 8, 3],
      [26, 114, 10, 3.5],
      [74, 114, 10, 3.5],
      [18, 142, 11, 4],
      [56, 144, 11, 4],
      [84, 142, 10, 4],
      [44, 30, 6, 2.5],
    ];
    const tree = `<symbol id="tree" viewBox="0 0 100 160">
    <rect x="44" y="144" width="12" height="14" fill="#5b3a22"/>
    ${tiers
      .map(
        ([cx, ty, by, hw]) =>
          `<polygon points="${cx},${ty} ${cx + hw},${by} ${cx - hw},${by}" fill="url(#tg)"/>`
      )
      .join("")}
    ${snowE
      .map(
        ([x, y, rx, ry]) =>
          `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".88"/>`
      )
      .join("")}
    ${bauble
      .map(
        ([x, y, c]) =>
          `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}"/><circle cx="${x - 1}" cy="${y - 1}" r=".9" fill="#fff" opacity=".8"/>`
      )
      .join("")}
    ${lights
      .map(
        ([x, y], i) =>
          `<circle class="l${i % 3}" cx="${x}" cy="${y}" r="2" fill="#fff3b0"/>`
      )
      .join("")}
    <circle cx="50" cy="10" r="12" fill="#ffd34d" opacity=".25"/>
    <polygon points="50,2 52.4,7.6 58.5,8 53.8,12 55.3,18 50,14.8 44.7,18 46.2,12 41.5,8 47.6,7.6" fill="#ffd34d"/></symbol>`;

    art.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs>
    <linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#2f8a4c"/><stop offset=".5" stop-color="#1c6b3a"/><stop offset="1" stop-color="#0d3f25"/></linearGradient>
    <radialGradient id="wg"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    ${tree}</defs></svg>
    <div class="xm-aur"></div><div class="xm-aur b"></div>`;

    const svg = (w: number, h: number, b: string) =>
      `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
    const T = (x: number, b: number, h: number) =>
      `<use href="#tree" x="${x}" y="${b - h}" width="${h * 0.625}" height="${h}"/>`;
    const cap = (x: number, y: number, w: number) =>
      `<polygon points="${x},${y} ${x - w},${y + w * 0.9} ${x - w * 0.4},${y + w * 0.7} ${x},${y + w * 1.05} ${x + w * 0.4},${y + w * 0.7} ${x + w},${y + w * 0.9}" fill="#fbeff2"/>`;

    function house(x: number, b: number, w: number, h: number, wall: string) {
      const t = b - h,
        rh = w * 0.45,
        cx = x + w / 2,
        L = x - w * 0.1,
        Rr = x + w * 1.1,
        u = 0.55;
      const lx = cx + u * (L - cx),
        rx = cx + u * (Rr - cx),
        sy = t - rh + u * rh;
      return `<rect x="${x + w * 0.72}" y="${t - rh * 0.9}" width="${w * 0.12}" height="${rh * 0.8}" fill="#5a2b2b"/>
      <rect x="${x}" y="${t}" width="${w}" height="${h}" fill="${wall}"/>
      <polygon points="${L},${t} ${cx},${t - rh} ${Rr},${t}" fill="#4a1d1d"/>
      <polygon points="${cx},${t - rh} ${lx},${sy} ${cx},${t - rh + rh * 0.4} ${rx},${sy}" fill="#fbf1f3"/>
      ${[0.12, 0.62]
        .map(
          (f) =>
            `<circle cx="${x + w * (f + 0.13)}" cy="${t + h * 0.41}" r="${w * 0.32}" fill="url(#wg)"/><rect x="${x + w * f}" y="${t + h * 0.25}" width="${w * 0.26}" height="${h * 0.32}" fill="#ffd27a"/>`
        )
        .join("")}
      <rect x="${x + w * 0.42}" y="${t + h * 0.5}" width="${w * 0.16}" height="${h * 0.5}" fill="#3a1a10"/>`;
    }

    const track = (inner: string, bottom: number, dur: number, z: number) => {
      const d = document.createElement("div");
      d.className = "xm-track";
      d.style.cssText = `bottom:${bottom}px;--d:${dur}s;z-index:${z}`;
      d.innerHTML = inner.repeat(12);
      art.appendChild(d);
    };

    for (let i = 0; i < 80; i++) {
      const s = document.createElement("div");
      s.className = "xm-star";
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 42}%;animation-delay:${-Math.random() * 3}s`;
      art.appendChild(s);
    }

    {
      const r = mk(7);
      let m =
        `<path d="M0,300V200L120,120L200,170L320,70L440,170L560,130L700,190L840,90L980,180L1100,140L1250,200L1380,110L1500,170L1600,200V300Z" fill="#6a2a48"/>` +
        (
          [
            [120, 120, 26],
            [320, 70, 34],
            [560, 130, 26],
            [840, 90, 34],
            [1100, 140, 26],
            [1380, 110, 30],
          ] as [number, number, number][]
        )
          .map((a) => cap(...a))
          .join("");
      let t = "",
        x = 10;
      while (x < 1520) {
        const h = 60 + r() * 50;
        t += T(x, 300, h);
        x += h * 0.45 + r() * 26;
      }
      track(svg(1600, 300, m + `<g opacity=".42">${t}</g>`), 100, 70, 1);
    }

    {
      const r = mk(21);
      const hs: [number, number, number, string][] = [
        [300, 64, 44, "#8a3a2a"],
        [820, 70, 48, "#a24a2a"],
        [1300, 60, 42, "#7a2f2f"],
      ];
      let t = "",
        x = 10;
      while (x < 1470) {
        const h = 110 + r() * 60;
        const w = h * 0.625;
        const hit = hs.find((a) => x + w > a[0] - 6 && x < a[0] + a[1] + 6);
        if (hit) {
          x = hit[0] + hit[1] + 10;
          continue;
        }
        t += T(x, 230, h);
        x += w * 0.78 + r() * 24;
      }
      const hh = hs.map((a) => house(a[0], 230, a[1], a[2], a[3])).join("");
      track(svg(1600, 230, `<g opacity=".9">${t}</g>` + hh), 96, 26, 2);
    }

    (
      [
        ["left:1%", 1],
        ["left:9%", 0.68],
        ["right:2%", 0.95],
        ["right:10%", 0.62],
      ] as [string, number][]
    ).forEach(([p, k]) => {
      art.insertAdjacentHTML(
        "beforeend",
        `<svg class="xm-edge" style="${p};height:clamp(${170 * k}px,${22 * k}vw,${320 * k}px)" viewBox="0 0 100 160"><use href="#tree"/></svg>`
      );
    });

    art.insertAdjacentHTML(
      "beforeend",
      '<div class="xm-ground"></div><div class="xm-rail"></div>'
    );

    {
      let n = "M0,58V52";
      for (let i = 0; i < 8; i++) n += "q100,-12 200,0";
      n += "V58Z";
      let o = `<path d="${n}" fill="#fbf1f3"/>`;
      [40, 150, 330, 560, 700, 950, 1120, 1290, 1500].forEach((x, i) => (o += T(x, 54, 44 + (i % 3) * 5)));
      o += house(440, 54, 36, 22, "#8a3a2a") + house(1000, 54, 38, 24, "#a24a2a");
      [250, 820, 1390].forEach(
        (x) =>
          (o += `<circle cx="${x}" cy="22" r="18" fill="url(#wg)"/><rect x="${x - 1.5}" y="22" width="3" height="32" fill="#333"/><circle cx="${x}" cy="21" r="4" fill="#ffe08a"/>`)
      );
      o += `<circle cx="1210" cy="46" r="8" fill="#fff"/><circle cx="1210" cy="34" r="6" fill="#fff"/><circle cx="1210" cy="25" r="4.5" fill="#fff"/><rect x="1205" y="29" width="10" height="3" fill="#d12a2a"/><polygon points="1210,25 1217,26 1210,27" fill="#fb8500"/>`;
      track(svg(1600, 58, o), 0, 8, 6);
    }

    const gift = (x: number, y: number, w: number, h: number, c: string, r: string) => {
      const cx = x + w / 2;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${cx - 2.5}" y="${y}" width="5" height="${h}" fill="${r}"/><rect x="${x}" y="${y + h * 0.4}" width="${w}" height="4" fill="${r}" opacity=".85"/><path d="M${cx},${y} q-10,-14 -13,-4 q4,7 13,4 q10,-14 13,-4 q-4,7 -13,4z" fill="${r}"/>`;
    };
    const wheel = (x: number, y: number, r: number, c = "") =>
      `<g transform="translate(${x},${y})"><g class="spin ${c}"><circle r="${r}" fill="#262626" stroke="#cfd3d8" stroke-width="2.5"/><circle r="${r * 0.55}" fill="none" stroke="#6b7280" stroke-width="2"/><path d="M${-r},0H${r}M0,${-r}V${r}M${-r * 0.7},${-r * 0.7}L${r * 0.7},${r * 0.7}M${r * 0.7},${-r * 0.7}L${-r * 0.7},${r * 0.7}" stroke="#9ca3af" stroke-width="1.5"/><circle r="3" fill="#e5b73b"/></g></g>`;
    const car = (x: number, i: number, inner: string) =>
      `<g class="rock" style="animation-delay:${-i * 0.11}s"><g transform="translate(${x},0)">${inner}</g></g>`;

    function load(seed: number) {
      const q = mk(seed);
      let o = "",
        x = 8;
      while (x < 150) {
        const w = Math.min(((24 + q() * 20) | 0), 184 - x);
        const h = (24 + q() * 26) | 0;
        o += gift(x, 118 - h, w, h, P[(q() * 7) | 0], R[(q() * 4) | 0]);
        if (q() > 0.45) {
          const w2 = (w * 0.6) | 0;
          const h2 = (14 + q() * 8) | 0;
          o += gift(x + (w - w2) / 2, 118 - h - h2, w2, h2, P[(q() * 7) | 0], R[(q() * 4) | 0]);
        }
        x += w + 4;
      }
      return o;
    }

    const wagon = (x: number, i: number, col: string, dark: string, seed: number, extra = "") =>
      car(
        x,
        i,
        `<rect x="0" y="160" width="190" height="12" fill="#1d1d1d"/><rect x="0" y="118" width="190" height="44" rx="4" fill="${col}"/>
     <rect x="0" y="132" width="190" height="2" fill="#000" opacity=".2"/><rect x="-2" y="114" width="194" height="6" rx="3" fill="${dark}"/>
     <rect x="0" y="156" width="190" height="3" fill="#ffd166" opacity=".8"/>
     ${load(seed)}${extra}${wheel(36, 186, 12, "s")}${wheel(154, 186, 12, "s")}`
      );

    /* Tenth-anniversary flag that ripples from the pole to its tip like it is flying. */
    const anniversaryFlag = (x: number) => {
      const len = 212;
      const segs = 12;
      const frames = 24;
      const waves = 1.4;
      const amp = 22;
      const tip = 1.07;
      const waveAt = (u: number, t: number) =>
        amp * u * Math.sin(2 * Math.PI * (u * waves - t));
      const yTop = (u: number, t: number) => -72 + 6 * u + waveAt(u, t);
      const yBot = (u: number, t: number) => -8 * u + waveAt(u, t);
      const clothAt = (t: number) => {
        const pts = [`M${x} ${yTop(0, t).toFixed(1)}`];
        for (let i = 1; i <= segs; i++) {
          const u = i / segs;
          pts.push(`L${(x - len * u).toFixed(1)} ${yTop(u, t).toFixed(1)}`);
        }
        pts.push(`L${(x - len * tip).toFixed(1)} ${(-37 + waveAt(tip, t)).toFixed(1)}`);
        for (let i = segs; i >= 0; i--) {
          const u = i / segs;
          pts.push(`L${(x - len * u).toFixed(1)} ${yBot(u, t).toFixed(1)}`);
        }
        return pts.join(" ") + " Z";
      };
      const clothValues = Array.from({ length: frames + 1 }, (_, i) => clothAt(i / frames)).join(";");
      const textValues = Array.from(
        { length: frames + 1 },
        (_, i) => `0 ${waveAt(0.48, i / frames).toFixed(1)}`
      ).join(";");

      return `<g class="flagpole">
    <rect x="${x - 1.5}" y="-80" width="3" height="194" rx="1.5" fill="#efe5d6"/>
    <circle cx="${x}" cy="-80" r="4.5" fill="#ffd166"/><circle cx="${x}" cy="-80" r="2" fill="#b3261e"/></g>
    <g class="flag">
    <path fill="#ffd166" stroke="#8a5f0e" stroke-width="2" stroke-linejoin="round" d="${clothAt(0)}">
      <animate attributeName="d" dur="2.2s" repeatCount="indefinite" calcMode="linear" values="${clothValues}"/>
    </path>
    <path d="M${x - 6},-65 L${x - 6},-6" stroke="#b3261e" stroke-width="2" opacity=".45"/>
    <g>
      <animateTransform attributeName="transform" type="translate" dur="2.2s" repeatCount="indefinite" calcMode="linear" values="${textValues}"/>
      <text x="${x - 101}" y="-26" text-anchor="middle" font-family="'Trebuchet MS',Verdana,sans-serif" font-size="40" font-weight="800" fill="#6e1424" textLength="180" lengthAdjust="spacingAndGlyphs">10 YEARS</text>
    </g>
    </g>`;
    };

    let bulbs = "";
    for (let x = 12, k = 0; x <= 218; x += 15, k++)
      bulbs += `<circle class="bulb" style="animation-delay:${-(k % 4) * 0.35}s" cx="${x}" cy="50" r="3.6" fill="${["#ff4d4d", "#ffd34d", "#5dd6ff", "#7dff8a"][k % 4]}"/>`;

    const santa = (x: number, i: number) =>
      car(
        x,
        i,
        `<rect x="0" y="160" width="230" height="12" fill="#1d1d1d"/>
     <rect x="0" y="40" width="230" height="122" rx="8" fill="#b71c1c"/>
     <rect x="0" y="146" width="230" height="16" fill="#8e1313"/><rect x="0" y="140" width="230" height="4" fill="#ffd166"/>
     <path d="M-6,46H236V40Q236,28 222,28H8Q-6,28 -6,40Z" fill="#5a0f0f"/><rect x="0" y="22" width="230" height="10" rx="5" fill="#fff"/>
     ${bulbs}
     <rect x="12" y="62" width="128" height="72" rx="8" fill="url(#warm)" stroke="#ffd166" stroke-width="3"/>
     <rect x="150" y="62" width="32" height="72" rx="6" fill="url(#warm)" stroke="#ffd166" stroke-width="3"/>
     <rect x="190" y="62" width="32" height="72" rx="6" fill="url(#warm)" stroke="#ffd166" stroke-width="3"/>
     <g clip-path="url(#sw)">
       <rect x="28" y="118" width="96" height="16" rx="4" fill="#7b3f1d"/>
       ${gift(16, 106, 28, 28, P[0], R[1])}${gift(40, 118, 20, 16, P[3], R[0])}${gift(20, 86, 20, 18, P[2], R[3])}
       ${gift(106, 102, 30, 32, P[1], R[0])}${gift(88, 118, 20, 16, P[5], R[1])}${gift(112, 80, 22, 20, P[4], R[0])}
       <g transform="translate(76,134) scale(.9)">
         <ellipse cy="-16" rx="26" ry="23" fill="#d12a2a"/>
         <rect x="-26" y="-14" width="52" height="6" fill="#222"/><rect x="-5" y="-15" width="10" height="8" fill="#e5b73b"/>
         <circle cy="-50" r="14" fill="#f6c9a0"/>
         <path d="M-14,-50Q0,-18 14,-50Q8,-36 0,-34Q-8,-36 -14,-50Z" fill="#fff"/>
         <circle cx="-5" cy="-54" r="1.8" fill="#222"/><circle cx="5" cy="-54" r="1.8" fill="#222"/><circle cy="-49" r="2.6" fill="#e58b84"/>
         <path d="M-15,-58Q-6,-88 20,-72L15,-58Z" fill="#d12a2a"/><rect x="-17" y="-61" width="34" height="9" rx="4.5" fill="#fff"/><circle cx="21" cy="-72" r="6" fill="#fff"/>
         ${gift(-40, -20, 24, 20, P[2], R[3])}
         <g transform="translate(22,-26)"><g class="wave"><rect x="-4.5" y="-26" width="9" height="26" rx="4.5" fill="#d12a2a"/><circle cy="-28" r="5.5" fill="#fff"/></g></g>
       </g>
     </g>
     ${wheel(40, 186, 12, "s")}${wheel(190, 186, 12, "s")}`
    );

    const engine = (x: number, i: number) =>
      car(
        x,
        i,
        `<polygon class="beam" points="216,108 520,20 520,196 216,120" fill="url(#beam)"/>
     <circle cx="212" cy="114" r="30" fill="url(#hg)"/>
     <rect x="0" y="150" width="242" height="20" fill="#1d1d1d"/>
     <rect x="60" y="92" width="150" height="60" rx="26" fill="#b71c1c"/>
     <rect x="72" y="100" width="128" height="8" rx="4" fill="#ef5350" opacity=".55"/>
     <rect x="60" y="124" width="150" height="3" fill="#ffd166"/>
     <rect x="100" y="92" width="7" height="60" fill="#e5b73b"/><rect x="150" y="92" width="7" height="60" fill="#e5b73b"/>
     <rect x="200" y="96" width="16" height="54" rx="4" fill="#2a2a2a"/>
     <rect x="196" y="82" width="16" height="14" rx="3" fill="#333"/><circle cx="204" cy="89" r="4" fill="#fff6b8"/>
     <circle cx="211" cy="114" r="8" fill="#fff6b8"/>
     <path d="M110,92a14,12 0 0 1 28,0z" fill="#e5b73b"/>
     <rect x="0" y="58" width="76" height="94" rx="4" fill="#8e1b1b"/>
     <rect x="-6" y="50" width="88" height="11" rx="4" fill="#222"/><rect x="-2" y="44" width="80" height="8" rx="4" fill="#fff"/>
     <rect x="14" y="74" width="40" height="34" rx="5" fill="url(#warm)" stroke="#ffd166" stroke-width="3"/>
     <polygon points="170,94 170,66 164,66 160,56 192,56 188,66 182,66 182,94" fill="#222"/>
     <polygon points="159,57 193,57 177,30" fill="#d12a2a"/><rect x="157" y="53" width="38" height="7" rx="3.5" fill="#fff"/><circle cx="177" cy="29" r="5" fill="#fff"/>
     <polygon points="216,164 258,198 216,198" fill="#a31d1d"/><path d="M226,172V198M236,181V198M246,190V198" stroke="#6e1010" stroke-width="2"/>
     ${[0, 1, 2, 3, 4]
       .map(
         (k) =>
           `<circle class="puff" style="animation-delay:${-k * 0.9}s" cx="176" cy="22" r="14" fill="url(#sm)"/>`
       )
       .join("")}
     ${wheel(55, 178, 20)}${wheel(108, 178, 20)}${wheel(161, 178, 20)}
     <rect class="rod" x="55" y="176" width="106" height="5" rx="2" fill="#b8b8b8"/>`
    );

    const coachColours: [string, string][] = [
      ["#1e7a46", "#14502e"],
      ["#b3261e", "#7f1a14"],
      ["#c58a1a", "#8a5f0e"],
      ["#1f5f8b", "#163f5e"],
    ];
    let coaches = "";
    let cx = 200;
    for (let i = 0; i < 10; i++) {
      const isSanta = i === 9;
      const w = isSanta ? 230 : 190;
      const [col, dark] = coachColours[i % coachColours.length];
      coaches += isSanta
        ? santa(cx, i)
        : wagon(cx, i, col, dark, 11 + i * 13, i === 0 ? anniversaryFlag(34) : "");
      coaches += `<rect x="${cx + w - 8}" y="164" width="22" height="5" fill="#333"/>`;
      cx += w + 14;
    }

    art.insertAdjacentHTML(
      "beforeend",
      `<svg class="xm-train" viewBox="0 0 2545 200"><defs>
      <radialGradient id="warm"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#f2a93b"/></radialGradient>
      <linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#fff6b8" stop-opacity=".6"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></linearGradient>
      <radialGradient id="hg"><stop offset="0" stop-color="#fff6b8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></radialGradient>
      <radialGradient id="sm"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#dbe6f0" stop-opacity=".55"/><stop offset="1" stop-color="#dbe6f0" stop-opacity="0"/></radialGradient>
      <clipPath id="sw"><rect x="12" y="62" width="128" height="72" rx="8"/></clipPath></defs>
    ${coaches}${engine(cx, 10)}</svg>`
    );

    /* ---------- snowfall (canvas) ---------- */
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0,
      H = 0,
      last = 0,
      raf = 0,
      on = true;
    const flakes: { x: number; y: number; r: number; p: number }[] = [];

    const size = () => {
      W = sc.clientWidth;
      H = sc.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    const N = Math.max(70, Math.min(150, Math.round(W / 8)));
    for (let i = 0; i < N; i++)
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.pow(Math.random(), 2) * 3,
        p: Math.random() * 6.28,
      });

    const draw = (t: number, dt: number) => {
      g.clearRect(0, 0, W, H);
      g.fillStyle = "#fff";
      for (const f of flakes) {
        f.y += (0.5 + f.r * 0.55) * dt;
        f.x += (-0.5 - f.r * 0.25 + Math.sin(t / 900 + f.p) * 0.35) * dt;
        if (f.y > H + 5) {
          f.y = -5;
          f.x = Math.random() * W;
        }
        if (f.x < -5) f.x = W + 5;
        g.globalAlpha = 0.45 + f.r / 6;
        g.beginPath();
        g.arc(f.x, f.y, f.r, 0, 6.283);
        g.fill();
      }
    };

    const tick = (t: number) => {
      if (!on) return;
      draw(t, Math.min((t - last) / 16.7, 3) || 1);
      last = t;
      raf = requestAnimationFrame(tick);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) draw(0, 0);
    else raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver((entries) => {
      const v = entries[0].isIntersecting;
      if (v && !on) {
        on = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!v) {
        on = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(sc);

    window.addEventListener("resize", size);

    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
      art.innerHTML = "";
    };
  }, []);

  return (
    <section ref={rootRef} className="xmas-hero" aria-hidden="true">
      <div className="xm-stage" aria-hidden="true">
        <div className="xm-art" aria-hidden="true" />
      </div>
      <canvas className="xm-snow" aria-hidden="true" />
    </section>
  );
}
