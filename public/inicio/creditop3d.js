const Creditop3D = (() => {
function Creditop3D(canvas,{transparente=true,gl:externo=null,alRespaldo=()=>{},adaptar=true}={}){
  const abiertos=window[Symbol.for('abel.contextos')]??=new Set();
  if(!externo&&!abiertos.has(canvas)&&abiertos.size>=3)return null;
  const gl=externo||canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!gl)return null;
  if(gl.canvas!==canvas)throw Error('El contexto debe pertenecer al lienzo');
  abiertos.add(canvas);
  const {sin,cos,PI,max,min,abs,sqrt,hypot,floor}=Math;
  const lim=x=>max(0,min(1,x)),mez=(a,b,k)=>a+(b-a)*k;
  const paso=(a,b,t)=>{const x=lim((t-a)/(b-a));return x*x*(3-2*x)};
  const sale=(a,b,t)=>1-(1-lim((t-a)/(b-a)))**3;
  const pulso=(a,b,c,d,t)=>paso(a,b,t)*(1-paso(c,d,t));
  function pista(t,claves){
    if(t<=claves[0][0])return claves[0][1];
    for(let i=1;i<claves.length;i++)if(t<claves[i][0]){
      const [a,x]=claves[i-1],[b,y]=claves[i],k=paso(a,b,t);
      return x.map?x.map((v,j)=>mez(v,y[j],k)):mez(x,y,k);
    }
    return claves[claves.length-1][1];
  }
  const mas=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
  const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const punto3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const unidad=a=>{const l=hypot(...a)||1;return a.map(x=>x/l)};
  const rx=a=>[[1,0,0],[0,cos(a),sin(a)],[0,-sin(a),cos(a)]];
  const ry=a=>[[cos(a),0,-sin(a)],[0,1,0],[sin(a),0,cos(a)]];
  const rz=a=>[[cos(a),sin(a),0],[-sin(a),cos(a),0],[0,0,1]];
  const aplica=(R,v)=>mas(mas(R[0].map(x=>x*v[0]),R[1],v[1]),R[2],v[2]);
  const por=(A,B)=>B.map(c=>aplica(A,c));
  const marco=(o,R,s)=>({o,X:R[0],U:R[1],Z:R[2],s});
  const en=(M,x,y,z=0)=>mas(mas(mas(M.o,M.X,x*M.s),M.U,-y*M.s),M.Z,z*M.s);
  const sub=(M,x,y,z=0,s=1)=>({o:en(M,x,y,z),X:M.X,U:M.U,Z:M.Z,s:M.s*s});
  function girado(M,a){
    const c=cos(a),s=sin(a);
    return {...M,X:mas(M.X.map(v=>v*c),M.U,-s),U:mas(M.U.map(v=>v*c),M.X,s)};
  }
  function entre(A,B,k){
    if(k<=0)return A;if(k>=1)return B;
    const X=unidad(A.X.map((v,i)=>mez(v,B.X[i],k)));
    let U=A.U.map((v,i)=>mez(v,B.U[i],k));
    U=unidad(mas(U,X,-punto3(U,X)));
    const o=A.o.map((v,i)=>mez(v,B.o[i],k));
    return {o,X,U,Z:cruz(X,U),s:mez(A.s,B.s,k)};
  }
  const N=24;
  const lote=()=>({d:new Float32Array(N*512),n:0});
  const fino=lote(),chico=lote(),calcos=lote();
  let grupos=[];
  function mete(L,v){
    if((L.n+1)*N>L.d.length){const d=new Float32Array(L.d.length*2);d.set(L.d);L.d=d}
    L.d.set(v,L.n++*N);
  }
  function grupo({libre=false,encima=false}={}){
    cierra();
    grupos.push({f:[fino.n,0],s:[chico.n,0],c:[calcos.n,0],libre,encima});
  }
  function cierra(){
    const g=grupos[grupos.length-1];
    if(g){g.f[1]=fino.n-g.f[0];g.s[1]=chico.n-g.s[0];g.c[1]=calcos.n-g.c[0]}
  }
  function solido(M,x,y,w,h,{z=0,alto=6,r=8,bisel=2,mat=2,luz=0,foco=0,a=1,tono=0,barre=1,gran=false}={}){
    if(a<.012||w<=0||h<=0||alto<=0)return;
    const ht=alto/2;
    r=min(r,w/2,h/2);bisel=min(bisel,r,ht);
    const o=en(M,x,y,z+ht);
    mete(gran?fino:chico,[...o,mat,...M.X,a,...M.U,luz,w/2,h/2,r,ht,bisel,foco,barre,M.s,tono,0,0,0]);
  }
  const LUZ=[.98,.965,1],LILA=[.784,.729,1],AIRE=[.56,.56,.95],TINTA=[.045,.035,.085],NEGRO=[0,0,0],AMBAR=[.98,.72,.34],VERDE=[.043,.855,.553];
  const C={lleno:0,trazo:1,guion:2,flecha:3,chulo:4,destello:5,sombra:6,halo:7,candado:8,lente:9,aura:10,signo:11};
  function calco(M,tipo,x,y,w,h,{z=.6,r=0,c=LUZ,a=1,p=1,q=0,g=0,m=4}={}){
    if(a<.006)return;
    mete(calcos,[...en(M,x,y,z),tipo,...M.X,a,...M.U,0,w/2,h/2,min(r,w/2,h/2),M.s,...c,p,q,g,0,m]);
  }
  const barra=(M,x,y,w,h,o={})=>calco(M,C.lleno,x+w/2,y,w,h,{r:h/2,...o});
  function sombra(M,w,h,r,z,alto,a){
    const e=z+alto;
    calco(M,C.sombra,e*.22,e*.42,w,h,{z:.3,r,c:NEGRO,a:.82*a,p:5+e*.9,m:10+e*2});
  }
  function boton(M,{w=342,h=48,luz=0,hunde=0,a=1,alto=15,z=0,aura=1,base=0}={}){
    if(a<.012)return;
    const H=max(1.5,alto*(1-.72*hunde))*mez(.15,1,a),c=z+H+.5;
    sombra(M,w,h,16,z,H,a);
    if(luz>.01)calco(M,C.halo,0,2,w,h,{z:base+.4,r:16,c:LILA,a:.62*luz*a*aura,p:21,m:70});
    solido(M,0,0,w,h,{z,alto:H,r:16,bisel:min(4.5,H*.45),mat:2,luz,a});
    const t=w*.27;
    barra(M,-t/2,0,t,8,{z:c,c:LUZ,a:.34*(1-luz)*a});
    barra(M,-t/2,0,t,8,{z:c,c:TINTA,a:.92*luz*a});
  }
  function campo(M,{w=310,foco=0,lleno=0,largo=.5,eti=.27,signo=0,flecha=0,a=1,alto=8,z=0}={}){
    if(a<.012)return;
    const H=alto*mez(.15,1,a),c=z+H+.5,ini=-w/2+18+signo*22;
    sombra(M,w,48,16,z,H,a*.8);
    if(foco>.01)calco(M,C.halo,0,0,w,48,{r:16,c:LILA,a:.3*foco*a,p:15,m:48});
    solido(M,0,0,w,48,{z,alto:H,r:16,bisel:2.6,mat:3,foco:.3+.7*foco,a});
    if(eti)barra(M,-w/2+1,-39,w*eti,6.5,{z:z?z+.5:.6,c:LILA,a:(.42+.4*foco)*a});
    if(signo)calco(M,C.signo,-w/2+24,0,9,22,{z:c,c:LILA,a:(.5+.4*foco)*a});
    barra(M,ini,0,w*.24,8,{z:c,c:LILA,a:.17*(1-lim(lleno*4))*a});
    const fin=w*largo*lleno;
    barra(M,ini,0,w*largo,8.5,{z:c,c:LUZ,a:.94*a*lim(lleno*8),p:lleno});
    if(foco>.02&&lleno<.999)barra(M,ini+fin+4,0,2.4,21,{z:c,c:LUZ,a:foco*a});
    if(flecha)calco(M,C.flecha,w/2-25,1,12,7,{z:c,c:LUZ,a:(.5+.4*lleno)*a,p:2.2});
  }
  const lista=(M,o={})=>campo(M,{w:271,flecha:1,...o});
  function pildora(M,{sel=0,elige=1,a=1,alto=6,z=0}={}){
    if(a<.012)return;
    const H=alto*a;
    for(const [x,w] of [[-26,45],[26,45]]){
      const S=sub(M,x,0);
      sombra(S,w,32,10,z,H,a*.7);
      solido(S,0,0,w,32,{z,alto:H,r:10,bisel:2,mat:3,foco:.36,a});
    }
    const x=mez(-26,26,sel);
    if(elige>.01){
      calco(M,C.halo,x,0,45,32,{z:.5,r:10,c:LILA,a:.5*elige*a,p:12,m:40});
      solido(M,x,0,45,32,{z:z+H*.7,alto:7*a*elige,r:10,bisel:2.6,mat:2,luz:elige,a});
    }
    const c=z+H*.7+7*a*elige+.6;
    for(const [i,X] of [-26,26].entries()){
      const k=elige*(i?sel:1-sel);
      barra(M,X-10,0,20,6,{z:c,c:TINTA,a:.92*k*a});
      barra(M,X-10,0,20,6,{z:z+H+.5,c:LUZ,a:.55*(1-lim(k*2))*a});
    }
  }
  function casilla(M,{marca=0,a=1,alto=6,z=0}={}){
    if(a<.012)return;
    const H=alto*a;
    sombra(M,24,24,8,z,H,a);
    if(marca>.01)calco(M,C.halo,0,0,24,24,{z:.5,r:8,c:LILA,a:.55*marca*a,p:9,m:30});
    solido(M,0,0,24,24,{z,alto:H+2*marca,r:8,bisel:2,mat:marca>.02?2:3,luz:marca,foco:.6,a});
    calco(M,C.chulo,0,0,13,10,{z:z+H+2*marca+.5,c:TINTA,a:a*lim(marca*3),p:3,q:marca});
  }
  function opcion(M,{marca=0,a=1,alto=5,z=0}={}){
    if(a<.012)return;
    const H=alto*a;
    sombra(M,16,16,8,z,H,a);
    solido(M,0,0,18,18,{z,alto:H,r:9,bisel:2,mat:3,foco:.6+.4*marca,a});
    if(marca>.02){
      calco(M,C.halo,0,0,9,9,{z:z+H+.4,r:5,c:LILA,a:.7*marca*a,p:6,m:20});
      solido(M,0,0,9*marca,9*marca,{z:z+H*.6,alto:6*marca*a,r:5,bisel:3,mat:2,luz:1,a});
    }
  }
  function interruptor(M,{on=0,a=1,alto=7,z=0}={}){
    if(a<.012)return;
    const H=alto*a;
    sombra(M,36,20,10,z,H,a);
    if(on>.01)calco(M,C.halo,0,0,36,20,{z:.5,r:10,c:LILA,a:.5*on*a,p:10,m:34});
    solido(M,0,0,36,20,{z,alto:H,r:10,bisel:2.6,mat:2,luz:on,a,barre:0,foco:.5});
    const x=mez(-8,8,on);
    calco(M,C.sombra,x+1,2,15,15,{z:z+H+.3,r:8,c:TINTA,a:.7*a,p:3,m:9});
    solido(M,x,0,15,15,{z:z+H-1,alto:7*a,r:7.5,bisel:3,mat:5,luz:on,a});
  }
  function codigo(M,{luz=0,activa=0,a=1,alto=8,z=0}={}){
    if(a<.012)return;
    const H=alto*a;
    sombra(M,48,48,16,z,H,a*.8);
    if(activa+luz>.01)calco(M,C.halo,0,0,48,48,{z:.5,r:16,c:LILA,a:(.75*activa+.24*luz)*a,p:13,m:44});
    solido(M,0,0,48,48,{z,alto:H,r:16,bisel:2.8,mat:3,foco:min(1,.34+activa+.42*luz),a});
    if(luz>.02){
      const d=15*sale(0,1,luz);
      calco(M,C.halo,0,0,d,d,{z:z+H+.4,r:d/2,c:LILA,a:.72*a,p:9,m:30});
      solido(M,0,0,d,d,{z:z+H-2,alto:d*.86*a,r:d/2,bisel:d/2,mat:2,luz:1,a,barre:0});
    }
  }
  function tarjeta(M,x,y,w,h,{r=24,alto=6,z=0,foco=.25,a=1,luz=0,mat=3,gran=false}={}){
    const S=sub(M,x,y);
    sombra(S,w,h,r,z,alto*a,a*.8);
    solido(S,0,0,w,h,{z,alto:alto*mez(.2,1,a),r,bisel:2.6,mat,foco,a,luz,gran});
    return z+alto*mez(.2,1,a)+.5;
  }
  function telefono(M,{a=1,vidrio=1,detalle=1}={}){
    if(a<.012)return;
    solido(M,195,422,426,880,{z:-52,alto:49.5,r:71,bisel:15,mat:0,a,gran:true});
    if(vidrio<1){
      const q=a*(1-vidrio);
      solido(M,195,422,400,854,{z:-3,alto:1.4,r:57,bisel:.5,mat:6,a:q,gran:true});
      solido(M,252,520,196,470,{z:-1.8,alto:7,r:20,bisel:3,mat:2,a:q});
      solido(M,82,430,104,650,{z:-1.8,alto:5,r:18,bisel:2,mat:3,foco:.1,a:q});
      solido(M,238,154,216,170,{z:-1.8,alto:6,r:24,bisel:2.4,mat:3,foco:.1,a:q});
      solido(M,195,802,240,40,{z:-1.8,alto:5,r:12,bisel:2,mat:7,a:q});
      for(const [x,y,w,h] of [[82,190,58,58],[82,300,70,104],[82,452,58,76],[82,590,70,58],[200,130,64,64],[288,130,64,64],[244,200,92,34]])
        solido(M,x,y,w,h,{z:3,alto:4,r:9,bisel:1.6,mat:7,a:q});
      calco(M,C.trazo,252,520,150,420,{z:6,r:12,c:LILA,a:.16*q,p:1.4});
    }
    if(detalle){
      const lado=(s,y,l)=>{
        const o=en(M,195+s*212.2,y,-27);
        solido({o,X:M.Z.map(v=>-v*s),U:M.U,Z:M.X.map(v=>v*s),s:M.s},0,0,13,l,{z:-3,alto:7.5,r:6.5,bisel:2.2,mat:4,a});
      };
      lado(1,316,112);lado(-1,196,40);lado(-1,282,70);lado(-1,368,70);
    }
  }
  const vidrio=(M,{a=1,w=404,h=858,r=60,alto=4.4,foco=0}={})=>
    solido(M,195,422,w,h,{z:-alto,alto,r,bisel:min(3.4,alto*.6),mat:1,foco,a,gran:true});
  function barraEstado(M,a){
    calco(M,C.lente,195,17,15,15,{r:8,a});
    barra(M,38,18,30,6,{c:LUZ,a:.62*a});
    calco(M,C.trazo,340,18,22,11,{r:3.6,c:LUZ,a:.5*a,p:1.2});
    barra(M,331.5,18,11,6,{r:2,c:LUZ,a:.62*a});
    for(let i=0;i<3;i++)barra(M,306+i*6,20-i*1.6,3.4,5+i*3.2,{r:1.4,c:LUZ,a:.6*a});
    barra(M,128,831,134,4.6,{c:LUZ,a:.5*a});
  }
  const reloj=t=>t<.5?t*.904:t<.72?.452+(t-.5)*.268/.22:lim(t);
  const S1=[-1,.062,.076],S2=[.068,.206,.220],S4=[.212,.279,.291],S6=[.283,.384,.396],S7=[.388,9,10];
  const vis=([a,b,c],t)=>y=>paso(a+y*.000012,a+.013+y*.000012,t)*(1-paso(b,c,t));
  const viene=([a,b,c],t)=>26*(1-paso(a,a+.016,t))-26*paso(b,c,t);
  const toca=(k,t)=>pulso(k-.004,k,k+.002,k+.007,t);
  const textos=(M,A,filas)=>{for(const [x,y,w,h,br=.94,c=LUZ] of filas)barra(M,x,y,w,h,{c,a:br*A(y)})};
  const centro=(x,y,w,h,br,c)=>[x-w/2,y,w,h,br,c];
  function monto(M,t){
    const A=vis(S1,t);if(A(0)<.01)return;
    M=sub(M,viene(S1,t),0);
    const a=A(60);
    solido(M,195,60,72,72,{alto:7*a,r:36,bisel:3,mat:3,foco:.42,a});
    solido(M,195,60,30,30,{z:6,alto:5*a,r:11,bisel:2.4,mat:2,luz:.0,a});
    textos(M,A,[centro(195,116,92,8,.5,LILA),[24,168,236,14]]);
    const ll=paso(.014,.036,t),on=paso(.036,.043,t);
    campo(sub(M,195,252),{w:342,signo:1,lleno:ll,largo:.42,foco:pulso(.008,.013,.038,.044,t),a:A(252)});
    boton(sub(M,195,324),{luz:on,hunde:toca(.054,t),a:A(324)});
  }
  const CAMPOS=[[344,.60,.113,.123],[446,.46,.131,.141],[548,.68,.149,.159],[650,.38,.167,.177]];
  function datos(M,t){
    const A=vis(S2,t);if(A(0)<.01)return;
    M=sub(M,viene(S2,t),0);
    textos(M,A,[[40,57,262,14],[40,87,176,14],[40,121,296,7,.42,LILA],[40,142,218,7,.42,LILA],[40,211,86,6.5,.42,LILA]]);
    pildora(sub(M,91,250),{elige:paso(.088,.093,t),sel:paso(.097,.105,t),a:A(250)});
    CAMPOS.forEach(([y,largo,a,b],i)=>campo(sub(M,195,y),{lleno:paso(a,b,t),largo,eti:[.3,.22,.36,.26][i],
      foco:pulso(a-.005,a,b+.001,b+.006,t),a:A(y)}));
    boton(sub(M,195,730),{w:310,luz:paso(.182,.189,t),hunde:toca(.198,t),a:A(730)});
  }
  function fecha(M,t){
    const A=vis(S4,t);if(A(0)<.01)return;
    M=sub(M,viene(S4,t),0);
    textos(M,A,[centro(195,94,226,14),centro(195,130,322,7,.42,LILA),centro(195,153,300,7,.42,LILA),centro(195,176,184,7,.42,LILA)]);
    for(let i=0;i<3;i++){
      const x=99+i*96,y=316,a=A(y),e=i===1?paso(.232,.239,t):0,h=i===1?toca(.232,t):0;
      const S=sub(M,x,y),H=max(2,(9+4*e)*(1-.6*h))*a;
      sombra(S,88,88,16,0,H,a);
      if(e>.01)calco(S,C.halo,0,0,88,88,{r:16,c:LILA,a:.62*e*a,p:19,m:64});
      solido(S,0,0,88,88,{alto:H,r:16,bisel:3.4,mat:e>.01?2:3,luz:e,foco:.36,a});
      for(const [yy,w,hh,b] of [[-10,38,13,.9],[17,46,6.5,.45]]){
        barra(S,-w/2,yy,w,hh,{z:H+.5,c:LUZ,a:b*(1-e)*a});
        barra(S,-w/2,yy,w,hh,{z:H+.5,c:TINTA,a:(.4+.55*b)*e*a});
      }
    }
    boton(sub(M,195,504),{w:358,luz:paso(.246,.253,t),hunde:toca(.271,t),a:A(504)});
  }
  const DIGITO=i=>.306+i*.0102;
  function firma(M,t){
    const A=vis(S6,t);if(A(0)<.01)return;
    M=sub(M,viene(S6,t),0);
    textos(M,A,[centro(195,118,248,14),centro(195,162,292,7,.42,LILA),centro(195,186,206,7,.42,LILA)]);
    for(let i=0;i<6;i++){
      const k=DIGITO(i);
      codigo(sub(M,55+i*56,255),{luz:paso(k,k+.005,t),activa:pulso(k-.008,k-.003,k+.003,k+.009,t),a:A(255)});
    }
    boton(sub(M,195,327),{w:310,luz:paso(.364,.371,t),hunde:toca(.379,t),a:A(327)});
  }
  function aprobado(M,t){
    const A=vis(S7,t);if(A(0)<.01)return;
    const k=sale(.391,.411,t),S=sub(M,195,118),b=k*72;
    calco(S,C.halo,0,0,b,b,{r:22,c:VERDE,a:.5*k,p:26,m:90});
    sombra(S,b,b,22,0,16*k,k);
    solido(S,0,0,b,b,{alto:17*k,r:22,bisel:5,mat:2,luz:k,tono:1,a:k,barre:0});
    const brazo=(x,y,x2,y2,g)=>{
      if(g<=0)return;
      const l=hypot(x2-x,y2-y),B=girado(sub(S,x,y,15*k),Math.atan2(y2-y,x2-x)),e=10.5;
      solido(B,l*g/2,0,l*g+e,e,{alto:9,r:e/2,bisel:3.6,mat:5,luz:1});
    };
    brazo(-15.5,1.5,-4.5,12.5,paso(.404,.411,t));brazo(-4.5,12.5,16.5,-10.5,paso(.410,.420,t));
    textos(M,A,[centro(195,182,232,14),centro(195,209,154,14)]);
    const a=A(348),z=tarjeta(M,195,348,358,224,{r:32,alto:9,foco:.38,a}),av=paso(.414,.440,t);
    for(const [y,w1,w2] of [[280,92,54],[318,120,38],[356,76,66]]){
      barra(M,44,y,w1,7,{z,c:LILA,a:.46*a});barra(M,346-w2,y,w2,8,{z,c:LUZ,a:.88*a});
    }
    barra(M,44,412,302,6,{z,c:LILA,a:.2*a});
    if(av>.01){
      barra(M,44,412,302*av,6,{z:z+.2,c:LUZ,a});
      calco(M,C.halo,44+302*av,412,3,6,{z:z+.3,r:2,c:LILA,a:.8*a,p:9,m:30});
    }
  }
  function pantalla(M,t,a){
    barraEstado(M,a);
    monto(M,t);datos(M,t);fecha(M,t);firma(M,t);aprobado(M,t);
  }
  const DEDO=[[-.02,[520,640,190]],[.009,[62,252,24]],[.014,[62,252,17]],[.036,[205,252,17]],[.048,[214,322,40]],[.054,[212,324,17]],[.061,[212,324,46]],
    [.084,[62,262,56]],[.090,[65,250,20]],[.096,[65,250,17]],[.105,[117,250,17]],
    ...CAMPOS.flatMap(([y,l,a,b])=>[[a,[60,y,17]],[b,[60+310*l,y,17]]]),
    [.192,[214,728,44]],[.198,[212,730,17]],[.205,[212,730,46]],
    [.226,[195,330,52]],[.232,[195,318,18]],[.240,[190,326,42]],[.264,[214,500,46]],[.271,[212,504,17]],[.280,[212,504,48]],
    [.300,[40,256,40]],...[0,1,2,3,4,5].map(i=>[DIGITO(i),[55+i*56,255,20]]),
    [.373,[212,325,44]],[.379,[208,327,17]],[.387,[204,300,60]],[.402,[195,118,40]],[.413,[52,412,28]],[.440,[346,412,20]],[.452,[346,412,60]]];
  const KIT=[
    {k:'campo',x:195,y:112,w:310},{k:'lista',x:195,y:206,w:271},
    {k:'pildora',x:92,y:284,w:97},{k:'interruptor',x:216,y:284,w:36},{k:'casilla',x:278,y:284,w:24},{k:'opcion',x:330,y:284,w:18},
    ...[0,1,2,3,4,5].map(i=>({k:'codigo',x:55+i*56,y:366,w:48,i})),
    {k:'boton',x:195,y:762,w:342}];
  const PIEZA={campo,lista,pildora,interruptor,casilla,opcion,codigo,boton};
  function capaComponentes(M,t,a){
    if(a<.012)return;
    const z=tarjeta(M,195,560,342,288,{alto:13,z:10,foco:.5,a,gran:true});
    for(let i=0;i<4;i++){
      const y=452+i*72;
      solido(M,58,y,34,34,{z:z-1,alto:6,r:11,bisel:2.2,mat:2,luz:i===1?.9:.0,foco:.5,a});
      barra(M,90,y-8,[120,92,138,104][i],8,{z,c:LUZ,a:.85*a});
      barra(M,90,y+10,[78,110,64,90][i],6,{z,c:LILA,a:.4*a});
      calco(girado(sub(M,336,y),-PI/2),C.flecha,0,0,12,7,{z,c:LUZ,a:.62*a,p:2.2});
      if(i)calco(M,C.lleno,195,y-36,306,1.1,{z,c:LILA,a:.2*a});
    }
  }
  const PRENDE={casilla:.792,opcion:.798,interruptor:.814,pildora:.834,lista:.846,campo:.858,codigo:.878,boton:.892};
  const prende=(p,t)=>{const a=PRENDE[p.k]+(p.i||0)*.0012;return paso(a,a+(p.k==='campo'?.014:.011),t)};
  const estadoKit=(p,t)=>{
    const k=prende(p,t);
    return {campo:{lleno:k,largo:.52,foco:k},lista:{lleno:1,largo:.4,foco:.8*k},pildora:{elige:k,sel:k},interruptor:{on:k},casilla:{marca:k},opcion:{marca:k},
      codigo:{luz:k,activa:0},boton:{luz:k*(1-.85*paso(.912,.946,t)),hunde:.55*pulso(.888,.892,.894,.901,t)}}[p.k];
  };
  const REGLAS=[[118,74,[58,44],1],[92,96,[70],1],[132,60,[40,40,40],0],[104,88,[64,52],1],[84,70,[82],0],[122,92,[46,60],1]];
  function capaReglas(M,t,a){
    if(a<.012)return;
    const tabs=[74,86,66,78];
    let x=24;
    tabs.forEach((w,i)=>{
      solido(M,x+w/2,56,w,34,{alto:8,r:17,bisel:2.6,mat:i===1?2:3,luz:i===1?1:0,foco:.45,a});
      if(i===1)calco(M,C.halo,x+w/2,56,w,34,{z:.5,r:17,c:LILA,a:.4*a,p:13,m:44});
      barra(M,x+w/2-w*.24,56,w*.48,6.5,{z:8.6,c:i===1?TINTA:LUZ,a:(i===1?.9:.55)*a});
      x+=w+12;
    });
    const z=tarjeta(M,195,458,358,712,{alto:9,foco:.42,a,gran:true});
    REGLAS.forEach(([w1,w2,cs,on],i)=>{
      const y=161+i*118.6,e=i===2?paso(.642,.654,t):on,b=mez(.42,1,e);
      if(i)calco(M,C.lleno,195,y-59.3,326,1.2,{z,c:LILA,a:.24*a});
      barra(M,38,y-10,w1*.86,9,{z,c:LUZ,a:.95*b*a});
      barra(M,38,y+11,w2,6.5,{z,c:LILA,a:.5*b*a});
      const total=cs.reduce((s,w)=>s+w+7,-7);
      let cx=226-total/2;
      for(const w of cs){
        solido(M,cx+w/2,y,w,34,{z:z-.5,alto:8,r:10,bisel:2.2,mat:3,foco:.3+.4*b,a});
        barra(M,cx+8,y,w*.42,6.5,{z:z+8,c:LUZ,a:.72*b*a});
        calco(M,C.flecha,cx+w-10,y+.5,7,4,{z:z+8,c:LUZ,a:.55*b*a,p:1.6});
        cx+=w+7;
      }
      interruptor(sub(M,331,y,0,1.16),{on:e,z:z/1.16,a});
    });
  }
  const PERMISOS=[[150,[[92,1],[66,1],[112,1,1],[78,1],[104,1]]],[108,[[74,1],[118,0],[88,1],[62,0],[96,1]]],
    [132,[[108,1,1],[84,3],[70,0],[122,1]]],[94,[[80,1],[98,2],[116,0],[72,1],[88,0]]],[118,[[128,1],[76,0],[92,1,1]]]];
  function capaPermisos(M,t,a){
    if(a<.012)return;
    solido(M,62,76,64,64,{alto:11,r:32,bisel:4,mat:3,foco:.7,a});
    solido(M,62,66,20,20,{z:10,alto:9,r:10,bisel:6,mat:5,luz:.5,a});
    solido(M,62,90,36,17,{z:10,alto:7,r:8.5,bisel:4,mat:5,luz:.5,a});
    barra(M,112,66,148,12,{c:LUZ,a:.95*a});barra(M,112,89,92,7,{c:LILA,a:.5*a});
    let y=150;
    for(const [tit,tags] of PERMISOS){
      barra(M,28,y,tit,7.5,{c:LUZ,a:.6*a});
      let x=28;y+=36;
      for(const [w,est,llave] of tags){
        if(x+w>366){x=28;y+=44}
        const g=est===3?paso(.678,.690,t):est===2?1:0,lleno=est===1||est===2||est===3;
        const S=sub(M,x+w/2,y);
        if(est===0||est===3&&g<1)calco(S,C.guion,0,0,w,32,{r:9,c:LILA,a:.62*(1-g)*a,p:1.5});
        if(est===1||g>.01){
          const q=est===1?1:g;
          sombra(S,w,32,9,0,9*q,a*q);
          if(g)calco(S,C.halo,0,0,w,32,{z:.5,r:9,c:AMBAR,a:.26*g*a,p:9,m:32});
          solido(S,0,0,w,32,{alto:9*q,r:9,bisel:2.4,mat:3,foco:est===1?.85:.35,a:a*q});
          if(g)calco(S,C.trazo,0,0,w-1.6,30.4,{z:9*q+.5,r:8.4,c:AMBAR,a:.92*g*a,p:1.9});
        }
        const zz=(lleno?est===1?9:9*g:0)+.6,k=llave?18:0;
        if(llave)calco(S,C.candado,-w/2+16,0,11,14,{z:zz,c:LUZ,a:.8*a});
        barra(S,-w/2+12+k,0,w-24-k,6.5,{z:zz,c:g>.5?AMBAR:est===0||est===3?LILA:LUZ,a:(est===0?.3:.82)*a});
        x+=w+10;
      }
      y+=57;
    }
  }
  function malla(n,m){
    const v=[],ix=[],P=4*(n+1);
    const anillo=(c,s,lado)=>{
      for(let j=0;j<4;j++)for(let i=0;i<=n;i++){
        const a=(j+i/n)*PI/2;
        v.push(j===0||j===3?1:-1,j<2?1:-1,cos(a),sin(a),1,c,s,lado);
      }
    };
    for(let k=0;k<=m;k++){const a=(1-k/m)*PI/2;anillo(cos(a),sin(a),1)}
    const m2=max(2,m>>1);
    for(let k=0;k<=m2;k++){const a=-k/m2*PI/2;anillo(cos(a),sin(a),-1)}
    const filas=m+m2+2;
    for(let f=0;f<filas-1;f++)for(let i=0;i<P;i++){
      const a=f*P+i,b=f*P+(i+1)%P;
      ix.push(a,a+P,b,b,a+P,b+P);
    }
    const c=v.length/8;
    v.push(0,0,1,0,0,0,1,1);
    for(let i=0;i<P;i++)ix.push(c,i,(i+1)%P);
    return {v:new Float32Array(v),i:new Uint16Array(ix)};
  }
  const f4=x=>x.toFixed(4),vec=a=>`vec3(${a.map(f4)})`;
  function luminaria(nombre,c,w,h){
    const n=unidad(c.map(x=>-x)),u=unidad(cruz([0,1,.001],n)),v=cruz(n,u);
    return `float ${nombre}(vec3 p,vec3 r,float g){return placa(p,r,${vec(c)},${vec(u)},${vec(v)},${vec(n)},vec2(${f4(w)},${f4(h)}),g);}\n`;
  }
  const comunV=`#version 300 es
    precision highp float;
    uniform vec4 q;
    uniform vec3 mira;
    uniform vec4 lente;
    uniform vec2 centro;
    layout(location=2) in vec4 i0;
    layout(location=3) in vec4 i1;
    layout(location=4) in vec4 i2;
    layout(location=5) in vec4 i3;
    layout(location=6) in vec4 i4;
    layout(location=7) in vec4 i5;
    vec4 cam(vec3 p){
      p-=mira;
      vec3 a=vec3(p.x*q.x+p.z*q.y,p.y,-p.x*q.y+p.z*q.x);
      vec3 v=vec3(a.x,a.y*q.z-a.z*q.w,a.y*q.w+a.z*q.z)/lente.z;
      float w=1.-v.z*lente.w;
      return vec4(v.xy*lente.xy+centro*w,-v.z*.3,w);
    }`;
  const solidoV=comunV+`
    layout(location=0) in vec4 a;
    layout(location=1) in vec4 b;
    out vec3 pos,loc;
    centroid out vec3 nor;
    centroid out float nz;
    flat out vec4 dim,par,ext;
    void main(){
      float s=i4.w,bi=i4.x;
      vec2 p=(a.xy*(i3.xy-i3.z)+a.zw*(i3.z-bi*(1.-b.y)))*b.x;
      float z=b.w*(i3.w-bi)+bi*b.z;
      vec3 X=i1.xyz,U=i2.xyz,Z=cross(X,U);
      loc=vec3(p,z);nz=b.z;
      nor=(X*a.z+U*a.w)*b.y*b.x+Z*b.z;
      pos=i0.xyz+(X*p.x+U*p.y+Z*z)*s;
      dim=i3;par=vec4(i0.w,i2.w,i4.y,i1.w);ext=vec4(i4.z,i5.x,s,bi);
      gl_Position=cam(pos);
    }`;
  const solidoF=`#version 300 es
    precision highp float;
    in vec3 pos,loc;
    centroid in vec3 nor;
    centroid in float nz;
    flat in vec4 dim,par,ext;
    uniform vec3 ojo,luz;
    uniform vec3 fuerza;
    out vec4 color;
    const vec3 lila=vec3(.66,.57,1.);
    const vec3 perla=vec3(.97,.955,1.);
    float caja(vec2 p,vec2 h,float r){vec2 d=abs(p)-h+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
    float ruido(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
    float placa(vec3 p,vec3 r,vec3 c,vec3 u,vec3 v,vec3 n,vec2 h,float g){
      float dn=-dot(r,n);
      float s=dot(p-c,n)/max(dn,.02);
      vec3 e=p+r*s-c;
      vec2 a=abs(vec2(dot(e,u),dot(e,v)));
      vec2 b=vec2(g*s+.12);
      vec2 k=1.-smoothstep(h-b,h+b,a);
      float tela=clamp(.52-.46*dot(e,u)/h.x+.30*dot(e,v)/h.y,.03,1.);
      return k.x*k.y*mix(tela,.5,min(1.,g*3.))*smoothstep(.02,.12,dn)*h.x*h.y/((h.x+b.x*.6)*(h.y+b.y*.6));
    }
    `+luminaria('ventana',[-7.2,6.4,9.5],3.6,2.5)+luminaria('tira',[8.6,1.2,3.6],.42,6.5)+luminaria('techo',[1.5,11.5,-5.4],7.5,1.5)+luminaria('bajo',[-6.5,-8.5,4.5],4.,.55)+`
    vec3 estudio(vec3 p,vec3 r,float g){
      vec3 e=perla*7.2*ventana(p,r,g)+vec3(.80,.73,1.)*7.5*tira(p,r,g)+vec3(.90,.86,1.)*5.6*techo(p,r,g)+lila*2.6*bajo(p,r,g);
      return e+fuerza.z*(vec3(.13,.115,.19)*(.55+.45*r.y)+vec3(.05,.045,.075)*r.z);
    }
    void main(){
      int m=int(par.x+.5);
      vec3 n=normalize(nor),v=normalize(ojo-pos),r=reflect(-v,n);
      float nv=clamp(dot(n,v),0.,1.),fr=pow(1.-nv,5.);
      float fino=min(.6,1.1*length(fwidth(nor)));
      float d=caja(loc.xy,dim.xy,dim.z),frente=smoothstep(.55,.97,nz);
      vec3 lv=luz-pos;
      float ld=length(lv);
      vec3 l=lv/max(ld,.001);
      float c=fuerza.y*pow(max(0.,1.-ld/fuerza.x),2.2),dif=max(0.,dot(n,l)),rl=max(0.,dot(r,l));
      float foco=par.z;
      float sol=max(0.,dot(n,normalize(vec3(-.52,.62,.59)))),orilla=pow(1.-nv,2.4);
      vec3 k=vec3(0.),fin=vec3(0.);
      float enc=0.;
      if(m==0||m==4||m==7){
        float grano=ruido(vec2(floor(loc.z*5.),floor((loc.x+loc.y)*.35)))-.5;
        vec3 e=estudio(pos,normalize(r+n*.04*grano),.10+fino);
        float lx=abs(r.x),ly=abs(r.y),g=.05+fino*.6;
        float claro=smoothstep(.30-g,.52+g,lx)*(1.-smoothstep(.70-g,.80+g,lx))*(r.x<0.?1.:.62);
        float hondo=smoothstep(.93-g,1.+g,lx)*.34;
        float cielo=smoothstep(.34-g,.60+g,ly)*(1.-smoothstep(.80-g,.93+g,ly))*(r.y>0.?1.15:.30);
        float largo=.42+.58*smoothstep(-5.,4.5,pos.y+pos.x*.35);
        k=vec3(.86,.83,.94)*(e*.85+(claro+hondo+cielo)*largo*(1.+.09*grano))*(.80+.2*fr);
        if(m==7)k*=vec3(.17,.16,.20);
        k+=(m==7?vec3(.03,.027,.042):vec3(.62,.59,.74)*(.20+1.05*sol*sol))+lila*((m==7?.1:.85)*orilla+c*(.42*dif+1.5*pow(rl,14.)));
        if(m==0){
          vec2 f=abs(abs(loc.xy)-(dim.xy-vec2(94.,88.)));
          float banda=(1.-smoothstep(1.3,2.,min(f.x+step(abs(loc.y),dim.y-14.)*99.,f.y+step(abs(loc.x),dim.x-14.)*99.)))*(1.-frente);
          k=mix(k,vec3(.05,.045,.065)+.12*k,banda*.85);
        }
      }else if(m==1){
        vec3 e=estudio(pos,r,.03+fino);
        vec2 sitio=loc.xy/dim.xy;
        float cae=dot(sitio,vec2(-.36,.64)),alba=.40+.62*smoothstep(-.85,1.,cae);
        k=mix(vec3(.026,.022,.042),vec3(.235,.212,.335),min(1.,foco*2.8))*alba*(.45+.55*alba)+vec3(.80,.74,1.)*foco*.16*smoothstep(.10,.13,cae+.32*sitio.x)*(1.-smoothstep(.13,.95,cae+.32*sitio.x))+e*vec3(.88,.81,1.)*(.034+.9*fr);
        float largo=dot(pos.xy+r.xy/max(r.z,.12)*8.,vec2(.80,.60));
        k+=vec3(.86,.80,1.)*(.030+.10*fr)*smoothstep(1.55,1.95,largo)*(1.-smoothstep(1.9,8.5,largo))*step(0.,r.z);
        k+=lila*c*.055*dif+lila*c*(.22*pow(rl,260.)+.10*pow(rl,36.));
        float canto=1.-frente;
        k+=lila*canto*(.24+1.3*foco+.75*c)*(.45+.75*sol+.6*orilla)+e*canto*.22;
        k+=lila*(.024+.12*foco+.22*c)*exp(d*.42)*frente;
        float aa=max(.6,fwidth(d));
        k+=mix(lila,perla,.4)*(1.-smoothstep(.4,.4+aa*1.2,abs(d+4.4)-.2))*frente*(.05+.42*foco);
      }else if(m==3){
        vec3 e=estudio(pos,r,.06+fino);
        k=vec3(.070,.062,.105)*(.6+.7*sol)+e*vec3(.9,.85,1.)*(.030+.8*fr)+lila*c*(.12*dif+.5*pow(rl,40.));
        float aa=max(.6,fwidth(d)),b=1.-smoothstep(.5,.5+aa*1.2,abs(d+1.7)-.35);
        k+=mix(lila,perla,.25+.5*foco)*b*frente*(.16+.66*foco+.9*c)+lila*(1.-frente)*(.12+.45*foco+.8*c);
        k+=e*(1.-frente)*.16;
      }else if(m==5){
        vec3 e=estudio(pos,r,.22+fino);
        k=vec3(.66,.64,.74)*(.18+.95*sol)+vec3(1.9,1.85,2.1)*par.y*(.35+.75*sol)+e*(.05+.5*fr)+lila*c*dif*.5;
      }else if(m==6){
        k=vec3(.008,.007,.012)+estudio(pos,r,.3)*.02;
      }else{
        vec3 e=estudio(pos,r,.12+fino);
        k=vec3(.125,.115,.168)*(.40+1.25*sol)+e*(.05+.75*fr)+lila*c*(.24*dif+.55*pow(rl,24.));
        k+=e*(1.-frente)*.20+lila*(1.-frente)*(.10+.16*foco);
        float u=loc.x/max(dim.x,1.)*.5+.5;
        enc=ext.x>.5?smoothstep(0.,1.,par.y*1.55-u*.55):par.y;
        vec3 alma=vec3(.80,.745,1.),filo=vec3(.47,.36,.98),alto=perla;
        if(ext.y>.5){alma=vec3(.043,.855,.553);filo=vec3(.01,.46,.30);alto=vec3(.10,.90,.61);}
        float y=loc.y/max(dim.y,1.)*.5+.5;
        fin=mix(alma,alto,smoothstep(.05,.95,y)*.85);
        fin*=.90+.10*smoothstep(0.,-dim.y*.7,d);
        fin=mix(filo*(.62+.62*max(0.,n.y*.6+.4)),fin,smoothstep(.12,.94,nz));
        fin+=(1.-fin)*min(.55,dot(e,vec3(.05))*(.35+2.4*(1.-frente)));
      }
      vec3 s=1.-exp(-k*1.3);
      s=mix(s,fin,enc);
      s+=(ruido(gl_FragCoord.xy)-.5)/255.;
      color=vec4(max(s,0.),1.)*par.w;
    }`;
  const calcoV=comunV+`
    layout(location=0) in vec4 a;
    out vec2 p;
    flat out vec4 dim,tin,ext;
    flat out vec2 que;
    void main(){
      p=a.xy*(i3.xy+i5.w);
      dim=i3;tin=i4;ext=i5;que=vec2(i0.w,i1.w);
      gl_Position=cam(i0.xyz+(i1.xyz*p.x+i2.xyz*p.y)*i3.w);
    }`;
  const calcoF=`#version 300 es
    precision highp float;
    in vec2 p;
    flat in vec4 dim,tin,ext;
    flat in vec2 que;
    out vec4 color;
    float caja(vec2 p,vec2 h,float r){vec2 d=abs(p)-h+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
    float tramo(vec2 p,vec2 a,vec2 b){vec2 e=b-a,f=p-a;return length(f-e*clamp(dot(f,e)/dot(e,e),0.,1.));}
    float ruido(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
    void main(){
      int m=int(que.x+.5);
      float w=max(fwidth(p.x),fwidth(p.y)),aa=.75*w,a=0.;
      vec3 c=tin.rgb;
      vec2 h=dim.xy;
      if(m==0){
        a=1.-smoothstep(-aa,aa,caja(p,h,dim.z));
        c=mix(c,c*vec3(.86,.80,1.),smoothstep(-.2,1.,p.x/h.x)*.8);
        if(tin.w<.999)a*=1.-smoothstep(-aa,aa,p.x-mix(-h.x,h.x,tin.w));
      }else if(m==1||m==2){
        float d=caja(p,h-tin.w*.5,max(0.,dim.z-tin.w*.5)),g=max(tin.w*.5,aa*.7);
        a=(1.-smoothstep(g-aa,g+aa,abs(d)))*min(1.,tin.w/max(w,.001)+.25);
        if(m==2){
          float s=abs(p.y)>h.y-dim.z*.6?p.x:p.y;
          a*=smoothstep(.16,.16+1.6*w/9.,abs(fract(s/9.)-.5)*1.02);
        }
      }else if(m==3){
        float d=min(tramo(p,vec2(-h.x,h.y),vec2(0.,-h.y)),tramo(p,vec2(h.x,h.y),vec2(0.,-h.y)));
        a=1.-smoothstep(tin.w*.5-aa,tin.w*.5+aa,d);
      }else if(m==4){
        vec2 A=vec2(-h.x,.05*h.y),B=vec2(-.28*h.x,-h.y),D=vec2(h.x,h.y);
        float g=clamp(ext.x*2.6,0.,1.),j=clamp(ext.x*1.6-.6,0.,1.),d=tramo(p,A,mix(A+.01,B,g));
        if(j>0.)d=min(d,tramo(p,B,mix(B+.01,D,j)));
        a=1.-smoothstep(tin.w*.5-aa,tin.w*.5+aa,d);
      }else if(m==5){
        float d=length(p)/h.x;
        vec2 e=p/h.x;
        float halo=pow(max(0.,1.-d),2.2);
        float cola=exp(-abs(e.y)*54.)*pow(max(0.,1.-abs(e.x)),2.2)*step(e.x,0.)*ext.x;
        float nucleo=1.-smoothstep(.015,.052,d);
        a=clamp(halo*.5+exp(-19.*d)+cola*.61+nucleo,0.,1.);
        c=mix(c,vec3(.98,.97,1.),nucleo);
      }else if(m==6){
        float d=caja(p,h,dim.z);
        a=1.-smoothstep(-tin.w*.5,tin.w,d);a*=a;
      }else if(m==7){
        float d=caja(p,h,dim.z);
        a=exp(-max(d,0.)/tin.w)*(1.-smoothstep(ext.w*.55,ext.w,d));
      }else if(m==8){
        float cuerpo=caja(p+vec2(0.,h.y*.32),vec2(h.x,h.y*.62),2.);
        float aro=abs(caja(p-vec2(0.,h.y*.42),vec2(h.x*.58,h.y*.52),h.x*.58))-.85;
        a=1.-smoothstep(-aa,aa,min(cuerpo,max(aro,-p.y)));
      }else if(m==9){
        float d=length(p);
        a=1.-smoothstep(h.x-aa,h.x+aa,d);
        float iris=1.-smoothstep(h.x*.38,h.x*.62,d);
        c=vec3(.002)+vec3(.16,.13,.27)*exp(-abs(d-h.x*.86)*1.4)+vec3(.05,.035,.12)*iris;
        c+=vec3(.75,.72,.95)*exp(-dot(p-vec2(-1.7,2.1),p-vec2(-1.7,2.1))*1.1);
      }else if(m==10){
        a=pow(max(0.,1.-length(p/h)),2.2);
      }else{
        a=1.-smoothstep(1.1-aa,1.1+aa,tramo(p,vec2(0.,-h.y),vec2(0.,h.y)));
        a=max(a,1.-smoothstep(1.1-aa,1.1+aa,min(tramo(p,vec2(-h.x,h.y*.36),vec2(h.x,h.y*.36)),tramo(p,vec2(-h.x,-h.y*.36),vec2(h.x,-h.y*.36)))));
      }
      a*=que.y;
      if(m==5||m==7||m==10)a=max(0.,a+(ruido(gl_FragCoord.xy)-.5)/255.*step(.002,a));
      color=vec4(c,1.)*a;
    }`;
  const paralelo=gl.getExtension('KHR_parallel_shader_compile');
  let activo=false,fijo=false,promesa,ultima,anterior='',calidad=1,lentos=0,espera=0,resuelve;
  let P1,P2,vaoS,mallas;
  let pausa=0;
  const mueve=()=>{pausa=performance.now()+130};
  const descanso=()=>new Promise((ok,no)=>{const desde=performance.now(),frena=()=>pausa>performance.now()&&performance.now()-desde<34;
    const fin=()=>frena()?ver():fijo?no(Error('contexto perdido')):ok();
    const ver=()=>{
      const falta=pausa-performance.now();
      if(frena())return void setTimeout(ver,Math.min(falta,34-(performance.now()-desde))+1);
      if(window.requestIdleCallback)requestIdleCallback(fin,{timeout:60});
      else(window.ESCENAS_TIC||setTimeout)(fin,12);
    };
    ver();
  });
  async function programa(v,f,nombres){
    const p=gl.createProgram();
    for(const [tipo,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      await descanso();
      const sh=gl.createShader(tipo);
      gl.shaderSource(sh,s);gl.compileShader(sh);gl.attachShader(p,sh);gl.deleteShader(sh);
    }
    gl.linkProgram(p);
    do await descanso();while(paralelo&&gl.getProgramParameter(p,paralelo.COMPLETION_STATUS_KHR)===false);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(p)+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join('\n'));
    return {p,u:Object.fromEntries(nombres.map(n=>[n,gl.getUniformLocation(p,n)]))};
  }
  function respaldo(){
    if(fijo)return;
    fijo=true;activo=false;resuelve?.(false);alRespaldo();
  }
  canvas.addEventListener('webglcontextlost',respaldo,{once:true});
  async function iniciar(){
    const cam=['q','mira','lente','centro'];
    [P1,P2]=await Promise.all([programa(solidoV,solidoF,[...cam,'ojo','luz','fuerza']),programa(calcoV,calcoF,cam)]);
    await descanso();
    const sube=(tipo,d,uso=gl.STATIC_DRAW)=>{const b=gl.createBuffer();gl.bindBuffer(tipo,b);gl.bufferData(tipo,d,uso);return b};
    mallas=[malla(16,6),malla(6,4),{v:new Float32Array([-1,-1,0,0, 0,0,0,0, 1,-1,0,0, 0,0,0,0, -1,1,0,0, 0,0,0,0, 1,1,0,0, 0,0,0,0]),i:new Uint16Array([0,1,2,2,1,3])}].map(g=>{
      const vao=gl.createVertexArray();gl.bindVertexArray(vao);
      sube(gl.ARRAY_BUFFER,g.v);
      for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16)}
      sube(gl.ELEMENT_ARRAY_BUFFER,g.i);
      const inst=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,inst);
      for(let i=2;i<8;i++){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1);gl.vertexAttribPointer(i,4,gl.FLOAT,false,N*4,(i-2)*16)}
      gl.bindVertexArray(null);
      return {vao,inst,n:g.i.length};
    });
    gl.bindBuffer(gl.ARRAY_BUFFER,null);
  }
  function prepara(){
    return promesa??=new Promise(ok=>{
      resuelve=ok;
      addEventListener('scroll',mueve,{passive:true,capture:true});
      iniciar().then(()=>{if(fijo)return;activo=true;if(ultima)pinta(ultima);ok(true)})
        .catch(e=>{console.error(e);respaldo()})
        .finally(()=>removeEventListener('scroll',mueve,true));
    });
  }
  const R=8;
  const tamano=()=>[canvas.clientWidth||1,canvas.clientHeight||1];
  function encuadre(t){
    const [w,h]=tamano(),alto=w<h;
    const base=alto?2.4*min(1,h/w/2.05):min(1,1.6*h/w)*w/min(w,1.6*h);
    const zoom=base*pista(t,alto
      ?[[0,.90],[.07,.96],[.10,1.01],[.19,1.01],[.225,1.12],[.30,1.27],[.375,1.27],[.415,1.0],[.45,.93],[.58,.555],[.725,.555],[.80,.90],[.9,.93]]
      :[[0,.94],[.07,1.0],[.10,1.09],[.19,1.09],[.225,1.22],[.30,1.38],[.375,1.38],[.415,1.05],[.45,.96],[.58,.605],[.725,.605],[.80,1.02],[.9,1.06]]);
    const y=pista(t,alto
      ?[[0,0],[.07,0],[.19,0],[.225,.62],[.30,.98],[.375,.98],[.415,.05],[.46,0]]
      :[[0,0],[.07,.05],[.10,.02],[.19,-.04],[.225,.95],[.30,1.22],[.375,1.22],[.415,.08],[.46,0]]);
    const x=alto?0:pista(t,[[.19,0],[.30,-.42],[.375,-.42],[.415,0],[.46,0],[.58,-.60],[.725,-.60],[.80,-.10]]);
    return {az:pista(t,[[0,.05],[.3,-.03],[.45,0],[.6,.03],[.72,-.03],[.8,0]]),el:pista(t,[[0,.05],[.45,.02],[.8,0]]),
      zoom,mira:[x,y,0],luz:escena(t).luz,alcance:pista(t,[[0,3.1],[.45,3.1],[.58,4.6],[.72,4.6],[.8,3.6]]),
      brillo:pista(t,[[0,1.25],[.9,1.25],[.96,0]]),base:.5,separa:0,fondo:1,
      fuga:pista(t,[[0,.30],[.45,.28],[.58,.10],[.72,.10],[.80,.32]]),centro:alto?[0,-1/3]:[1/3,0]};
  }
  function vista(o){
    const [w,h]=tamano(),f=min(w,1.6*h)*o.zoom,Q=[cos(o.az),sin(o.az),cos(o.el),sin(o.el)];
    const X=[Q[0],0,Q[1]],U=[Q[1]*Q[3],Q[2],-Q[0]*Q[3]],Z=[-Q[1]*Q[2],Q[3],Q[0]*Q[2]];
    return {w,h,f,Q,X,U,Z,pxu:f/2/R,ojo:mas(o.mira,Z,R/max(.02,o.fuga)),c:[w/2*(1+o.centro[0]),h/2*(1-o.centro[1])],o};
  }
  function aPx(V,p){
    const d=mas(p,V.o.mira,-1),k=1/(1-punto3(d,V.Z)/R*V.o.fuga);
    return [V.c[0]+punto3(d,V.X)*V.pxu*k,V.c[1]-punto3(d,V.U)*V.pxu*k];
  }
  const dePx=(V,x,y)=>mas(mas(V.o.mira,V.X,(x-V.c[0])/V.pxu),V.U,-(y-V.c[1])/V.pxu);
  function destino(){
    const [w,h]=tamano(),alto=w<h;
    return [-1,0,1].map(i=>alto?{x:w/2,y:h*(2/3+i*.155),r:w*.137}:{x:w*(2/3+i*.16),y:h/2,r:min(w,1.6*h)*.072});
  }
  function escena(t){
    const [w,h]=tamano(),alto=w<h;
    const acuesta=paso(.452,.565,t);
    const giroY=pista(t,[[0,-.56],[.05,-.40],[.12,-.30],[.20,-.18],[.29,.10],[.37,.30],[.42,.10],[.47,0]]);
    const Rm=por(por(rx(mez(pista(t,[[0,-.12],[.2,-.05],[.36,-.14],[.45,-.06]]),-1.03,acuesta)),rz(mez(0,alto?-.80:-.90,acuesta)+.05*paso(.58,.72,t))),ry(giroY));
    const sep=paso(.50,.605,t)*(alto?4.95:4.3),fuera=paso(.722,.790,t);
    const capas=[1.5,.5,-.5,-1.5].map((k,i)=>{
      const z=k*sep*paso(.49+i*.008,.60+i*.006,t)+(i===0?paso(.468,.50,t)*.35*(1-paso(.5,.55,t)):0);
      const M=marco([0,0,0],Rm,.01);
      M.o=mas(M.Z.map(v=>v*z),aplica(Rm,[-1.95,4.22,0]));
      if(i!==1)M.o=mas(M.o,[0,i?-1:1,-.7],fuera*(alto?i?3.4:1.8:4.4));
      return M;
    });
    if(t>.722){
      const Rf=por(ry(pista(t,[[.79,-.46],[.90,-.30]])),rx(-.12)),F=marco([0,0,0],Rf,.01);
      F.o=aplica(Rf,[-1.95,4.22,0]);
      capas[1]=entre(capas[1],F,paso(.728,.800,t));
      capas[1].o=mas(capas[1].o,[0,0,-3.2*paso(.912,.985,t)]);
    }
    const tel=marco([0,0,0],Rm,.01),cae=paso(.478,.585,t);
    tel.o=mas(tel.Z.map(v=>-v*(cae*(alto?8:6.6))),aplica(Rm,[-1.95,4.22,0]));
    let dedo;
    if(t<.452)dedo=en(capas[0],...pista(t,DEDO));
    else{
      const D=[[.452,0,346,412,60],[.50,0,330,430,120],[.560,0,195,118,60],[.592,1,118,284,60],[.606,1,216,284,46],[.616,1,278,284,46],[.624,1,330,284,50],[.646,2,331,398,52],[.655,2,331,398,60],[.684,3,196,500,46],[.700,3,250,520,70],[.728,3,250,520,90],
        [.790,1,278,284,72],[.796,1,278,284,58],[.813,1,216,284,60],[.833,1,100,284,60],[.846,1,96,206,58],[.858,1,64,112,58],[.872,1,226,112,58],[.892,1,195,762,60],[.905,1,195,762,60]];
      let i=1;while(i<D.length-1&&D[i][0]<t)i++;
      const [a,c1,...p]=D[i-1],[b,c2,...q]=D[i];
      const A=en(capas[c1],...p),B=en(capas[c2],...q);
      const k=paso(a,b,t);
      dedo=A.map((v,j)=>mez(v,B[j],k));
    }
    return {alto,capas,tel,cae,sep,luz:dedo,salida:en(capas[1],195,762,58)};
  }
  function componer(t,V3){
    fino.n=chico.n=calcos.n=0;grupos=[];
    const E=escena(t),{capas,tel}=E,queda=1-paso(.918,.966,t),aire=V3.o.fondo*(1-paso(.940,.992,t));
    grupo();
    const cara={o:[0,0,0],X:V3.X,U:V3.U,Z:V3.Z,s:.01};
    const atras=(p,s,a,c=LILA)=>{if(a>.004)calco({...cara,o:p},C.aura,0,0,s,s,{z:0,c,a})};
    atras([0,.3,-4],3000,.23*aire,AIRE);
    atras([0,.2,-4],1500,.24*aire,AIRE);
    if(queda>.01){
      const aTel=1-paso(.53,.585,t),fueraA=1-paso(.724,.772,t);
      const abre=i=>paso(.505+i*.006,.545+i*.006,t);
      if(aTel>.01){grupo();telefono(tel,{a:aTel,vidrio:1-paso(.478,.49,t)})}
      const suelta=paso(.47,.56,t);
      const forma={w:mez(404,390,suelta),h:mez(858,844,suelta),r:mez(60,52,suelta),alto:mez(4.4,11,suelta)},firme=paso(.735,.80,t);
      for(const i of [3,2,1]){
        const n=abre(i),a=n*(i===1?queda:fueraA);
        if(a<.012)continue;
        grupo({encima:t>.7});
        const cerca=pulso([0,.575,.636,.672][i],[0,.592,.648,.686][i],.70,.72,t);
        vidrio(capas[i],{...forma,...(i===1?{alto:11+11*firme,w:390+26*firme,h:844+26*firme,r:52+8*firme}:{}),a,foco:.26+.5*(i===1?max(cerca,.7*firme):cerca)});
        const v=a*paso(.35,1,n);
        if(i===1)capaComponentes(capas[1],t,v);
        else(i===2?capaReglas:capaPermisos)(capas[i],t,v);
      }
      if(t>.505){
        grupo();
        const n=paso(.35,1,abre(1))*queda;
        for(const p of KIT)PIEZA[p.k](sub(capas[1],p.x,p.y),{...estadoKit(p,t),w:p.w,z:12+26*prende(p,t),alto:17,a:n});
      }
      const aP=(t<.5?1:fueraA);
      if(aP>.01){
        grupo({encima:t>.7});
        vidrio(capas[0],{...forma,a:aP,foco:.14*suelta+.14*pulso(.545,.565,.70,.72,t)});
        const M=capas[0];
        if(aP>.99)pantalla(M,t,1);
        else pantallaFinal(M,t,aP);
      }
    }
    luciernagas(t,E,V3,cara);
    cierra();
    return E;
  }
  function pantallaFinal(M,t,a){
    const f0=fino.n,s0=chico.n,c0=calcos.n;
    pantalla(M,t,1);
    for(const [L,d] of [[fino,f0],[chico,s0],[calcos,c0]])for(let i=d;i<L.n;i++)L.d[i*N+7]*=a;
  }
  function trio(t,V3,E){
    const A=aPx(V3,E.salida);
    return destino().map((l,i)=>{
      const c=[.20,-.05,-.20][i],k=paso(.908+i*.007,.978+i*.009,t);
      const dx=l.x-A[0],dy=l.y-A[1],m=[A[0]+dx/2-dy*c,A[1]+dy/2+dx*c];
      const en2=k=>{const j=1-k;return [j*j*A[0]+2*j*k*m[0]+k*k*l.x,j*j*A[1]+2*j*k*m[1]+k*k*l.y]};
      const p=en2(k),q=en2(max(0,k-.02)),v=[p[0]-q[0],p[1]-q[1]];
      return {x:p[0],y:p[1],r:l.r*mez(.62,1,k),opacidad:paso(.904,.912,t),vuelo:sin(PI*k),
        angulo:Math.atan2(v[1],v[0]),estela:min(1.1,hypot(...v)/l.r*9)*(1-paso(.8,.99,k))};
    });
  }
  function luciernagas(t,E,V3,cara){
    grupo({libre:true});
    const orbe=(p,px,a,cola=0,ang=0)=>{
      if(a<.01)return;
      const M=ang?girado({...cara,o:p,s:1/V3.pxu},ang):{...cara,o:p,s:1/V3.pxu};
      calco(M,C.destello,0,0,px*2,px*2,{z:0,c:LILA,a,q:cola,m:0});
    };
    const u=destino()[0].r;
    orbe(E.luz,u*pista(t,[[0,.86],[.1,1.02],[.3,1.12],[.45,.9],[.6,.62],[.74,.62],[.80,.9],[.892,.9],[.908,1.3]]),(1-paso(.908,.926,t))*(t<.006?paso(-.01,.006,t):1));
    if(t>.9)for(const l of trio(t,V3,E)){
      const s=l.r*7/V3.pxu/cara.s;
      calco({...cara,o:dePx(V3,l.x,l.y)},C.aura,0,0,s,s,{z:0,c:AIRE,a:.15*l.vuelo*V3.o.fondo});
      orbe(dePx(V3,l.x,l.y),l.r,l.opacidad,l.estela,l.angulo);
    }
  }
  function estado(){
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.drawBuffers([gl.BACK]);
    for(const c of [gl.CULL_FACE,gl.STENCIL_TEST,gl.SCISSOR_TEST,gl.POLYGON_OFFSET_FILL,gl.SAMPLE_ALPHA_TO_COVERAGE,gl.SAMPLE_COVERAGE,gl.RASTERIZER_DISCARD])gl.disable(c);
    gl.enable(gl.DITHER);gl.enable(gl.BLEND);gl.enable(gl.DEPTH_TEST);
    gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.colorMask(true,true,true,true);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.depthRange(0,1);gl.clearDepth(1);
  }
  function dibuja(t,o,W,H,alfa){
    const V3=vista(o);
    componer(t,V3);
    estado();
    gl.viewport(0,0,W,H);
    gl.clearColor(0,0,0,alfa?0:1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    for(const {p,u} of [P1,P2]){
      gl.useProgram(p);
      gl.uniform4fv(u.q,V3.Q);gl.uniform3fv(u.mira,o.mira);
      gl.uniform4f(u.lente,V3.f/V3.w,V3.f/V3.h,R,o.fuga);gl.uniform2fv(u.centro,o.centro);
    }
    gl.useProgram(P1.p);
    gl.uniform3fv(P1.u.ojo,V3.ojo);gl.uniform3fv(P1.u.luz,o.luz);gl.uniform3f(P1.u.fuerza,o.alcance,o.brillo,o.base);
    [fino,chico,calcos].forEach((L,i)=>{
      gl.bindBuffer(gl.ARRAY_BUFFER,mallas[i].inst);
      gl.bufferData(gl.ARRAY_BUFFER,L.d.subarray(0,L.n*N),gl.DYNAMIC_DRAW);
    });
    const tanda=(m,[ini,n])=>{
      if(!n)return;
      gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.inst);
      for(let i=2;i<8;i++)gl.vertexAttribPointer(i,4,gl.FLOAT,false,N*4,ini*N*4+(i-2)*16);
      gl.drawElementsInstanced(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0,n);
    };
    for(const g of grupos){
      gl.depthMask(true);
      if(g.encima)gl.clear(gl.DEPTH_BUFFER_BIT);
      if(g.f[1]+g.s[1]){gl.useProgram(P1.p);tanda(mallas[0],g.f);tanda(mallas[1],g.s)}
      if(g.c[1]){gl.useProgram(P2.p);gl.depthMask(false);if(g.libre)gl.disable(gl.DEPTH_TEST);tanda(mallas[2],g.c);gl.enable(gl.DEPTH_TEST)}
    }
    gl.depthMask(true);gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);
  }
  function visible(){
    const b=canvas.getBoundingClientRect();
    return !document.hidden&&b.width&&b.height&&b.top<innerHeight&&b.bottom>0&&b.left<innerWidth&&b.right>0;
  }
  function pinta(op={}){
    ultima=op;
    if(!activo||fijo||gl.isContextLost()||!visible())return;
    const {t:valor=0,camara:externa,transparente:alfa=transparente,forzar,...ajustes}=op;
    const t=reloj(valor),o={...encuadre(t),...externa,...ajustes};
    const [w,h]=tamano();
    const dpr=min(devicePixelRatio||1,w<h?2:1.5,sqrt(2.5e6/(w*h)))*(window.ESCENAS_NITIDO||calidad);
    const W=max(1,floor(w*dpr)),H=max(1,floor(h*dpr)),clave=JSON.stringify([W,H,t,o,alfa]);
    if(clave===anterior&&!forzar&&!externo)return;
    anterior=clave;
    if(W!==canvas.width||H!==canvas.height){canvas.width=W;canvas.height=H}
    const ini=performance.now();
    dibuja(t,o,W,H,alfa);
    if(adaptar&&!espera)espera=requestAnimationFrame(()=>{
      espera=0;
      if(document.hidden)return;
      lentos=window.ESCENAS_ARMANDO||window.ESCENAS_NITIDO>=1?0:performance.now()-ini>(calidad<1?110:45)?lentos+1:0;
      if(lentos>=10){lentos=0;if(calidad===1){calidad=.67;window.ESCENAS_BAJA=true}else respaldo()}
    });
  }
  if(!externo)document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ultima){anterior='';pinta(ultima)}});
  function anclas(valor,externa){
    const t=reloj(valor),V3=vista({...encuadre(t),...externa}),{capas,alto}=escena(t);
    return ['Screen','Components','Rules','Permissions'].map((nombre,i)=>{
      const solo=i===1&&t>.76,k=[.560,.592,.640,.676][i];
      const [x,y]=aPx(V3,solo?en(capas[i],alto?16:390,alto?0:40):en(capas[i],alto?0:390,alto?844:0));
      return {nombre,x:x+(alto?solo?0:-6:solo?40:22),y:y-(alto?solo?25:60:0),
        opacidad:solo?pulso(.796,.812,.900,.918,t):pulso(k-.012,k+.006,.720,.734,t)};
    });
  }
  function luces(valor,externa){
    const t=reloj(valor),V3=vista({...encuadre(t),...externa});
    return trio(t,V3,escena(t)).map(({x,y,r,opacidad})=>({x,y,r,opacidad}));
  }
  function ritmo(valor){
    const t=reloj(valor);
    return {forms:paso(.113,.177,t),loans:paso(.306,.362,t),creditop:paso(.391,.414,t),mano:pulso(.790,.812,.905,.930,t),frase:1-paso(.915,.945,t)};
  }
  return {pinta,prepara,camara:t=>encuadre(reloj(t)),anclas,luces,ritmo,radio:R,
    get cuenta(){return {solidos:fino.n+chico.n,calcos:calcos.n,triangulos:mallas?fino.n*mallas[0].n/3+chico.n*mallas[1].n/3+calcos.n*2:0,grupos:grupos.length}}};
}
return Creditop3D;
})();
