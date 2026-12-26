function Simbolo3D(canvas,{gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true}),canaima=null}={}){
  const mix=(a,b,k)=>a+(b-a)*k,sat=x=>Math.max(0,Math.min(1,x));
  const paso=(a,b,t)=>{const x=sat((t-a)/(b-a));return x*x*x*(x*(x*6-15)+10)};
  const {sin,cos,PI,hypot}=Math;
  const U=87,APERTURA=2.11;
  let prog,loc,tex,capturada='',ultimo='',calidad=1,lentos=0;
  const por=(M,v)=>M.map(f=>f[0]*v[0]+f[1]*v[1]+f[2]*v[2]);
  const mm=(A,B)=>A.map((_,i)=>[0,1,2].map(j=>A[i][0]*B[0][j]+A[i][1]*B[1][j]+A[i][2]*B[2][j]));
  const tr=M=>M.map((_,i)=>M.map(f=>f[i]));
  const vista=(a,b)=>{const c=cos(a),s=sin(a),C=cos(b),D=sin(b);return [[c,0,s],[D*s,C,-D*c],[-C*s,D,C*c]]};
  const DE_FRENTE=[[0,-1,0],[0,0,1],[-1,0,0]];
  function deLaCanaima(c){
    const cx=cos(c.az),sx=sin(c.az),cy=cos(c.el),sy=sin(c.el);
    return [[cx,-sx,0],[sx*sy,cx*sy,-cy],[sx*cy,cx*cy,sy]];
  }
  function giroParcial(R,k){
    const w=Math.sqrt(Math.max(0,1+R[0][0]+R[1][1]+R[2][2]))/2;let q;
    if(w>.05)q=[(R[2][1]-R[1][2])/4/w,(R[0][2]-R[2][0])/4/w,(R[1][0]-R[0][1])/4/w,w];
    else{
      const x=Math.sqrt(Math.max(0,1+R[0][0]-R[1][1]-R[2][2]))/2,y=Math.sqrt(Math.max(0,1-R[0][0]+R[1][1]-R[2][2]))/2,z=Math.sqrt(Math.max(0,1-R[0][0]-R[1][1]+R[2][2]))/2;
      if(x>=y&&x>=z)q=[x,(R[0][1]+R[1][0])/4/x,(R[0][2]+R[2][0])/4/x,(R[2][1]-R[1][2])/4/x];
      else if(y>=z)q=[(R[0][1]+R[1][0])/4/y,y,(R[1][2]+R[2][1])/4/y,(R[0][2]-R[2][0])/4/y];
      else q=[(R[0][2]+R[2][0])/4/z,(R[1][2]+R[2][1])/4/z,z,(R[1][0]-R[0][1])/4/z];
    }
    const n=hypot(...q);q=q.map(v=>v/n);
    const a=Math.acos(Math.max(-1,Math.min(1,q[3]))),s=sin(a)||1,e=sin(a*k)/s;
    const [i,j,l]=q.map(v=>v*e),o=cos(a*k);
    return [[1-2*(j*j+l*l),2*(i*j-l*o),2*(i*l+j*o)],[2*(i*j+l*o),1-2*(i*i+l*l),2*(j*l-i*o)],[2*(i*l-j*o),2*(j*l+i*o),1-2*(i*i+j*j)]];
  }
  function lugar(w,h){
    const u=w<h?Math.min(w*.56/4,h*.40/6):Math.min(w/15,h/9.375);
    return {u,x:w<h?w*.5:w*.7306,y:w<h?h*.69:h*.5};
  }
  function hueco(){const l=lugar(canvas.clientWidth,canvas.clientHeight);return {x:l.x-2*l.u,y:l.y-3*l.u,ancho:4*l.u,alto:6*l.u}}
  function pose({t=0,entrada=1,modo='abre',puntero={x:0,y:0}},w,h){
    const l=lugar(w,h),cierra=modo==='cierra',T=cierra?0:t;
    const en=cierra?paso(0,.62,t):paso(0,1,entrada);
    const sep=paso(.06,.38,T),g=paso(.30,.80,T),f=paso(.36,.74,T);
    const fino=paso(.34,.61,T),dobla=paso(.36,.62,T),placas=paso(.57,.74,T),plano=paso(.50,.74,T),abre=paso(.52,.79,T);
    const grosor=mix(.5*U,13,fino),anchoBase=mix(.42*U,250,f);
    const yaw=(mix(cierra?-.5:-.42,-.09,en)-.55*sep+.07*puntero.x)*(1-g),pit=(mix(.14,.035,en)+.16*sep+.05*puntero.y)*(1-g);
    const c=canaima?canaima.camara(0):{az:2.51,el:.343,mira:[2/3,.5],zoom:w*.589/621};
    const F=deLaCanaima(c),G=giroParcial(mm(F,tr(DE_FRENTE)),g),cam=vista(yaw,pit);
    const M=mm(mm(cam,G),DE_FRENTE),M2=mm(cam,DE_FRENTE);
    const Z=mix(l.u/U,c.zoom,g),z2=l.u/U;
    const entre=(1-en)*1.5*U,lejos=mix(entre,1.25*U,sep);
    const centro=[0,1.5*U,2.5*U];
    const donde=(B,d,esc)=>{const v=por(B,[d-centro[0],-centro[1],-centro[2]]);return [l.x+v[0]*esc,l.y+v[1]*esc]};
    const a=donde(M,-lejos*(1-g),Z),b=donde(M2,lejos,z2);
    const fin=[w*c.mira[0]+c.zoom*sin(c.az)*150,h*c.mira[1]+c.zoom*146];
    const cae=paso(.30,.56,T);
    const ang=mix(PI/2,PI-APERTURA,abre);
    return {
      M,M2,Z,Z2:z2,o:[mix(a[0],fin[0],g),mix(a[1],fin[1],g)],o2:[b[0],b[1]+cae*1.5*l.u],
      luz:cierra?paso(0,.5,t):paso(0,.8,entrada),dos:cierra?0:1-paso(.30,.50,T),
      base:[mix(2*U,164,f),-15*placas,mix(1.5*U,173.5,f),mix(grosor,15,placas)],
      tapa:[mix(2*U,171,f),11*placas,mix(1.5*U,171,f),mix(grosor,11,placas)],
      ancho:[anchoBase,anchoBase-2*placas,anchoBase-33*plano-4*placas],largo:(1-plano)*grosor,
      radios:[mix(6.5,39,plano),mix(6.5,35,plano),mix(6.5,3.2,placas)],
      canto:[mix(grosor,4.5,placas),mix(grosor,4,placas)],
      dir:[cos(ang),sin(ang)],arco:[mix(U,7,dobla),mix(grosor,4,placas)-paso(.73,.77,T)*9,-15*placas],
      barra:cierra?.9*(1-paso(0,.9,t)):mix(.9,0,paso(0,1,entrada)),
      revela:mix(-.35,1.35,sat((T-.76)/.22)),halo:paso(.70,.96,T)
    };
  }
  const VERT=`#version 300 es
  void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
  const FRAG=`#version 300 es
  precision highp float;out vec4 color;
  uniform mat3 M,M2;uniform vec4 o,z,base,tapa,estado;uniform vec2 canto,dir,tam;uniform vec3 radios,ancho,arco;uniform float barra,largo;
  uniform sampler2D foto;
  const float U=87.;
  float rr(vec2 p,vec2 h,float r){vec2 q=abs(p)-h+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}
  float cruce(float a,float b,float e){vec2 w=vec2(a,b)+e;return min(max(w.x,w.y),0.)+length(max(w,0.))-e;}
  float placa(vec3 p,float hw,float hl,float ht,float rp,float c){
    return cruce(rr(p.yz,vec2(hl,ht),min(c,ht)),rr(p.xy,vec2(hw,hl+largo),rp),radios.z);
  }
  float dBase(vec3 q){return placa(vec3(q.x,q.y-base.x,q.z-base.y),ancho.x,base.z,base.w,radios.x,canto.x);}
  vec3 enTapa(vec3 q){return vec3(q.x,dot(q.yz,dir)-tapa.x,dot(q.yz,vec2(-dir.y,dir.x))-tapa.y);}
  float dTapa(vec3 q){return placa(enTapa(q),ancho.y,tapa.z,tapa.w,radios.y,canto.y);}
  float dArco(vec3 q){
    if(arco.y<=0.)return 1e4;
    q.z-=arco.z;vec2 c=q.yz-arco.x;
    float d=c.x<0.&&c.y<0.?abs(length(c)-arco.x):min(length(q.yz-vec2(arco.x,0.)),length(q.yz-vec2(0.,arco.x)));
    return cruce(d-arco.y,abs(q.x)-ancho.z,min(radios.z,arco.y));
  }
  float uno(vec3 p){vec3 q=p*M;return min(min(dBase(q),dTapa(q)),dArco(q));}
  float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
  float dos(vec3 p){
    vec3 q=p*M2;vec2 s=vec2(3.5-q.y/U,.5+q.z/U);
    float d=min(sg(s,vec2(2.,5.5),vec2(3.5,5.5)),length(s-vec2(1.5,2.586)));
    vec2 c=s-vec2(2.,4.);if(dot(c,vec2(-.9855,.1693))>.1693*length(c))d=min(d,abs(length(c)-1.5));
    return cruce((d-.5)*U,abs(q.x)-.42*U,6.5);
  }
  vec3 corre;
  float mapa(vec3 p){float d=uno(p);if(estado.y>.004)d=min(d,dos(p-corre));return d;}
  float caja(vec3 R,vec3 L,vec3 X,vec2 s,float b){vec3 Y=cross(L,X);float c=dot(R,L);vec2 k=vec2(dot(R,X),dot(R,Y))/max(c,.05);vec2 a=smoothstep(s+b,s-b,abs(k));return a.x*a.y*step(0.,c);}
  void main(){
    vec2 f=vec2(gl_FragCoord.x,tam.y-gl_FragCoord.y)*z.w;
    vec4 atras=estado.w>0.?texture(foto,gl_FragCoord.xy/tam):vec4(0.);
    color=atras*estado.w;
    float px=z.w/z.x;
    vec3 p=vec3((f-o.xy)/z.x,620.);
    corre=vec3((o.zw-o.xy)/z.x,0.);
    float d=0.,cerca=1e4;vec3 pc=p;bool toca=false;
    for(int i=0;i<128;i++){
      d=mapa(p);
      if(d<cerca){cerca=d;pc=p;}
      if(d<.06){toca=true;break;}
      p.z-=d*.7;if(p.z<-620.)break;
    }
    if(!toca&&cerca>px)return;
    p=pc;
    float cubre=toca?1.:1.-smoothstep(0.,px,cerca);
    vec2 e=vec2(.22,-.22);
    vec3 n=normalize(e.xyy*mapa(p+e.xyy)+e.yyx*mapa(p+e.yyx)+e.yxy*mapa(p+e.yxy)+e.xxx*mapa(p+e.xxx));
    vec3 q=p/U;
    vec3 v=normalize(vec3(-(q.xy-vec2(-1.2,1.6))*.085,1.)),R=reflect(-v,n);
    float ao=1.;for(int i=1;i<5;i++){float h=11.*float(i);ao-=(h-mapa(p+n*h))/U*.42/float(i);}ao=clamp(ao,.15,1.);
    vec3 L=normalize(vec3(-.55,-.72,.62)-vec3((q.xy-vec2(-1.2,1.6))*.06,0.));
    float dif=max(dot(n,L),0.),so=1.,t=4.;
    for(int i=0;i<18;i++){float h=mapa(p+L*t);so=min(so,7.*h/t);t+=clamp(h,3.,40.);if(so<.01||t>430.)break;}
    so=clamp(so,0.,1.);
    const vec3 lila=vec3(.784,.729,1.),perla=vec3(.968,.95,1.),al=vec3(.858,.838,.935);
    float fr=pow(1.-max(dot(n,v),0.),3.);
    float s1=caja(R,normalize(vec3(-.5+barra,-.62,.6)),normalize(vec3(.8,-.3,.35)),vec2(.95,.34),.30);
    float s2=caja(R,normalize(vec3(.8,.12,.35)),normalize(vec3(.1,.95,.1)),vec2(1.1,.16),.12);
    float s3=caja(R,normalize(vec3(-.2,.9,.25)),normalize(vec3(1.,0.,0.)),vec2(1.2,.34),.34);
    float s4=caja(R,normalize(vec3(-.17+barra*.8,-.30,1.)),normalize(vec3(.9,-.35,.2)),vec2(.20,.10),.50);
    vec3 k=al*(.17+.44*dif*so)+vec3(.055,.046,.095)+perla*(.46*s1*mix(.35,1.,so)+.55*s2)+lila*(.32*s3+.34*fr)+mix(lila,perla,.45)*.70*s4*mix(.55,1.,so);
    k*=mix(.35,1.,ao);k=k/(1.+max(max(k.r,k.g),k.b)*.16);
    float vis=estado.x;
    if(estado.y>.004&&estado.y<1.&&dos(p-corre)<uno(p))vis*=estado.y;
    if(estado.z>-.34){
      vec3 w=p*M;float s=.5-w.x/520.+(enTapa(w).y)/2400.;
      float listo=smoothstep(estado.z+.09,estado.z-.09,s);
      float brillo=exp(-pow((s-estado.z)/.085,2.));
      vec3 ya=atras.a>.02?atras.rgb/atras.a:k;
      k=mix(k,ya,listo*smoothstep(.0,.6,atras.a))+mix(lila,perla,.5)*brillo*.17*(.35+.65*max(n.z,0.));
    }
    color=vec4(k*vis,vis)*cubre+color*(1.-cubre*vis);
  }`;
  function compila(){
    const p=gl.createProgram();
    for(const [tipo,s] of [[gl.VERTEX_SHADER,VERT],[gl.FRAGMENT_SHADER,FRAG]]){const sh=gl.createShader(tipo);gl.shaderSource(sh,s);gl.compileShader(sh);gl.attachShader(p,sh);gl.deleteShader(sh)}
    gl.linkProgram(p);return p;
  }
  let lista;
  function prepara(){
    return lista||(lista=(async()=>{
      const ext=gl.getExtension('KHR_parallel_shader_compile'),p=compila();
      while(ext&&!gl.getProgramParameter(p,ext.COMPLETION_STATUS_KHR))await new Promise(r=>setTimeout(r,16));
      if(!gl.getProgramParameter(p,gl.LINK_STATUS)){
        const error=gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join('')+gl.getProgramInfoLog(p);console.error(error);return false;
      }
      loc=n=>gl.getUniformLocation(p,n);const u={};
      for(const n of ['M','M2','o','z','base','tapa','estado','ancho','canto','dir','arco','tam','radios','barra','largo','foto'])u[n]=loc(n);
      loc=u;tex=gl.createTexture();prog=p;
      if(canaima)await canaima.prepara();
      return true;
    })());
  }
  function captura(w,h){
    canaima.pinta({t:0,transparente:true});
    const clave=canvas.width+'x'+canvas.height;
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
    for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
    gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGBA,0,0,canvas.width,canvas.height,0);
    capturada=w+'x'+h+'x'+(devicePixelRatio||1);return clave;
  }
  function pinta(op={}){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!prog||!w||!h)return false;
    const {t=0,modo='abre'}=op;
    if(canaima&&modo==='abre'&&t>=1){ultimo='';canaima.pinta({t:0,transparente:true});return true}
    const c=pose(op,w,h),clave=JSON.stringify([c,w,h,devicePixelRatio,calidad]);
    if(clave===ultimo&&!op.fuerza)return true;ultimo=clave;
    const usaFoto=canaima&&c.halo>0;
    if(usaFoto&&capturada!==w+'x'+h+'x'+(devicePixelRatio||1))captura(w,h);
    const dpr=Math.min(devicePixelRatio||1,w<h?2:1.5,Math.sqrt(2500000/(w*h)))*(usaFoto?1:calidad),W=Math.floor(w*dpr),H=Math.floor(h*dpr);
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    const antes=performance.now();
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);
    for(const e of [gl.BLEND,gl.DEPTH_TEST,gl.STENCIL_TEST,gl.SCISSOR_TEST,gl.CULL_FACE])gl.disable(e);
    gl.colorMask(true,true,true,true);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);gl.activeTexture(gl.TEXTURE0);gl.bindSampler(0,null);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(loc.foto,0);
    const col=M=>[M[0][0],M[1][0],M[2][0],M[0][1],M[1][1],M[2][1],M[0][2],M[1][2],M[2][2]];
    gl.uniformMatrix3fv(loc.M,false,col(c.M));gl.uniformMatrix3fv(loc.M2,false,col(c.M2));
    gl.uniform4f(loc.o,...c.o,...c.o2);gl.uniform4f(loc.z,c.Z,c.Z2,0,w/W);gl.uniform4f(loc.base,...c.base);gl.uniform4f(loc.tapa,...c.tapa);
    gl.uniform4f(loc.estado,c.luz,c.dos,usaFoto?c.revela:-1,usaFoto?c.halo:0);
    gl.uniform3f(loc.ancho,...c.ancho);gl.uniform2f(loc.canto,...c.canto);gl.uniform2f(loc.dir,...c.dir);gl.uniform3f(loc.arco,...c.arco);gl.uniform2f(loc.tam,W,H);
    gl.uniform3f(loc.radios,...c.radios);gl.uniform1f(loc.barra,c.barra);gl.uniform1f(loc.largo,c.largo);
    if(!usaFoto){const m=5.4*lugar(w,h).u,x0=Math.max(0,Math.min(c.o[0],c.o2[0])-m),x1=Math.min(w,Math.max(c.o[0],c.o2[0])+m);gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.floor(x0/w*W),0,Math.ceil((x1-x0)/w*W),H)}
    gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);
    requestAnimationFrame(()=>{lentos=performance.now()-antes>26?lentos+1:0;if(lentos>=8&&calidad>.6){calidad=.66;lentos=0}});
    return true;
  }
  return {prepara,pinta,hueco,pose};
}
