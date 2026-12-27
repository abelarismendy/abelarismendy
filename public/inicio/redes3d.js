const Redes3D = (() => {
function Redes3D(canvas,{datos,transparente=true,gl:externo=null}){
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
  const vBase=datos.v;
  let R=0;
  for(let i=0;i<vBase.length;i+=3)R=Math.max(R,Math.hypot(vBase[i],vBase[i+2]));
  const g=gl;
  const mezcla=(a,b,t)=>a+(b-a)*t;
  function paso(a,b,t){
    const k=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return k*k*(3-2*k);
  }
  function camara(t){
    const retrato=paso(1.15,.48,canvas.clientWidth/canvas.clientHeight);
    const abre=paso(0,.38,t),sube=paso(.75,1,t);
    const ancho=Math.min(1.6,canvas.clientWidth/canvas.clientHeight);
    const zoom=mezcla(1.62,Math.min(.98,1.56/ancho),abre);
    return {
      az:mezcla(4.16-.26*abre,3.71-.50*abre,retrato),
      el:mezcla(.406+.069*abre+.125*sube,.72+.24*abre+.19*sube,retrato),
      mira:[mezcla(-52,-10,abre),mezcla(68,10,abre),mezcla(-237+83*retrato,0,abre)],
      zoom:mezcla(zoom,3.24-1.43*abre,retrato),
      luz:[-40,170+125*paso(.35,.72,t),-150],alcance:805,separa:0,
      brillo:1.13,base:.25,grosor:.88-.23*retrato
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
  const pideGemelo=Lab3D(canvas,datos);
  const cam=`
    uniform vec4 q;
    uniform vec3 mira;
    uniform vec2 esc;
    uniform float R;
    vec4 cam(vec3 p){
      p-=mira;
      vec3 a=vec3(p.x*q.x+p.z*q.y,p.y,-p.x*q.y+p.z*q.x);
      vec3 v=vec3(a.x,a.y*q.z-a.z*q.w,a.y*q.w+a.z*q.z)/R;
      return vec4(v.xy*esc,-v.z*.3,1.);
    }`;
  const proyector=`
    uniform vec3 luz;
    vec4 proy(vec3 p){
      vec2 offset=(p.xz-luz.xz)*(.00094*p.y);
      return vec4((p.xz+offset)/vec2(406.,704.),1.-p.y/96.,1.);
    }`;
  const pideProfundidad=programa(proyector+`
    layout(location=0) in vec3 p;
    void main(){gl_Position=proy(p);}`,`void main(){}`);
  const pideDelante=programa(cam+`
    layout(location=0) in vec3 p;
    uniform bool espejo;
    invariant gl_Position;
    void main(){gl_Position=cam(espejo?vec3(p.x,10.-p.y,p.z):p);}`,`void main(){}`);
  const sinTarjeta=gl.getContextAttributes()?.antialias===false;
  const pideMaterial=programa(cam+`
    invariant gl_Position;
    layout(location=0) in vec3 p;
    layout(location=1) in vec3 centro;
    layout(location=2) in vec3 radio;
    uniform bool espejo;
    out vec3 pos,medio,r;
    void main(){
      pos=p;medio=centro;r=radio;
      gl_Position=cam(espejo?vec3(p.x,10.-p.y,p.z):p);
    }`,proyector+`
    in vec3 pos,medio,r;
    uniform int pieza;
    uniform vec4 q;
    uniform float alcance,brillo;
    uniform highp sampler2DShadow sombras;
    uniform sampler2D reflejo;
    uniform vec2 px;
    `+(sinTarjeta?'uniform int salto;':'const int salto=1;')+`
    out vec4 color;
    const vec3 lila=vec3(.77,.69,1.);
    float ruido(vec2 p){
      vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
      h+=dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
    }
    float sombra(vec3 p,float radio){
      vec3 t=proy(p).xyz*.5+.5;
      float s=0.;
      for(int i=0;i<12;i+=salto){
        float a=float(i)*2.4;
        vec2 o=vec2(cos(a),sin(a))*sqrt(float(i)+.5)*radio;
        s+=texture(sombras,vec3(t.xy+o/vec2(812.,1408.),t.z-.005));
      }
      return s/float(12/salto);
    }
    float junta(float x,float n){
      float e=max(.16,fwidth(x)*.65);
      return 1.-smoothstep(.04,.04+e,abs(fract(x/n+.5)-.5)*n);
    }
    void main(){
      vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
      vec3 v=vec3(-q.y*q.z,q.w,q.x*q.z);
      if(dot(n,v)<0.)n=-n;
      vec3 l=normalize(luz-pos);
      vec3 uv=abs(pos-medio)/max(r,vec3(.01));
      vec3 dir=reflect(-v,n);
      float nv=clamp(dot(n,v),0.,1.);
      float fres=pow(1.-nv,3.);
      float c=pow(1.-clamp(distance(luz,pos)/alcance,0.,1.),2.2)*brillo;
      float luzSuave=.25+.75*max(0.,dot(n,l));
      float espec=pow(max(0.,dot(dir,l)),17.);
      float vis=sombra(pos, pieza==5?2.9:1.05);
      float ao=.48+.52*smoothstep(4.,28.,pos.y);
      vec3 k=vec3(0.);
      vec3 tono=vec3(.93,.838,1.);
      vec3 delta=r-abs(pos-medio);
      float filo=min(max(delta.x,delta.y),min(max(delta.x,delta.z),max(delta.y,delta.z)));
      float borde=1.-smoothstep(.02,.8+length(fwidth(pos))*.3,filo);
      float intensidad=(.14+.13*abs(n.y)+c*(.55+1.38*vis)*luzSuave);
      if(pieza==0){
        float alto=smoothstep(64.8,66.8,pos.y);
        float capa=smoothstep(-250.,220.,pos.z*.8+pos.x);
        k=vec3(.098,.094,.145)*intensidad+lila*(.027+.07*c+.055*capa+alto*.19+borde*.055);
        k+=tono*(.14*espec*c+.075*fres);
        k+=lila*(.12+.29*c)*smoothstep(65.5,67.,pos.y)*step(.4,abs(n.y));
        k*=.84+.16*smoothstep(5.,65.,pos.y);
      }else if(pieza==1){
        float frontal=abs(n.x),tapa=abs(n.y);
        float linea=smoothstep(.72,.94,uv.z);
        float nivel=fract((pos.y+1.)/6.);
        float ranura=smoothstep(.69,.9,nivel);
        float huecos=step(.47,fract(pos.z*.55))*step(.52,fract(pos.y*.58));
        float panel=frontal*(1.-linea);
        k=vec3(.087,.094,.126)*(.54+intensidad)+lila*(.05*fres+.12*c*espec+.08*tapa);
        k*=1.-panel*(.42*ranura+.25*huecos);
        k+=lila*(.11+.22*c)*borde;
        k+=vec3(.22,.25,.33)*(.38+c)*step(150.,pos.y)*tapa;
        float led=length(vec2(abs(pos.z-medio.z)-r.z*.51,(nivel-.37)*6.));
        k+=mix(vec3(.57,1.2,1.21),lila,step(.5,ruido(floor(pos.yz/6.))))*panel*(1.-smoothstep(.34,1.45,led));
      }else if(pieza==2){
        float veta=pos.x*3.4+sin(pos.z*.061+pos.x*.22)*2.+sin(pos.z*.17)*.45;
        float grano=.925+.048*sin(veta)+.018*sin(veta*2.6)+.07*ruido(floor(pos.xz*vec2(2.,.1)));
        float tabla=smoothstep(57.,61.,pos.y);
        vec3 madera=vec3(.54,.353,.247)*grano;
        k=mix(vec3(.15,.15,.19),madera,tabla)*intensidad*tono;
        k+=tono*(espec*c*.24+.09*borde+.05*fres);
        k*=.85+.15*smoothstep(4.,34.,pos.y);
        k+=lila*.1*c*tabla;
      }else if(pieza==3||pieza==4){
        float cristal=step(81.,pos.y)*abs(n.x);
        float inclinada=(pos.y-medio.y)*.067+(pos.z-medio.z)*.025;
        float reflejada=.38*smoothstep(-.7,.6,inclinada)+.49*smoothstep(.23,.28,inclinada);
        k=vec3(.11,.116,.152)*(.57+intensidad);
        k=mix(k,vec3(.024,.025,.052)+lila*(.05+.23*reflejada+.1*c),cristal);
        k+=lila*(borde*.14+.11*fres+.23*espec*c);
      }else if(pieza==5){
        vec2 coord=gl_FragCoord.xy*px;
        vec3 rebote=vec3(0.);
        for(int i=0;i<13;i+=salto){
          float a=2.4*float(i);
          rebote+=texture(reflejo,coord+vec2(cos(a),sin(a))*sqrt(float(i))*px*1.7).rgb;
        }
        float juntas=max(junta(pos.x,61.),junta(pos.z,61.));
        float pulido=.95+.07*ruido(floor(pos.xz*2.))-.18*juntas;
        float contacto=mix(vis,sombra(pos,.6),.36);
        k=(vec3(.055,.052,.08)+lila*c*(.29+.17*espec))*pulido*(.31+.69*contacto);
        k+=rebote*(.28+.27*fres)/float(12/salto+1);
        k+=lila*(.028*borde);
        ao=1.;
      }else{
        vec3 tela=mix(vec3(.21,.235,.27),vec3(.31,.315,.405),smoothstep(33.,44.,pos.y));
        k=tela*intensidad*(.9+.14*ruido(floor(pos.xz*2.)))+lila*(.07*fres+.11*espec*c+.065*borde);
      }
      k*=ao;
      float reboteLila=pow(1.-clamp(length(pos.xz-luz.xz)/(alcance*.72),0.,1.),2.2);
      k+=lila*reboteLila*(.026+.11*max(0.,n.y)+.045*fres);
      color=vec4(.93*(1.-exp(-k*1.37)),1.);
    }`);
  const pantalla=`out vec2 uv;
    void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`;
  const pideBarrido=programa(pantalla,`
    in vec2 uv;
    uniform sampler2D sala,lineas;
    uniform float corte,vertical,opaco;
    out vec4 color;
    void main(){
      float eje=mix(uv.x,1.-uv.y,vertical);
      float d=eje-corte;
      vec4 a=texture(sala,uv),b=texture(lineas,uv);
      vec4 k=mix(b,a,smoothstep(-.048,.048,d));
      float halo=.18*exp(-650.*d*d)+.38*exp(-22000.*d*d);
      k.rgb+=(1.-k.rgb)*vec3(.76,.69,1.)*halo*max(a.a,b.a);
      color=vec4(k.rgb,mix(k.a,1.,opaco));
    }`);
  const pidePuntos=programa(cam+`
    layout(location=0) in vec3 p;
    uniform float corte,vertical,dpr,desvanece;
    out float a;
    void main(){
      gl_Position=cam(p);
      float eje=.5+.5*mix(gl_Position.x,-gl_Position.y,vertical);
      float d=corte-eje;
      a=smoothstep(-.02,.012,d)*(1.-smoothstep(.09,.38,d)*.63)*desvanece;
      gl_PointSize=(13.+10.*a)*dpr;
    }`,`
    in float a;
    out vec4 color;
    void main(){
      float d=length(gl_PointCoord-.5);
      vec3 lila=vec3(.76,.66,1.);
      float nucleo=1.-smoothstep(.052,.098,d);
      float f=a*mix(.54*exp(-24.*d*d),.91,nucleo);
      color=vec4(mix(lila,vec3(.98,.96,1.),nucleo)*f,f);
    }`);
  const [gemelo,profundidad,delante,material,barrido,puntos]=await Promise.all([pideGemelo,pideProfundidad,pideDelante,pideMaterial,pideBarrido,pidePuntos]);
  const V=new Float32Array(datos.v),T=new Uint16Array(datos.t);
  const padre=Int32Array.from({length:V.length/3},(_,i)=>i);
  function raiz(i){while(padre[i]!==i){padre[i]=padre[padre[i]];i=padre[i]}return i}
  for(let i=0;i<T.length;i+=3)padre[raiz(T[i])]=padre[raiz(T[i+1])]=raiz(T[i+2]);
  const cajas=new Map(), sensores=[],M=new Float32Array(V.length),H=new Float32Array(V.length);
  for(let i=0;i<padre.length;i++){
    const id=raiz(i);
    if(!cajas.has(id))cajas.set(id,[[Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]]);
    const [min,max]=cajas.get(id);
    for(let j=0;j<3;j++){min[j]=Math.min(min[j],V[3*i+j]);max[j]=Math.max(max[j],V[3*i+j])}
  }
  await descanso();
  const marcados=new Set();
  for(const grupo of datos.grupos)for(let i=grupo.t[0];i<grupo.t[1];i++){
    const id=raiz(T[i]),[min,max]=cajas.get(id);
    for(let j=0;j<3;j++){M[3*T[i]+j]=(min[j]+max[j])/2;H[3*T[i]+j]=(max[j]-min[j])/2}
    if(!marcados.has(id)&&(grupo.k==='equipo'||(grupo.k==='rack'&&max[1]-min[1]>145))){
      marcados.add(id);
      sensores.push(M[3*T[i]],max[1]+2,M[3*T[i]+2]);
    }
  }
  function malla(...datos){
    const vao=g.createVertexArray();g.bindVertexArray(vao);
    datos.forEach((d,i)=>{
      const tipo=d===T?g.ELEMENT_ARRAY_BUFFER:g.ARRAY_BUFFER;
      g.bindBuffer(tipo,g.createBuffer());g.bufferData(tipo,d,g.STATIC_DRAW);
      if(tipo===g.ARRAY_BUFFER){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,0,0)}
    });
    return vao;
  }
  await descanso();
  const mueble=malla(V,M,H,T), leds=malla(new Float32Array(sensores));
  function textura(i,prof=false){
    const t=prof?g.createTexture():copias[i]??=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);
    for(const p of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,p,g.CLAMP_TO_EDGE);
    for(const p of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,p,prof||i===0?g.LINEAR:g.NEAREST);
    return t;
  }
  const COPIAS=Symbol.for('abel.copias'), copias=g[COPIAS]??=[], texturas=[textura(0),textura(1),textura(2)];
  canvas.addEventListener('webglcontextlost',()=>{delete g[COPIAS]},{once:true});
  const sombra=textura(3,true),fb=g.createFramebuffer();
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);
  g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,1024,1536,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);
  g.bindFramebuffer(g.FRAMEBUFFER,fb);
  g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,sombra,0);
  g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);
  g.bindFramebuffer(g.FRAMEBUFFER,null);
  let w=0,h=0,luzAnterior=null;
  const u=(p,k)=>g.getUniformLocation(p,k);
  function copia(i,[x,y,a,b]=[0,0,w,h]){
    g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,texturas[i]);
    if(a>0&&b>0)g.copyTexSubImage2D(g.TEXTURE_2D,0,x,y,x,y,a,b);
  }
  function pinta({t=0,camara:externa,transparente:alpha=transparente,...ajustes}={}){
    t=Math.max(0,Math.min(1,t));
    const o={az:.7,el:.6,zoom:1,mira:[0,0,0],luz:[0,150,0],alcance:R*1.5,
      separa:0,caras:true,brillo:1,base:.16,grosor:1,solo:null,solido:null,...(externa||camara(t)),...ajustes};
    const dpr=densidad(),W=Math.floor(canvas.clientWidth*dpr),L=Math.floor(canvas.clientHeight*dpr);
    if(!W||!L)return;
    if(canvas.width!==W||canvas.height!==L){canvas.width=W;canvas.height=L}
    g.viewport(0,0,W,L);
    [...texturas,sombra].forEach((tex,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,tex)});
    w=W;h=L;
    if(texturas.some(tex=>tex.ancho!==w||tex.alto!==h)){
      texturas.forEach((tex,i)=>{
        g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,tex);
        g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
        tex.ancho=w;tex.alto=h;
      });
    }
    const f=Math.min(w,h*1.6)*o.zoom;
    function uniforme(p){
      g.useProgram(p);
      g.uniform4f(u(p,'q'),Math.cos(o.az),Math.sin(o.az),Math.cos(o.el),Math.sin(o.el));
      g.uniform3fv(u(p,'mira'),o.mira);g.uniform2f(u(p,'esc'),f/w,f/h);g.uniform1f(u(p,'R'),R);
    }
    const vertical=paso(1.05,.68,w/h),corte=mezcla(-.075,1.075,(t-.35)/.4), franja=alpha&&t>.35&&t<.75, ALCANCE=.1;
    function zona(a,b,borde=0){
      const lim=v=>Math.max(0,Math.min(1,v)), x=vertical<1?[lim((a-vertical)/(1-vertical)),lim(b/(1-vertical))]:[0,1];
      const y=vertical>0?[lim(1-b/vertical),lim(1-(a-1+vertical)/vertical)]:[0,1];
      const [x0,x1]=[Math.floor(x[0]*w)-borde,Math.ceil(x[1]*w)+borde].map(v=>Math.max(0,Math.min(w,v))),[y0,y1]=[Math.floor(y[0]*h)-borde,Math.ceil(y[1]*h)+borde].map(v=>Math.max(0,Math.min(h,v)));
      return [x0,y0,x1-x0,y1-y0];
    }
    function recorta(z){g.enable(g.SCISSOR_TEST);g.scissor(...z)}
    const ladoCuarto=zona(corte-ALCANCE,1), ladoLineas=zona(0,corte+ALCANCE);
    const x0=Math.max(ladoCuarto[0],ladoLineas[0]),y0=Math.max(ladoCuarto[1],ladoLineas[1]);
    const cruce=[x0,y0,Math.min(ladoCuarto[0]+ladoCuarto[2],ladoLineas[0]+ladoLineas[2])-x0,Math.min(ladoCuarto[1]+ladoCuarto[3],ladoLineas[1]+ladoLineas[3])-y0];
    if(t<.75){
      const grupos=datos.grupos.filter(q=>(!o.solo||o.solo(q))&&(!o.solido||o.solido(q)));
      function objetos(piso){
        for(const q of grupos){
          if((q.k==='piso')!==piso)continue;
          if(!sinColor)g.uniform1i(u(material,'pieza'),['muro','rack','mesa','equipo','pantalla','piso','silla'].indexOf(q.k));
          g.drawElements(g.TRIANGLES,q.t[1]-q.t[0],g.UNSIGNED_SHORT,q.t[0]*2);
        }
      }
      let sinColor=true;
      function pinta1(espejo){
        sinColor=true;g.colorMask(false,false,false,false);uniforme(delante);g.uniform1i(u(delante,'espejo'),espejo);objetos(false);if(!espejo)objetos(true);
        sinColor=false;g.colorMask(true,true,true,true);g.useProgram(material);g.uniform1i(u(material,'espejo'),espejo);objetos(false);if(!espejo)objetos(true);
      }
      g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.bindVertexArray(mueble);
      const clave=o.solo||o.solido?null:o.luz[0]+','+o.luz[2];
      if(!clave||clave!==luzAnterior){
        g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,1024,1536);g.clear(g.DEPTH_BUFFER_BIT);
        g.useProgram(profundidad);g.uniform3fv(u(profundidad,'luz'),o.luz);objetos(false);
        luzAnterior=clave;
      }
      g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,w,h);
      uniforme(material);g.uniform3fv(u(material,'luz'),o.luz);
      g.uniform1f(u(material,'alcance'),o.alcance);g.uniform1f(u(material,'brillo'),o.brillo);
      g.uniform1i(u(material,'reflejo'),0);g.uniform1i(u(material,'sombras'),3);
      g.uniform2f(u(material,'px'),1/w,1/h);if(sinTarjeta)g.uniform1i(u(material,'salto'),window.ESCENAS_NITIDO>0&&window.ESCENAS_NITIDO<1?3:1);
      const reflejo=franja?zona(corte-ALCANCE,1,8):[0,0,w,h];
      if(franja)recorta(reflejo);
      g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
      pinta1(1);copia(0,reflejo);
      if(franja)recorta(ladoCuarto);
      g.clearColor(0,0,0,alpha?0:1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
      pinta1(0);
      if(t<=.35)return;
      copia(1,franja?cruce:undefined);
    }
    if(franja)recorta(ladoLineas);
    gemelo.pinta(o);
    if(t<.75||!alpha){
      copia(2,franja?cruce:undefined);
      if(franja)recorta(cruce);
      g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.bindVertexArray(null);g.useProgram(barrido);
      g.uniform1i(u(barrido,'sala'),1);g.uniform1i(u(barrido,'lineas'),2);
      g.uniform1f(u(barrido,'corte'),corte);g.uniform1f(u(barrido,'vertical'),vertical);
      g.uniform1f(u(barrido,'opaco'),alpha?0:1);g.drawArrays(g.TRIANGLES,0,3);
      g.disable(g.SCISSOR_TEST);
    }
    if(t<.82&&!o.solo){
      g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.DEPTH_TEST);
      uniforme(puntos);g.bindVertexArray(leds);
      g.uniform1f(u(puntos,'vertical'),vertical);g.uniform1f(u(puntos,'corte'),corte);
      g.uniform1f(u(puntos,'dpr'),dpr);g.uniform1f(u(puntos,'desvanece'),1-paso(.75,.82,t));
      g.drawArrays(g.POINTS,0,sensores.length/3);
    }
  }
  return pinta;
  }
