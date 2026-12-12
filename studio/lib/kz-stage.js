// Kollectozam Chibi Crew: reusable stage kit for HyperFrames compositions.
// Builds Kollectoland scenery (original vector art), places approved-artwork
// slots (or labelled animatic placeholders while an original is missing),
// and provides a seek-safe camera. Deterministic: no randomness or network.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const A = () => window.KZ_ASSETS || {};
  const el = (tag, cls, parent) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  };

  // Seeded pseudo-random, so scenery is identical on every frame and render.
  function rng(seed) {
    let s = seed >>> 0;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }

  function missingSlots(ids) {
    const a = A();
    return (ids || Object.keys(a)).filter((id) => !a[id] || !a[id].available);
  }

  // ---------- Artwork slots ----------
  function slotContent(parent, id) {
    const s = A()[id];
    if (!s) throw new Error("Unknown asset slot: " + id);
    const v = el("div", "kz-variant", parent);
    v.dataset.slot = id;
    if (s.available) {
      const img = el("img", "", v);
      img.src = s.file;
      img.alt = s.label;
      return v;
    }
    const ph = el("div", "kz-ph " + (s.kind === "character" ? "" : s.kind), v);
    // Placeholder labels are review texture, not story text.
    ph.setAttribute("data-layout-ignore", "");
    ph.style.setProperty("--c1", s.palette[0]);
    if (s.kind === "character") {
      const chips = el("div", "chips", ph);
      s.palette.forEach((c) => { el("i", "", chips).style.background = c; });
      el("div", "nm", ph).textContent = s.character;
      el("div", "ps", ph).textContent = s.label.split("·")[1].trim();
      el("div", "pd", ph).textContent = "Approved original pending";
      el("div", "fn", ph).textContent = s.approvedOriginal;
    } else if (s.kind === "brand") {
      ph.style.setProperty("--c1", "#6b3fa0");
      el("div", "nm", ph).textContent = "Kollectozam logo";
      el("div", "pd", ph).textContent = "Approved logo pending";
    } else {
      el("div", "nm", ph).textContent = s.label.split(" ").pop().toUpperCase();
    }
    return v;
  }

  // An actor is a positioned container holding one or more pose variants.
  // Position is the bottom-centre of its box, in world pixels.
  function actor(parent, variants, x, y, opts) {
    opts = opts || {};
    const first = A()[variants[0]];
    const [w, h] = opts.box || first.box;
    const a = el("div", "kz-actor", parent);
    a.setAttribute("data-layout-allow-overflow", "");
    a.style.width = w + "px";
    a.style.height = h + "px";
    if (opts.z != null) a.style.zIndex = opts.z;
    const bob = el("div", "kz-bob", a);
    const map = {};
    variants.forEach((id, i) => {
      map[id] = slotContent(bob, id);
      if (i > 0) map[id].style.opacity = 0;
    });
    gsap.set(a, { x: x, y: y, xPercent: -50, yPercent: -100 });
    a._bob = bob;
    a._v = map;
    a._current = variants[0];
    return a;
  }

  // A prop is centred at its world (x, y).
  function prop(parent, id, x, y, opts) {
    opts = opts || {};
    const [w, h] = opts.box || A()[id].box;
    const p = el("div", "kz-prop", parent);
    p.setAttribute("data-layout-allow-overflow", "");
    p.style.width = w + "px";
    p.style.height = h + "px";
    if (opts.z != null) p.style.zIndex = opts.z;
    slotContent(p, id);
    gsap.set(p, { x: x, y: y, xPercent: -50, yPercent: -50, autoAlpha: opts.hidden ? 0 : 1 });
    return p;
  }

  // Swap the visible pose at time t (hard cut between approved poses).
  function pose(tl, a, id, t) {
    Object.keys(a._v).forEach((k) => tl.set(a._v[k], { opacity: k === id ? 1 : 0 }, t));
  }

  // Walk/run bob: whole cycles only, so the actor always lands back at rest.
  function bob(tl, a, t, dur, opts) {
    opts = opts || {};
    const step = opts.step || 0.16;
    const n = Math.max(1, Math.round(dur / (step * 2)));
    tl.to(a._bob, { y: -(opts.height || 22), duration: step, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut" }, t);
  }

  // ---------- Camera ----------
  // Frames world point (fx, fy) at the screen centre with zoom z.
  function camera(world, layers, W, H) {
    W = W || 1080; H = H || 1920;
    const vals = (fx, fy, z) => ({ x: W / 2 - fx * z, y: H / 2 - fy * z, scale: z });
    const cam = {
      set(tl, t, fx, fy, z) {
        tl.set(world, vals(fx, fy, z), t);
        (layers || []).forEach((L) => tl.set(L.el, { x: (W / 2 - fx * z) * L.k, scale: z }, t));
      },
      to(tl, t, dur, fx, fy, z, ease) {
        ease = ease || "power2.inOut";
        tl.to(world, Object.assign(vals(fx, fy, z), { duration: dur, ease }), t);
        (layers || []).forEach((L) =>
          tl.to(L.el, { x: (W / 2 - fx * z) * L.k, scale: z, duration: dur, ease }, t));
      },
    };
    return cam;
  }

  // ---------- Kollectoland garden path (original scenery) ----------
  function svg(parent, w, h) {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("width", w);
    s.setAttribute("height", h);
    s.setAttribute("viewBox", `0 0 ${w} ${h}`);
    parent.appendChild(s);
    return s;
  }
  function node(parent, tag, attrs) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  }
  function flower(g, x, y, color, r) {
    r = r || 16;
    node(g, "line", { x1: x, y1: y, x2: x, y2: y + 60, stroke: "#3f9a4c", "stroke-width": 7, "stroke-linecap": "round" });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      node(g, "circle", { cx: x + Math.cos(a) * r, cy: y + Math.sin(a) * r, r: r * 0.85, fill: color, stroke: "#2b2140", "stroke-width": 3 });
    }
    node(g, "circle", { cx: x, cy: y, r: r * 0.6, fill: "#ffd23f", stroke: "#2b2140", "stroke-width": 3 });
  }
  function bush(g, x, y, s, fill) {
    fill = fill || "#55b05e";
    [[-0.55, 0.15, 0.55], [0, -0.15, 0.7], [0.55, 0.12, 0.55]].forEach(([dx, dy, r]) =>
      node(g, "circle", { cx: x + dx * s, cy: y + dy * s, r: r * s, fill, stroke: "#2b2140", "stroke-width": 5 }));
    node(g, "rect", { x: x - s * 1.05, y: y + s * 0.1, width: s * 2.1, height: s * 0.6, fill, rx: 0 });
  }

  // opts: { width, groundY, pathTop, pathBottom, tree: {x, branchY, branchLen}, flowers:[x...], bushes:[[x,s]...], seed }
  function garden(world, far, opts) {
    const W = opts.width, H = 1920;
    const gY = opts.groundY || 1380, pT = opts.pathTop || 1560, pB = opts.pathBottom || 1830;
    const r = rng(opts.seed || 7);

    // Far hills (parallax layer)
    const fs = svg(far, W, H);
    node(fs, "path", { d: `M0 ${gY - 40} Q ${W * 0.15} ${gY - 330} ${W * 0.33} ${gY - 60} T ${W * 0.7} ${gY - 80} T ${W} ${gY - 40} V ${H + 900} H0Z`, fill: "#b6e3a6" });
    node(fs, "path", { d: `M0 ${gY} Q ${W * 0.25} ${gY - 210} ${W * 0.5} ${gY - 20} T ${W} ${gY - 30} V ${H + 900} H0Z`, fill: "#9ed78f" });

    const s = svg(world, W, H);
    // Ground and path
    node(s, "rect", { x: -400, y: gY, width: W + 800, height: H - gY + 900, fill: "#7ccb6b" });
    node(s, "path", { d: `M0 ${gY} H${W}`, stroke: "#4f9e4b", "stroke-width": 8 });
    node(s, "path", { d: `M0 ${pT + 10} C ${W * 0.3} ${pT - 20}, ${W * 0.6} ${pT + 30}, ${W} ${pT} V ${pB} C ${W * 0.6} ${pB + 20}, ${W * 0.3} ${pB - 25}, 0 ${pB} Z`, fill: "#f2d8a7", stroke: "#c9a46a", "stroke-width": 6 });
    for (let x = 60; x < W; x += 210 + r() * 60) {
      node(s, "ellipse", { cx: x, cy: pT + 70 + r() * (pB - pT - 140), rx: 46 + r() * 16, ry: 18 + r() * 6, fill: "#e6c48a", stroke: "#c9a46a", "stroke-width": 4 });
    }
    // Grass tufts
    for (let x = 30; x < W; x += 90 + r() * 70) {
      const y = gY + 40 + r() * (pT - gY - 60);
      node(s, "path", { d: `M${x} ${y} l8 -26 l6 24 l8 -30 l6 32`, fill: "none", stroke: "#4f9e4b", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" });
    }
    const front = node(s, "g", {});
    (opts.bushes || []).forEach(([x, sz]) => bush(s, x, gY + 20, sz));
    const fcols = ["#ff8fb8", "#b892ff", "#ff9f5a", "#ffffff"];
    (opts.flowers || []).forEach((x, i) => {
      flower(s, x, gY + 40 + (i % 2) * 40, fcols[i % fcols.length]);
      flower(s, x + 60, gY + 70 - (i % 2) * 30, fcols[(i + 1) % fcols.length], 13);
    });

    let refs = { svg: s, front };
    if (opts.tree) {
      const t = opts.tree;
      const tg = node(s, "g", {});
      node(tg, "path", { d: `M${t.x - 70} ${gY + 30} C ${t.x - 40} ${gY - 200}, ${t.x - 60} ${t.branchY - 200}, ${t.x - 50} 760 H ${t.x + 60} C ${t.x + 70} ${t.branchY - 200}, ${t.x + 50} ${gY - 200}, ${t.x + 90} ${gY + 30} Z`, fill: "#9a6b45", stroke: "#2b2140", "stroke-width": 6 });
      [[0, 560, 330], [-260, 700, 230], [250, 690, 240], [-120, 420, 220], [150, 430, 230]].forEach(([dx, cy, rr]) =>
        node(tg, "circle", { cx: t.x + dx, cy, r: rr, fill: "#5dbb63", stroke: "#2b2140", "stroke-width": 6 }));
      node(tg, "circle", { cx: t.x - 60, cy: 520, r: 250, fill: "#5dbb63" });
      node(tg, "circle", { cx: t.x + 90, cy: 600, r: 230, fill: "#5dbb63" });
      // The low branch is its own group so it can shake.
      const bg = node(s, "g", { id: "kz-branch" });
      const bx = t.x - 50, by = t.branchY;
      node(bg, "path", { d: `M${bx} ${by - 26} C ${bx - 120} ${by - 40}, ${bx - t.branchLen * 0.7} ${by - 10}, ${bx - t.branchLen} ${by - 30} L ${bx - t.branchLen + 6} ${by - 6} C ${bx - t.branchLen * 0.7} ${by + 14}, ${bx - 120} ${by + 6}, ${bx} ${by + 24} Z`, fill: "#9a6b45", stroke: "#2b2140", "stroke-width": 6, "stroke-linejoin": "round" });
      [[0.55, -1], [0.85, 1], [0.3, -1]].forEach(([k, side]) =>
        node(bg, "ellipse", { cx: bx - t.branchLen * k, cy: by - 30 * side - (side < 0 ? 18 : -18), rx: 34, ry: 18, fill: "#5dbb63", stroke: "#2b2140", "stroke-width": 4 }));
      refs.branch = bg;
      refs.branchPivot = { x: bx, y: by };
    }
    return refs;
  }

  function clouds(parent, list) {
    return list.map(([x, y, s]) => {
      const c = el("div", "kz-cloud", parent);
      gsap.set(c, { x, y, scale: s, transformOrigin: "0 0" });
      return c;
    });
  }

  // Wind: original swoosh lines and leaves, positioned in a given layer.
  function wind(parent, x, y, opts) {
    opts = opts || {};
    const g = el("div", "", parent);
    g.setAttribute("data-layout-allow-overflow", "");
    g.style.cssText = "position:absolute;left:0;top:0;";
    const s = svg(g, opts.w || 1300, opts.h || 700);
    gsap.set(g, { x, y });
    const lines = [];
    const r = rng(opts.seed || 3);
    for (let i = 0; i < (opts.lines || 5); i++) {
      const yy = 80 + i * ((opts.h || 700) - 160) / Math.max(1, (opts.lines || 5) - 1);
      const p = node(s, "path", { d: `M0 ${yy} C 260 ${yy - 60}, 520 ${yy + 50}, 820 ${yy - 10} S 1120 ${yy - 90}, 1040 ${yy - 130} S 930 ${yy - 60}, 1010 ${yy - 30}`, fill: "none", stroke: "#ffffff", "stroke-width": 14, "stroke-linecap": "round", opacity: 0.95 });
      p.setAttribute("stroke-dasharray", "1400");
      p.setAttribute("stroke-dashoffset", "1400");
      lines.push(p);
    }
    const leaves = [];
    for (let i = 0; i < (opts.leaves || 6); i++) {
      const l = el("div", "", g);
      l.style.cssText = `position:absolute;left:0;top:0;width:44px;height:24px;border-radius:50% 0 50% 0;background:${i % 2 ? "#5dbb63" : "#8fd36b"};border:4px solid #2b2140;`;
      gsap.set(l, { x: -60, y: 100 + r() * ((opts.h || 700) - 200), autoAlpha: 0 });
      leaves.push(l);
    }
    return { el: g, lines, leaves, w: opts.w || 1300 };
  }
  function gust(tl, wd, t, dur) {
    dur = dur || 1.1;
    wd.lines.forEach((p, i) => {
      tl.fromTo(p, { attr: { "stroke-dashoffset": 1400 } }, { attr: { "stroke-dashoffset": 0 }, duration: dur * 0.55, ease: "power2.out" }, t + i * 0.06);
      tl.to(p, { attr: { "stroke-dashoffset": -1400 }, duration: dur * 0.45, ease: "power2.in" }, t + dur * 0.55 + i * 0.06);
    });
    wd.leaves.forEach((l, i) => {
      const st = t + i * 0.07;
      tl.set(l, { autoAlpha: 1, x: -60 }, st);
      tl.to(l, { x: wd.w + 80, rotation: 540 + i * 90, duration: dur, ease: "power1.in" }, st);
      tl.to(l, { y: "-=" + (60 + i * 20), duration: dur / 2, yoyo: true, repeat: 1, ease: "sine.inOut" }, st);
      tl.set(l, { autoAlpha: 0 }, st + dur);
    });
  }

  // Bouncy word sticker in screen space.
  function sticker(hud, text, x, y, size, t, dur, opts) {
    opts = opts || {};
    const s = el("div", "kz-sticker", hud);
    s.setAttribute("data-layout-allow-occlusion", "");
    s.textContent = text;
    s.style.fontSize = size + "px";
    if (opts.color) s.style.color = opts.color;
    gsap.set(s, { x, y, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.3, rotation: opts.rot || -4 });
    return {
      el: s,
      play(tl) {
        tl.to(s, { autoAlpha: 1, scale: 1, duration: 0.28, ease: "back.out(2.6)" }, t);
        tl.to(s, { scale: 0.6, autoAlpha: 0, duration: 0.2, ease: "power2.in" }, t + dur - 0.2);
      },
    };
  }

  function heart(parent, x, y, size, color) {
    const d = el("div", "", parent);
    d.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;`;
    const s = svg(d, size, size);
    s.setAttribute("viewBox", "0 0 100 100");
    node(s, "path", { d: "M50 88 C 18 64, 4 44, 14 26 C 24 8, 46 12, 50 30 C 54 12, 76 8, 86 26 C 96 44, 82 64, 50 88 Z", fill: color || "#ff6fa5", stroke: "#2b2140", "stroke-width": 7, "stroke-linejoin": "round" });
    gsap.set(d, { x, y, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.2 });
    return d;
  }
  function star(parent, x, y, size, color) {
    const d = el("div", "", parent);
    d.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;`;
    const s = svg(d, size, size);
    s.setAttribute("viewBox", "0 0 100 100");
    node(s, "path", { d: "M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z", fill: color || "#ffd23f", stroke: "#2b2140", "stroke-width": 6, "stroke-linejoin": "round" });
    gsap.set(d, { x, y, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.2 });
    return d;
  }
  function burst(tl, items, t, opts) {
    opts = opts || {};
    items.forEach((d, i) => {
      const st = t + i * (opts.stagger || 0.06);
      tl.to(d, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(3)" }, st);
      tl.to(d, { y: "-=" + (opts.rise || 90), rotation: (i % 2 ? 1 : -1) * 15, duration: opts.hold || 1.1, ease: "sine.out" }, st);
      tl.to(d, { autoAlpha: 0, scale: 0.5, duration: 0.25 }, st + (opts.hold || 1.1) - 0.1);
    });
  }

  function watermark(root, ids) {
    const miss = missingSlots(ids);
    if (!miss.length) return null;
    const w = el("div", "kz-watermark", root);
    w.setAttribute("data-layout-ignore", "");
    w.textContent = "ANIMATIC · " + miss.length + " approved original" + (miss.length > 1 ? "s" : "") + " pending";
    return w;
  }

  window.KZ = { actor, prop, pose, bob, camera, garden, clouds, wind, gust, sticker, heart, star, burst, watermark, missingSlots, svg, node, el };
})();
