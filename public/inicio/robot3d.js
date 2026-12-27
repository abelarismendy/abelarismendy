function Robot3D(canvas, {real, nuestro, lab, transparente = true,gl:externo=null}) {
  const miniatura='data:image/webp;base64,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';
  const limites=window[Symbol.for('abel.contextos')]??=new Set();
  if(!externo&&!limites.has(canvas)&&limites.size>=3){
    canvas.style.background='center / contain no-repeat url("'+miniatura+'")';
    return null;
  }
  const gl=externo||canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
  if(!gl){canvas.style.background='center / contain no-repeat url("'+miniatura+'")';return null}
  if(gl.canvas!==canvas)throw Error('El contexto debe pertenecer al lienzo');
  limites.add(canvas);
  const vBase=lab.v;
  let R=0;
  for(let i=0;i<vBase.length;i+=3)R=Math.max(R,Math.hypot(vBase[i],vBase[i+2]));
  const origen = [-244,15,-177], ang = .8, c = Math.cos(ang), s = Math.sin(ang);
  const mundo = (x,y,z) => [origen[0]+c*x-s*z,origen[1]+y,origen[2]+s*x+c*z];
  const mezcla = (a,b,f) => a+(b-a)*f;
  const interp = (a,b,f) => a.map((x,i)=>mezcla(x,b[i],f));
  function paso(a,b,t) {
    const f=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return f*f*(3-2*f);
  }
  const solido=g=>!g.piso;
  function camara(t) {
    const giro=paso(0,.3,t), fusion=paso(.3,.6,t), abre=paso(.6,1,t);
    const aspecto=canvas.clientWidth/canvas.clientHeight;
    const movil=Math.min(1,Math.max(0,(1/Math.min(aspecto,1.6)-1/1.6)/(844/390-1/1.6)));
    const z=mezcla(mezcla(26,42.5,movil),mezcla(11.65,39,movil),giro);
    const zoom=mezcla(z,mezcla(10.9,33,movil),fusion);
    const desde=mundo(0,mezcla(94-32.5*movil,60,giro),0);
    const vertical=paso(.95,.47,aspecto);
    const reencuadre=vertical*paso(.775,1,t);
    const centro=interp(desde,[88*reencuadre,300+1066*reencuadre,0],paso(.675,1,t));
    const salida=.68*paso(.6,.79,t)+.32*abre;
    const abreLuz=paso(.6,.756,t);
    const finalZoom=.88+.08*vertical;
    const intermedio=abreLuz*(1-paso(.8,1,t));
    const luz=interp(mundo(-61,148,76),mundo(-26,142,57),fusion);
    return {
      az:mezcla(mezcla(1.22,.91,giro)-.49*fusion,-.8,.86*paso(.6,.698,t)+.14*abre)+.32*reencuadre,
      el:mezcla(.055+.085*giro+.04*fusion,.56,abre)+.06*reencuadre,
      zoom:t>=1?finalZoom:zoom*Math.pow(finalZoom/zoom,salida),mira:centro,
      luz:interp(luz,[-60,420+660*reencuadre,-60],abre),
      alcance:mezcla(385,1700,abreLuz)+1800*reencuadre,
      separa:300*paso(.75,1,t)+1850*reencuadre,
      brillo:mezcla(1.38,1.5,abre)-.15*reencuadre,
      base:mezcla(.14,.2,abre)+.11*intermedio+.07*reencuadre,grosor:1-.32*reencuadre,solido
    };
  }
  let inicializacion, dibuja, pendiente, pausaHasta=0, murio=false;
  canvas.addEventListener('webglcontextlost',()=>{murio=true},{once:true});
  function desplaza(){pausaHasta=performance.now()+130}
  function descanso(){const desde=performance.now();
    return new Promise((ok,no)=>{
      const fin=()=>pausaHasta>performance.now()&&performance.now()-desde<34?revisa():murio?no(Error('contexto perdido')):ok();
      function revisa(){
        const demora=pausaHasta-performance.now();
        if(demora>0&&performance.now()-desde<34){setTimeout(revisa,Math.min(demora,34-(performance.now()-desde))+1);return}
        if(window.requestIdleCallback)requestIdleCallback(fin,{timeout:60});
        else(window.ESCENAS_TIC||setTimeout)(fin,14);
      }
      revisa();
    });
  }
  async function compilar(v,f){
    const clave=v+'\n'+f;
    const mapa=programas;
    if(mapa.has(clave))return mapa.get(clave);
    await descanso();
    const ext=gl.getExtension('KHR_parallel_shader_compile');
    const p=gl.createProgram();
    for(const [tipo,fuente] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      const sh=gl.createShader(tipo);
      gl.shaderSource(sh,fuente);
      gl.compileShader(sh);gl.attachShader(p,sh);gl.deleteShader(sh);
    }
    gl.linkProgram(p);
    do{await descanso()}while(ext&&gl.getProgramParameter(p,ext.COMPLETION_STATUS_KHR)===false);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    mapa.set(clave,p);
    return p;
  }
  const programas=new Map();
  const programa=(v,f)=>compilar(...[v,f].map(s=>'#version 300 es\nprecision highp float;\n'+s));
  function estado(){
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.drawBuffers([gl.BACK]);gl.readBuffer(gl.BACK);
    gl.bindVertexArray(null);gl.useProgram(null);
    for(const estado of [gl.BLEND,gl.DEPTH_TEST,gl.STENCIL_TEST,gl.SCISSOR_TEST,gl.CULL_FACE,
      gl.POLYGON_OFFSET_FILL,gl.SAMPLE_ALPHA_TO_COVERAGE,gl.SAMPLE_COVERAGE,gl.RASTERIZER_DISCARD])gl.disable(estado);
    gl.enable(gl.DITHER);
    gl.colorMask(true,true,true,true);gl.depthMask(true);gl.clearDepth(1);gl.depthRange(0,1);
    gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,null);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.BROWSER_DEFAULT_WEBGL);
    for(const k of [gl.UNPACK_ROW_LENGTH,gl.UNPACK_SKIP_ROWS,gl.UNPACK_SKIP_PIXELS,gl.UNPACK_IMAGE_HEIGHT,gl.UNPACK_SKIP_IMAGES])gl.pixelStorei(k,0);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
    for(let i=0;i<4;i++)gl.bindSampler(i,null);
    gl.activeTexture(gl.TEXTURE0);
  }
  function visible(){
    const b=canvas.getBoundingClientRect();
    return !document.hidden&&b.width&&b.height&&b.top<innerHeight&&b.bottom>0&&b.left<innerWidth&&b.right>0;
  }
  function prepara(){
    if(!inicializacion){
      window.addEventListener('scroll',desplaza,{passive:true,capture:true});
      inicializacion=iniciar().then(fn=>{
        dibuja=fn;
        if(pendiente&&visible()&&canvas[turno]===pinta)pinta(pendiente);
        return true;
      }).catch(e=>{console.warn('Se mantiene el respaldo',e);return false})
        .finally(()=>window.removeEventListener('scroll',desplaza,true));
    }
    return inicializacion;
  }
  let ultimo='', anteriorSolo, anteriorSolido, calidad=1, lentos=0, fijo=false, escala=1;
  const turno=Symbol.for('abel.escena.visible');
  const fondoInicial=canvas.style.background;
  function respaldo(){
    if(canvas[turno]===pinta)canvas.style.background='center / contain no-repeat url("'+miniatura+'")';
  }
  function pinta(o={}){
    const cambio=canvas[turno]!==pinta;
    canvas[turno]=pinta;
    pendiente=o;
    if(!dibuja){respaldo();prepara();return}
    if(!visible()||gl.isContextLost())return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    if(fijo){
      if(cambio){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.SCISSOR_TEST);gl.colorMask(true,true,true,true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);respaldo()}
      return;
    }
    escala=Math.min(devicePixelRatio||1,w<h?2:1.5,Math.sqrt(2500000/(w*h)))*(window.ESCENAS_NITIDO||calidad);
    const clave=JSON.stringify([w,h,escala,o]);
    const solo=o.solo||o.camara?.solo,solido=o.solido||o.camara?.solido;
    if(!cambio&&!externo&&clave===ultimo&&anteriorSolo===solo&&anteriorSolido===solido)return;
    ultimo=clave;anteriorSolo=solo;anteriorSolido=solido;
    const inicio=performance.now();
    estado();
    dibuja(o);
    if(canvas.style.background!==fondoInicial)canvas.style.background=fondoInicial;
    requestAnimationFrame(()=>{
      if(document.hidden||canvas[turno]!==pinta)return;
      lentos=window.ESCENAS_ARMANDO||window.ESCENAS_NITIDO>=1?0:performance.now()-inicio>(calidad<1?110:45)?lentos+1:0;
      if(lentos>=10){
        if(calidad<1)fijo=true;else{calidad=.68;window.ESCENAS_BAJA=true}
        lentos=0;
      }
    });
  }
  if(!externo){
    const repinta=()=>{if(pendiente&&canvas[turno]===pinta&&visible())pinta(pendiente)};
    const observador=new IntersectionObserver(repinta);
    observador.observe(canvas);
    document.addEventListener('visibilitychange',repinta);
  }
  return {pinta,prepara,camara,radio:R};
  function densidad(){return escala}
  async function iniciar(){
  const pideSala=Laboratorio(canvas,lab);
  const local=[];
  for(let i=0;i<nuestro.v.length;i+=3) local.push(...mundo(...nuestro.v.slice(i,i+3)).map(x=>+x.toFixed(3)));
  const pideFigura=pideSala.then(sala=>Laboratorio(canvas,{...nuestro,v:local},sala.radio));
  const pideEstudio=programa(`
    layout(location=0) in vec3 p;
    layout(location=1) in vec3 n;
    layout(location=2) in float material;
    uniform vec4 q;
    uniform vec2 esc;
    uniform vec3 mira;
    uniform float espejo;
    out vec3 pos,N,V;
    flat out int acabado;
    void main(){
      pos=p; N=n; acabado=int(material);
      V=vec3(-q.y*q.z,q.w,q.x*q.z);
      vec3 d=vec3(p.x,p.y*espejo,p.z)-mira;
      float z=-d.x*q.y+d.z*q.x;
      gl_Position=vec4(vec2(d.x*q.x+d.z*q.y,d.y*q.z-z*q.w)*esc,-dot(V,d)*.000218,1.);
    }`,`
    in vec3 pos,N,V;
    flat in int acabado;
    uniform vec3 luz;
    uniform float alcance,espejo,brillo;
    out vec4 color;
    void main(){
      bool pupila=abs(abs(pos.x)-4.)<1.62 && abs(pos.y-110.85)<1.8 && pos.z>3.8;
      bool boca=pos.y<106. && pos.z>5.;
      if(acabado==4 && !(pupila || boca)) discard;
      vec3 n=normalize(N), l=normalize(luz-pos);
      if(dot(n,V)<0.) n=-n;
      vec3 lila=vec3(.784,.729,1.);
      float caida=pow(1.-clamp(length(luz-pos)/alcance,0.,1.),2.2)*brillo;
      float dif=clamp((dot(n,l)+.26)/1.26,0.,1.);
      float nv=max(0.,dot(n,V));
      float borde=pow(1.-nv,3.);
      vec3 r=reflect(-V,n);
      float espec=pow(max(0.,dot(r,l)),22.);
      float banda=smoothstep(.88,.99,abs(r.x))*(.45+.55*smoothstep(-.6,.4,r.y));
      float ambiente=.064+.092*(n.y*.5+.5);
      float oclusion=smoothstep(-2.,12.,pos.y)*.78+.22;
      oclusion*=1.-.45*smoothstep(2.,5.,pos.z)*smoothstep(77.,84.,pos.y)*(1.-smoothstep(92.,96.,pos.y))*(1.-smoothstep(8.,13.,abs(pos.x)));
      vec3 k=vec3(.76,.72,1.)*ambiente+vec3(1.,.985,1.)*(dif*1.04+.085)*caida;
      if(acabado==1) k*=.95;
      vec2 ojo=vec2(abs(pos.x)-4.,pos.y-110.85);
      float cuenca=exp(-.18*dot(ojo,ojo))*smoothstep(2.,4.,pos.z);
      k*=1.-.62*cuenca;
      k*=1.-.32*exp(-.48*pow(abs(pos.y-99.7),2.));
      k*=1.-.24*exp(-.33*pow(abs(pos.y-67.4),2.));
      k*=1.-.31*exp(-.55*pow(abs(pos.y-34.),2.));
      if(acabado==2) k*=.11;
      if(acabado==3){
        float vidrio=pos.y+.32*pos.x;
        k=vec3(.012,.012,.024)+vec3(.095,.09,.14)*smoothstep(85.,97.,vidrio);
        k+=lila*(.055*smoothstep(91.,91.25,vidrio)+.072*smoothstep(82.,86.,vidrio)*(1.-smoothstep(86.,87.,vidrio)));
      }
      if(acabado==4) k=vec3(.009,.008,.018);
      if(acabado==5) k=mix(lila,vec3(1.),.42)*.9;
      k+=lila*(.71*borde+.16*banda)+vec3(1.)*espec*(acabado==1?.11:.19);
      if(acabado==4 && pos.y>108.){
        vec2 v=vec2(sign(pos.x)*ojo.x, ojo.y)*vec2(.69,.61);
        float anillo=smoothstep(.62,.83,length(v))*(1.-smoothstep(.88,1.,length(v)));
        vec2 h=v-vec2(-.32,.32);
        k=vec3(.012,.012,.021)+lila*(.28*anillo+.24*exp(-3.*length(h)));
        k+=vec3(.98,.97,1.)*exp(-39.*dot(h,h));
      }
      if(acabado==5) k=lila*(.4+.65*smoothstep(2.25,2.97,length(pos.yz-vec2(110.2,-3.7))));
      k*=oclusion;
      vec3 alto=max(k-.78,vec3(0.));
      k=min(k,vec3(.78))+.22*(1.-exp(-alto/.22));
      if(espejo<0.){
        float a=.31*pow(1.-clamp(pos.y/26.,0.,1.),2.2);
        color=vec4(k*a,a);
      }else color=vec4(k,1.);
    }`);
  const quad=`out vec2 uv;
    void main(){
      uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
      gl_Position=vec4(uv*2.-1.,0.,1.);
    }`;
  const halo=`
    uniform float halo;
    uniform vec4 suelo;
    uniform vec2 foco;
    vec4 brillo(vec2 p){
      float radio=length((gl_FragCoord.xy-foco)/suelo.z);
      float c=pow(1.-clamp(radio/108.,0.,1.),2.2);
      float d=length(p/vec2(40.,max(5.,suelo.w*42.)));
      float sombra=1.-exp(-d*d*3.);
      float intensidad=(.18*c+.145*exp(-d*d*.42))*sombra*halo;
      return vec4(vec3(.66,.57,1.)*intensidad,intensidad);
    }`;
  const pideAlumbra=programa(quad,halo+`
    out vec4 color;
    void main(){color=brillo((gl_FragCoord.xy-suelo.xy)/suelo.z);}`);
  const pideCompone=programa(quad,halo+`
    in vec2 uv;
    uniform sampler2D A,B;
    uniform float m,modo,opaco;
    out vec4 color;
    void main(){
      vec4 a=texture(A,uv), b=texture(B,uv);
      vec2 p=(gl_FragCoord.xy-suelo.xy)/suelo.z;
      float f=m;
      if(modo==1.) f=1.-smoothstep(-15.,15.,p.y-m);
      vec4 k=mix(a,b,f);
      if(modo==1.){
        float luz=exp(-.055*(p.y-m)*(p.y-m));
        k.rgb+=vec3(.45,.39,.73)*luz*k.a;
      }
      if(halo>0.)k+=(1.-k.a)*brillo(p);
      color=vec4(k.rgb,mix(k.a,1.,opaco));
    }`);
  const [sala,figura,estudio,alumbra,compone]=await Promise.all([pideSala,pideFigura,pideEstudio,pideAlumbra,pideCompone]);
  await descanso();
  function bytes(a){
    if(Uint8Array.fromBase64)return Uint8Array.fromBase64(a);
    const texto=atob(a), resultado=new Uint8Array(texto.length);
    for(let i=0;i<texto.length;i++)resultado[i]=texto.charCodeAt(i);
    return resultado;
  }
  const datos=new DataView(bytes(real.v).buffer), inds=new Uint16Array(bytes(real.t).buffer);
  const vertices=new Float32Array(datos.byteLength/12*7);
  for(let i=0,j=0;i<datos.byteLength;i+=12,j+=7){
    vertices[j]=datos.getInt16(i,true)/real.escala;
    vertices[j+1]=datos.getUint16(i+2,true)/real.escala;
    vertices[j+2]=datos.getInt16(i+4,true)/real.escala;
    for(let k=0;k<3;k++) vertices[j+3+k]=datos.getInt16(i+6+2*k,true)/32767;
  }
  for(const [nombre,mat,ini,n] of real.grupos) {
    const clase=nombre.startsWith('Wheel')?2:({milky_white:1,transparent:3,face_tex:4,ear_tex:5}[mat]||0);
    for(let i=ini;i<ini+n;i++) vertices[inds[i]*7+6]=clase;
  }
  const REFLEJA=26, BASE=27, bajos=[];
  for(let i=0;i<inds.length;i+=3){
    const v=inds.subarray(i,i+3);
    if(Math.min(vertices[v[0]*7+1],vertices[v[1]*7+1],vertices[v[2]*7+1])<REFLEJA)bajos.push(...v);
  }
  const bv=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,bv);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  const [vao,vaoReflejo]=[inds,new Uint16Array(bajos)].map(lista=>{
    const va=gl.createVertexArray();
    gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,bv);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,lista,gl.STATIC_DRAW);
    for(let i=0;i<3;i++){
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===2?1:3,gl.FLOAT,false,28,i*12);
    }
    return va;
  });
  const COPIAS=Symbol.for('abel.copias'), copias=gl[COPIAS]??=[], tex=[1,2].map(i=>copias[i]??=gl.createTexture());
  canvas.addEventListener('webglcontextlost',()=>{delete gl[COPIAS]},{once:true});
  let w=0,h=0;
  function tamano(){
    const dpr=densidad(), W=Math.floor(canvas.clientWidth*dpr),H=Math.floor(canvas.clientHeight*dpr);
    if(!W||!H)return false;
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    gl.viewport(0,0,W,H);
    tex.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});
    w=W;h=H;
    if(tex.some(t=>t.ancho!==w||t.alto!==h)){
      tex.forEach((t,i)=>{
        gl.activeTexture(gl.TEXTURE0+i);
        gl.bindTexture(gl.TEXTURE_2D,t);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        t.ancho=w;t.alto=h;
      });
    }
    return true;
  }
  function guarda(i,y0=0,y1=h){
    gl.activeTexture(gl.TEXTURE0+i);
    gl.bindTexture(gl.TEXTURE_2D,tex[i]);
    if(y1>y0)gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,y0,0,y0,w,y1-y0);
  }
  function pinta({t=0,camara:externa,transparente:fondo=transparente,...ajustes}={}){
    if(!tamano())return;
    t=Math.max(0,Math.min(1,t));
    const base=externa?{az:.7,el:.6,zoom:1,mira:[0,0,0],luz:[0,150,0],alcance:R*1.5,
      separa:0,brillo:1,base:.16,grosor:1,solido:null}:camara(t);
    const o={...base,...externa,...ajustes};
    const escala=Math.min(w,h*1.6)*o.zoom/(2*R);
    const az=o.az-ang, ce=Math.cos(o.el),se=Math.sin(o.el);
    const localiza=([x,y,z])=>[c*(x+244)+s*(z+177),y-15,-s*(x+244)+c*(z+177)];
    const mira=localiza(o.mira), ca=Math.cos(az),sa=Math.sin(az);
    const px=w/2-escala*(ca*mira[0]+sa*mira[2]);
    const py=h/2-escala*(ce*mira[1]-se*(ca*mira[2]-sa*mira[0]));
    let modo=0,m=0;
    const banda=fondo&&t>.3&&t<.6, corte=mezcla(-44,150,(t-.3)/.3);
    const fila=y=>Math.max(0,Math.min(h,Math.round(py+y*escala))), y0=banda?fila(corte-16):0, y1=banda?fila(corte+16):h;
    function filas(a,b){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,a,w,b-a)}
    function luces(p){
      const u=k=>gl.getUniformLocation(p,k);
      gl.uniform1f(u('halo'),1-paso(.56,.743,t));
      gl.uniform4f(u('suelo'),px,py,escala,se);
      gl.uniform2f(u('foco'),px-escala*7,py+escala*89);
    }
    function alumbraDebajo(){
      gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE_MINUS_DST_ALPHA,gl.ONE);
      gl.useProgram(alumbra);gl.bindVertexArray(null);luces(alumbra);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    if(t<.6){
      if(banda)filas(y0,h);
      gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
      gl.useProgram(estudio);gl.bindVertexArray(vao);
      const u=k=>gl.getUniformLocation(estudio,k);
      gl.uniform4f(u('q'),ca,sa,ce,se);
      gl.uniform2f(u('esc'),2*escala/w,2*escala/h);
      gl.uniform3fv(u('mira'),mira);
      gl.uniform3fv(u('luz'),localiza(o.luz));
      gl.uniform1f(u('alcance'),o.alcance);
      gl.uniform1f(u('brillo'),o.brillo);
      if(py+escala*se*BASE>0){
        gl.uniform1f(u('espejo'),-1);gl.bindVertexArray(vaoReflejo);
        gl.drawElements(gl.TRIANGLES,bajos.length,gl.UNSIGNED_SHORT,0);
      }
      gl.uniform1f(u('espejo'),1);gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES,inds.length,gl.UNSIGNED_SHORT,0);
      if(banda||!fondo)guarda(0,y0,y1);
    }
    const labVisible=paso(.642,.699,t);
    o.sesgo=mezcla(.03,1,paso(.67,.92,t));
    if(t>.3 && labVisible<1){
      if(banda)filas(0,y1);
      figura.pinta(o);
      if(t<.6){
        guarda(1,y0,y1);modo=1;
        m=corte;
      }else if(labVisible>0||!fondo)guarda(0);
    }
    if(fondo&&!modo&&!labVisible){alumbraDebajo();return}
    if(labVisible>0){
      sala.pinta(o);
      if(labVisible===1&&fondo)return;
      guarda(1); m=labVisible;
    }
    if(banda){
      filas(0,y0);alumbraDebajo();
      filas(y1,h);alumbraDebajo();
      filas(y0,y1);
    }
    gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
    gl.useProgram(compone);gl.bindVertexArray(null);
    const u=k=>gl.getUniformLocation(compone,k);
    gl.uniform1i(u('A'),0);gl.uniform1i(u('B'),1);
    gl.uniform1f(u('m'),m);gl.uniform1f(u('modo'),modo);
    gl.uniform1f(u('opaco'),fondo?0:1);
    luces(compone);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.disable(gl.SCISSOR_TEST);
  }
  return pinta;
  }
