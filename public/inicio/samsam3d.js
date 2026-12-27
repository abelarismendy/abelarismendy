const Samsam3D = (() => {
function Samsam3D(canvas,{transparente=true,gl:externo=null,alRespaldo=()=>{},adaptar=true}={}){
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
  function eje([x,y,z],a){
    const c=cos(a),s=sin(a),k=1-c;
    return [[c+x*x*k,y*x*k+z*s,z*x*k-y*s],[x*y*k-z*s,c+y*y*k,z*y*k+x*s],[x*z*k+y*s,y*z*k-x*s,c+z*z*k]];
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
  const TIPO={lleno:0,trazo:1,guion:2,flecha:3,chulo:4,destello:5,sombra:6,halo:7,candado:8,lente:9,aura:10,signo:11};
  function calco(M,tipo,x,y,w,h,{z=.6,r=0,c=LUZ,a=1,p=1,q=0,g=0,m=4}={}){
    if(a<.006)return;
    mete(calcos,[...en(M,x,y,z),tipo,...M.X,a,...M.U,0,w/2,h/2,min(r,w/2,h/2),M.s,...c,p,q,g,0,m]);
  }
  const barra=(M,x,y,w,h,o={})=>calco(M,TIPO.lleno,x+w/2,y,w,h,{r:h/2,...o});
  function sombra(M,w,h,r,z,alto,a){
    const e=z+alto;
    calco(M,TIPO.sombra,e*.22,e*.42,w,h,{z:.3,r,c:NEGRO,a:.82*a,p:5+e*.9,m:10+e*2});
  }
  function barraEstado(M,a){
    calco(M,TIPO.lente,195,17,15,15,{r:8,a});
    barra(M,38,18,30,6,{c:LUZ,a:.62*a});
    calco(M,TIPO.trazo,340,18,22,11,{r:3.6,c:LUZ,a:.5*a,p:1.2});
    barra(M,331.5,18,11,6,{r:2,c:LUZ,a:.62*a});
    for(let i=0;i<3;i++)barra(M,306+i*6,20-i*1.6,3.4,5+i*3.2,{r:1.4,c:LUZ,a:.6*a});
    barra(M,128,831,134,4.6,{c:LUZ,a:.5*a});
  }
  const textos=(M,a,filas)=>{for(const [x,y,w,h,br=.94,c=LUZ] of filas)barra(M,x,y,w,h,{c,a:br*a})};
  const FILAS=[[195,60,72,72,7,36,3,3,.42],[142,168,236,14,1.2,7,.6,2,0],[195,252,342,48,8,16,2.6,3,.3],[195,324,342,48,15,16,4.5,2,0]];
  const BARRAS=[[149,116,92,8,.5,LILA],[24,168,236,14,.94,LUZ],[64,252,82.08,8,.17,LILA],[148.83,324,92.34,8,.34,LUZ]];
  function curva(claves){
    return u=>{
      let i=1;while(i<claves.length-1&&claves[i][0]<u)i++;
      const a=claves[i-1],b=claves[i],p=claves[i-2]||a,q=claves[i+1]||b,h=b[0]-a[0],k=lim((u-a[0])/h);
      const m1=(b[1]-p[1])/((b[0]-p[0])||1)*h,m2=(q[1]-a[1])/((q[0]-a[0])||1)*h,k2=k*k,k3=k2*k;
      return (2*k3-3*k2+1)*a[1]+(k3-2*k2+k)*m1+(3*k2-2*k3)*b[1]+(k3-k2)*m2;
    };
  }
  const serie=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1),i));
  function taller(){
    const v=[],ix=[];
    function rejilla(P,{ciclo=false,lazo=false,mat=0,ao=1}={}){
      const m=P.length,n=P[0].length,b=v.length/8,nor=P.map(f=>f.map(()=>[0,0,0])),val=(x,f,i)=>typeof x==='function'?x(f,i):x;
      const cara=(...c)=>{
        const [p,q,r]=c.map(([f,i])=>P[f][i]),k=cruz(mas(q,p,-1),mas(r,p,-1));
        for(const [f,i] of c)for(let j=0;j<3;j++)nor[f][i][j]+=k[j];
        ix.push(...c.map(([f,i])=>b+f*n+i));
      };
      for(let f=0;f<m-1;f++)for(let i=0;i<(ciclo?n:n-1);i++){
        const s=(i+1)%n;
        cara([f,i],[f+1,i],[f,s]);cara([f,s],[f+1,i],[f+1,s]);
      }
      for(const f of [0,m-1])if(P[f].every(p=>hypot(...mas(p,P[f][0],-1))<1e-5)){
        const s=nor[f].reduce((a,x)=>mas(a,x),[0,0,0]);nor[f]=nor[f].map(()=>s);
      }
      if(lazo)nor[0]=nor[m-1]=nor[0].map((x,i)=>mas(x,nor[m-1][i]));
      P.forEach((fila,f)=>fila.forEach((p,i)=>v.push(...p,val(mat,f,i),...unidad(nor[f][i]),val(ao,f,i))));
    }
    function tubo(P,ra,rb=ra,{L=8,cierra=false,ref=[0,0,1],mat=0,ao=1,punta=.55}={}){
      const n=P.length,filas=P.map((p,i)=>{
        const T=unidad(mas(P[cierra?(i+1)%n:min(n-1,i+1)],P[cierra?(i+n-1)%n:max(0,i-1)],-1));
        const B=unidad(cruz(T,ref)),A=cruz(B,T),e=cierra?1:i===0||i===n-1?punta:1;
        return serie(L+1,u=>mas(mas(p,A,cos(u*2*PI)*ra*e),B,sin(u*2*PI)*rb*e)).slice(0,L);
      });
      if(cierra)filas.push(filas[0]);
      else{filas.unshift(filas[0].map(()=>P[0]));filas.push(filas[n].map(()=>P[n-1]))}
      rejilla(filas,{ciclo:true,lazo:cierra,mat,ao});
    }
    const marcoR=(a,c,r,k=5)=>[0,1,2,3].flatMap(j=>serie(k,u=>{
      const g=(j+u)*PI/2;return [(j===0||j===3?1:-1)*(a-r)+cos(g)*r,(j<2?1:-1)*(c-r)+sin(g)*r];
    }));
    return {rejilla,tubo,marcoR,malla:()=>({v:new Float32Array(v),i:new Uint16Array(ix)})};
  }
  const punta=(u,p,q=p)=>(1-abs(2*u-1)**(u<.5?p:q))**(1/(u<.5?p:q));
  function zapato(){
    const T=taller(),medio=curva([[0,.125],[.12,.135],[.36,.118],[.55,.142],[.74,.165],[.9,.15],[1,.12]]);
    const w=u=>medio(u)*punta(u,3.2,2.5),sube=u=>.05*max(0,(u-.68)/.32)**2+.012*max(0,1-u/.12)**2;
    const planta=serie(29,u=>.5-.5*cos(PI*u)),vuelta=[...planta.map(u=>[u,1]),...planta.slice(1,-1).reverse().map(u=>[u,-1])];
    const anillo=(d,y,k=1)=>vuelta.map(([u,s])=>[(u-.5)*(1-2*d),y+sube(u),s*max(0,w(u)-d)*k]);
    T.rejilla([anillo(.03,.004,0),anillo(.03,0),anillo(.008,.004),anillo(0,.022),anillo(.001,.028)],{ciclo:true,mat:1});
    T.rejilla([anillo(.004,.028),anillo(-.004,.034),anillo(-.006,.06),anillo(-.001,.085),anillo(.008,.094),anillo(.03,.095)],{ciclo:true,mat:3});
    const alto=curva([[0,.265],[.07,.285],[.18,.245],[.3,.232],[.4,.262],[.5,.245],[.62,.185],[.74,.132],[.86,.105],[.95,.075],[1,.02]]);
    const N=17,arriba=(u,s)=>{
      const yb=.082+sube(u),h=alto(u),wb=max(.0005,w(u)-.008),abre=1-paso(.40,.60,u),k=abs(s),g=s<0?-1:1;
      const f=(1-k)*PI/2,cer=[wb*cos(f)**.72,h*sin(f)**.86];
      const wc=min(wb*.96,.088*punta(max(.001,min(.999,(u-.012)/1.0)),3.4)+.0005),q=lim((1-k)/.5),j=lim((k-.0)/.36);
      let ab;
      if(k>=.5)ab=[mez(wb,wc,q*q*(3-2*q))+.014*sin(PI*q)*min(1,wb/.1),h*q];
      else if(k>.36){const b=(.5-k)/.14;ab=[wc-.024*b*min(1,wc/.05),h+.012*sin(PI*b)]}
      else ab=[max(0,wc-.024*min(1,wc/.05))*j**.6,h-.2*(1-j**2.2)*min(1,wc/.06)];
      const z=mez(cer[0],ab[0],abre),y=mez(cer[1],ab[1],abre);
      return [u-.5+.03*(y/.28)*(1-paso(0,.25,u)),yb+y,g*z];
    };
    const us=serie(34,u=>.004+.99*(.5-.5*cos(PI*u)));
    const dentro=(f,i)=>us[f]<.56&&abs(i-N)/N<.37;
    T.rejilla(us.map(u=>serie(2*N+1,s=>arriba(u,2*s-1))),{mat:(f,i)=>dentro(f,i)?2:us[f]<.17&&abs(i-N)/N>.5?1:0,ao:(f,i)=>dentro(f,i)?.5:.62+.38*lim((1-abs(i-N)/N)*5)});
    T.tubo([[.13,.275,0],[.05,.325,0],[-.02,.352,0],[-.085,.375,0],[-.13,.405,0],[-.15,.42,0]],.062,.013,{L:10,punta:.8});
    for(let i=0;i<5;i++){
      const u=.445+i*.045,y=.094+alto(u)+.022-.012*(i===0),l=.082-.004*i;
      T.tubo(serie(7,k=>{const z=(2*k-1);return [u-.5+.012*z,y-.026*z*z,z*l]}),.0095,.0075,{L:6,ref:[0,1,0],mat:3});
    }
    return T.malla();
  }
  function camisa(){
    const T=taller(),A=.37,cuello=x=>.15*sqrt(max(0,1-(x/.158)**2));
    const hombro=x=>.935-.085*(max(0,abs(x)-.16)/(A-.16))**1.25;
    const hoja=(z0,e,grosor,corre,baja,frente)=>{
      const nx=36,ny=30;
      T.rejilla(serie(ny,b=>serie(nx,a=>{
        const x0=(2*a-1)*A*e,esc=cuello(x0)*(baja>.015?.1:1),yt=hombro(x0)-esc-baja,y=b*yt;
        const db=min(y,hombro(x0)-baja-y)/.045,cur=db<1?.035*(1-sqrt(1-(1-max(0,db))**2)):0,x=x0*(1-cur/A);
        const d=min(A*e-abs(x0),y,yt-y),k=min(1,d/.05),z=grosor*sqrt(max(0,1-(1-k)**2));
        const r=hypot(x0,y-.92),g=Math.atan2(x0,.92-y),sisa=abs(x0)-(.285+.075*lim((.88-y)/.30)**2);
        const tela=k*(.0105*sin(g*9+1.3)*lim((r-.12)*3)*lim((.95-r)*2)+.0055*sin(13*y-7*x0));
        const cose=frente&&y>.52?-.011*Math.exp(-((sisa/.013)**2))+.007*lim(sisa/.02)*k:0;
        return [x+corre,y,z0+z+(frente?tela+cose:0)];
      })),{ao:(f,i)=>.6+.4*min(1,min(f,ny-1-f,i,nx-1-i)/2)});
    };
    hoja(.012,1,.05,0,0,true);hoja(-.040,1.025,.05,.004,.012,false);hoja(-.092,1.0,.05,-.006,.02,false);
    T.rejilla(serie(3,b=>serie(12,a=>[(2*a-1)*A*.97,.01+b*.86,-.092])),{mat:0,ao:.6});
    const aro=k=>serie(29,u=>{const g=2*PI*u,f=sin(g);return [-.172*cos(g)*k,.925-(f>0?.165*f**.9:.045*(-f)**.8)*k,.012+(f>0?.052:.048)*f]}).slice(0,28);
    T.rejilla([aro(1).map(([x,y])=>[x,y,-.03]),aro(0).map(()=>[0,.88,-.03])],{ciclo:true,mat:2,ao:.6});
    T.tubo(aro(1),.012,.019,{L:8,cierra:true,mat:3});
    return T.malla();
  }
  function bolso(){
    const T=taller(),a=curva([[0,.41],[.3,.40],[.56,.335]]),c=curva([[0,.15],[.2,.155],[.56,.082]]);
    const anillo=(y,d,k=1)=>T.marcoR(a(y)-d,c(y)-d,min(.06,c(y)-d-.002)).map(([x,z])=>[x*k,y,z*k]);
    T.rejilla([anillo(.004,.03,0),anillo(0,.03),anillo(.006,.008),anillo(.025,0),anillo(.12,0),anillo(.26,0),anillo(.40,0),anillo(.52,0),anillo(.55,.008),anillo(.56,.02),anillo(.558,.02,0)],{ciclo:true,mat:0,ao:f=>f<3?.55:1});
    const lado=[[.40,-.122],[.50,-.108],[.562,-.088],[.586,-.04],[.590,.03],[.572,.085],[.51,.115],[.42,.136],[.33,.152],[.27,.160],[.235,.163],[.215,.163],[.206,.158],[.206,.145]];
    T.rejilla(lado.map(([y,z],f)=>serie(21,u=>{
      const s=2*u-1,aw=a(max(.2,min(.56,y)))+.006,corte=y<.29?.085*(1-sqrt(max(0,1-((.29-y)/.085)**2))):0,x=s*(aw-corte);
      const canto=.028*max(0,(abs(s)-.93)/.07)**2;
      return [x,y,z>0?z-canto:z+canto];
    })),{mat:1});
    T.tubo(serie(21,u=>{const g=PI*u;return [-.205*cos(g),.555+.31*sin(g)**.72,0]}),.02,.02,{L:9,ref:[0,0,1],mat:3});
    for(const s of [-1,1])T.tubo([[s*.205,.545,0],[s*.205,.60,0]],.03,.03,{L:10,mat:3,punta:.8});
    const disco=(r,z)=>serie(17,u=>[r*cos(2*PI*u),.262+r*sin(2*PI*u),z]).slice(0,16);
    T.rejilla([disco(.036,.155),disco(.036,.176),disco(.030,.184),disco(.018,.184),disco(.014,.179),disco(0,.179)],{ciclo:true,mat:3});
    return T.malla();
  }
  function gafas(){
    const T=taller(),Y=.165,cae=(x,y)=>[x,Y+y,.02-.22*x*x];
    for(const s of [-1,1]){
      const borde=k=>serie(33,u=>{
        const g=2*PI*u,cx=abs(cos(g))**.74*Math.sign(cos(g)),cy=abs(sin(g))**.78*Math.sign(sin(g)),y=.15*cy;
        return cae(s*.245+.198*cx*(1+.10*cy)*k,(y+.012*cx*s)*k+.006);
      }).slice(0,32);
      T.tubo(borde(1),.019,.017,{cierra:true,L:8});
      const lente=(k,z)=>borde(k).map(p=>[p[0],p[1],p[2]+z]);
      T.rejilla([lente(.97,-.002),lente(.7,.008),lente(.35,.013),lente(0,.014)],{ciclo:true,mat:4});
      T.tubo([cae(s*.435,.088),mas(cae(s*.468,.09),[0,0,-.008]),[s*.474,Y+.09,-.06]],.021,.024,{L:8,ref:[0,1,0],punta:.8});
      T.tubo([[s*.474,Y+.09,-.045],[s*.472,Y+.09,-.2],[s*.468,Y+.088,-.40],[s*.462,Y+.08,-.56],[s*.455,Y+.045,-.66],[s*.448,Y-.02,-.74],[s*.444,Y-.07,-.785]],.019,.010,{L:8,ref:[0,1,0]});
    }
    T.tubo(serie(9,u=>cae((2*u-1)*.062,.058+.016*sin(PI*u))),.017,.014,{L:8});
    return T.malla();
  }
  const MODELOS=[gafas,camisa,bolso,zapato];
  const ALTO=[.33,.94,.88,.43],MIRA=[[-.30,0],[-.24,-.13],[-.42,0],[-.62,0]];
  const COLS=8;
  let plano;
  function mide(){
    const [w,h]=tamano(),alto=w<h;
    if(plano?.alto===alto)return plano;
    const P=alto
      ?{W:632,H:1000,filas:2,esc:[1.20,1.50,1.40,1.42],vano:[.60,1.50,1.36,.75],arriba:.22,cel:1.40}
      :{W:836,H:604,filas:1,esc:[1.0,1.32,1.27,1.34],vano:[.80,1.56,1.52,.98],arriba:.24,cel:.965};
    P.alto=alto;P.E=.13;P.fondo=1.2;
    const n=COLS/P.filas;
    P.baldas=[];let y=P.H/200-P.arriba;
    for(let k=0;k<4;k++)for(let f=0;f<P.filas;f++){y-=P.vano[k];P.baldas.push({k,f,y,alto:P.vano[k]});y-=P.E}
    let s=20;const azar=(a=0,b=1)=>{s=s*16807%2147483647;return a+(b-a)*s/2147483647};
    P.cosas=[];
    for(let c=0;c<n;c++){
      const orden=P.baldas.map((b,i)=>[azar(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
      orden.forEach((bi,j)=>{
        const b=P.baldas[bi],m=P.baldas.length,S=P.esc[b.k],x=(c-(n-1)/2)*P.cel,aire=max(.06,min(.34,.8*(b.alto-ALTO[b.k]*S)));
        P.cosas.push({k:b.k,S,fin:[x,b.y,.62],aire,balda:bi,col:c,
          caos:[x+azar(-.55,.95)*P.cel,((j+.5)/m-.5)*-(P.H/100+.3)+azar(-.5,.5)*P.H/100/m,azar(.1,3.1)],
          eje:unidad([azar(-1,1),azar(-1,1),azar(-.7,.7)]),giro:azar(.9,2.5)*(azar()<.5?-1:1),ronda:azar(),
          lejos:azar(26,60),tarda:azar(0,.055)});
      });
    }
    return plano=P;
  }
  const RACK={R:631.298,x:[-44,-68],y:[157,139,122,105,88,60,43,8],z:i=>[-106-61.5*i,-154-61.5*i]};
  function aRedes(o,p){
    const [w,h]=tamano(),f=min(w,1.6*h)*o.zoom/2/RACK.R,d=mas(p,o.mira,-1),c=cos(o.az),s=sin(o.az);
    const X=d[0]*c+d[2]*s,Z=-d[0]*s+d[2]*c,Y=d[1]*cos(o.el)-Z*sin(o.el),k=o.des||[0,0];
    return [w/2*(1+k[0])+X*f,h/2*(1-k[1])-Y*f];
  }
  function redesFin(){
    const [w,h]=tamano(),r=paso(1.15,.48,w/h);
    return {az:mez(3.9,3.21,r),el:mez(.6,1.15,r),mira:[-10,10,0],zoom:mez(min(.98,1.56/min(1.6,w/h)),1.81,r)};
  }
  function trazos(P){
    if(P.trazos)return P.trazos;
    const L=[],W=P.W/200-.35,D=P.fondo,mitad=[P.W/200-.06,P.H/200-.06];
    for(let i=0;i<5;i++){
      const [z0,z1]=RACK.z(i),x0=mez(-W,W,i/5),x1=mez(-W,W,(i+1)/5);
      RACK.y.forEach((y,j)=>{
        const b=P.baldas[P.filas===2?j:j>>1],abajo=P.filas===1&&j&1;
        L.push([[RACK.x[0],y,z0],[RACK.x[0],y,z1],[x0,b.y-(abajo?P.E:0),D],[x1,b.y-(abajo?P.E:0),D],1]);
        if(j%2===0)L.push([[RACK.x[1],y,z0],[RACK.x[0],y,z0],[x0,b.y,abajo?D:0],[i?x0:-W,b.y,D],.6]);
      });
      [[0,z0],[0,z1],[1,z0],[1,z1]].forEach(([q,z],j)=>{
        const p=[RACK.x[q],8,z],a=[RACK.x[q],157,z],[X,Y]=mitad,lado=i===0&&j<2?-1:i===4&&j>1?1:0,y=j%2?Y:-Y;
        const m=i===0||i===4?[0,1]:j<2?[0,.5]:[.5,1],xa=mez(-X,X,(i+m[0])/5),xb=mez(-X,X,(i+m[1])/5);
        L.push([p,a,...(lado?[[lado*X,min(0,y),0],[lado*X,max(0,y),0]]:[[xa,y,0],[xb,y,0]]),.8]);
      });
    }
    return P.trazos=L;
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
  const cosaV=comunV+`
    layout(location=0) in vec4 a;
    layout(location=1) in vec4 b;
    out vec3 pos,nor;
    out float ao;
    out float mat;
    flat out vec4 par;
    void main(){
      vec3 X=i1.xyz,U=i2.xyz,Z=cross(X,U),q=a.xyz*i3.xyz,n=b.xyz/i3.xyz;
      pos=i0.xyz+(X*q.x+U*q.y+Z*q.z)*i0.w;
      nor=X*n.x+U*n.y+Z*n.z;
      ao=b.w;mat=a.w;par=vec4(i1.w,i2.w,i3.w,i4.x);
      gl_Position=cam(pos);
    }`;
  const cosaF=solidoF.slice(0,solidoF.indexOf('void main')).replace(/in vec3 pos,loc;[^]*?flat in vec4 dim,par,ext;/,'in vec3 pos,nor;in float ao;in float mat;flat in vec4 par;')
    .replace('out vec4 color;','out vec4 color;uniform vec4 haz;')+`
    void main(){
      int m=int(mat+.5);
      vec3 n=normalize(nor),v=normalize(ojo-pos);
      if(dot(n,v)<0.)n=-n;
      vec3 r=reflect(-v,n);
      float nv=clamp(dot(n,v),0.,1.),fr=pow(1.-nv,5.),orilla=pow(1.-nv,2.6),on=par.x;
      float sol=max(0.,dot(n,normalize(vec3(-.52,.62,.59)))),cielo=.5+.5*n.y;
      vec2 lh=haz.xy-pos.xz;
      float ld=length(lh),c=haz.z*exp(-ld*1.15),dif=max(0.,dot(n.xz,lh/max(ld,.001))*.85+.15);
      vec3 e=estudio(pos,r,m==4?.03:m==1?.12:.26),k;
      if(m==0||m==3){
        vec3 base=m==0?vec3(.83,.765,1.):vec3(.95,.92,1.06);
        k=base*(.15+.20*cielo+1.45*sol*sol+.14*sol)+e*base*.26+lila*orilla*.42;
        k*=mix(vec3(.37,.355,.42),vec3(1.),on);
      }else if(m==1){
        k=vec3(.105,.095,.158)*(.45+1.1*sol)+e*(.055+.6*fr)+lila*orilla*(.30+.35*on);
        k*=mix(.7,1.,on);
      }else if(m==2){
        k=vec3(.030,.026,.045)*(.5+sol);
      }else{
        k=vec3(.030,.026,.050)+vec3(.13,.11,.21)*smoothstep(.35,-.6,n.y+.4*n.x)*.5+e*(.075+.8*fr)+lila*orilla*.3;
        k*=mix(.7,1.,on);
      }
      k+=(m==2?.1:1.)*(m==1||m==4?.45:1.)*(vec3(.80,.74,1.)*c*dif*1.35+lila*c*orilla*1.2);
      k+=lila*par.w*(.10+.9*orilla);
      k*=ao;
      vec3 s=1.-exp(-k*1.3);
      s+=(ruido(gl_FragCoord.xy)-.5)/255.;
      color=vec4(max(s,0.),1.)*par.z;
    }`;
  const paralelo=gl.getExtension('KHR_parallel_shader_compile');
  let activo=false,fijo=false,promesa,ultima,anterior='',calidad=1,lentos=0,espera=0,resuelve;
  let P1,P2,P3,mallas;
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
    [P1,P2,P3]=await Promise.all([
      programa(solidoV,solidoF,[...cam,'ojo','luz','fuerza']),programa(calcoV,calcoF,cam),programa(cosaV,cosaF,[...cam,'ojo','fuerza','haz'])
    ]);
    const sube=(tipo,d,uso=gl.STATIC_DRAW)=>{const b=gl.createBuffer();gl.bindBuffer(tipo,b);gl.bufferData(tipo,d,uso);return b};
    const monta=g=>{
      const vao=gl.createVertexArray();gl.bindVertexArray(vao);
      sube(gl.ARRAY_BUFFER,g.v);
      for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16)}
      sube(gl.ELEMENT_ARRAY_BUFFER,g.i);
      const inst=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,inst);
      for(let i=2;i<8;i++){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1);gl.vertexAttribPointer(i,4,gl.FLOAT,false,N*4,(i-2)*16)}
      gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);
      return {vao,inst,n:g.i.length};
    };
    mallas=[];
    for(const f of [()=>malla(16,6),()=>malla(6,4),
      ()=>({v:new Float32Array([-1,-1,0,0, 0,0,0,0, 1,-1,0,0, 0,0,0,0, -1,1,0,0, 0,0,0,0, 1,1,0,0, 0,0,0,0]),i:new Uint16Array([0,1,2,2,1,3])}),...MODELOS]){
      await descanso();
      mallas.push(monta(f()));
    }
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
    return {az:.05,el:pista(t,[[0,.24],[.2,.20],[.70,.15],[.97,.05]]),
      zoom:base*pista(t,alto?[[0,.84],[.2,.90],[1,.90]]:[[0,.86],[.2,.92],[.72,.92],[1,.94]]),mira:[0,0,0],luz:escena(t).luz,
      alcance:pista(t,[[.2,4.4],[.7,4.4],[.95,3.1]]),brillo:pista(t,[[.17,0],[.23,1.5],[.62,1.5],[.95,1.25]]),base:.5,separa:0,fondo:1,
      fuga:.30,centro:alto?[0,-1/3]:[1/3,0]};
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
  const u0=()=>{const [w,h]=tamano();return w<h?w*.137:min(w,1.6*h)*.072};
  const INI=.2,FIN=.625,VUELO=.082;
  const borde=P=>P.W/200+.62;
  const linea=(P,t)=>{const k=lim((t-INI)/(FIN-INI));return mez(-borde(P),borde(P),mez(k,k*k*(3-2*k),.35))};
  function escena(t){
    const P=mide(),k=paso(.70,1,t);
    const Rm=por(rx(-.12*k),ry(pista(t,[[0,.36],[.2,.24],[.66,-.14],[1,-.56]])));
    const C=marco(aplica(Rm,[(P.alto?0:.48)*(1-paso(.70,.94,t)),0,0]),Rm,.01),M=sub(C,-195,-422);
    const xl=linea(P,t);
    const llega=paso(.66,1,t),dedo=[mez(520,62,paso(-.02,.009,0)),mez(640,252,paso(-.02,.009,0)),mez(190,24,paso(-.02,.009,0))];
    const suelta=[xl*100+195,422-20,150],curvaL=sin(PI*llega);
    const p=t>=1?dedo:suelta.map((v,i)=>mez(v,dedo[i],llega)+[0,150,60][i]*curvaL);
    return {P,C,M,Rm,xl,luz:en(M,...p),llega};
  }
  const cosas=MODELOS.map(lote);
  function producto(q,t,E){
    const {P,C,Rm}=E,h=ALTO[q.k]*q.S/2,[giro,cae]=MIRA[q.k];
    const toca=INI+(FIN-INI)*lim((q.caos[0]+borde(P))/(2*borde(P))),k=lim((t-toca)/VUELO);
    const v=sale(q.tarda,.145+q.tarda,t),z=q.caos[2]-q.lejos*(1-v),abre=mez(.42,1,v);
    const flota=.10*sin(6.28*(t*2.1+q.ronda))*(1-k);
    const caos=[q.caos[0]*abre,q.caos[1]*abre+flota,z];
    const va=paso(0,.66,k),mete=paso(.40,.80,k),baja=lim((k-.72)/.20),bote=k>.92?.035*sin(PI*(k-.92)/.08):0;
    const fin=[q.fin[0],q.fin[1]+h+q.aire*(1-baja*baja)+bote,q.fin[2]];
    const c=[mez(caos[0],fin[0],va),mez(caos[1],fin[1],va)+.25*sin(PI*va),mez(mez(caos[2],2.0,va),fin[2],mete)];
    let R=por(ry(giro),rx(cae));
    const ang=(q.giro+(t-INI)*2.2*(q.ronda-.5)*2+(1-v)*2.4)*(1-paso(0,.70,k));
    if(abs(ang)>1e-4)R=por(eje(q.eje,ang),R);
    return {c,R:por(Rm,R),h,on:paso(0,.30,k),flash:pulso(-.02,.12,.25,.75,k)*.8,a:paso(q.tarda*.6,.05+q.tarda,t)*mez(.25,1,paso(.02,.15,t)),k};
  }
  function mete3(q,t,E){
    const s=producto(q,t,E),d=(q.k?.006:.003)*q.col/(E.P.filas===2?.6:1)-(q.k?0:.028);
    const pl=paso(.705+d,.765+d,t),va=paso(.72+d,.80+d,t),a=s.a*(1-paso(.752+d,.788+d,t));
    if(a<.012)return;
    const F=fila(q.k,E.P.baldas[q.balda],t,E),b=barraDe(q.k,t,E,F);
    const c=[mez(s.c[0],(b.x+b.w*((q.col+.5)/(COLS/E.P.filas)-.5))*.01,va),mez(s.c[1],b.y*.01,va),mez(s.c[2],(F.z+F.alto)*.01+.02,va)];
    const w=mas(E.C.o,aplica([E.C.X,E.C.U,E.C.Z],c)),sy=mez(1,.10,va),sz=mez(1,.06,pl);
    const X=s.R[0],U=s.R[1],p=mas(w,U,-s.h*sy);
    mete(cosas[q.k],[...p,q.S,...X,mez(s.on,1,va),...U,0,1,sy,sz,a,s.flash+1.4*va,0,0,0,0,0,0,0]);
  }
  function fila(k,b,t,E){
    const P=E.P,f=FILAS[k],a=paso(.735+.012*k,.85+.012*k,t),g=paso(.755,.905,t);
    const d=[0,b.y*100-P.E*50,P.W-64,P.E*100,P.fondo*100,4,2.2],h=[f[0]-195,422-f[1],f[2],f[3],f[4],f[5],f[6]];
    const [x,y,w,al,fondo,r,bi]=d.map((v,i)=>mez(v,h[i],i===3||i===4?a:g));
    return {x,y,w,h:al,alto:fondo,r:mez(r,h[5],a),bisel:bi,mat:f[7],foco:f[8],pasa:paso(.752,.822,t),z:0};
  }
  function barraDe(k,t,E,F){
    const [x,y,w,h,br,c]=BARRAS[k],g=paso(.80,.93,t);
    const f=FILAS[k];
    return {x:F.x+(x+w/2-f[0])*g,y:F.y-(y-f[1])*g,w:mez(F.w*.94,w,g),h:mez(5,h,g),a:br+(1-br)*(1-g),c:c.map((v,i)=>mez(1,v,g)),z:mez(F.alto+.5,.6,k<2?paso(.945,.975,t):0)};
  }
  function vitrina(t,E){
    const {P,C,M,xl}=E,g=paso(.755,.905,t),W=mez(P.W,426,g),H=mez(P.H,880,g);
    const der=min(1,(xl*100+P.W/2)/P.W),w=W*der;
    if(w<6)return 0;
    const x=(w-W)/2;
    solido(M,x+195,422,w,H,{z:-52,alto:49.5,r:mez(40,71,g),bisel:15,mat:0,gran:true});
    if(t>.9){
      const a=paso(.905,.95,t),lado=(s,y,l)=>{
        const o=en(M,195+s*212.2,y,-27);
        solido({o,X:M.Z.map(v=>-v*s),U:M.U,Z:M.X.map(v=>v*s),s:M.s},0,0,13,l,{z:-3,alto:7.5,r:6.5,bisel:2.2,mat:4,a});
      };
      lado(1,316,112);lado(-1,196,40);lado(-1,282,70);lado(-1,368,70);
    }
    if(w>30)solido(M,x+195,422,w-22,H-22,{z:-4.4,alto:4.4,r:mez(29,60,g),bisel:2.64,mat:1,foco:.05*(1-g),gran:true});
    return der;
  }
  function componer(t,V3,redes){
    fino.n=chico.n=calcos.n=0;for(const l of cosas)l.n=0;grupos=[];
    const E=escena(t),{P,C,M,xl}=E,D=P.fondo*100,cara={o:[0,0,0],X:V3.X,U:V3.U,Z:V3.Z,s:.01};
    const aire=V3.o.fondo*paso(.01,.17,t),final=paso(.90,.965,t),vivo=1-paso(.70,.80,t);
    grupo();
    const atras=(p,s,a,c=LILA)=>{if(a>.004)calco({...cara,o:p},TIPO.aura,0,0,s,s,{z:0,c,a})};
    atras([0,.3,-4],3000,.23*aire,AIRE);
    atras([0,.2,-4],1500,.24*aire,AIRE);
    grupo();
    const der=vitrina(t,E);
    if(der){
      if(final>.01)barraEstado(M,final);
      if(vivo>.01)P.baldas.forEach(b=>{
        const w=(P.W-64)*der,x=(w-(P.W-64))/2;
        calco(C,TIPO.aura,x,-(b.y+b.alto*.42)*100,w*1.12,b.alto*150,{z:.8,c:AIRE,a:.34*vivo});
        calco(C,TIPO.halo,x,-b.y*100+P.E*50,w,P.E*100,{z:.9,r:4,c:LILA,a:.34*vivo,p:16,m:60});
      });
      P.baldas.forEach((b,i)=>{
        const F=fila(b.k,b,t,E),w=F.w*der,x=F.x+(w-F.w)/2,o={z:F.z,alto:F.alto-(b.f?1.6*paso(.74,.80,t):0),r:F.r,bisel:F.bisel};
        const a=b.f?1-paso(.785,.845,t):1;
        if(a<.012||w<4)return;
        const queda=b.k===1?1-paso(.86,.925,t):1;
        if(F.pasa>.5&&b.k!==1){const s=paso(.86,.95,t);sombraFila(M,b.k,s*a)}
        if(F.pasa<1)solido(M,x+195,422-F.y,w,F.h,{...o,mat:4,a});
        if(F.pasa>0)solido(M,x+195,422-F.y,w,F.h,{...o,mat:F.mat,foco:F.foco,a:a*F.pasa*queda});
        if(b.f)return;
        const l=barraDe(b.k,t,E,F),al=paso(.745,.80,t);
        if(al>.01)barra(M,l.x-l.w/2+195,422-l.y,l.w,l.h,{z:l.z,c:l.c,a:l.a*al});
      });
      if(final>.01){
        solido(M,195,60,30,30,{z:6,alto:5,r:11,bisel:2.4,mat:2,luz:0,a:final});
        barra(M,25,213,92.34,6.5,{z:.6,c:LILA,a:.42*final});
        calco(M,TIPO.signo,48,252,9,22,{z:8.5,c:LILA,a:.5*final});
      }
    }
    if(t<.81){
      for(const q of P.cosas)mete3(q,t,E);
      const piso={X:C.X,U:C.Z.map(v=>-v),Z:C.U,s:.01};
      if(vivo>.01)for(const q of P.cosas){
        const s=producto(q,t,E),a=paso(.6,.95,s.k)*vivo;
        if(a>.01)calco({...piso,o:en(C,q.fin[0]*100,-q.fin[1]*100,q.fin[2]*100)},TIPO.sombra,4,6,[88,78,82,84][q.k]*q.S*.92,[40,26,36,46][q.k]*q.S,{z:.7,r:16,c:NEGRO,a:.62*a,p:16,m:22});
      }
      grupos[grupos.length-1].cosas=true;
    }
    luces(t,E,V3,cara,redes,D);
    cierra();
    return E;
  }
  function sombraFila(M,k,a){
    if(k===2)sombra(sub(M,195,252),342,48,16,0,8,a*.8);
    if(k===3)sombra(sub(M,195,324),342,48,16,0,15,a);
  }
  function luces(t,E,V3,cara,redes,D){
    const {P,C,xl}=E;
    grupo({libre:true});
    const g=1-paso(FIN-.03,FIN+.02,t);
    if(g>.01){
      const px=1/V3.pxu/.01,o=redes||redesFin(),L=trazos(P),quieto=mez(.95,.40,paso(.05,.22,t));
      L.forEach(([a,b,c,d,br],i)=>{
        const k=paso(.012+.022*(i%7)/7,.15+.03*(i%5)/5,t);
        let p=null,q=null;
        if(k<1){p=dePx(V3,...aRedes(o,a));q=dePx(V3,...aRedes(o,b))}
        let c1=c,d1=d;
        if(t>INI&&d[0]>c[0]){
          if(d[0]<=xl)return;
          if(c[0]<xl)c1=[xl,mez(c[1],d[1],(xl-c[0])/(d[0]-c[0])),c[2]];
        }else if(t>INI&&c[0]<=xl)return;
        const A=en(C,c1[0]*100,-c1[1]*100,c1[2]*100),B=en(C,d1[0]*100,-d1[1]*100,d1[2]*100);
        const m=p?p.map((v,j)=>mez(v,A[j],k)):A,n=q?q.map((v,j)=>mez(v,B[j],k)):B,s=mas(n,m,-1),l=hypot(...s);
        if(l<.004)return;
        const X=unidad(s),U=unidad(cruz(V3.Z,X));
        calco({o:mas(m,s,.5),X,U,Z:V3.Z,s:.01},TIPO.lleno,0,0,l*100+px,1.25*px,{z:0,r:0,c:[.79,.74,1],a:g*mez(br,br<.7?.25:br,k)*quieto});
      });
    }
    const nace=paso(INI-.03,INI+.015,t),cae=paso(FIN-.01,FIN+.075,t),largo=(P.H+150)*nace*(1-cae);
    if(nace>.01&&largo>1){
      const x=xl*100,z=D*.9,a=1-.4*cae;
      calco(C,TIPO.aura,x,0,mez(520,200,cae),largo*1.5,{z,c:LILA,a:.34*a,m:0});
      calco(C,TIPO.halo,x,0,3,largo,{z,r:1.5,c:LILA,a:.62*a,p:15,m:70});
      calco(C,TIPO.lleno,x,0,3.4,largo,{z,r:1.7,c:[1,.99,1],a});
    }
    const orbe=paso(FIN+.02,FIN+.075,t);
    if(orbe>.01){
      const px=u0()*mez(1.5,.86,paso(.72,.96,t)),a=mez(1,paso(-.01,.006,0),paso(.75,.97,t));
      calco({...cara,o:E.luz,s:1/V3.pxu},TIPO.destello,0,0,px*2,px*2,{z:0,c:LILA,a:a*orbe,q:0,m:0});
    }
  }
  function estado(){
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.drawBuffers([gl.BACK]);
    for(const c of [gl.CULL_FACE,gl.STENCIL_TEST,gl.SCISSOR_TEST,gl.POLYGON_OFFSET_FILL,gl.SAMPLE_ALPHA_TO_COVERAGE,gl.SAMPLE_COVERAGE,gl.RASTERIZER_DISCARD])gl.disable(c);
    gl.enable(gl.DITHER);gl.enable(gl.BLEND);gl.enable(gl.DEPTH_TEST);
    gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.colorMask(true,true,true,true);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.depthRange(0,1);gl.clearDepth(1);
  }
  function dibuja(t,o,W,H,alfa,redes){
    const V3=vista(o),E=componer(t,V3,redes);
    estado();
    gl.viewport(0,0,W,H);
    gl.clearColor(0,0,0,alfa?0:1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    for(const {p,u} of [P1,P2,P3]){
      gl.useProgram(p);
      gl.uniform4fv(u.q,V3.Q);gl.uniform3fv(u.mira,o.mira);
      gl.uniform4f(u.lente,V3.f/V3.w,V3.f/V3.h,R,o.fuga);gl.uniform2fv(u.centro,o.centro);
    }
    const h=en(E.C,E.xl*100,0,130),vive=paso(INI-.03,INI+.015,t)*(1-paso(FIN,FIN+.08,t));
    gl.uniform3fv(P3.u.ojo,V3.ojo);gl.uniform3f(P3.u.fuerza,o.alcance,o.brillo,o.base);gl.uniform4f(P3.u.haz,h[0],h[2],1.5*vive,0);
    gl.useProgram(P1.p);
    gl.uniform3fv(P1.u.ojo,V3.ojo);gl.uniform3fv(P1.u.luz,o.luz);gl.uniform3f(P1.u.fuerza,o.alcance,o.brillo,o.base);
    [fino,chico,calcos,...cosas].forEach((L,i)=>{
      if(!L.n)return;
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
      if(g.f[1]+g.s[1]){gl.useProgram(P1.p);tanda(mallas[0],g.f);tanda(mallas[1],g.s)}
      if(g.cosas){gl.useProgram(P3.p);cosas.forEach((L,i)=>tanda(mallas[3+i],[0,L.n]))}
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
    const {t:valor=0,camara:externa,redes,transparente:alfa=transparente,forzar,...ajustes}=op;
    const t=lim(valor),o={...encuadre(t),...externa,...ajustes};
    const [w,h]=tamano();
    const dpr=min(devicePixelRatio||1,w<h?2:1.5,sqrt(2.5e6/(w*h)))*(window.ESCENAS_NITIDO||calidad);
    const W=max(1,floor(w*dpr)),H=max(1,floor(h*dpr)),clave=JSON.stringify([W,H,t,o,alfa,redes]);
    if(clave===anterior&&!forzar&&!externo)return;
    anterior=clave;
    if(W!==canvas.width||H!==canvas.height){canvas.width=W;canvas.height=H}
    const ini=performance.now();
    dibuja(t,o,W,H,alfa,redes);
    if(adaptar&&!espera)espera=requestAnimationFrame(()=>{
      espera=0;
      if(document.hidden)return;
      lentos=window.ESCENAS_ARMANDO||window.ESCENAS_NITIDO>=1?0:performance.now()-ini>(calidad<1?110:45)?lentos+1:0;
      if(lentos>=10){lentos=0;if(calidad===1){calidad=.67;window.ESCENAS_BAJA=true}else respaldo()}
    });
  }
  if(!externo)document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ultima){anterior='';pinta(ultima)}});
  const ritmo=t=>({orden:lim((t-INI)/(FIN-INI)),formulario:paso(.755,.905,t)});
  return {pinta,prepara,ritmo,camara:t=>encuadre(lim(t)),radio:R,
    get cuenta(){
      const L=[fino,chico,calcos,...cosas];
      return {productos:cosas.reduce((s,l)=>s+l.n,0),solidos:fino.n+chico.n,calcos:calcos.n,triangulos:mallas?L.reduce((s,l,i)=>s+l.n*mallas[i].n/3,0):0};
    }};
}
return Samsam3D;
})();
