/* Lọ thuỷ tinh xoay được, vẽ bằng WebGL2, không dùng thư viện ngoài.
   Thân lọ là ảnh thật; nhãn là nhãn đã đăng ký trong hồ sơ công bố, quấn quanh thân lọ và phóng gần được.
   const lo = LO3D(canvas); await lo.nap('img/lo.webp', 'img/nhan.webp'); lo.ve({ xoay, gan, tam, t }) */
window.LO3D = (cv) => {
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false }); if (!gl) return null;
  const V = '#version 300 es\nin vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }', F = `#version 300 es
precision highp float; out vec4 o; uniform sampler2D L, N; uniform vec2 k; uniform vec3 tam; uniform float xoay, t, tl, ganK, cx;
const float PI2 = 6.2831853, CX = 225., R = 217., W = 450., H = 1378.;
/* màu lọ tại điểm p (đơn vị: điểm ảnh của ảnh lọ). px: một điểm ảnh màn hình bằng bao nhiêu đơn vị */
vec4 lo(vec2 p, float px){
  vec4 c = vec4(0.); if (p.x > 0. && p.x < W && p.y > 0. && p.y < H) c = textureGrad(L, p / vec2(W, H), vec2(px / W, 0.), vec2(0., px / H));
  float a = (p.x - CX) / R; if (abs(a) >= 1.) return c; float q = sqrt(1. - a * a), y0 = 661. + 8. * q, y1 = 1287. + 31. * q, m = smoothstep(y0 - px, y0 + px, p.y) * (1. - smoothstep(y1 - px, y1 + px, p.y)) * smoothstep(1., 1. - 2.5 * px / R, abs(a)); if (m <= 0.) return c;
  float u = xoay + asin(a) / PI2, v = (p.y - y0) / (y1 - y0); vec4 n = textureGrad(N, vec2(u, v), vec2(px / (PI2 * R * max(q, .12)), 0.), vec2(0., px / (y1 - y0)));
  vec3 kinh = mix(vec3(.13, .06, .03), vec3(.42, .18, .05), smoothstep(.5, -.2, abs(a + .35))), g = mix(kinh, n.rgb / max(n.a, .001), n.a);
  /* ánh sáng đứng yên, nhãn xoay bên dưới */
  float s = .5 + .56 * pow(q, .62) - .13 * smoothstep(.1, 1., a); s += .1 * exp(-pow((a + .5) * 6.5, 2.)); g *= s; g += vec3(1., .96, .9) * (.16 * exp(-pow((a + .52) * 13., 2.)) + .05 * exp(-pow((a - .72) * 16., 2.)));
  return mix(c, vec4(g, 1.), m);
}
void main(){
  vec2 f = vec2(gl_FragCoord.x, k.y * tl - gl_FragCoord.y) / tl, C = vec2(k.x * cx, tam.y), p = vec2(CX, tam.x) + (f - C) / tam.z; float px = 1. / (tam.z * tl);
  /* nền hổ phách, tối dần về mép trên để liền với phần tiêu đề */
  vec2 h = (f - vec2(k.x * cx, k.y * .54)) / vec2(max(k.x * .5, 230.), k.y * .6); float d = exp(-dot(h, h) * 1.7); vec3 toi = vec3(.243, .098, .031), b = mix(toi, vec3(.86, .46, .1), d * .93); b += vec3(.2, .11, .02) * d * d * (1. - ganK);
  /* vệt sáng qua thuỷ tinh hắt xuống mặt bàn */
  float san = 1362.; vec2 g = (p - vec2(CX + 120., san + 10.)) / vec2(430., 62.); float sg = exp(-dot(g, g) * 1.5); b += vec3(1., .52, .1) * sg * (.3 + .07 * sin(p.x * .05 + t * .7) * sin(p.x * .021 - t * .5));
  vec2 bo = (p - vec2(CX - 6., san + 2.)) / vec2(262., 26.); b *= 1. - .72 * exp(-dot(bo, bo) * 1.3);
  if (p.y > san - 14.) { vec4 s = lo(vec2(p.x, 2. * san - p.y - 6.), px * 3.); b = mix(b, s.rgb * .8, s.a * .34 * smoothstep(250., 0., p.y - san) * step(san - 8., p.y)); }
  b = mix(toi, b, smoothstep(0., 60., f.y)); vec4 c = lo(p, px); b = mix(b, c.rgb, c.a * smoothstep(0., 16., f.y)); float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); o = vec4(b + (n - .5) / 180., 1.);
}`;
  const P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(P, x); } gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(P)); gl.useProgram(P);
  const U = (n) => gl.getUniformLocation(P, n), u = { L: U('L'), N: U('N'), k: U('k'), tam: U('tam'), xoay: U('xoay'), t: U('t'), tl: U('tl'), ganK: U('ganK'), cx: U('cx') }; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const ia = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(ia); gl.vertexAttribPointer(ia, 2, gl.FLOAT, false, 0, 0);
  const dan = (im, i, lap) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, lap ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 8); };
  let W = 0, H = 0, tl = Math.min(devicePixelRatio || 1, 2), cu = null; new ResizeObserver(() => { W = 0; }).observe(cv);
  return {
    async nap(a, b) { const L = await Promise.all([a, b].map(async (s) => { const i = new Image(); i.src = s; await i.decode(); return i; })); dan(L[0], 0, false); dan(L[1], 1, true); gl.uniform1i(u.L, 0); gl.uniform1i(u.N, 1); },
    /* Chọn độ nét một lần, trước khi lọ hiện ra: vẽ thử vài khung và đo. Không đổi độ nét giữa chừng, vì đổi là khách thấy lọ nhảy.
       Cũng không dựa vào số hình mỗi giây: iPhone tiết kiệm pin luôn chạy 30 hình/giây dù máy khoẻ */
    thu(s) { const m = new Uint8Array(4), do1 = () => { const t = performance.now(); this.ve({ ...s, ep: true }); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, m); return performance.now() - t; }; do1(); if (Math.min(do1(), do1(), do1()) > 26 && tl > 1.5) { tl = 1.5; W = 0; do1(); } },
    /* Giống khung trước thì không vẽ lại, cho máy mát và đỡ tốn pin. xoay: phần nhãn đang quay ra trước (0–1). gan: độ phóng. tam: điểm trên lọ nằm giữa khung (0–1 theo chiều cao lọ). cx: lọ đứng ở đâu theo chiều ngang (0–1) */
    ve({ xoay, gan, tam, cx, t, ep }) {
      if (!W) { W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) { W = 0; return; } const w = Math.round(W * tl), h = Math.round(H * tl); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); ep = true; }
      const khoa = xoay.toFixed(5) + gan.toFixed(4) + tam.toFixed(5) + cx.toFixed(5); if (!ep && khoa === cu) return; cu = khoa;
      const s = Math.min((H - 44) / 1390, W * .5 / 450) * gan; gl.uniform1f(u.cx, cx); gl.uniform2f(u.k, W, H); gl.uniform3f(u.tam, tam * 1378, H * .5 - 4, s); gl.uniform1f(u.xoay, xoay); gl.uniform1f(u.t, t / 1000); gl.uniform1f(u.tl, tl); gl.uniform1f(u.ganK, Math.min(1, Math.max(0, gan - 1))); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
};
