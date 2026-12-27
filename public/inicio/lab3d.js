function Lab3D(canvas, modelos) {
  const g = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!g) return null;
  const comun = `#version 300 es
precision highp float;uniform vec4 q;uniform vec3 mira;uniform vec2 esc,des;uniform float R,separa;
vec4 cam(vec3 p){p-=mira;vec3 a=vec3(p.x*q.x+p.z*q.y,p.y,-p.x*q.y+p.z*q.x);vec3 v=vec3(a.x,a.y*q.z-a.z*q.w,a.y*q.w+a.z*q.z)/R;return vec4(v.xy*esc+des,-v.z*.3,1.);}
float cae(vec3 p,vec3 luz,float al){return pow(1.-clamp(distance(p,luz)/max(al,1.),0.,1.),2.2);}\n`;
  const prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); } g.linkProgram(p); return p; };
  const paralelo = g.getExtension('KHR_parallel_shader_compile');
  const cara = prog(comun + `layout(location=0) in vec3 p;layout(location=1) in vec3 nn;layout(location=2) in float s;out vec3 w,m;void main(){w=p+vec3(0,s*separa,0);m=nn;gl_Position=cam(w);gl_Position.z+=.0009;}`,
    comun + `in vec3 w,m;uniform vec3 luz;uniform float al,brillo,a;out vec4 o;void main(){vec3 N=normalize(m);vec3 L=normalize(luz-w);float c=cae(w,luz,al);float d=abs(dot(N,L));
vec3 col=vec3(.012,.012,.018)+vec3(.42,.38,.62)*c*(.10+.32*d)*brillo;o=vec4(col*a,a);}`);
  const lin = prog(comun + `layout(location=0) in vec2 e;layout(location=1) in vec3 a;layout(location=2) in vec3 b;layout(location=3) in float s;uniform vec2 px;uniform float g;out vec3 w;out float x;void main(){vec3 u=vec3(0,s*separa,0);vec4 A=cam(a+u),B=cam(b+u);vec2 d=(B.xy-A.xy)/px;float l=length(d);vec2 t=l>0.?d/l:vec2(1,0);vec2 nn=vec2(-t.y,t.x);vec4 P=mix(A,B,e.x);P.xy+=(nn*e.y*(g*.5+.6)+t*(e.x-.5)*g)*px;P.z-=.0004;gl_Position=P;w=mix(a,b,e.x)+u;x=e.y*(g*.5+.6);}`,
    comun + `in vec3 w;in float x;uniform vec3 luz;uniform float al,brillo,g,base,a;out vec4 o;void main(){float c=cae(w,luz,al);vec3 k=mix(vec3(.62,.60,.78),mix(vec3(.784,.729,1.),vec3(1.),smoothstep(.45,1.,c)),smoothstep(0.,.35,c));float al2=clamp(base+c*1.5*brillo,0.,1.)*clamp(g*.5+.6-abs(x),0.,1.)*a;o=vec4(k*al2,al2);}`);
  const buf = d => { const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, d, g.STATIC_DRAW); return b; };
  const at = (l, tam, paso = 0, ini = 0, div = 0) => { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, tam, g.FLOAT, false, paso, ini); g.vertexAttribDivisor(l, div); };
  const cinta = buf(new Float32Array([0, -1, 1, -1, 0, 1, 1, 1]));
  const M = modelos.map(D => {
    const n = D.v.length / 3, piso = new Float32Array(n), V = new Float32Array(D.v);
    for (const q of D.grupos) if (q.piso) { for (let i = q.t[0]; i < q.t[1]; i++) piso[D.t[i]] = 1; for (let i = q.e[0]; i < q.e[1]; i++) piso[D.e[i]] = 1; }
    let R = 0; for (let i = 0; i < n; i++) R = Math.max(R, Math.hypot(V[i * 3], V[i * 3 + 2]));
    const T = D.t.length, P = new Float32Array(T * 3), N = new Float32Array(T * 3), Q = new Float32Array(T);
    for (let i = 0; i < T; i += 3) {
      const a = D.t[i] * 3, b = D.t[i + 1] * 3, c = D.t[i + 2] * 3, x = V[a], y = V[a + 1], z = V[a + 2], ux = V[b] - x, uy = V[b + 1] - y, uz = V[b + 2] - z, vx = V[c] - x, vy = V[c + 1] - y, vz = V[c + 2] - z;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (let j = i, k = i * 3; j < i + 3; j++, k += 3) { const q = D.t[j] * 3; P[k] = V[q]; P[k + 1] = V[q + 1]; P[k + 2] = V[q + 2]; N[k] = nx; N[k + 1] = ny; N[k + 2] = nz; Q[j] = piso[D.t[j]]; }
    }
    const E = D.e.length / 2, LA = new Float32Array(E * 7); for (let i = 0; i < E; i++) { const a = D.e[i * 2], b = D.e[i * 2 + 1]; for (let k = 0; k < 3; k++) { LA[i * 7 + k] = V[a * 3 + k]; LA[i * 7 + 3 + k] = V[b * 3 + k]; } LA[i * 7 + 6] = piso[a]; }
    const vc = g.createVertexArray(); g.bindVertexArray(vc); buf(P); at(0, 3); buf(N); at(1, 3); buf(Q); at(2, 1);
    const vl = g.createVertexArray(); g.bindVertexArray(vl); g.bindBuffer(g.ARRAY_BUFFER, cinta); at(0, 2); const lb = buf(LA);
    return { R, vc, vl, lb, grupos: D.grupos };
  });
  const u = (p, k) => g.getUniformLocation(p, k);
  const BASE = { az: .7, el: .6, zoom: 1, mira: [0, 0, 0], des: [0, 0], luz: [0, 150, 0], alcance: 1000, separa: 0, brillo: 1, grosor: 1, base: .16, velo: 1, cuerpo: 1 };
  let tam = null;
  return {
    radio: i => M[i].R,
    listo: () => !paralelo || (g.getProgramParameter(cara, paralelo.COMPLETION_STATUS_KHR) && g.getProgramParameter(lin, paralelo.COMPLETION_STATUS_KHR)),
    mide() { tam = [canvas.clientWidth, canvas.clientHeight]; },
    calidad: 1,
    medida(o) { if (!tam) this.mide(); const dpr = Math.min(window.devicePixelRatio || 1, tam[0] < tam[1] ? 2 : 1.5, Math.sqrt(2.5e6 / (tam[0] * tam[1] || 1))) * (window.ESCENAS_NITIDO ? 1 : this.calidad), w = Math.floor(tam[0] * dpr), h = Math.floor(tam[1] * dpr), f = Math.min(w, h * 1.6); return { dpr, w, h, ex: f / w * o.zoom, ey: f / h * o.zoom }; },
    pantalla(o, p) { const R = M[o.m].R, m = this.medida(o), d = o.des || [0, 0], dx = p[0] - o.mira[0], dz = p[2] - o.mira[2], c = Math.cos(o.az), s = Math.sin(o.az); return [(dx * c + dz * s) * m.ex / R + d[0], ((p[1] - o.mira[1]) * Math.cos(o.el) - (dz * c - dx * s) * Math.sin(o.el)) * m.ey / R + d[1]]; },
    suelo(o, sx, sy, y) { const R = M[o.m].R, m = this.medida(o), d = o.des || [0, 0], ax = (sx - d[0]) * R / m.ex, ay = y - o.mira[1], az = (ay * Math.cos(o.el) - (sy - d[1]) * R / m.ey) / Math.sin(o.el), c = Math.cos(o.az), s = Math.sin(o.az); return [ax * c - az * s + o.mira[0], y, ax * s + az * c + o.mira[2]]; },
    pinta(vistas) {
      const { dpr, w, h } = this.medida(BASE); if (!w || !h) return; if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL); g.depthMask(true); g.disable(g.CULL_FACE); g.disable(g.SCISSOR_TEST); g.bindFramebuffer(g.FRAMEBUFFER, null);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      for (const v of vistas) {
        const o = { ...BASE, ...v }, mo = M[o.m], R = mo.R, { ex, ey } = this.medida(o);
        if (!o.junto && v !== vistas[0]) g.clear(g.DEPTH_BUFFER_BIT);
        const va = q => (!o.solo || o.solo === q.k) && o.sin !== q.k;
        const com = p => { g.useProgram(p); g.uniform4f(u(p, 'q'), Math.cos(o.az), Math.sin(o.az), Math.cos(o.el), Math.sin(o.el)); g.uniform3fv(u(p, 'mira'), o.mira); g.uniform2f(u(p, 'esc'), ex, ey); g.uniform2fv(u(p, 'des'), o.des); g.uniform1f(u(p, 'R'), R); g.uniform1f(u(p, 'separa'), o.separa); g.uniform3fv(u(p, 'luz'), o.luz); g.uniform1f(u(p, 'al'), o.alcance); g.uniform1f(u(p, 'brillo'), o.brillo); };
        for (const arriba of o.velo >= 1 ? [2] : [0, 1]) {
          const a = (arriba === 1 ? o.velo : 1) * o.cuerpo; if (a <= 0) continue;
          com(cara); g.uniform1f(u(cara, 'a'), a); g.bindVertexArray(mo.vc);
          for (const q of mo.grupos) if ((arriba === 2 || !q.piso === !arriba) && va(q)) g.drawArrays(g.TRIANGLES, q.t[0], q.t[1] - q.t[0]);
          g.depthMask(false); com(lin); g.bindVertexArray(mo.vl); g.uniform2f(u(lin, 'px'), 2 / w, 2 / h); g.uniform1f(u(lin, 'g'), o.grosor * dpr); g.uniform1f(u(lin, 'base'), o.base); g.uniform1f(u(lin, 'a'), a);
          g.bindBuffer(g.ARRAY_BUFFER, mo.lb);
          for (const q of mo.grupos) if ((arriba === 2 || !q.piso === !arriba) && va(q)) { const d = q.e[0] / 2; at(1, 3, 28, d * 28, 1); at(2, 3, 28, d * 28 + 12, 1); at(3, 1, 28, d * 28 + 24, 1); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, (q.e[1] - q.e[0]) / 2); }
          g.depthMask(true);
        }
      } } };
}
