(function () {
  if (window.SuaraAvatar) return;
  try {
  var NS = "http://www.w3.org/2000/svg";
  function el(t, a, par) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (par) par.appendChild(e); return e; }
  function h(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function jepit(n, lo, hi) { return Math.min(Math.max(n, lo), hi); }
  function f1(n) { return (Math.round(n * 10) / 10).toString(); }

  /* ───────── jadwal bentuk mulut dari teks ───────── */
  var VIS = { a: [0.88, 0.15], e: [0.52, 0.55], i: [0.26, 0.92], o: [0.64, -0.7], u: [0.3, -1], b: [0, 0], f: [0.12, 0.35], w: [0.3, -0.85], k: [0.2, 0.3], _: [0, 0] };
  function kelas(ch) {
    if ("aeiou".indexOf(ch) >= 0) return ch;
    if ("bpm".indexOf(ch) >= 0) return "b";
    if ("fv".indexOf(ch) >= 0) return "f";
    if (ch === "w" || ch === "q") return "w";
    if (/[a-z0-9]/.test(ch)) return "k";
    return "_";
  }
  function jadwal(teks) {
    var s = String(teks || "").toLowerCase(), v = [], t = [], tot = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i), k = kelas(ch), d;
      if ("aeiou".indexOf(ch) >= 0) d = 95; else if (k === "b") d = 70; else if (k === "_") d = /[.!?]/.test(ch) ? 300 : /[,;:]/.test(ch) ? 170 : /\s/.test(ch) ? 55 : 40; else d = 55;
      v.push(k); t.push(tot); tot += d;
    }
    return { v: v, t: t, total: Math.max(tot, 1), n: s.length };
  }
  function cari(jd, pos) {      /* indeks karakter pada posisi waktu pos (ms) */
    var lo = 0, hi = jd.t.length - 1;
    while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (jd.t[mid] <= pos) lo = mid; else hi = mid - 1; }
    return lo;
  }

  /* ───────── gambar wajah ───────── */
  function bangun(host) {
    var svg = el("svg", { viewBox: "0 0 200 250", width: "100%", height: "100%", role: "img", "aria-label": "Avatar asisten suara", preserveAspectRatio: "xMidYMid meet" });
    var d = el("defs", {}, svg);
    function grad(tipe, id, at, stops) { var g = el(tipe, Object.assign({ id: id }, at), d); stops.forEach(function (s) { el("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] == null ? 1 : s[2] }, g); }); return g; }
    grad("radialGradient", "avKulit", { cx: ".5", cy: ".38", r: ".72" }, [["0%", "#FCE7DA"], ["65%", "#F6D4C1"], ["100%", "#E9B9A2"]]);
    grad("linearGradient", "avRambut", { x1: "0", y1: "0", x2: "1", y2: "1" }, [["0%", "#5B3C35"], ["55%", "#33221F"], ["100%", "#1F1414"]]);
    grad("radialGradient", "avIris", { cx: ".5", cy: ".42", r: ".65" }, [["0%", "#B07A4E"], ["55%", "#6E4328"], ["100%", "#34200F"]]);
    grad("linearGradient", "avJilbab", { x1: "0", y1: "0", x2: "1", y2: "1" }, [["0%", "#CDB3A4"], ["50%", "#B39484"], ["100%", "#8F7266"]]);
    grad("radialGradient", "avIris2", { cx: ".5", cy: ".42", r: ".65" }, [["0%", "#7FB1B4"], ["55%", "#3A6571"], ["100%", "#13262F"]]);
    grad("linearGradient", "avRambutA", { x1: "0", y1: "0", x2: "1", y2: "1" }, [["0%", "#2B3445"], ["60%", "#161B27"], ["100%", "#0C0F17"]]);
    grad("linearGradient", "avHoodie", { x1: "0", y1: "0", x2: "0", y2: "1" }, [["0%", "#2E4963"], ["100%", "#1A2D42"]]);
    grad("linearGradient", "avBaju", { x1: "0", y1: "0", x2: "0", y2: "1" }, [["0%", "#38A596"], ["100%", "#1F6F66"]]);
    grad("radialGradient", "avLatar", { cx: ".5", cy: ".35", r: ".9" }, [["0%", "#1E5A50"], ["100%", "#08201C"]]);
    var fb = el("filter", { id: "avKabur", x: "-50%", y: "-50%", width: "200%", height: "200%" }, d); el("feGaussianBlur", { stdDeviation: "4.5" }, fb);
    var fb2 = el("filter", { id: "avKabur2", x: "-50%", y: "-50%", width: "200%", height: "200%" }, d); el("feGaussianBlur", { stdDeviation: "1.4" }, fb2);
    var cm = el("clipPath", { id: "avCMulut" }, d), cmP = el("path", { d: "M0 0" }, cm);
    var ck = el("clipPath", { id: "avCMataK" }, d), ckP = el("path", { d: "M0 0" }, ck);
    var cd = el("clipPath", { id: "avCMataD" }, d), cdP = el("path", { d: "M0 0" }, cd);

    el("rect", { x: 0, y: 0, width: 200, height: 250, fill: "url(#avLatar)" }, svg);
    var bahu = el("g", {}, svg), GY = { jilbab: [], anime: [] };
    var hairBack = el("path", { d: "M36,104 C32,48 68,22 100,22 C132,22 168,48 164,104 C166,150 162,196 156,236 L44,236 C38,196 34,150 36,104 Z", fill: "#7E6358" }, bahu); GY.jilbab.push(hairBack);
    GY.jilbab.push(el("path", { d: "M30,252 C30,208 68,190 100,192 C132,190 170,208 170,252 Z", fill: "url(#avBaju)" }, bahu));
    /* gaya anime: rambut belakang, tudung belakang, hoodie */
    var gA = el("g", {}, bahu); GY.anime.push(gA);
    el("path", { d: "M34,118 C26,52 66,18 100,18 C134,18 174,52 166,118 C170,160 164,204 158,236 L42,236 C36,204 30,160 34,118 Z", fill: "#1F3248" }, gA);
    el("path", { d: "M44,106 C40,60 70,34 100,34 C130,34 160,60 156,106 C158,140 154,170 150,196 L50,196 C46,170 42,140 44,106 Z", fill: "url(#avRambutA)" }, gA);
    el("path", { d: "M18,252 C20,206 60,188 100,190 C140,188 180,206 182,252 Z", fill: "url(#avHoodie)" }, gA);
    el("path", { d: "M58,196 C70,214 86,222 100,222 C114,222 130,214 142,196 C132,206 116,212 100,212 C84,212 68,206 58,196 Z", fill: "#162637" }, gA);
    el("path", { d: "M92,214 L90,246 M108,214 L110,246", fill: "none", stroke: "#C9D2DA", "stroke-width": "1.6", "stroke-linecap": "round" }, gA);
    el("path", { d: "M52,238 C58,222 70,214 84,212", fill: "none", stroke: "#3E5E7A", "stroke-width": "1.4", opacity: ".6" }, gA);
    el("path", { d: "M84,154 L84,184 Q100,196 116,184 L116,154 Z", fill: "#EBC3AE" }, bahu);
    el("path", { d: "M80,190 Q100,212 120,190 Q100,198 80,190 Z", fill: "#EBC3AE" }, bahu);
    el("ellipse", { cx: 100, cy: 167, rx: 17, ry: 6, fill: "#B9846F", opacity: ".3", filter: "url(#avKabur2)" }, bahu);

    var kepala = el("g", {}, svg);
    el("path", { d: "M49,100 C49,60 74,42 100,42 C126,42 151,60 151,100 C151,132 129,160 100,164 C71,160 49,132 49,100 Z", fill: "url(#avKulit)" }, kepala);
    el("ellipse", { cx: 73, cy: 134, rx: 12.5, ry: 7.5, fill: "#F59A9A", opacity: ".38", filter: "url(#avKabur)" }, kepala);
    el("ellipse", { cx: 127, cy: 134, rx: 12.5, ry: 7.5, fill: "#F59A9A", opacity: ".38", filter: "url(#avKabur)" }, kepala);
    el("path", { d: "M99,121 Q96.5,129 99.5,131.6 Q101.5,132 103,130.5", fill: "none", stroke: "#DDA891", "stroke-width": "1.5", "stroke-linecap": "round", opacity: ".8" }, kepala);

    function mata(cx, kiri) {
      var g = el("g", {}, kepala);
      var bayang = el("path", { d: "M0 0", fill: "#D9A38C", opacity: ".35", filter: "url(#avKabur2)" }, g);
      var dlm = el("g", { "clip-path": "url(#" + (kiri ? "avCMataK" : "avCMataD") + ")" }, g);
      el("rect", { x: cx - 16, y: 90, width: 32, height: 40, fill: "#FBF7F4" }, dlm);
      var iris = el("g", {}, dlm);
      var irisC = el("circle", { cx: cx, cy: 113, r: 10, fill: "url(#avIris)" }, iris);
      el("circle", { cx: cx, cy: 113, r: 4.6, fill: "#120A07" }, iris);
      el("circle", { cx: cx - 3.4, cy: 109.4, r: 2.8, fill: "#fff", opacity: ".95" }, iris);
      el("circle", { cx: cx + 3.6, cy: 116.8, r: 1.3, fill: "#fff", opacity: ".7" }, iris);
      var bulu = el("path", { d: "M0 0", fill: "none", stroke: "#1B1010", "stroke-width": "2.5", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      var lip = el("path", { d: "M0 0", fill: "none", stroke: "#B98670", "stroke-width": "1", "stroke-linecap": "round", opacity: ".6" }, g);
      var bw = el("path", { d: "M0 0", fill: "none", stroke: "#2A1A17", "stroke-width": "2.8", "stroke-linecap": "round" }, g);
      return { cx: cx, kiri: kiri, g: g, iris: iris, irisC: irisC, bulu: bulu, lip: lip, bw: bw, bayang: bayang };
    }
    var mK = mata(72, true), mD = mata(128, false);

    var mulut = el("g", { transform: "translate(100 143)" }, kepala);
    var bibirLuar = el("path", { d: "M0 0", fill: "#DE7C88" }, mulut);
    var dalam = el("path", { d: "M0 0", fill: "#5C1E2B" }, mulut);
    var isiM = el("g", { "clip-path": "url(#avCMulut)" }, mulut);
    var gigi = el("rect", { x: -12, y: -3, width: 24, height: 4.4, rx: 1.4, fill: "#FFFDFB" }, isiM);
    var lidah = el("ellipse", { cx: 0, cy: 6, rx: 7, ry: 3, fill: "#E8838F" }, isiM);
    var garisM = el("path", { d: "M0 0", fill: "none", stroke: "#B25065", "stroke-width": "1.1", "stroke-linecap": "round" }, mulut);
    var kilat = el("path", { d: "M0 0", fill: "none", stroke: "#fff", "stroke-width": "1.3", "stroke-linecap": "round", opacity: ".45" }, mulut);

    var rbK = el("path", { d: "M0 0", fill: "none", stroke: "#33211E", "stroke-width": "3", "stroke-linecap": "round" }, kepala);
    var rbD = el("path", { d: "M0 0", fill: "none", stroke: "#33211E", "stroke-width": "3", "stroke-linecap": "round" }, kepala);

    var rambutDepan = el("g", {}, kepala); GY.jilbab.push(rambutDepan);   /* kerudung depan: bagian luar dengan lubang wajah (evenodd) */
    var luarK = "M100,20 C60,20 30,48 30,104 C30,150 36,190 26,238 L174,238 C164,190 170,150 170,104 C170,48 140,20 100,20 Z";
    var lubang = "M49,102 C49,66 72,48 100,48 C128,48 151,66 151,102 C151,136 128,160 100,164 C72,160 49,136 49,102 Z";
    el("path", { d: lubang, fill: "none", stroke: "#6B4F44", "stroke-width": "7", opacity: ".35", filter: "url(#avKabur2)" }, rambutDepan);
    el("path", { d: luarK + " " + lubang, fill: "url(#avJilbab)", "fill-rule": "evenodd" }, rambutDepan);
    el("path", { d: lubang, fill: "none", stroke: "#D8C2B5", "stroke-width": "1.3", opacity: ".7" }, rambutDepan);
    el("path", { d: "M60,70 C52,100 50,150 56,205", fill: "none", stroke: "#E2CEC2", "stroke-width": "1.6", "stroke-linecap": "round", opacity: ".35" }, rambutDepan);
    el("path", { d: "M140,70 C148,100 150,150 144,205", fill: "none", stroke: "#6B4F44", "stroke-width": "2.2", "stroke-linecap": "round", opacity: ".28" }, rambutDepan);
    el("path", { d: "M72,172 C88,184 116,186 132,176", fill: "none", stroke: "#6B4F44", "stroke-width": "2.4", "stroke-linecap": "round", opacity: ".25" }, rambutDepan);
    el("path", { d: "M100,176 C98,200 96,222 92,238", fill: "none", stroke: "#E2CEC2", "stroke-width": "1.4", "stroke-linecap": "round", opacity: ".3" }, rambutDepan);
    var depanA = el("g", {}, kepala); GY.anime.push(depanA);   /* anime: tudung hoodie + poni */
    var hoodLuar = "M100,10 C52,10 22,48 24,112 C26,160 30,200 22,240 L178,240 C170,200 174,160 176,112 C178,48 148,10 100,10 Z";
    var hoodDlm = "M46,104 C44,62 70,40 100,40 C130,40 156,62 154,104 C154,126 148,146 140,158 L138,242 L62,242 L60,158 C52,146 46,126 46,104 Z";
    el("path", { d: "M60,158 C52,146 46,126 46,104 C44,62 70,40 100,40 C130,40 156,62 154,104 C154,126 148,146 140,158", fill: "none", stroke: "#0E1722", "stroke-width": "8", opacity: ".4", filter: "url(#avKabur2)" }, depanA);
    el("path", { d: hoodLuar + " " + hoodDlm, fill: "url(#avHoodie)", "fill-rule": "evenodd" }, depanA);
    el("path", { d: "M60,158 C52,146 46,126 46,104 C44,62 70,40 100,40 C130,40 156,62 154,104 C154,126 148,146 140,158", fill: "none", stroke: "#7C8F9A", "stroke-width": "1.5", opacity: ".75" }, depanA);
    el("path", { d: "M100,10 C52,10 22,48 24,112", fill: "none", stroke: "#7C8F9A", "stroke-width": "1.4", opacity: ".5" }, depanA);
    el("path", { d: "M46,104 C44,62 68,40 96,40 C88,56 74,74 60,82 C54,86 49,94 46,104 Z", fill: "url(#avRambutA)" }, depanA);
    el("path", { d: "M154,104 C156,60 128,40 100,40 C108,64 126,80 140,86 C148,90 152,96 154,104 Z", fill: "url(#avRambutA)" }, depanA);
    el("path", { d: "M96,40 C98,58 108,76 120,84 C112,70 106,54 104,40 Z", fill: "url(#avRambutA)" }, depanA);
    el("path", { d: "M46,106 C42,126 46,150 56,162 C54,142 54,124 58,108 Z", fill: "url(#avRambutA)" }, depanA);
    el("path", { d: "M154,106 C158,126 154,150 144,162 C146,142 146,124 142,108 Z", fill: "url(#avRambutA)" }, depanA);
    el("path", { d: "M64,52 C74,44 86,42 94,42", fill: "none", stroke: "#5A6B86", "stroke-width": "1.5", "stroke-linecap": "round", opacity: ".55" }, depanA);
    el("path", { d: "M136,52 C128,44 116,42 108,42", fill: "none", stroke: "#5A6B86", "stroke-width": "1.5", "stroke-linecap": "round", opacity: ".55" }, depanA);
    host.appendChild(svg);
    return { GY: GY, svg: svg, bahu: bahu, kepala: kepala, mK: mK, mD: mD, rbK: rbK, rbD: rbD, bibirLuar: bibirLuar, dalam: dalam, gigi: gigi, lidah: lidah, garisM: garisM, kilat: kilat,
      cm: cmP, ck: ckP, cd: cdP };
  }

  var GAYA = "anime";
  try { localStorage.removeItem("smAvGaya"); } catch (_) {}   /* hanya gaya anime; pilihan jilbab dihapus dari tampilan */
  function setGaya(W, g) {
    if (!W || !W.GY) return;
    ["jilbab", "anime"].forEach(function (k) { W.GY[k].forEach(function (n) { n.setAttribute("display", k === g ? "inline" : "none"); }); });
    var f = g === "anime" ? "url(#avIris2)" : "url(#avIris)";
    W.mK.irisC.setAttribute("fill", f); W.mD.irisC.setAttribute("fill", f);
  }

  /* terapkan parameter wajah p ke gambar */
  function terap(W, p) {
    var oT = jepit(p.mata, 0, 1.15), kedip = jepit(p.kedip, 0, 1), buka = oT * (1 - kedip);
    var atas = 14 * buka, bawah = 8.6 * buka;
    function satuMata(m) {
      var cx = m.cx, y = 113 + (1 - buka) * 2.2, up = atas, dn = bawah, w = 15;
      var bentuk = "M" + (cx - w) + "," + f1(y) + " C" + (cx - w * 0.55) + "," + f1(y - up * 1.55) + " " + (cx + w * 0.55) + "," + f1(y - up * 1.55) + " " + (cx + w) + "," + f1(y) +
        " C" + (cx + w * 0.55) + "," + f1(y + dn * 1.45) + " " + (cx - w * 0.55) + "," + f1(y + dn * 1.45) + " " + (cx - w) + "," + f1(y) + " Z";
      (m.kiri ? W.ck : W.cd).setAttribute("d", bentuk);
      m.iris.setAttribute("transform", "translate(" + f1(p.gx * 5.2) + " " + f1(p.gy * 3.6 + (1 - buka) * 1.5) + ")");
      var luar = m.kiri ? -1 : 1;
      m.bulu.setAttribute("d", "M" + (cx - w) + "," + f1(y) + " C" + (cx - w * 0.55) + "," + f1(y - up * 1.55) + " " + (cx + w * 0.55) + "," + f1(y - up * 1.55) + " " + (cx + w) + "," + f1(y) +
        " M" + (cx + luar * w) + "," + f1(y) + " l" + (luar * 4.2) + "," + f1(-2.2 - 0.6 * buka));
      m.lip.setAttribute("d", "M" + (cx - w * 0.8) + "," + f1(y + 0.6) + " C" + (cx - w * 0.4) + "," + f1(y + dn * 1.4) + " " + (cx + w * 0.4) + "," + f1(y + dn * 1.4) + " " + (cx + w * 0.8) + "," + f1(y + 0.6));
      m.bw.setAttribute("d", "M" + (cx - 12) + "," + f1(y - up * 1.25 - 3.4) + " Q" + cx + "," + f1(y - up * 1.9 - 5.4) + " " + (cx + 12) + "," + f1(y - up * 1.25 - 3.4));
      m.bw.setAttribute("opacity", (0.18 + 0.42 * buka).toFixed(2));
      m.bw.setAttribute("stroke-width", "1");
      m.bw.setAttribute("stroke", "#B98670");
      m.bayang.setAttribute("d", "M" + (cx - 12) + "," + f1(y - up * 1.2 - 2) + " Q" + cx + "," + f1(y - up * 1.9 - 5) + " " + (cx + 12) + "," + f1(y - up * 1.2 - 2) + " L" + (cx + 12) + "," + f1(y - up * 1.1) + " Q" + cx + "," + f1(y - up * 1.4) + " " + (cx - 12) + "," + f1(y - up * 1.1) + " Z");
    }
    satuMata(W.mK); satuMata(W.mD);
    /* alis */
    var yb = 93 - p.alis * 6, sm = p.alisMiring * 3;
    W.rbK.setAttribute("d", "M56," + f1(yb + 2.6 + sm) + " Q69," + f1(yb - 4.6) + " 88," + f1(yb + 1.6 - sm));
    W.rbD.setAttribute("d", "M112," + f1(yb + 1.6 - sm) + " Q131," + f1(yb - 4.6) + " 144," + f1(yb + 2.6 + sm));
    /* mulut */
    var o = jepit(p.buka, 0, 1), wd = jepit(p.lebar, -1, 1), sn = jepit(p.senyum, 0, 1);
    var hw = 16.5 * (1 + 0.3 * Math.max(wd, 0) - 0.42 * Math.max(-wd, 0) + 0.05 * sn);
    var cy = -sn * 2.4 + o * 0.5;
    var ut = -2.1 - o * 1.4 + (p.tekan ? 0.6 : 0), lb = 4.4 + o * 11.5 - (p.tekan ? 0.8 : 0);
    var luar = "M" + f1(-hw) + "," + f1(cy) + " C" + f1(-hw * 0.55) + "," + f1(ut - 0.4) + " " + f1(-hw * 0.2) + "," + f1(ut - 1.8) + " 0," + f1(ut + 0.1) +
      " C" + f1(hw * 0.2) + "," + f1(ut - 1.8) + " " + f1(hw * 0.55) + "," + f1(ut - 0.4) + " " + f1(hw) + "," + f1(cy) +
      " C" + f1(hw * 0.62) + "," + f1(lb + 0.6) + " " + f1(-hw * 0.62) + "," + f1(lb + 0.6) + " " + f1(-hw) + "," + f1(cy) + " Z";
    W.bibirLuar.setAttribute("d", luar);
    var hi = hw * 0.82, iu = ut + 1.5, il = lb - 2.6;
    var buka2 = o > 0.07;
    var dm = "M" + f1(-hi) + "," + f1(cy) + " C" + f1(-hi * 0.5) + "," + f1(iu - 0.4) + " " + f1(hi * 0.5) + "," + f1(iu - 0.4) + " " + f1(hi) + "," + f1(cy) +
      " C" + f1(hi * 0.62) + "," + f1(il + 0.8) + " " + f1(-hi * 0.62) + "," + f1(il + 0.8) + " " + f1(-hi) + "," + f1(cy) + " Z";
    W.dalam.setAttribute("d", buka2 ? dm : "M0 0"); W.cm.setAttribute("d", buka2 ? dm : "M0 0");
    W.dalam.setAttribute("opacity", jepit((o - 0.07) * 8, 0, 1).toFixed(2));
    W.gigi.setAttribute("y", f1(iu - 1)); W.gigi.setAttribute("height", f1(jepit(1.8 + o * 5.5, 0, 6.2)));
    W.gigi.setAttribute("x", f1(-hi * 0.8)); W.gigi.setAttribute("width", f1(hi * 1.6));
    W.lidah.setAttribute("cy", f1(il - 0.6 + (1 - o) * 1.5)); W.lidah.setAttribute("rx", f1(hi * 0.55)); W.lidah.setAttribute("ry", f1(1.8 + o * 3));
    W.garisM.setAttribute("d", buka2 ? "M0 0" : "M" + f1(-hw * 0.96) + "," + f1(cy) + " Q0," + f1(cy + 1.1 + sn * 1.6) + " " + f1(hw * 0.96) + "," + f1(cy));
    W.kilat.setAttribute("d", "M" + f1(-hw * 0.26) + "," + f1(lb - 1.9) + " Q0," + f1(lb - 1.1) + " " + f1(hw * 0.26) + "," + f1(lb - 1.9));
    /* kepala dan bahu */
    W.kepala.setAttribute("transform", "translate(" + f1(p.hx) + " " + f1(p.hy) + ") rotate(" + f1(p.miring) + " 100 165)");
    W.bahu.setAttribute("transform", "translate(0 " + f1(p.napas) + ")");
  }

  /* ───────── mesin gerak ───────── */
  var W = null, host = null, kotak = null, rafId = 0, tAwal = 0, tTerakhir = 0;
  var S = { k: "diam", jd: null, mode: "", audio: null, ut: null, t0: 0, rate: 1, an: null, data: null, enMaks: 0.05, en: 0 };
  var cur = { buka: 0, lebar: 0, senyum: 0.28, tekan: 0, mata: 1, kedip: 0, gx: 0, gy: 0, alis: 0, alisMiring: 0, hx: 0, hy: 0, miring: 0, napas: 0 };
  var gaze = { x: 0, y: 0, ganti: 0 }, kedipJadwal = { mulai: 0, lama: 140, berikut: 1800, ganda: false };
  var ctxA = null, srcMap = (typeof WeakMap !== "undefined") ? new WeakMap() : null;

  function ensureCtx() {      /* dipanggil dari ketukan mic (gerak pengguna) supaya AudioContext boleh berjalan */
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!ctxA) ctxA = new AC();
      if (ctxA.state === "suspended" && ctxA.resume) ctxA.resume();
    } catch (_) { ctxA = null; }
  }
  function pasangAnalyser(a) {
    S.an = null; S.data = null;
    try {
      if (!ctxA || ctxA.state !== "running" || !srcMap) return;
      var rec = srcMap.get(a);
      if (!rec) { var src = ctxA.createMediaElementSource(a), an = ctxA.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = 0.55; src.connect(an); an.connect(ctxA.destination); rec = { an: an }; srcMap.set(a, rec); }
      S.an = rec.an; S.data = new Uint8Array(rec.an.frequencyBinCount);
    } catch (_) { S.an = null; }
  }
  function tenaga() {      /* 0..1 dari suara yang sedang diputar; null bila tak tersedia */
    if (!S.an) return null;
    try {
      S.an.getByteFrequencyData(S.data);
      var sr = ctxA.sampleRate, bin = sr / S.an.fftSize, a = Math.floor(150 / bin), b = Math.floor(4500 / bin), s = 0, n = 0;
      for (var i = a; i < b && i < S.data.length; i++) { s += S.data[i] * S.data[i]; n++; }
      var r = Math.sqrt(s / Math.max(n, 1)) / 255;
      S.enMaks = Math.max(S.enMaks * 0.9985, r, 0.05);
      return jepit(r / S.enMaks, 0, 1);
    } catch (_) { return null; }
  }

  function targetBicara(now) {
    var jd = S.jd; if (!jd) return null;
    var pos;
    if (S.mode === "audio" && S.audio) {
      var du = S.audio.duration;
      if (!isFinite(du) || du <= 0) return null;
      pos = (S.audio.currentTime / du) * jd.total;
    } else if (S.mode === "teks") {
      pos = (now - S.t0) * S.rate;
    } else return null;
    if (pos < 0 || pos > jd.total + 400) return { v: "_", sisa: true };
    var i = cari(jd, pos);
    return { v: jd.v[i] || "_", i: i };
  }

  function langkah(now) {
    rafId = requestAnimationFrame(langkah);
    if (!W) { cancelAnimationFrame(rafId); rafId = 0; return; }   // avatar Anam: wajah SVG tidak dipakai
    var dt = Math.min(0.06, Math.max(0.001, (now - (tTerakhir || now)) / 1000)); tTerakhir = now;
    var t = (now - tAwal) / 1000;
    var tg = { buka: 0, lebar: 0, senyum: 0.28, tekan: 0, mata: 1, alis: 0, alisMiring: 0, miring: 0, hy: 0, gx: 0, gy: 0 };
    var cepat = false;
    /* gerak dasar yang selalu ada */
    tg.miring = 1.4 * Math.sin(t * 0.62); var hxT = 1.3 * Math.sin(t * 0.41), napasT = 1.1 * Math.sin(t * 1.5);
    if (now > gaze.ganti) { gaze.x = (Math.random() - 0.5) * 0.7; gaze.y = (Math.random() - 0.5) * 0.45; gaze.ganti = now + 1200 + Math.random() * 2800; }
    tg.gx = gaze.x; tg.gy = gaze.y;
    if (S.k === "dengar") { tg.mata = 1.1; tg.alis = 0.45 + 0.1 * Math.sin(t * 2.2); tg.senyum = 0.42; tg.miring = 5 + 1.2 * Math.sin(t * 0.9); tg.gx = gaze.x * 0.25; tg.gy = 0.05; tg.hy = 0.8 * Math.sin(t * 2.6); }
    else if (S.k === "pikir") { tg.gx = -0.55 + 0.1 * Math.sin(t * 1.3); tg.gy = -0.75; tg.alis = 0.6; tg.alisMiring = -0.6; tg.miring = -3.2; tg.lebar = -0.35; tg.buka = 0.07; tg.senyum = 0.05; }
    else if (S.k === "bicara") {
      cepat = true; var b = targetBicara(now), en = tenaga();
      if (b && !b.sisa && VIS[b.v]) {
        var vz = VIS[b.v], buka = vz[0], lebar = vz[1];
        if (en != null) { buka = (b.v === "b") ? 0 : buka * (0.35 + 0.95 * en) * (en < 0.06 ? 0.2 : 1); S.en = en; }
        else S.en = 0.55 + 0.25 * Math.sin(t * 7.3);
        tg.buka = jepit(buka, 0, 1); tg.lebar = lebar; tg.tekan = b.v === "b" ? 1 : 0;
        tg.alis = 0.12 + 0.55 * S.en; tg.hy = -1.3 * S.en; tg.miring = 2.2 * Math.sin(t * 1.7) + 1.4 * Math.sin(t * 0.7);
        tg.senyum = 0.16 + 0.08 * Math.sin(t * 0.8); tg.mata = 1 - 0.05 * S.en;
      } else if (b && b.sisa) { tg.buka = 0; tg.senyum = 0.3; }
      else { tg.buka = 0.08 + 0.05 * Math.sin(t * 5); }
    } else { tg.senyum = 0.3 + 0.05 * Math.sin(t * 0.5); }
    /* kedip */
    if (now > kedipJadwal.berikut && !kedipJadwal.mulai) { kedipJadwal.mulai = now; kedipJadwal.ganda = Math.random() < 0.18; }
    var kd = 0;
    if (kedipJadwal.mulai) {
      var u = (now - kedipJadwal.mulai) / kedipJadwal.lama;
      if (u >= 1) { kedipJadwal.mulai = 0; kedipJadwal.berikut = now + (kedipJadwal.ganda ? 160 : 2200 + Math.random() * 3800); kedipJadwal.ganda = false; }
      else kd = Math.sin(u * Math.PI);
    }
    /* haluskan menuju target (naik cepat, turun sedikit lebih lambat) */
    function ke(k, v, tau) { var a = 1 - Math.exp(-dt / tau); cur[k] += (v - cur[k]) * a; }
    ke("buka", tg.buka, tg.buka > cur.buka ? 0.032 : 0.06); ke("lebar", tg.lebar, 0.05); ke("senyum", tg.senyum, 0.18); ke("tekan", tg.tekan, 0.03);
    ke("mata", tg.mata, 0.12); ke("alis", tg.alis, 0.12); ke("alisMiring", tg.alisMiring, 0.2); ke("miring", tg.miring, 0.25);
    ke("hy", tg.hy, 0.09); ke("gx", tg.gx, 0.09); ke("gy", tg.gy, 0.09); ke("hx", hxT, 0.3); ke("napas", napasT, 0.2);
    cur.kedip = kd;
    terap(W, cur);
  }

  /* ───────── jendela: melayang (semi) atau layar penuh ───────── */
  var DIMATIKAN = false, PREF = "smAvatar", POSK = "smAvPos", aktif = true, penuh = false, sembunyiT = null, seretAv = null;
  try { aktif = localStorage.getItem(PREF) !== "0"; } catch (_) {}
  var pos = null;
  try { var p0 = JSON.parse(localStorage.getItem(POSK) || "null"); if (p0 && isFinite(p0.l) && isFinite(p0.t)) pos = { l: +p0.l, t: +p0.t }; } catch (_) {}
  var elInfo = null, elQ = null, elA = null, btnFull = null;

  function bikinKotak() {
    if (kotak) return;
    var css = document.createElement("style");
    css.textContent =
      "#sm-av{position:fixed;z-index:99990;width:150px;height:208px;border-radius:24px;overflow:hidden;border:1.5px solid rgba(233,210,154,.65);background:#08201C;" +
      "box-shadow:0 10px 30px rgba(0,0,0,.45);display:none;touch-action:none;user-select:none;-webkit-user-select:none;font:12px/1.35 system-ui,sans-serif;color:#F4EFE3}" +
      "#sm-av.on{display:block}#sm-av .gb{position:absolute;inset:0 0 28px 0}" +
      "#sm-av .bt{position:absolute;top:6px;z-index:2;width:26px;height:26px;border-radius:50%;border:1px solid rgba(233,210,154,.55);background:rgba(8,32,28,.65);color:#F4EFE3;font-size:13px;line-height:1;cursor:pointer;padding:0}" +
      "#sm-av .bt.x{right:6px}#sm-av .bt.f{right:38px}" +
      "#sm-av .ket{position:absolute;left:0;right:0;bottom:0;height:28px;display:flex;align-items:center;justify-content:center;gap:6px;background:rgba(8,32,28,.78);font-size:12px;letter-spacing:.2px}" +
      "#sm-av .tt{width:8px;height:8px;border-radius:50%;background:#8DA39E}" +
      "#sm-av.k-dengar .tt{background:#E0584C;animation:smav 1s ease-in-out infinite}#sm-av.k-pikir .tt{background:#E9B64A;animation:smav .7s ease-in-out infinite}#sm-av.k-bicara .tt{background:#4FB89F;animation:smav .5s ease-in-out infinite}" +
      "@keyframes smav{50%{transform:scale(1.5);opacity:.6}}" +
      "#sm-av .cap{display:none}" +
      "#sm-av.pen{left:0!important;top:0!important;right:0;bottom:0;width:auto;height:auto;border-radius:0;border:0;z-index:99980;background:radial-gradient(ellipse at 50% 30%,#1E5A50 0%,#08201C 75%)}" +
      "#sm-av.pen .gb{inset:0 0 38% 0;display:flex;justify-content:center}#sm-av.pen .gb svg{max-width:560px}" +
      "#sm-av.pen .ket{bottom:calc(38% - 28px);background:none;font-size:14px}" +
      "#sm-av.pen .cap{display:block;position:absolute;left:0;right:0;bottom:0;height:calc(38% - 28px);overflow:auto;padding:6px 18px calc(110px + env(safe-area-inset-bottom));box-sizing:border-box;font-size:15px;line-height:1.5;text-align:center}" +
      "#sm-av .cap .q{opacity:.65;font-size:13px;margin-bottom:6px}#sm-av .cap .a{white-space:pre-wrap}" +
      "html.sm-av-pen #sm-panel .q,html.sm-av-pen #sm-panel .a{display:none}";
    document.head.appendChild(css);
    kotak = h("div"); kotak.id = "sm-av";
    var gb = h("div", "gb"); kotak.appendChild(gb); host = gb;
    btnFull = h("button", "bt f", "⛶"); btnFull.type = "button"; btnFull.title = "Layar penuh"; btnFull.setAttribute("aria-label", "Layar penuh");
    var bx = h("button", "bt x", "✕"); bx.type = "button"; bx.title = "Sembunyikan avatar"; bx.setAttribute("aria-label", "Sembunyikan avatar");
    kotak.appendChild(btnFull); kotak.appendChild(bx);
    var ket = h("div", "ket"); ket.appendChild(h("span", "tt")); elInfo = h("span", "", ""); ket.appendChild(elInfo); kotak.appendChild(ket);
    var cap = h("div", "cap"); elQ = h("div", "q"); elA = h("div", "a"); cap.appendChild(elQ); cap.appendChild(elA); kotak.appendChild(cap);
    document.body.appendChild(kotak);
    if (ANAM_ON) { anamPasang(host); } else { W = bangun(host); setGaya(W, GAYA); }
    btnFull.onclick = function (e) { e.stopPropagation(); aturPenuh(!penuh); };
    bx.onclick = function (e) { e.stopPropagation(); tutupAv(); };   /* ✕ hanya menutup sekarang; muncul lagi di ketukan 🎤 berikutnya. Mematikan permanen: lewat centang di panel suara */
    kotak.addEventListener("pointerdown", function (e) {
      if (penuh || (e.target && e.target.closest && e.target.closest(".bt"))) return;
      var r = kotak.getBoundingClientRect(); seretAv = { dx: e.clientX - r.left, dy: e.clientY - r.top, geser: false, x: e.clientX, y: e.clientY };
      try { kotak.setPointerCapture(e.pointerId); } catch (_) {}
    });
    kotak.addEventListener("pointermove", function (e) {
      if (!seretAv) return;
      if (!seretAv.geser && Math.abs(e.clientX - seretAv.x) + Math.abs(e.clientY - seretAv.y) < 6) return;
      seretAv.geser = true; letak(e.clientX - seretAv.dx, e.clientY - seretAv.dy);
    });
    function akhir() { if (seretAv && seretAv.geser) { try { localStorage.setItem(POSK, JSON.stringify(pos)); } catch (_) {} } seretAv = null; }
    kotak.addEventListener("pointerup", akhir); kotak.addEventListener("pointercancel", akhir);
    window.addEventListener("keydown", function (e) { if (e.key === "Escape" && penuh) aturPenuh(false); });
    window.addEventListener("resize", function () { if (!penuh) terapPos(); });
    terapPos();
  }
  function letak(l, t) {
    var w = kotak.offsetWidth || 150, hh = kotak.offsetHeight || 208;
    pos = { l: jepit(l, 4, Math.max(4, window.innerWidth - w - 4)), t: jepit(t, 4, Math.max(4, window.innerHeight - hh - 4)) };
    kotak.style.left = pos.l + "px"; kotak.style.top = pos.t + "px";
  }
  function terapPos() {
    if (!kotak || penuh) return;
    if (pos) letak(pos.l, pos.t); else letak(10, Math.max(120, Math.round(window.innerHeight * 0.18)));
  }
  function aturPenuh(v) {
    penuh = !!v; bikinKotak(); kotak.classList.toggle("pen", penuh); try { document.documentElement.classList.toggle("sm-av-pen", penuh); } catch (_) {}
    btnFull.textContent = penuh ? "⤡" : "⛶"; btnFull.title = penuh ? "Kecilkan" : "Layar penuh";
    if (penuh) { kotak.style.left = ""; kotak.style.top = ""; batalSembunyi(); } else terapPos();
  }
  function aturAktif(v) {
    aktif = !!v; try { localStorage.setItem(PREF, aktif ? "1" : "0"); } catch (_) {}
    var cb = document.getElementById("sm-av-cb"); if (cb) cb.checked = aktif;
    if (!aktif) { tutupAv(); } else if (S.k !== "diam") tampilAv();
  }
  function batalSembunyi() { if (sembunyiT) { clearTimeout(sembunyiT); sembunyiT = null; } }
  function tampilAv() {
    if (!aktif || DIMATIKAN) return; bikinKotak(); batalSembunyi();
    kotak.classList.add("on"); terapPos();
    if (!rafId) { tAwal = performance.now(); tTerakhir = 0; rafId = requestAnimationFrame(langkah); }
  }
  function tutupAv() {
    batalSembunyi(); if (!kotak) return;
    kotak.classList.remove("on"); if (penuh) aturPenuh(false);
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }
  function jadwalSembunyi(ms) {
    batalSembunyi(); if (penuh) return;
    sembunyiT = setTimeout(function () { if (S.k === "diam" && !penuh) tutupAv(); }, ms);
  }

  /* ───────── avatar Anam: sesi dibuka HANYA saat ada jawaban, lalu ditutup 60 detik setelah selesai bicara.
     (sesi yang dibiarkan menganggur diputus Anam, dan jendela jadi kosong) ───────── */
  var ANAM_ON = false, ANAM = { client: null, video: null, timer: 0, tutup: 0, gagal: false };
  function anamPasang(gb) {
    fetch("/api/anam-mode", { credentials: "same-origin", cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (d) { if (d && d.mode === "svg") anamKeSvg("pilihan admin: avatar kartun"); })
      .catch(function () {});
    var v = document.createElement("video");
    v.id = "sm-anam-video"; v.autoplay = true; v.muted = false; v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;background:#08201C";
    gb.appendChild(v); ANAM.video = v;
  }
  function anamSambung() {      /* sesi baru: token dari server -> SDK -> video */
    return fetch("/api/anam-token", { method: "POST", credentials: "same-origin" })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (d.mode === "svg") throw new Error("pilihan admin: avatar kartun");
          if (!r.ok || !d.sessionToken) throw new Error(d.error || "token Anam gagal");
          return d.sessionToken;
        });
      })
      .then(function (tok) {
        return import("https://esm.sh/@anam-ai/js-sdk@latest").then(function (m) {
          ANAM.client = m.createClient(tok, { disableInputAudio: true });   // mikrofon tetap dipegang Web Speech di suara.js
          return ANAM.client.streamToVideoElement("sm-anam-video");
        });
      });
  }
  function anamKeSvg(e) {      /* Anam gagal: jendela memakai avatar SVG bawaan (sampai halaman dimuat ulang) */
    ANAM.gagal = true; ANAM.client = null;
    try { console.warn("Avatar Anam gagal, memakai avatar bawaan:", e); } catch (_) {}
    try { if (ANAM.video) ANAM.video.remove(); } catch (_) {}
    ANAM.video = null;
    if (kotak && host && !W) { W = bangun(host); setGaya(W, GAYA); if (kotak.classList.contains("on")) tampilAv(); }
  }
  function anamTutupSesi() {
    clearTimeout(ANAM.tutup); ANAM.tutup = 0;
    try { if (ANAM.client) ANAM.client.stopStreaming(); } catch (_) {}
    ANAM.client = null;
  }
  function anamHenti() {
    if (ANAM.timer) { clearTimeout(ANAM.timer); ANAM.timer = 0; }
    try { if (ANAM.client) ANAM.client.interruptPersona(); } catch (_) {}
  }
  function cadangan(t, selesai) {      /* suara browser bila Anam tidak bisa bicara */
    try {
      var u = new SpeechSynthesisUtterance(t); u.lang = "id-ID";
      u.onend = function () { selesai && selesai(); }; u.onerror = u.onend;
      window.speechSynthesis.speak(u);
    } catch (_) { selesai && selesai(); }
  }
  /* Anam yang bicara. Mengembalikan false bila tidak bisa, lalu suara.js memakai TTS biasa. */
  function anamBicara(t, selesai) {
    if (!ANAM_ON || ANAM.gagal || !t || !aktif || DIMATIKAN) return false;
    anamHenti();
    clearTimeout(ANAM.tutup); ANAM.tutup = 0;
    var siap = ANAM.client ? Promise.resolve()
      : anamSambung().catch(anamKeSvg);
    siap.then(function () {
      if (!ANAM.client) { cadangan(t, selesai); return; }
      var lama = Math.max(1500, t.length * 70);      /* perkiraan lama bicara; Anam tidak memberi sinyal selesai */
      ANAM.client.talk(t).catch(function () {
        clearTimeout(ANAM.timer); ANAM.timer = 0; anamKeSvg(null); cadangan(t, selesai);
      });
      ANAM.timer = setTimeout(function () { ANAM.timer = 0; selesai && selesai(); }, lama);
      ANAM.tutup = setTimeout(anamTutupSesi, lama + 60000);
    });
    return true;
  }

  var LABEL = { diam: "Siap", dengar: "Mendengarkan…", pikir: "Mencari jawaban…", bicara: "Menjawab…" };
  function keadaan(k) {
    S.k = k; if (!aktif || DIMATIKAN) return; bikinKotak();
    kotak.className = kotak.className.replace(/\bk-\w+/g, "").trim() + " k-" + k;
    elInfo.textContent = LABEL[k] || "";
    if (k !== "diam") tampilAv(); else { S.mode = ""; jadwalSembunyi(8000); }
  }

  window.SuaraAvatar = {
    keadaan: function (k) { keadaan(k); },
    siapkan: function () { ensureCtx(); },
    audio: function (a, teks) {      /* suara server mulai diputar */
      S.jd = jadwal(teks); S.mode = "audio"; S.audio = a; pasangAnalyser(a); keadaan("bicara");
    },
    teks: function (u, teks, rate) {      /* suara browser: u = SpeechSynthesisUtterance */
      S.jd = jadwal(teks); S.mode = "teks"; S.audio = null; S.an = null; S.rate = (rate || 1) * 1.02; S.t0 = performance.now() + 120; keadaan("bicara");
      try {
        u.addEventListener("start", function () { S.t0 = performance.now(); });
        u.addEventListener("boundary", function (e) { if (e && e.charIndex != null && S.jd && S.jd.t[e.charIndex] != null) S.t0 = performance.now() - S.jd.t[e.charIndex] / S.rate; });
      } catch (_) {}
    },
    jeda: function () { S.mode = ""; S.audio = null; },      /* antar potongan kalimat: mulut menutup, tetap dalam keadaan bicara */
    caption: function (q, a) { if (!aktif || DIMATIKAN) return; bikinKotak(); elQ.textContent = q || ""; elA.textContent = a || ""; },
    aktifkan: function (v) { aturAktif(v); },
    adaAktif: function () { return aktif; },
    admin: function (mati) { DIMATIKAN = !!mati; if (DIMATIKAN) tutupAv(); },
    disembunyikanAdmin: function () { return DIMATIKAN; },
    gaya: function (g) { if (g !== "jilbab" && g !== "anime") return; GAYA = g; try { localStorage.setItem("smAvGaya", g); } catch (_) {} if (W) setGaya(W, g); },
    gayaSaatIni: function () { return GAYA; },
    penuh: function (v) { aturPenuh(v); },
    anamBicara: function (t, s) { return anamBicara(t, s); },
    anamHenti: function () { anamHenti(); },
    _uji: { jadwal: jadwal, cari: cari, bangun: bangun, terap: terap, kelas: kelas, VIS: VIS }
  };
  } catch (e) { window.__avErr = String(e && e.message || e); }
})();