async function Laboratorio(canvas, D, radio) {
  const g=gl;
  const n = D.v.length / 3, piso = new Float32Array(n), V = new Float32Array(D.v);
  for (const q of D.grupos) if (q.piso) { for (let i = q.t[0]; i < q.t[1]; i++) piso[D.t[i]] = 1; for (let i = q.e[0]; i < q.e[1]; i++) piso[D.e[i]] = 1; }
  let R = 0; for (let i = 0; i < n; i++) R = Math.max(R, Math.hypot(V[i * 3], V[i * 3 + 2]));
  if (radio) R=radio;
  const comun = `#version 300 es
precision highp float;uniform vec4 q;uniform vec3 mira;uniform vec2 esc;uniform float R,separa,sesgo;
vec4 cam(vec3 p){p-=mira;vec3 a=vec3(p.x*q.x+p.z*q.y,p.y,-p.x*q.y+p.z*q.x);vec3 v=vec3(a.x,a.y*q.z-a.z*q.w,a.y*q.w+a.z*q.z)/R;return vec4(v.xy*esc,-v.z*.3,1.);}
float cae(vec3 p,vec3 luz,float al){return pow(1.-clamp(distance(p,luz)/al,0.,1.),2.2);}\n`;
  const [cara, lin] = await Promise.all([compilar(comun + `in vec3 p;in vec3 nn;in float s;out vec3 w,m;void main(){w=p+vec3(0,s*separa,0);m=nn;gl_Position=cam(w);gl_Position.z+=.0009*sesgo;}`,
    comun + `in vec3 w,m;uniform vec3 luz;uniform float al,brillo;out vec4 o;void main(){vec3 N=normalize(m);vec3 L=normalize(luz-w);float c=cae(w,luz,al);float d=abs(dot(N,L));vec3 k=vec3(.012,.012,.018)+vec3(.42,.38,.62)*c*(.10+.32*d)*brillo;o=vec4(k,1.);}`),
  compilar(comun + `in vec2 e;in vec3 a,b;in float s;uniform vec2 px;uniform float g;out vec3 w;out float x;void main(){vec3 u=vec3(0,s*separa,0);vec4 A=cam(a+u),B=cam(b+u);vec2 d=(B.xy-A.xy)/px;float l=length(d);vec2 t=l>0.?d/l:vec2(1,0);vec2 nn=vec2(-t.y,t.x);vec4 P=mix(A,B,e.x);P.xy+=(nn*e.y*(g*.5+.6)+t*(e.x-.5)*g)*px;P.z-=.0004*sesgo;gl_Position=P;w=mix(a,b,e.x)+u;x=e.y*(g*.5+.6);}`,
    comun + `in vec3 w;in float x;uniform vec3 luz;uniform float al,brillo,g,base;out vec4 o;void main(){float c=cae(w,luz,al);vec3 k=mix(vec3(.62,.60,.78),mix(vec3(.784,.729,1.),vec3(1.),smoothstep(.45,1.,c)),smoothstep(0.,.35,c));float al2=clamp(base+c*1.5*brillo,0.,1.)*clamp(g*.5+.6-abs(x),0.,1.);o=vec4(k*al2,al2);}`)]);
  const T = D.t.length, P = new Float32Array(T * 3), N = new Float32Array(T * 3), Q = new Float32Array(T);
  for (let i = 0; i < T; i += 3) { if(i%12000===0)await descanso(); const [a, b, c] = [0, 1, 2].map(j => D.t[i + j] * 3); const u = [0, 1, 2].map(k => V[b + k] - V[a + k]), v = [0, 1, 2].map(k => V[c + k] - V[a + k]); const m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; [a, b, c].forEach((q, j) => { for (let k = 0; k < 3; k++) { P[(i + j) * 3 + k] = V[q + k]; N[(i + j) * 3 + k] = m[k]; } Q[i + j] = piso[q / 3]; }); }
  const E = D.e.length / 2, LA = new Float32Array(E * 7); for (let i = 0; i < E; i++) { const a = D.e[i * 2], b = D.e[i * 2 + 1]; for (let k = 0; k < 3; k++) { LA[i * 7 + k] = V[a * 3 + k]; LA[i * 7 + 3 + k] = V[b * 3 + k]; } LA[i * 7 + 6] = piso[a]; }
  const buf = d => { const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, d, g.STATIC_DRAW); return b; };
  const at = (p, nom, tam, paso = 0, ini = 0, div = 0) => { const l = g.getAttribLocation(p, nom); if (l < 0) return; g.enableVertexAttribArray(l); g.vertexAttribPointer(l, tam, g.FLOAT, false, paso, ini); g.vertexAttribDivisor(l, div); };
  const vc = g.createVertexArray(); g.bindVertexArray(vc); buf(P); at(cara, 'p', 3); buf(N); at(cara, 'nn', 3); buf(Q); at(cara, 's', 1);
  const vl = g.createVertexArray(); g.bindVertexArray(vl); buf(new Float32Array([0, -1, 1, -1, 0, 1, 1, 1])); at(lin, 'e', 2); const lb = buf(LA);
  const lineas = d => { g.bindBuffer(g.ARRAY_BUFFER, lb); at(lin, 'a', 3, 28, d * 28, 1); at(lin, 'b', 3, 28, d * 28 + 12, 1); at(lin, 's', 1, 28, d * 28 + 24, 1); };
  const u = (p, k) => g.getUniformLocation(p, k);
  let ult = {};
  return { datos: D, radio: R, pinta(o = {}) {
    o = ult = { az: .7, el: .6, zoom: 1, mira: [0, 0, 0], luz: [0, 150, 0], alcance: R * 1.5, separa: 0, caras: true, brillo: 1, grosor: 1, base: .16, solo: null, solido: null, ...ult, ...o };
    const dpr = densidad(), w = Math.floor(canvas.clientWidth * dpr), h = Math.floor(canvas.clientHeight * dpr); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL);
    const f = Math.min(w, h * 1.6), com = p => { g.useProgram(p); g.uniform4f(u(p, 'q'), Math.cos(o.az), Math.sin(o.az), Math.cos(o.el), Math.sin(o.el)); g.uniform3fv(u(p, 'mira'), o.mira); g.uniform2f(u(p, 'esc'), f / w * o.zoom, f / h * o.zoom); g.uniform1f(u(p, 'R'), R); g.uniform1f(u(p, 'sesgo'), o.sesgo); g.uniform1f(u(p, 'separa'), o.separa); g.uniform3fv(u(p, 'luz'), o.luz); g.uniform1f(u(p, 'al'), o.alcance); g.uniform1f(u(p, 'brillo'), o.brillo); };
    const gr = D.grupos.filter(q => !o.solo || o.solo(q));
    if (o.caras) { g.disable(g.BLEND); com(cara); g.bindVertexArray(vc); for (const q of gr) if (!o.solido || o.solido(q)) g.drawArrays(g.TRIANGLES, q.t[0], q.t[1] - q.t[0]); }
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.depthMask(false); com(lin); g.bindVertexArray(vl); g.uniform2f(u(lin, 'px'), 2 / w, 2 / h); g.uniform1f(u(lin, 'g'), o.grosor * dpr); g.uniform1f(u(lin, 'base'), o.base);
    for (const q of gr) { lineas(q.e[0] / 2); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, (q.e[1] - q.e[0]) / 2); } g.depthMask(true); } };
}
}