async function Lab3D(canvas, D) {
  const g=gl;
  const n = D.v.length / 3, piso = new Float32Array(n), V = new Float32Array(D.v);
  for (const q of D.grupos) if (q.piso) { for (let i = q.t[0]; i < q.t[1]; i++) piso[D.t[i]] = 1; for (let i = q.e[0]; i < q.e[1]; i++) piso[D.e[i]] = 1; }
  let R = 0; for (let i = 0; i < n; i++) R = Math.max(R, Math.hypot(V[i * 3], V[i * 3 + 2]));
  const comun = `#version 300 es
precision highp float;uniform vec4 q;uniform vec3 mira;uniform vec2 esc;uniform float R,separa;
vec4 cam(vec3 p){p-=mira;vec3 a=vec3(p.x*q.x+p.z*q.y,p.y,-p.x*q.y+p.z*q.x);vec3 v=vec3(a.x,a.y*q.z-a.z*q.w,a.y*q.w+a.z*q.z)/R;return vec4(v.xy*esc,-v.z*.3,1.);}
float cae(vec3 p,vec3 luz,float al){return pow(1.-clamp(distance(p,luz)/al,0.,1.),2.2);}\n`;
  const [cara, lin] = await Promise.all([compilar(comun + `in vec3 p;in vec3 nn;in float s;out vec3 w,m;void main(){w=p+vec3(0,s*separa,0);m=nn;gl_Position=cam(w);gl_Position.z+=.0009;}`,
    comun + `in vec3 w,m;uniform vec3 luz;uniform float al,brillo;out vec4 o;void main(){vec3 N=normalize(m);vec3 L=normalize(luz-w);float c=cae(w,luz,al);float d=abs(dot(N,L));vec3 k=vec3(.012,.012,.018)+vec3(.42,.38,.62)*c*(.10+.32*d)*brillo;o=vec4(k,1.);}`),
  compilar(comun + `in vec2 e;in vec3 a,b;in float s;uniform vec2 px;uniform float g;out vec3 w;out float x;void main(){vec3 u=vec3(0,s*separa,0);vec4 A=cam(a+u),B=cam(b+u);vec2 d=(B.xy-A.xy)/px;float l=length(d);vec2 t=l>0.?d/l:vec2(1,0);vec2 nn=vec2(-t.y,t.x);vec4 P=mix(A,B,e.x);P.xy+=(nn*e.y*(g*.5+.6)+t*(e.x-.5)*g)*px;P.z-=.0004;gl_Position=P;w=mix(a,b,e.x)+u;x=e.y*(g*.5+.6);}`,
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
    const f = Math.min(w, h * 1.6), com = p => { g.useProgram(p); g.uniform4f(u(p, 'q'), Math.cos(o.az), Math.sin(o.az), Math.cos(o.el), Math.sin(o.el)); g.uniform3fv(u(p, 'mira'), o.mira); g.uniform2f(u(p, 'esc'), f / w * o.zoom, f / h * o.zoom); g.uniform1f(u(p, 'R'), R); g.uniform1f(u(p, 'separa'), o.separa); g.uniform3fv(u(p, 'luz'), o.luz); g.uniform1f(u(p, 'al'), o.alcance); g.uniform1f(u(p, 'brillo'), o.brillo); };
    const gr = D.grupos.filter(q => !o.solo || o.solo(q));
    if (o.caras) { g.disable(g.BLEND); com(cara); g.bindVertexArray(vc); for (const q of gr) if (!o.solido || o.solido(q)) g.drawArrays(g.TRIANGLES, q.t[0], q.t[1] - q.t[0]); }
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.depthMask(false); com(lin); g.bindVertexArray(vl); g.uniform2f(u(lin, 'px'), 2 / w, 2 / h); g.uniform1f(u(lin, 'g'), o.grosor * dpr); g.uniform1f(u(lin, 'base'), o.base);
    for (const q of gr) { lineas(q.e[0] / 2); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, (q.e[1] - q.e[0]) / 2); } g.depthMask(true); } };
}
}
return Redes3D;
})();
