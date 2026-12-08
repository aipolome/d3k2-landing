(() => {
  /* ---------- Sửa giá và gói ở đây, rồi sửa giá tương ứng trong index.html ---------- */
  const ID = 15, URL_SP = 'https://polome.vn/san-pham/vitamin-d3k2-pure-vitality-30ml', GIA = [390000, 780000, 2870000], LAN_MOI_LO = 60;   // thứ tự gói giống thứ tự phân loại trên Polome
  /* mỗi mục: phần nhãn quay ra trước (u, 0–1), độ phóng (g), điểm trên lọ nằm giữa khung (y, 0–1), chỗ đứng theo chiều ngang (x điện thoại, xr máy tính). Cộng thêm số nguyên vào u để mỗi lần vuốt lọ quay trọn vòng */
  const RONG = matchMedia("(min-width: 900px)"), MAT = [{ u: .404, g: 1, y: .5, x: .72, xr: .63 }, { u: .677, g: 1.62, y: .61, x: .655, xr: .64 }, { u: 1.69, g: 1.82, y: .69, x: .665, xr: .65 }, { u: 2.677, g: 1.62, y: .74, x: .655, xr: .64 }], VONG = 3;

  const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)], tien = (n) => n.toLocaleString('vi-VN') + '₫', kep = (v, a, b) => Math.min(b, Math.max(a, v)), N = MAT.length, mod = (x) => ((x % N) + N) % N, it = matchMedia('(prefers-reduced-motion: reduce)').matches, html = document.documentElement;
  const tu = $('#lo'), khung = $('#khung'), nhin = new Map(), io = new IntersectionObserver((L) => L.forEach((x) => nhin.set(x.target.id, x.isIntersecting)), { threshold: .12 }); ['khung', 'dong', 'ong'].forEach((i) => io.observe($('#' + i)));

  /* ---------- Lọ xoay ---------- */
  /* tự chạy: lọ quay chậm trong QUAY mili giây, rồi đứng lại DOC mili giây cho khách đọc. Khách vuốt hoặc chạm thì nghỉ NGHI mili giây rồi tự chạy tiếp */
  const QUAY = 3400, DOC = 5200, NGHI = 4000; let p = 0, dich = 0, keo = null, chay = true, dongHo = 0, nghiToi = 0, cu = -1, lo = null, tuDong = null, san = false, choVach = true, anh = 0; const nghi = () => { nghiToi = performance.now() + NGHI; dongHo = 0; tuDong = null; vach(0); choVach = true; }, chi = () => mod(Math.round(tuDong ? p : dich));
  /* vạch dưới tên phần: trình duyệt tự chạy, không tính lại ở từng khung hình */
  let vc = null; const vach = (ms) => { if (vc) { vc.cancel(); vc = null; } if (ms && chay) vc = $(`.tab [data-m="${mod(cu)}"] i`).animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: ms, fill: 'forwards' }); };
  const hien = () => { const i = chi(); if (i === cu) return; cu = i; $$('.lop article').forEach((e, k) => { e.classList.toggle('hien', k === i); e.inert = k !== i; }); $$('.phu p').forEach((e, k) => e.classList.toggle('hien', k === i)); $$('.tab button').forEach((e, k) => e.setAttribute('aria-pressed', k === i)); };
  const toi = (i) => { const c = Math.round(tuDong ? p : dich); let d = mod(i - c); if (d > N / 2) d -= N; dich = c + d; if (it) p = dich; nghi(); hien(); };
  const tai = (x) => { const a = Math.floor(x + 1e-6), r = Math.max(0, x - a), A = MAT[mod(a)], B = MAT[mod(a + 1)], ua = A.u + Math.floor(a / N) * VONG, ub = B.u + Math.floor((a + 1) / N) * VONG, e = tuDong ? r : r * r * (3 - 2 * r), lui = Math.sin(r * Math.PI) * .3; return { xoay: ua + (ub - ua) * e, gan: (A.g + (B.g - A.g) * e) * (1 - lui * .5), tam: A.y + (B.y - A.y) * e, cx: RONG.matches ? A.xr + (B.xr - A.xr) * e : A.x + (B.x - A.x) * e }; };
  tu.addEventListener('pointerdown', (e) => { if (e.button || keo || e.target.closest('button, a')) return; keo = { id: e.pointerId, x: e.clientX, y: e.clientY, d: p, g: false, v: [] }; });
  tu.addEventListener('pointermove', (e) => { if (!keo || e.pointerId !== keo.id) return; const dx = e.clientX - keo.x; if (!keo.g) { if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - keo.y)) return; keo.g = true; keo.x = e.clientX; keo.d = p; tuDong = null; dich = p; tu.setPointerCapture(e.pointerId); return; } keo.v.push([performance.now(), e.clientX]); if (keo.v.length > 5) keo.v.shift(); dich = keo.d - dx / 230; hien(); });
  const tha = (e) => { if (!keo || e.pointerId !== keo.id) return; const k = keo; keo = null; if (!k.g) return; const a = k.v[0], b = k.v[k.v.length - 1], vx = a && b && b[0] > a[0] && performance.now() - b[0] < 90 ? (b[1] - a[1]) / (b[0] - a[0]) : 0, g = Math.round(k.d); let d = Math.round(dich - vx * .8); if (d === g && Math.abs(vx) > .3) d = g - Math.sign(vx); dich = kep(d, g - 1, g + 1); if (it) p = dich; nghi(); hien(); }; tu.addEventListener('pointerup', tha); tu.addEventListener('pointercancel', tha);
  document.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k && nhin.get('khung')) toi(mod(Math.round(dich) + k)); });

  /* ---------- Người dùng, số ngày, gói mua ---------- */
  const ng = { be: 1, lon: 0 }; let goi = 0, sl = 1; $('#cham').innerHTML = '<i></i>'.repeat(LAN_MOI_LO);
  const tinh = () => { const m = ng.be + ng.lon * 2, n = Math.floor(LAN_MOI_LO / m); $('#be').textContent = ng.be; $('#lon').textContent = ng.lon; $('#ngay').textContent = n; $('#moi').textContent = `Cả nhà mỗi ngày ${m} lần. Mỗi giọt là một lần 0,5ml, ${m > 1 ? m + ' giọt sậm' : 'giọt sậm'} là ngày đầu tiên.`; $$('#cham i').forEach((e, i) => { e.className = i < m ? 'm' : i >= n * m ? 'l' : ''; }); $$('[data-han]').forEach((e) => { e.textContent = `Dùng khoảng ${Math.floor(LAN_MOI_LO * e.dataset.han / m)} ngày`; }); };
  const mua = () => { $$('[data-g]').forEach((e) => e.setAttribute('aria-pressed', +e.dataset.g === goi)); $('#sl').textContent = sl; $('#tong').textContent = tien(GIA[goi] * sl); };

  /* ---------- Chạm: ngón tay nhận ở pointerup, vì trình duyệt có lúc bỏ click ngay sau khi vuốt ---------- */
  const nut = () => { $('#hinh').setAttribute('d', chay ? 'M4 2h3.500v14H4zM10.500 2H14v14h-3.500z' : 'M4 2l11 7-11 7z'); $('#ngung').setAttribute('aria-label', chay ? 'Dừng tự xoay' : 'Cho tự xoay'); };
  const lam = (el) => { const b = el.closest('button'); if (!b) return; const d = b.dataset; if (d.m) toi(+d.m); else if (d.ng) { const o = d.ng === 'be' ? 'lon' : 'be', v = kep(ng[d.ng] + +d.d, 0, 6); if (v + ng[o] > 0) ng[d.ng] = v; tinh(); } else if (d.g) { goi = +d.g; mua(); $('#bo').hidden = goi !== 2; } else if (d.sl) { sl = kep(sl + +d.sl, 1, 20); mua(); } else if (b.id === 'ngung') { chay = !chay; dongHo = 0; nghiToi = 0; vach(0); choVach = true; nut(); } };
  let xuong = null, vua = -1e4; document.addEventListener('pointerdown', (e) => { xuong = [e.clientX, e.clientY]; }); document.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse' && xuong && Math.hypot(e.clientX - xuong[0], e.clientY - xuong[1]) < 10 && e.target.closest('button')) { vua = performance.now(); lam(e.target); } }); document.addEventListener('click', (e) => { if (performance.now() - vua > 700) lam(e.target); });

  /* ---------- Mua: trên polome.vn thì cho đúng gói vào giỏ rồi mở giỏ; nơi khác thì mở trang sản phẩm ---------- */
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-mua]'); if (!b || !/(^|\.)polome\.vn$/.test(location.hostname) || e.ctrlKey || e.metaKey) return; const g = b.dataset.mua === 'g', v = g ? goi : +b.dataset.mua, q = g ? sl : 1; try { const L = JSON.parse(localStorage.getItem('cart') || '[]'), co = L.find((x) => x.id == ID && x.v == v); if (co) co.q += q; else L.push({ id: String(ID), v, q }); localStorage.setItem('cart', JSON.stringify(L)); e.preventDefault(); location.href = '/gio-hang'; } catch { location.href = URL_SP; } });

  /* ---------- Hình canxi đi qua D3, K2 rồi vào xương ---------- */
  const c = $('#dong'), x = c.getContext('2d'); let W = 0, H = 0; const co = () => { const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); if (it) ve2(0, 0); };
  const hat = Array.from({ length: 110 }, (_, i) => ({ s: (i * .6180339) % 1, v: .05 + ((i * 37) % 10) * .003, l: ((i * .7548777) % 1) * 2 - 1, r: 3 + ((i * 53) % 10) * .36, q: (i * 2.399) % 6.283 }));
  const dia = (X, Y, r, m, t, g) => { x.save(); x.translate(X, Y); x.rotate(g); x.fillStyle = m; x.globalAlpha = .3; for (let i = 0; i < 12; i++) { x.rotate(Math.PI / 6); x.beginPath(); x.ellipse(0, -r * 1.36, r * .07, r * .17, 0, 0, 7); x.fill(); } x.restore(); x.fillStyle = m; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); x.fillStyle = '#2a1608'; x.font = `800 ${r * .84}px "Be Vietnam Pro", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, X, Y + r * .05); };
  const tim = (s) => [W * .5 + Math.sin(s * 5.2 + .5) * Math.min(W * .2, 84), 34 + s * (H * .8 - 34)];
  const xuongVe = (w) => { const r = w * .115, d = w * .37, t = w * .085; x.beginPath(); for (const [a, b] of [[-d, -r * .86], [-d, r * .86], [d, -r * .86], [d, r * .86]]) { x.moveTo(a + Math.sign(a) * r * .35 + r, b); x.arc(a + Math.sign(a) * r * .35, b, r, 0, 7); } x.rect(-d - r * .3, -t, 2 * d + r * .6, 2 * t); x.fill(); };
  function ve2(T, dt) {
    if (!W) return; x.clearRect(0, 0, W, H); const bw = Math.min(W * .86, 380), bx = W * .5, by = H * .765, R = Math.min(W * .15, 62); x.lineCap = 'round'; for (const [l, a] of [[92, .06], [66, .07]]) { x.strokeStyle = `rgba(255,255,255,${a})`; x.lineWidth = l; x.beginPath(); for (let s = .3; s < .86; s += .02) { const [a1, b1] = tim(s); s === .3 ? x.moveTo(a1, b1) : x.lineTo(a1, b1); } x.stroke(); }
    x.save(); x.translate(bx, by); x.rotate(-.16); x.fillStyle = '#fff3dc'; xuongVe(bw); x.restore();
    for (const h of hat) { h.s = (h.s + h.v * dt) % 1; let X, Y, a = 1; if (h.s < .74) { const s = h.s / .74 * .86, [m, n] = tim(s), w = s < .26 ? W * .3 : s < .4 ? W * .3 + (28 - W * .3) * (s - .26) / .14 : 28; X = m + h.l * w + Math.cos(T + h.q) * 4; Y = n + Math.sin(T * 1.3 + h.q) * 6; a = Math.min(1, h.s * 12); } else { const e = (h.s - .74) / .26, m = Math.min(1, e * 2.2), q = m * m * (3 - 2 * m), [a0, b0] = tim(.86), u = h.l * bw * .36, v = Math.sin(h.q) * bw * .05, ex = bx + u * .987 + v * .16, ey = by - u * .16 + v * .987; X = a0 + h.l * 28 + (ex - a0 - h.l * 28) * q; Y = b0 + (ey - b0) * q; a = e > .86 ? (1 - e) / .14 : 1; } x.globalAlpha = a; x.fillStyle = h.s > .8 ? '#ee9d2b' : h.s > .36 ? '#ffe0a0' : '#fff'; x.beginPath(); x.arc(X, Y, h.r, 0, 7); x.fill(); } x.globalAlpha = 1;
    const [a, b] = tim(.34), [k, l] = tim(.6); dia(a, b, R, '#f5c064', 'D3', T * .25); dia(k, l, R * .84, '#a9d66b', 'K2', -T * .25); x.fillStyle = '#fffaf0'; x.font = '500 16px "Be Vietnam Pro", sans-serif'; x.textAlign = 'center'; x.fillText('Canxi từ bữa ăn', W * .5, 14);
  }
  new ResizeObserver(co).observe(c); co();

  /* ---------- Khung hình chung ---------- */
  let truoc = 0, ml = it ? 1 : 0; const khungHinh = (t) => {
    requestAnimationFrame(khungHinh); const dt = truoc ? Math.min(60, t - truoc) : 16; truoc = t; if (document.hidden) return;
    if (nhin.get('khung')) { if (san && chay && !keo && choVach && t > nghiToi && p === dich) { choVach = false; dongHo = 0; vach(DOC + (it ? QUAY : QUAY / 2)); }
      if (san && chay && !keo && !tuDong && t > nghiToi && p === dich) { dongHo += dt; if (dongHo > DOC + (it ? QUAY : 0)) { dongHo = 0; dich = Math.round(dich) + 1; if (it) { p = dich; hien(); vach(DOC + QUAY); } else tuDong = { tu: p, r: 0 }; } }
      if (tuDong) { const r = tuDong.r = Math.min(1, tuDong.r + dt / QUAY), c0 = cu; p = tuDong.tu + (dich - tuDong.tu) * (.5 - .5 * Math.cos(Math.PI * r)); hien(); if (cu !== c0) vach(DOC + QUAY); if (r === 1) { p = dich; tuDong = null; } } else { p = it ? dich : p + (dich - p) * (1 - Math.exp(-dt / (keo ? 40 : 330))); if (Math.abs(dich - p) < 1e-3) p = dich; }
      if (lo && san) { if (p !== dich || keo) anh += dt; lo.ve({ ...tai(p), t: anh }); } } else choVach = true;
    if (!it && nhin.get('dong')) ve2(t / 1000, dt / 1000); if (!it) { const d = nhin.get('ong') ? 1 : 0; if (Math.abs(d - ml) > .002) { ml += (d - ml) * (1 - Math.exp(-dt / 520)); $('#nuoc').setAttribute('transform', `translate(0 ${(1 - ml) * 172})`); } }
  };
  const tat = (e) => { san = true; console.warn('Dùng ảnh phẳng thay lọ 3D', e || ''); html.classList.remove('co-3d'); lo = null; };
  try { lo = window.LO3D($('#c3')); if (lo) { $('#c3').addEventListener('webglcontextlost', (e) => { e.preventDefault(); tat(); }); lo.nap('img/lo.webp', RONG.matches ? 'img/nhan.webp' : 'img/nhan-nho.webp').then(() => { if (!lo) return; lo.thu({ ...tai(p), t: 0 }); requestAnimationFrame(() => { lo.ve({ ...tai(p), t: 0, ep: true }); html.classList.add('co-3d'); san = true; }); }).catch(tat); } else san = true; } catch (e) { tat(e); }

  const dinh = $('#dinh'), thay = new Map(), q = new IntersectionObserver((L) => { L.forEach((e) => thay.set(e.target, e.isIntersecting)); const len = ![...thay.values()].some(Boolean); dinh.classList.toggle('len', len); dinh.inert = !len; }); [tu, $('#mua'), $('#tu-van'), $('footer')].forEach((e) => q.observe(e));
  html.classList.add('co-js'); hien(); tinh(); mua(); nut(); requestAnimationFrame(khungHinh);
})();
