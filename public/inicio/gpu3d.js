const Gpu3D = (() => {
function Gpu3D(canvas,{gl=canvas.getContext('webgl2',{alpha:true,antialias:true}),transparente=true,alRespaldo=()=>{}}={}){
  if(!gl)return null;
  if(gl.canvas!==canvas)throw Error('El lienzo y el contexto deben coincidir');
  const {cos,sin,PI,min,max,abs,hypot,atan2}=Math,tau=2*PI;
  const sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
  function paso(a,b,x){const k=sat((x-a)/(b-a));return k*k*(3-2*k)}
  const resta=(a,b)=>a.map((x,i)=>x-b[i]);
  const norm=v=>{const k=1/(hypot(...v)||1);return v.map(x=>x*k)};
  const cruz=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const X=a=>[1,0,0,0,cos(a),sin(a),0,-sin(a),cos(a)];
  const Y=a=>[cos(a),0,-sin(a),0,1,0,sin(a),0,cos(a)];
  const Z=a=>[cos(a),sin(a),0,-sin(a),cos(a),0,0,0,1];
  const aplicar=(m,v)=>[0,1,2].map(i=>m[i]*v[0]+m[i+3]*v[1]+m[i+6]*v[2]);
  const producto=(a,b)=>[...aplicar(a,b.slice(0,3)),...aplicar(a,b.slice(3,6)),...aplicar(a,b.slice(6))];
  const matriz=o=>producto(Z(o.rol),producto(X(o.el),Y(o.az)));
  const turnos=Symbol.for('abel.escena.visible');
  const plastico=1,canto=2,acero=3,aluminio=4,pcb=5,contacto=6,negro=7,aspa=8,buje=9,
    ranura=10,rejilla=11,estria=12,tubo=13,chip=14,vidrio=15,led=16;
  const V=[],T=[];
  let rotor=0;
  function vert(p,n,mat){
    const i=V.length/8;V.push(...p,...n,mat,rotor);return i;
  }
  function quad(a,b,c,d,mat,n=norm(cruz(resta(b,a),resta(d,a)))){
    const i=vert(a,n,mat);
    vert(b,n,mat);vert(c,n,mat);vert(d,n,mat);T.push(i,i+1,i+2,i,i+2,i+3);
  }
  function grilla(nx,ny,fn,mat){
    const inicio=V.length/8;
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const [p,n,m=mat]=fn(i/nx,j/ny,i,j);
      const k=vert(p,n,m);
      if(i&&j){const a=k-nx-2;T.push(a,a+1,k,k,k-1,a)}
    }
    return inicio;
  }
  function caja(x,y,z,a,b,c,m){
    const l=x-a/2,r=x+a/2,u=y+b/2,d=y-b/2,f=z+c/2,h=z-c/2;
    quad([l,d,f],[r,d,f],[r,u,f],[l,u,f],m,[0,0,1]);
    quad([r,d,h],[l,d,h],[l,u,h],[r,u,h],m,[0,0,-1]);
    for(const i of [-1,1]){
      const X=x+i*a/2,Y=y+i*b/2;
      quad([X,d,h],[X,u,h],[X,u,f],[X,d,f],m,[i,0,0]);
      quad([l,Y,h],[l,Y,f],[r,Y,f],[r,Y,h],m,[0,i,0]);
    }
  }
  function placa(p,z0,z1,m,bisel=0,m2=canto){
    const n=p.length;
    const interior=p.map(([x,y],i)=>{
      const [a,b]=p[(i+n-1)%n],[c,d]=p[(i+1)%n];
      const [ux,uy]=norm([b-y,x-a]),[vx,vy]=norm([y-d,c-x]);
      const k=bisel/(1+ux*vx+uy*vy);
      return [x+k*(ux+vx),y+k*(uy+vy),z1];
    });
    const u=V.length/8;
    for(const a of interior)vert(a,[0,0,1],m);
    for(let i=1;i<n-1;i++)T.push(u,u+i,u+i+1);
    for(let i=0;i<n;i++){
      const j=(i+1)%n,a=p[i],b=p[j],e=z1-bisel;
      quad([...a,z0],[...b,z0],[...b,e],[...a,e],m);
      if(bisel)quad([...a,e],[...b,e],interior[j],interior[i],m2);
    }
  }
  function oct(x,y,a,b,r){
    const l=x-a/2,d=y-b/2,u=y+b/2,h=x+a/2;
    return [[l+r,d],[h-r,d],[h,d+r],[h,u-r],[h-r,u],[l+r,u],[l,u-r],[l,d+r]];
  }
  function torno(x,y,perfil,m,n=72){
    for(let i=1;i<perfil.length;i++){
      const [r1,h1]=perfil[i-1],[r2,h2,mat=m]=perfil[i];
      const [nr,nz]=norm([h2-h1,r1-r2]);
      grilla(n,1,(s,v)=>{
        const a=tau*s,r=mix(r1,r2,v);
        return [[x+r*cos(a),y+r*sin(a),mix(h1,h2,v)],[nr*cos(a),nr*sin(a),nz]];
      },mat);
    }
  }
  function tornillo(x,y,z,r=1.55){
    torno(x,y,[[r*1.25,z],[r,z+.18,negro],[r*.82,z+.52,acero],[0,z+.52,ranura]],negro,16);
    for(let j=0;j<2;j++)caja(x,y,z+.54,j?.38:r*1.12,j?r*1.12:.38,.05,negro);
  }
  function base(){
    placa(oct(0,0,208,100,5),-20,-17,plastico,1);
    caja(0,-1,-15.8,210,99,1.9,pcb);
    for(const [x,n] of [[-82.5,11],[-32.8,71]]){
      const w=n*1.14+1;
      placa(oct(x,-55.1,w,11.6,.64),-16.8,-14.9,pcb,.35,contacto);
      for(let i=0;i<n;i++){
        const largo=i===n-2?6.1:7.25;
        caja(x+(i-(n-1)*.5)*1.14,-52.6-largo/2,-14.77,.955,largo,.18,contacto);
      }
    }
    placa([[11,-60],[21,-60],[25,-56],[25,-54],[18,-54],[18,-49],[11,-49]],-16.8,-14.9,pcb);
    for(let i=0;i<32;i++){
      const x=-98+i*6.27;
      caja(x,-47.7,-14.15,3.6,1.8,1.2,i%4===0?acero:negro);
      if(i%2===0)caja(x,-47.7,-13.48,2.1,1.4,.2,canto);
    }
    caja(0,0,-11.2,203,89,3.4,negro);
    for(let i=0;i<2;i++){
      grilla(52,14,(s,v)=>{
        const x=-93+s*186,a=v*tau,k=s<.1?(.1-s)*10:s>.9?(s-.9)*10:0;
        return [[x,-46.8+5.3*i+15*k*k+2.38*cos(a),-8.3+2.38*sin(a)],[0,cos(a),sin(a)]];
      },i?acero:tubo);
    }
    for(let i=0;i<128;i++){
      const x=-97.79+i*1.54,y=46-5.5*paso(89,98,abs(x));
      caja(x,0,-2,.47,2*y,15.2,aluminio);
    }
    for(const x of [-97,-6,6,97])caja(x,0,-3,1.55,92,15,acero);
    caja(74,47,-9,21,8,12,plastico);
    for(let i=0;i<4;i++)for(let j=0;j<2;j++)caja(67.2+i*4.5,51.03,-11.35+j*4.6,3.52,.1,3.68,negro);
    for(const x of [-91,-55,-15,18,56,91]){
      caja(x,-43.3,4.1,6,4,8,plastico);
      caja(x,-44.5,5.8,3.5,1.6,5.5,acero);
    }
  }
  function soporte(){
    caja(-108,0,-.8,1.5,116,39,rejilla);
    caja(-111.9,57.5,-.8,9.2,1.15,39,acero);
    for(const z of [-12,9]){
      caja(-108,-61,z,1.46,9,8,acero);
      caja(-108,-66.3,z,1.46,1.7,5,acero);
      caja(-115,57.5,z,6,1.2,11,acero);
      caja(-116.2,57.5,z,3.8,1.28,3.2,negro);
    }
    for(let i=0;i<4;i++){
      const y=-34.5+i*22.8;
      caja(-108.7,y,-10.2,2.2,18,7.9,acero);
      caja(-109.85,y,-10.2,.16,15.6,5.7,negro);
      caja(-109.95,y,-11,.2,12,1.15,ranura);
      for(let j=0;j<8;j++)caja(-110.08,y-5+j*1.44,-10.42,.14,.56,.38,contacto);
    }
    for(const y of [-51,51])caja(-106.7,y,6,3.9,4,16,acero);
  }
  function carcasa(){
    for(const lado of [-1,1]){
      const x=51*lado;
      function limite(a,encoge){
        const k=cos(a),l=sin(a);
        return min((k*lado<0?51:54-encoge)/abs(k),(52-encoge)/abs(l),
          k*lado>0?(96-1.42*encoge)/(abs(k)+abs(l)):1e4);
      }
      const anillos=[6,16.5,19.5,20.7,20.7,19.9,18.3,7.8];
      for(let j=0;j<anillos.length-1;j++){
        const m=[negro,canto,plastico,estria,canto,plastico,plastico][j];
        grilla(192,1,(s,v)=>{
          const a=s*tau,k=cos(a),l=sin(a),i=j+v;
          const r=[46.6,46.6,47.55,48.83,limite(a,2.1),limite(a,1.1),limite(a,0),limite(a,0)][i];
          const z=anillos[i];
          const ang=atan2(l,k*lado),esq=abs(ang);
          const normal=esq<.732?[lado,0,0]:esq<.848?[.707*lado,.707*Math.sign(l),0]:esq<2.34?[0,Math.sign(l),0]:[-lado,0,0];
          const n=j===0?[-k,-l,0]:j===1?[-.91*k,-.91*l,.4]:j===2?[-.45*k,-.45*l,.89]:
            j===3?[0,0,1]:norm([normal[0],normal[1],j===4?1.35:j===5?.61:0]);
          return [[x+r*k,r*l,z],n];
        },m);
      }
      torno(x,0,[[46.3,7],[46.3,16.2],[46.62,16.6,canto]],negro,128);
      for(let i=0;i<4;i++){
        const a=PI*.25+i*PI/2;
        tornillo(x+cos(a)*57.4,sin(a)*57.4,20.73,1.56);
      }
      for(const signo of [-1,1]){
        const pts=[[0,13],[6,25],[13,35],[25,45],[34,49],[0,49]].map(([a,b])=>[a*lado,b*signo]);
        if(lado*signo<0)pts.reverse();
        placa(pts,20.73,21.63,plastico,.58);
      }
    }
    for(const signo of [-1,1]){
      const puntos=[[-27,48],[-8,38],[8,38],[27,48],[25,49.5],[-25,49.5]].map(([x,y])=>[x,signo*y]);
      placa(signo>0?puntos:puntos.reverse(),21.63,22.35,canto,.52);
      caja(0,signo*51.55,18.8,183,.56,1,led);
    }
    for(let i=0;i<6;i++)caja(103.7,-34+13.7*i,4,2.8,5.6,10,plastico);
    caja(0,-50.4,8.3,191,2.3,6.5,plastico);
    for(const x of [-85,-69,-53,-37,-21,-5,11,27,43,59,75,91])caja(x,-51.61,8.3,10,.2,2.3,negro);
  }
  function helices(lado){
    rotor=lado;
    const x=51*lado;
    for(let i=0;i<9;i++){
      const theta=i*tau/9;
      function perfil(s,v,rev=0){
        const r=11.4+s*33.7-2.1*paso(.81,1,s)*v*v;
        const a=theta+.684*s*s-.169*s+(.903-.42*s)*(v-.5);
        const z=12.17+6.67*v-1.6*s+1.67*sin(PI*v)+.95*s*s-.83*rev;
        return [x+r*cos(a),r*sin(a),z];
      }
      for(const rev of [0,1]){
        grilla(18,7,(s,v)=>{
          const du=resta(perfil(s+.001,v),perfil(s-.001,v));
          const dv=resta(perfil(s,v+.001),perfil(s,v-.001));
          const n=norm(cruz(du,dv));
          return [perfil(s,v,rev),rev?n.map(k=>-k):n];
        },rev?negro:aspa);
      }
      for(const borde of [0,1,2])grilla(18,1,(u,v)=>{
        const p=borde===2?perfil(1,u,v):perfil(u,borde,v);
        const a=atan2(p[1],p[0]-x)+(borde===2?0:borde===1?PI/2:-PI/2);
        return [p,[cos(a),sin(a),.31]];
      },canto);
    }
    torno(x,0,[[13.35,7],[13.35,18.7],[13.05,19.6,canto],[12.15,20.2,plastico],
      [11.42,20.2,negro],[11.2,20.47,acero],[10.91,20.51,canto],[0,20.51,buje]],plastico,80);
    rotor=0;
  }
  function procesador(){
    placa(oct(0,0,92,92,3),-6,-1,chip,1.4,contacto);
    placa(oct(0,0,77,77,5),-1,4,acero,2.2,aluminio);
    placa(oct(0,0,68,68,3),4,10,vidrio,2.1,acero);
    for(let i=0;i<12;i++)for(let l=0;l<4;l++){
      const a=-36+i*6.48,k=l<2?-42:42;
      caja(l%2?a:k,l%2?k:a,-.41,2.6,2.6,1.5,i%3?contacto:acero);
    }
    placa([[-32,-29],[-29,-32],[-22,-32],[-32,-22]],10.1,10.21,negro);
  }
  function contorno(){
    const L=[[-91.5,51.6,19.3,91.5,51.6,19.3,3]];
    const cerrado=(p,z,k=1)=>p.forEach(([x,y],i)=>{const [a,b]=p[(i+1)%p.length];L.push([x,y,z,a,b,z,k])});
    const arco=(x,r,z,k,n)=>cerrado(Array.from({length:n},(_,i)=>[x+r*cos(i*tau/n),r*sin(i*tau/n)]),z,k);
    const caras=[[95,52],[105,42],[105,-42],[95,-52],[-95,-52],[-105,-42],[-105,42],[-95,52]];
    cerrado(caras,20.7);cerrado(caras,7.8,.6);cerrado(oct(0,0,208,100,5),-20,.7);
    for(const [x,y] of caras)L.push([x,y,7.8,x,y,20.7,.8]);
    for(const [x,y] of [[-104,-45],[104,-45],[104,45],[-104,45]])L.push([x,y,-20,x,y,7.8,.6]);
    for(const x of [-51,51]){arco(x,47,20,1,56);arco(x,12.6,20,.8,20)}
    for(const z of [-20,18.7])L.push([-108,58,z,-108,-58,z,.8]);
    for(const y of [-58,58])L.push([-108,y,-20,-108,y,18.7,.8]);
    for(const [x,a] of [[-82.5,13.5],[-32.8,82]])cerrado(oct(x,-55.1,a,11.6,.64),-14.8,.9);
    return L.flat();
  }
  const cabecera=`#version 300 es
    precision highp float;
    precision highp int;
  `;
  const vertex=cabecera+`
    layout(location=0) in vec3 p;
    layout(location=1) in vec3 n;
    layout(location=2) in float material;
    layout(location=3) in float rotor;
    uniform mat3 matriz;
    uniform vec2 esc,centro;
    uniform float fase,persp;
    out vec3 pos,N,P;
    flat out int tipo;
    void main(){
      vec3 a=p,b=n;
      if(rotor!=0.){
        vec2 o=vec2(rotor*51.,0.);
        float ang=fase+rotor*.34;
        mat2 giro=mat2(cos(ang),sin(ang),-sin(ang),cos(ang));
        a.xy=o+giro*(a.xy-o);
        b.xy=giro*b.xy;
      }
      P=a;pos=matriz*a;N=matriz*b;tipo=int(material);
      float z=1.-pos.z*persp;
      gl_Position=vec4(pos.xy*esc+centro*z,-pos.z/220.,z);
    }`;
  const frag=cabecera+`
    in vec3 pos,N,P;
    flat in int tipo;
    uniform vec3 luz;
    uniform float brillo,desliza,persp;
    uniform vec2 nace;
    out vec4 color;
    const vec3 lila=vec3(.784,.729,1.);
    const vec3 perla=vec3(.968,.95,1.);
    float banda(float x,float a,float b){
      return 1.-smoothstep(a,b,abs(x));
    }
    float grano(vec2 p){
      vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
      q+=dot(q,q.yxz+33.33);
      return fract((q.x+q.y)*q.z)-.5;
    }
    void main(){
      vec3 n=normalize(N),v=normalize(vec3(-pos.xy*persp,1.-pos.z*persp));
      if(dot(n,v)<0.)n=-n;
      vec3 R=reflect(-v,n),L=normalize(luz-pos);
      vec3 q=P;
      vec2 eje=vec2(abs(P.x)-51.,P.y);
      float r=length(eje);
      float dif=max(dot(n,normalize(vec3(-.51,.85,.57))),0.);
      float fres=pow(clamp(1.-dot(n,v),0.,1.),3.);
      float nl=max(dot(n,L),0.);
      float c=brillo*pow(1.-clamp(distance(luz,pos)/242.,0.,1.),2.2);
      float reflejo=pow(max(0.,dot(R,L)),19.);
      float a=R.x+.28*R.y+.0022*pos.x;
      float soft=banda(a+.55,.075,.29)*banda(R.y-.48,.36,.79);
      float cinta=banda(a-.78,.022,.105)*banda(R.y+.14,.31,.73);
      float techo=banda(R.y-.79,.047,.25);
      float estudio=soft*.78+cinta*.49+techo*.67+.12*max(0.,R.y)+.13*exp(-abs(R.y+.73)*5.);
      float fino=grano(floor(gl_FragCoord.xy));
      float borde=pow(max(0.,1.-abs(P.x-desliza)/52.),2.2);
      vec3 k;
      float ao=1.;
      const vec3 aluminioPerla=vec3(.858,.838,.935),noche=vec3(.105,.095,.158);
      float frente=max(dot(n,normalize(vec3(-.40,.52,.755))),0.);
      float cae=clamp(.52-.0034*P.x+.0052*P.y,0.,1.);
      if(tipo==1||tipo==2||tipo==12){
        float ch=tipo==2?1.:0.;
        k=aluminioPerla*(.12+.66*frente+.19*cae+.08*ch)+vec3(.090,.078,.140)*(1.-.55*frente)+perla*(.17*soft+.12*cinta+.13*techo)*(1.+.5*ch);
        k+=lila*(.20*fres+.016*fino)+perla*.12*ch;
        if(tipo==12){
          float t=(abs(q.x)+abs(q.y))*.96;
          float micro=1.-smoothstep(.22,.78,fwidth(t));
          k*=1.+micro*(.016*sin(6.283*t)+.022*cos(6.283*t));
          k-=.05*exp(-abs(r-49.)*1.6);
        }
        k+=lila*c*(.10*nl+.26*reflejo);
        k+=lila*(.06+.42*borde)*smoothstep(48.,52.,P.y);
        if(abs(P.x)<.34&&abs(P.y)<38.&&P.z>19.)k*=.55;
        if(r<47.2&&P.z>13.)k*=mix(.55,1.08,smoothstep(16.,40.,r));
      }else if(tipo==8){
        vec3 R2=reflect(-v,normalize(n+vec3(.0019*eje.x,.0019*eje.y,0.)));
        float curva=pow(max(0.,dot(R2,normalize(vec3(-.56,.69,.49)))),10.);
        float contra=pow(max(0.,dot(R2,normalize(vec3(.55,-.69,.44)))),8.);
        k=noche*(.62+1.25*dif)+lila*(.30*curva+.13*contra+.12*estudio+.38*fres)+lila*c*(.12*nl+.20*reflejo);
        k*=.42+.58*smoothstep(11.3,16.45,P.z);
        ao=(.62+.38*smoothstep(12.,23.,r))*(1.-.30*smoothstep(39.,46.,r));
      }else if(tipo==9){
        vec2 u=normalize(vec2(sign(P.x)*eje.x,eje.y));
        float destello=pow(abs(dot(u,normalize(vec2(-.5,.95)))),4.);
        k=aluminioPerla*(.46+.36*destello+.12*estudio+.020*sin(r*11.)+.02*fino)*vec3(.95,.92,1.04)+lila*(.08+.12*c);
      }else if(tipo==3||tipo==11||tipo==13){
        if(tipo==11&&abs(P.x+108.)<.8&&P.z> -5.6&&P.z<16.7&&abs(P.y)<54.){
          vec2 uv=vec2(P.z,P.y);
          vec2 dim=vec2(6.,10.392);
          vec2 d1=mod(uv,dim)-dim*.5,d2=mod(uv+dim*.5,dim)-dim*.5;
          vec2 hex=abs(dot(d1,d1)<dot(d2,d2)?d1:d2);
          float d=max(hex.x,dot(hex,vec2(.5,.866025)));
          if(d<2.27)discard;
        }
        float H=.5+.5*sin(P.y*.073+P.z*.122+P.x*.029);
        k=aluminioPerla*(.17+.36*frente+.18*dif+.17*H+.012*fino)+vec3(.070,.060,.115)+perla*(.24*estudio+.20*reflejo*c)+lila*.24*fres;
        if(tipo==13)k*=.72;
      }else if(tipo==4){
        k=noche*(.9+1.1*dif)+lila*(.16*estudio+.10*c);
        k+=lila*.34*smoothstep(4.6,5.6,P.z)*smoothstep(11.,37.,r);
        k*=.40+.60*smoothstep(-8.,5.6,P.z);
        if(P.y< -35.||P.y>44.)k=k*1.5+lila*.10;
      }else if(tipo==14){
        k=vec3(.40,.375,.52)*(.55+.45*frente)+lila*.10*estudio;
      }else if(tipo==15){
        float t=clamp(.52+.011*P.y-.009*P.x,0.,1.);
        k=aluminioPerla*(.56+.44*t+.015*fino)+lila*.05;
      }else if(tipo==6){
        k=vec3(.80,.745,1.)*(.66+.16*frente+.10*sin(P.x*.13)+.22*estudio)+perla*.16*banda(P.y+53.,.37,.71);
      }else if(tipo==16){
        k=P.y>0.?mix(lila,perla,borde)*(.62+.6*borde):lila*(.34+.2*c);
      }else{
        k=noche*(tipo==5?1.55:tipo==10?1.7:.36)*(.7+.75*dif)+lila*((tipo==5?.13:.05)*estudio+.12*fres+.03*c);
      }
      float cubre=1.;
      if(nace.x<1.5){
        float baja=(52.-P.y)/118.+(20.-P.z)*.0016;
        cubre=1.-smoothstep(nace.x-.10,nace.x,baja);
        k=mix(k,vec3(.90,.86,1.),min(1.,1.7*nace.y*exp(-abs(baja-nace.x+.07)*26.)));
      }
      color=vec4(clamp(k*ao,0.,1.),1.)*cubre;
    }`;
  const aristas=cabecera+`
    layout(location=0) in vec3 a;
    layout(location=1) in vec4 b;
    uniform mat3 matriz;
    uniform vec2 esc,centro,media;
    uniform float persp;
    out vec2 uv;
    out float baja;
    flat out float peso,largo;
    vec3 ve(vec3 p){p=matriz*p;float z=1.-p.z*persp;return vec3((p.xy*esc/z+centro)*media,z);}
    void main(){
      vec2 A=ve(a).xy,B=ve(b.xyz).xy,d=B-A;
      largo=length(d);d/=max(largo,.001);peso=b.w;
      float g=peso>2.?26.:5.,x=gl_VertexID==1||gl_VertexID==2?largo+g:-g,y=gl_VertexID>=2?g:-g;
      vec3 p=mix(a,b.xyz,clamp(x/max(largo,.001),0.,1.));
      baja=(52.-p.y)/118.+(20.-p.z)*.0016;
      uv=vec2(x,y);
      gl_Position=vec4((A+d*x+vec2(-d.y,d.x)*y)/media,0.,1.);
    }`;
  const trazo=cabecera+`
    in vec2 uv;
    in float baja;
    flat in float peso,largo;
    uniform vec4 frente;
    out vec4 color;
    void main(){
      float d=length(vec2(max(0.,abs(uv.x-largo*.5)-largo*.5),uv.y));
      float punta=exp(-abs(baja-frente.x+.02)*22.);
      float a=((1.-smoothstep(.45,1.35,d))*(.80+.3*punta)+.13*exp(-d*.8))*min(peso,1.);
      if(peso>2.)a+=.62*exp(-d*.42)+.20*pow(max(0.,1.-d/26.),2.);
      else a*=smoothstep(frente.y-.12,frente.y-.02,baja);
      a=clamp(a*(1.-smoothstep(frente.x-.03,frente.x,baja))*frente.z,0.,1.);
      color=vec4(mix(vec3(.784,.729,1.),vec3(1.),max(punta*.7,peso>2.?exp(-d*1.1):0.)),1.)*a;
    }`;
  const plaqueta=cabecera+`
    layout(location=0) in vec4 unidad;
    uniform vec2 tam,pantalla,origen,foco,escala;
    uniform vec4 avance;
    uniform int modo;
    out vec2 uv;
    flat out vec3 estado;
    void main(){
      vec2 p;
      p=vec2(gl_VertexID==1||gl_VertexID==2?1.:0.,gl_VertexID>=2?1.:0.);
      uv=p;
      vec2 centro=origen;
      estado=vec3(1.,0.,0.);
      if(modo==1){
        centro+=(unidad.xy-foco)*escala;
        float onda=avance.x-unidad.z;
        float encendido=smoothstep(-.022,.036,onda);
        float venta=1.-smoothstep(-.025,.025,avance.y-unidad.w);
        float a=avance.z*venta;
        if(unidad.z<0.)a=avance.w*venta;
        float flash=exp(-abs(onda)*13.)+.64*exp(-abs(avance.y-unidad.w)*43.);
        estado=vec3(a,encendido,flash);
        if(a<.001)centro=vec2(-8.);
      }
      gl_Position=vec4(centro+(p-.5)*tam*pantalla,0.,1.);
    }`;
  const imagen=cabecera+`
    in vec2 uv;
    flat in vec3 estado;
    uniform sampler2D textura;
    uniform int modo;
    uniform vec4 avance;
    uniform vec4 recorte;
    out vec4 color;
    const vec3 lila=vec3(.784,.729,1.);
    void main(){
      vec2 p=uv*2.-1.;
      if(modo==1){
        vec4 k=texture(textura,uv);
        float f=estado.z;
        float halo=.51*f*pow(max(0.,1.-length(p)),2.2);
        float borde=recorte.z>0.?1.-gl_FragCoord.y/recorte.y:gl_FragCoord.x/recorte.x;
        float mascara=smoothstep(1./3.,1./3.+recorte.w,borde);
        float g=smoothstep(-.05,.15,avance.x);
        vec3 pieza=k.rgb*mix(vec3(.30,.275,.39),mix(vec3(1.),vec3(1.06,1.03,1.10),g),estado.y)*(1.+.12*f)+lila*k.a*(.07*g*estado.y+.14*f);
        color=vec4(min(pieza,vec3(k.a))+lila*halo*(1.-k.a),k.a+halo*(1.-k.a))*estado.x*mascara;
      }else if(modo==0){
        float a=pow(max(0.,1.-length(p)),2.2)*avance.x;
        a=max(0.,a+(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)/255.*step(.003,a));
        color=vec4(mix(vec3(.56,.55,.95),lila,avance.y)*a,a);
      }else{
        float d=length(p);
        float a=clamp(.56*pow(max(0.,1.-d),2.2)+.59*exp(-d*15.)+1.-smoothstep(.024,.058,d),0.,1.)*avance.x;
        color=vec4(mix(lila,vec3(1.),1.-smoothstep(.02,.098,d))*a,a);
      }
    }`;
  const inventarios=new Map();
  function inventario(m){
    if(inventarios.has(m))return inventarios.get(m);
    const nc=m?10:7,ng=m?12:11,ancho=m?2241:2490,alto=nc*122+ng*162;
    const chips=[],tarjetas=[];
    let hero,orden=0;
    for(let j=0;j<nc+ng;j++){
      const cpu=j<nc,i=cpu?j:j-nc;
      const total=cpu?145:106,filas=cpu?nc:ng;
      const columnas=Math.ceil(total/filas),n=min(columnas,total-i*columnas);
      const pasoX=ancho/columnas;
      for(let col=0;col<n;col++){
        const x=(col-(n-1)*.5)*pasoX;
        const y=alto/2-(cpu?122*(i+.5):122*nc+162*(i+.5));
        const principal=!cpu&&i===Math.floor(ng*.36)&&col===Math.floor(n/2);
        if(principal)hero=[x,y];
        (cpu?chips:tarjetas).push(x,y,principal?-1:orden/250,j/(nc+ng-1));
        orden++;
      }
    }
    if(chips.length!==580||tarjetas.length!==424||!hero)throw Error('Inventario incompleto');
    const datos={chips,tarjetas,hero,ancho,alto};
    inventarios.set(m,datos);return datos;
  }
  const toma={az:.24,el:-.245,rol:.062,brillo:1,luz:[-56,98,118]};
  const faseFinal=tau*3.4;
  function camara(valor=0){
    const t=sat(valor),w=canvas.clientWidth,h=canvas.clientHeight,m=w<h;
    const inv=inventario(m);
    const pasa=paso(0,.51,t),salida=paso(.49,.659,t),lejos=paso(.50,.808,t);
    const az=mix(.618-.46*pasa,toma.az,salida);
    const el=mix(-.51+.294*pasa,toma.el,salida);
    const rol=mix(m?1.355+.13*pasa:.452-.455*pasa,toma.rol,salida);
    const rot=matriz({az,el,rol}),persp=.00133*(1-paso(.48,.63,t));
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    for(const X of [-118,105])for(const Y of [-67,58])for(const Z of [-20,22]){
      const [x,y,z]=aplicar(rot,[X,Y,Z]),d=1-persp*z;
      x0=min(x0,x/d);x1=max(x1,x/d);y0=min(y0,y/d);y1=max(y1,y/d);
    }
    const inicio=min(w*(m?.911:.603)/(x1-x0),h*(m?.578:.781)/(y1-y0));
    const fila=min(w*(m?.958:.613)/inv.ancho,h*(m?.59:.882)/inv.alto);
    const zoom=inicio*Math.pow(fila/inicio,lejos);
    const foco=inv.hero.map(x=>x*(1-paso(.643,.797,t)));
    const dx=(x1+x0)*zoom*(1-salida)/2,dy=(y1+y0)*zoom*(1-salida)/2;
    return {az,el,rol,zoom,mira:[(m?.5:.669)-dx/w,(m?2/3:.5)+dy/h],foco,
      luz:[mix(-135+275*paso(0,.5,t),toma.luz[0],salida),mix(73,98,salida),mix(78,118,salida)],
      brillo:mix(1.13,1,salida)};
  }
  function luz(t=1,externa){
    const o={...camara(t),...externa},w=canvas.clientWidth,h=canvas.clientHeight;
    const centro=[w*o.mira[0],h*o.mira[1]];
    if(t<.55){
      const p=aplicar(matriz(o),[-91+182*paso(.005,.49,t),51.8,19]);
      const k=o.zoom/(1-p[2]*.00133*(1-paso(.48,.63,t)));
      return [centro[0]+p[0]*k,centro[1]-p[1]*k];
    }
    const {alto}=inventario(w<h);
    const y=(alto*.5-81)*(1-paso(.96,.994,t));
    return [centro[0],centro[1]+y*o.zoom*paso(.80,.962,t)];
  }
  const espera=()=>new Promise(ok=>{
    const libre=()=>window.requestIdleCallback?window.requestIdleCallback(ok,{timeout:380}):(window.ESCENAS_TIC||setTimeout)(ok,1);
    libre();
  });
  const paralelo=gl.getExtension('KHR_parallel_shader_compile');
  let pausa=0;
  function scroll(){pausa=performance.now()+115}
  async function descanso(){
    const desde=performance.now(),frena=()=>performance.now()<pausa&&performance.now()-desde<34;
    do{await espera();if(frena())await new Promise(ok=>setTimeout(ok,118))}while(frena());
    if(fijo)throw Error('contexto perdido');
  }
  async function programa(v,f,nombres){
    await descanso();
    const id=gl.createProgram();
    for(const [tipo,fuente] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      const shader=gl.createShader(tipo);gl.shaderSource(shader,fuente);
      gl.compileShader(shader);gl.attachShader(id,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(id);
    do{await descanso()}while(paralelo&&gl.getProgramParameter(id,paralelo.COMPLETION_STATUS_KHR)===false);
    if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id));
    const u={id};for(const k of nombres.split(' '))u[k]=gl.getUniformLocation(id,k);
    return u;
  }
  function buf(modo,valores){
    const b=gl.createBuffer();gl.bindBuffer(modo,b);
    gl.bufferData(modo,valores,gl.STATIC_DRAW);return b;
  }
  function instancias(datos){
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);
    if(datos){
      buf(gl.ARRAY_BUFFER,new Float32Array(datos));
      gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,16,0);gl.vertexAttribDivisor(0,1);
    }
    gl.bindVertexArray(null);return {vao,n:datos?datos.length/4:1};
  }
  let p,q,l,filos,geometria,plano,placaGPU,cpu,cuentaGPU,cuentaCPU;
  const juegos=[];
  function estado(){
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.drawBuffers([gl.BACK]);
    gl.bindVertexArray(null);gl.activeTexture(gl.TEXTURE0);gl.bindSampler(0,null);
    gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,null);
    gl.disable(gl.RASTERIZER_DISCARD);gl.disable(gl.CULL_FACE);gl.disable(gl.STENCIL_TEST);
    gl.disable(gl.SCISSOR_TEST);gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.disable(gl.SAMPLE_COVERAGE);
    gl.enable(gl.DITHER);gl.colorMask(true,true,true,true);gl.depthMask(true);
    gl.depthRange(0,1);gl.depthFunc(gl.LEQUAL);gl.clearDepth(1);
    gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  }
  function solido(o,centro,esc,fase,desliza,persp,esCpu=false,nace=[2,0]){
    gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);
    gl.useProgram(p.id);gl.bindVertexArray(geometria);
    gl.uniformMatrix3fv(p.matriz,false,matriz(o));
    gl.uniform2fv(p.centro,centro);gl.uniform2fv(p.esc,esc);
    gl.uniform1f(p.fase,fase);gl.uniform1f(p.desliza,desliza);gl.uniform1f(p.persp,persp);
    gl.uniform3fv(p.luz,o.luz);gl.uniform1f(p.brillo,o.brillo);
    gl.uniform2fv(p.nace,nace);
    const traza=()=>gl.drawElements(gl.TRIANGLES,esCpu?cuentaCPU:cuentaGPU,gl.UNSIGNED_SHORT,esCpu?2*cuentaGPU:0);
    if(nace[0]<1.5){
      gl.colorMask(false,false,false,false);traza();gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);
    }
    traza();
  }
  function hornear(esCpu){
    estado();
    const w=esCpu?256:512,h=esCpu?256:352;
    const f=gl.createFramebuffer(),d=gl.createRenderbuffer(),tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.bindFramebuffer(gl.FRAMEBUFFER,f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
    gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Sin superficie de detalle');
    gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    solido(toma,[0,0],[4/w,4/h],faseFinal,156,0,esCpu);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindRenderbuffer(gl.RENDERBUFFER,null);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteFramebuffer(f);gl.deleteRenderbuffer(d);
    gl.bindVertexArray(null);gl.bindTexture(gl.TEXTURE_2D,null);
    return tex;
  }
  async function iniciar(){
    [p,l,q]=await Promise.all([
      programa(vertex,frag,'matriz esc centro fase desliza persp luz brillo nace'),
      programa(aristas,trazo,'matriz esc centro media persp frente'),
      programa(plaqueta,imagen,'tam pantalla origen foco escala avance modo textura recorte')
    ]);
    for(const tarea of [base,soporte,carcasa,()=>helices(-1),()=>helices(1)]){
      await descanso();tarea();
    }
    await descanso();cuentaGPU=T.length;procesador();cuentaCPU=T.length-cuentaGPU;
    if(V.length/8>=65536||!V.every(Number.isFinite))throw Error('Malla inválida');
    await descanso();
    geometria=gl.createVertexArray();gl.bindVertexArray(geometria);
    buf(gl.ARRAY_BUFFER,new Float32Array(V));buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(T));
    for(const [i,tam,inicio] of [[0,3,0],[1,3,12],[2,1,24],[3,1,28]]){
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,tam,gl.FLOAT,false,32,inicio);
    }
    V.length=T.length=0;
    const L=contorno();
    filos={vao:gl.createVertexArray(),n:L.length/7};gl.bindVertexArray(filos.vao);
    buf(gl.ARRAY_BUFFER,new Float32Array(L));
    for(const [i,tam,inicio] of [[0,3,0],[1,4,12]]){
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,tam,gl.FLOAT,false,28,inicio);gl.vertexAttribDivisor(i,1);
    }
    plano=instancias();
    for(const m of [false,true]){
      const inv=inventario(m);
      juegos.push([instancias(inv.chips),instancias(inv.tarjetas)]);
    }
    await descanso();placaGPU=hornear(false);
    await descanso();cpu=hornear(true);
    gl.bindBuffer(gl.ARRAY_BUFFER,null);
    activo=true;
    if(ultimoPedido&&canvas[turnos]===pinta)pinta(ultimoPedido);
    return true;
  }
  let promesa,activo=false,ultimoPedido,anterior='',lentos=0,calidad=1,fijo=false,midiendo=false;
  function respaldo(){if(!fijo){fijo=true;alRespaldo()}}
  canvas.addEventListener('webglcontextlost',respaldo,{once:true});
  function prepara(){
    if(!promesa){
      window.addEventListener('scroll',scroll,{capture:true,passive:true});
      promesa=iniciar().catch(e=>{console.warn('Gpu3D',e);respaldo();return false})
        .finally(()=>window.removeEventListener('scroll',scroll,true));
    }
    return promesa;
  }
  function pinta(opciones={}){
    const w=canvas.clientWidth,h=canvas.clientHeight,m=w<h;
    const rect=canvas.getBoundingClientRect();
    if(fijo||document.hidden||!w||!h||rect.top>=innerHeight||rect.left>=innerWidth||rect.bottom<=0||rect.right<=0)return;
    const cambio=canvas[turnos]!==pinta;canvas[turnos]=pinta;ultimoPedido=opciones;
    if(!activo)return;
    const t=sat(opciones.t??0),o={...camara(t),...opciones.camara};
    if(opciones.luz)o.luz=opciones.luz;
    const dpr=min(window.devicePixelRatio||1,m?2:1.5,Math.sqrt(2500000/(w*h)))*(window.ESCENAS_NITIDO||calidad);
    const W=max(1,Math.floor(w*dpr)),H=max(1,Math.floor(h*dpr)),alpha=opciones.transparente??transparente;
    const clave=JSON.stringify([t,o,W,H,alpha]);
    if(!cambio&&clave===anterior&&!opciones.forzar)return;
    anterior=clave;
    const inicio=performance.now();
    if(W!==canvas.width||H!==canvas.height){canvas.width=W;canvas.height=H}
    estado();gl.viewport(0,0,W,H);
    gl.clearColor(0,0,0,alpha?0:1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const z=o.zoom,origen=[2*o.mira[0]-1,1-2*o.mira[1]],esc=[2*z/w,2*z/h];
    const inv=inventario(m),centro=origen.map((x,i)=>x+(inv.hero[i]-o.foco[i])*esc[i]);
    const fase=faseFinal*(1-Math.pow(1-sat(t/.66),1.34));
    const desliza=-91+182*paso(.005,.49,t)+65*paso(.5,.64,t);
    const dispersa=paso(.545,.645,t),lejos=t>=.674;
    const venta=mix(-.05,1.04,sat((t-.85)/.118));
    const luzFila=mix(-.08,1.16,sat((t-.687)/.152));
    function capas(){
      gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.useProgram(q.id);
      gl.uniform2f(q.pantalla,2/w,2/h);gl.uniform2fv(q.foco,o.foco);
      gl.uniform2fv(q.escala,esc);gl.uniform1i(q.textura,0);
      gl.uniform4f(q.recorte,W,H,m?1:0,mix(.12,.024,paso(.75,.808,t)));
    }
    function dibuja(modo,xy,a,b,avance,tex=placaGPU,lote=plano){
      gl.bindVertexArray(lote.vao);gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.uniform1i(q.modo,modo);gl.uniform2fv(q.origen,xy);gl.uniform2f(q.tam,a,b);
      gl.uniform4fv(q.avance,avance);
      gl.drawArraysInstanced(gl.TRIANGLE_FAN,0,4,lote.n);
    }
    capas();
    const alumbra=1-paso(.878,.98,t);
    const ancho=m?w*.98:w*.70;
    if(alumbra>0){
      dibuja(0,origen,ancho*1.37,h*(m?.795:1.15),[mix(.60,.26,dispersa)*alumbra*mix(.2,1,paso(.01,.13,t)),0,0,0]);
      if(dispersa<1){
        const punto=luz(t,o);
        dibuja(0,[punto[0]*2/w-1,1-punto[1]*2/h],z*132,z*118,[.34*(1-dispersa),1,0,0]);
      }
    }
    if(t>.545&&venta<1.026){
      gl.enable(gl.SCISSOR_TEST);
      if(m)gl.scissor(0,0,W,Math.floor(H*2/3));
      else gl.scissor(Math.ceil(W/3),0,Math.floor(W*2/3),H);
      const [chips,tarjetas]=juegos[+m],av=[luzFila,venta,dispersa,lejos?1:0];
      dibuja(1,origen,z*128,z*128,av,cpu,chips);
      dibuja(1,origen,z*256,z*176,av,placaGPU,tarjetas);
      gl.disable(gl.SCISSOR_TEST);
    }
    if(!lejos){
      const persp=.00133*(1-paso(.48,.63,t)),vol=mix(-.12,1.24,paso(.050,.12,t));
      if(t>.050)solido(o,centro,esc,fase,desliza,persp,false,t<.12?[vol,.5*(1-paso(.09,.12,t))]:[2,0]);
      if(t<.16){
        gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.useProgram(l.id);gl.bindVertexArray(filos.vao);
        gl.uniformMatrix3fv(l.matriz,false,matriz(o));gl.uniform2fv(l.esc,esc);gl.uniform2fv(l.centro,centro);
        gl.uniform2f(l.media,w/2,h/2);gl.uniform1f(l.persp,persp);
        gl.uniform4f(l.frente,mix(.03,1.2,paso(.002,.064,t)),vol,1-paso(.10,.16,t),0);
        gl.drawArraysInstanced(gl.TRIANGLE_FAN,0,4,filos.n);
      }
    }
    if(t<.581||t>.919){
      capas();
      const xy=luz(t,o),a=t<.6?1-paso(.492,.55,t):paso(.92,.963,t);
      const r=t<.6?z*16:min(w,h)*.21;
      dibuja(2,[2*xy[0]/w-1,1-2*xy[1]/h],r,r,[a,0,0,0]);
    }
    gl.bindVertexArray(null);
    if(!midiendo){
      midiendo=true;
      requestAnimationFrame(()=>{
        midiendo=false;
        if(document.hidden||canvas[turnos]!==pinta)return;
        lentos=window.ESCENAS_ARMANDO||window.ESCENAS_NITIDO>=1?0:performance.now()-inicio>(calidad<1?110:45)?lentos+1:0;
        if(lentos>=10){lentos=0;if(calidad===1){calidad=.67;window.ESCENAS_BAJA=true}else respaldo()}
      });
    }
  }
  return {pinta,prepara,camara,luz,get triangulos(){return {gpu:cuentaGPU/3,cpu:cuentaCPU/3}},
    get cantidades(){const d=inventario(canvas.clientWidth<canvas.clientHeight);return {gpu:d.tarjetas.length/4,cpu:d.chips.length/4}}};
}
return Gpu3D;
})();
