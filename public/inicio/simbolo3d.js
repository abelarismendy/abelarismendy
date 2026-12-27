function Simbolo3D(canvas,{gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true}),canaima=null}={}){
  const mix=(a,b,k)=>a+(b-a)*k,sat=x=>Math.max(0,Math.min(1,x));
  const paso=(a,b,t)=>{const x=sat((t-a)/(b-a));return x*x*x*(x*(x*6-15)+10)};
  const {sin,cos,PI,hypot}=Math;
  const U=87,APERTURA=2.11;
  let prog,loc,fondo,tex,capturada='',ultimo='',calidad=1,lentos=0;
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
  function pose({t:T=0,entrada=1,puntero={x:0,y:0}},w,h){
    const l=lugar(w,h),en=paso(0,1,entrada);
    const sep=paso(.06,.38,T),g=paso(.30,.80,T),f=paso(.36,.74,T);
    const fino=paso(.34,.61,T),dobla=paso(.36,.62,T),placas=paso(.57,.74,T),plano=paso(.50,.74,T),abre=paso(.52,.79,T);
    const grosor=mix(.5*U,13,fino),anchoBase=mix(.42*U,250,f);
    const yaw=(mix(-.42,-.09,en)-.55*sep+.07*puntero.x)*(1-g),pit=(mix(.14,.035,en)+.16*sep+.05*puntero.y)*(1-g);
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
      luz:paso(0,.8,entrada),dos:1-paso(.30,.50,T),
      base:[mix(2*U,164,f),-15*placas,mix(1.5*U,173.5,f),mix(grosor,15,placas)],
      tapa:[mix(2*U,171,f),11*placas,mix(1.5*U,171,f),mix(grosor,11,placas)],
      ancho:[anchoBase,anchoBase-2*placas,anchoBase-33*plano-4*placas],largo:(1-plano)*grosor,
      radios:[mix(6.5,39,plano),mix(6.5,35,plano),mix(6.5,3.2,placas)],
      canto:[mix(grosor,4.5,placas),mix(grosor,4,placas)],
      dir:[cos(ang),sin(ang)],arco:[mix(U,7,dobla),mix(grosor,4,placas)-paso(.73,.77,T)*9,-15*placas],
      barra:mix(.9,0,en),
      revela:mix(-.35,1.35,sat((T-.76)/.22)),halo:paso(.70,.96,T)
    };
  }
  const VERT=`#version 300 es
  void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
  const VCAJAS=`#version 300 es
  uniform vec4 cajas[24];uniform vec2 lado;
  void main(){
    int f=gl_VertexID/6,i=gl_VertexID%6;vec2 u=vec2(i==0||i==3||i==5?-1.:1.,i==0||i==1||i==3?-1.:1.);
    vec3 k=f==0?vec3(1.,u):f==1?vec3(u.x,1.,u.y):vec3(u,1.);vec4 a=cajas[gl_InstanceID*2],b=cajas[gl_InstanceID*2+1];
    vec2 p=(a.xy+a.zw*k.x+b.xy*k.y+b.zw*k.z)/lado*2.-1.;gl_Position=vec4(p.x,-p.y,0.,1.);
  }`;
  const FONDO=`#version 300 es
  precision highp float;out vec4 color;uniform sampler2D foto;uniform vec2 tam;uniform float halo;
  void main(){color=texture(foto,gl_FragCoord.xy/tam)*halo;}`;
  const datos=new Float32Array(96);
  function encaja(c,m){
    let n=0;
    const pon=(M,o,q,ejes,h)=>{
      const i=n++*8,a=por(M,q);datos[i]=o[0]+a[0]*c.Z;datos[i+1]=o[1]+a[1]*c.Z;
      ejes.forEach((e,j)=>{const r=por(M,e),s=(r[2]<0?-1:1)*(h[j]+m)*c.Z;datos[i+2+j*2]=r[0]*s;datos[i+3+j*2]=r[1]*s});
    };
    const caja=(M,o,x,y,z,u,hy,hz)=>pon(M,o,[0,y,z],[[1,0,0],[0,u[0],u[1]],[0,-u[1],u[0]]],[x,hy,hz]);
    const arco=(M,o,x,y,z,R,w,A,D,N)=>{
      const co=cos(D/2),l=(R+w)*sin(Math.abs(D)/2),s=Math.sign(D);
      for(let k=0;k<N;k++){
        const g=A+D*(k+.5),u=[cos(g),sin(g)],p0=k?0:w,p1=k<N-1?0:w,lo=R*co-w,r=(lo+R+w)/2,t=(p1-p0)/2*s;
        caja(M,o,x,y+u[0]*r-u[1]*t,z+u[1]*r+u[0]*t,u,(R+w-lo)/2,l+(p0+p1)/2);
      }
    };
    const {base:b,tapa:t,ancho:a,arco:r,dir:d}=c;
    caja(c.M,c.o,a[0],b[0],b[1],[1,0],b[2],b[3]);
    caja(c.M,c.o,a[1],d[0]*t[0]-d[1]*t[1],d[1]*t[0]+d[0]*t[1],d,t[2],t[3]);
    if(r[1]>0)arco(c.M,c.o,a[2],r[0],r[0]+r[2],r[0],r[1],PI,PI/6,3);
    if(c.dos>.004){caja(c.M2,c.o2,.42*U,.75*U,5*U,[1,0],1.25*U,.5*U);arco(c.M2,c.o2,.42*U,1.5*U,3.5*U,1.5*U,.5*U,PI/2,-.5604,5)}
    return n;
  }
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
  float perfilArco(vec3 q){
    q.z-=arco.z;vec2 c=q.yz-arco.x;
    return (c.x<0.&&c.y<0.?abs(length(c)-arco.x):min(length(q.yz-vec2(arco.x,0.)),length(q.yz-vec2(0.,arco.x))))-arco.y;
  }
  float dArco(vec3 q){
    if(arco.y<=0.)return 1e4;
    return cruce(perfilArco(q),abs(q.x)-ancho.z,min(radios.z,arco.y));
  }
  float uno(vec3 p){vec3 q=p*M;return min(min(dBase(q),dTapa(q)),dArco(q));}
  float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
  float perfilDos(vec3 q){
    vec2 s=vec2(3.5-q.y/U,.5+q.z/U);
    float d=min(sg(s,vec2(2.,5.5),vec2(3.5,5.5)),length(s-vec2(1.5,2.586)));
    vec2 c=s-vec2(2.,4.);if(dot(c,vec2(-.9855,.1693))>.1693*length(c))d=min(d,abs(length(c)-1.5));
    return (d-.5)*U;
  }
  float dos(vec3 p){vec3 q=p*M2;return cruce(perfilDos(q),abs(q.x)-.42*U,6.5);}
  vec3 corre;
  float mapa(vec3 p){float d=uno(p);if(estado.y>.004)d=min(d,dos(p-corre));return d;}
  float mx(vec3 v){return max(v.x,max(v.y,v.z));}
  float mn(vec3 v){return min(v.x,min(v.y,v.z));}
  vec3 gira(vec3 v){return vec3(v.x,dot(v.yz,dir),dot(v.yz,vec2(-dir.y,dir.x)));}
  vec2 rayo(vec3 a,vec3 b,vec3 h,float m){
    b+=vec3(lessThan(abs(b),vec3(1e-5)))*2e-5;vec3 k=1./b,t=-a*k,s=abs(k),x=t-s*h,y=t+s*h;
    float e=mx(x),g=mn(y+s*m);return vec2(e<mn(y)?e:1e4,mx(x-s*m)<g?g:-1e4);
  }
  bool llana(vec3 l,vec3 h,float rp,float c,bool x){
    float r=min(c,h.z),e=radios.z+.6;
    return x?rr(l.yz,h.yz,r)<-e&&abs(l.y)<h.y+largo-rp-.6:abs(l.y)<h.y-r-.6&&rr(l.xy,vec2(h.x,h.y+largo),rp)<-e;
  }
  bool libre(vec3 a,vec3 b,vec3 h){vec3 s=sign(a+b*44.);return mx(min(s*(a+b*11.)-h-11.,s*(a+b*44.)-h-44.))>-2e-3;}
  float alcance(vec3 a,vec3 b,vec3 h){vec3 k=abs(b)-1./7.,s=(h-a*sign(b))/max(k,1e-4);return mn(mix(vec3(1e4),s,step(vec3(1e-3),k)));}
  float caja(vec3 R,vec3 L,vec3 X,vec2 s,float b){vec3 Y=cross(L,X);float c=dot(R,L);vec2 k=vec2(dot(R,X),dot(R,Y))/max(c,.05);vec2 a=smoothstep(s+b,s-b,abs(k));return a.x*a.y*step(0.,c);}
  void main(){
    vec2 f=vec2(gl_FragCoord.x,tam.y-gl_FragCoord.y)*z.w;
    vec4 atras=estado.w>0.?texture(foto,gl_FragCoord.xy/tam):vec4(0.);
    color=atras*estado.w;
    float px=z.w/z.x;
    vec3 p=vec3((f-o.xy)/z.x,0.);
    corre=vec3((o.zw-o.xy)/z.x,0.);
    bool eA=arco.y>0.,eD=estado.y>.004;mat3 MD=eD?M2:M;float m=2.*px+.06,g=arco.x*.5;
    vec3 q0=p*M,cB=vec3(0.,base.xy),cA=eA?vec3(0.,g,arco.z+g):cB,hB=vec3(ancho.x,base.zw),hT=vec3(ancho.y,tapa.zw),
      hA=eA?vec3(ancho.z,vec2(g+arco.y)):hB,hD=eD?vec3(.42,2.,2.)*U:hB,lB=q0-cB,lT=enTapa(q0),lA=q0-cA,lD=eD?(p-corre)*M2-vec3(0.,1.5,3.5)*U:lB,
      r=vec3(0.,0.,-1.)*M,rT=gira(r),rD=vec3(0.,0.,-1.)*MD;
    vec2 wB=rayo(lB,r,hB,m),wT=rayo(lT,rT,hT,m),wA=rayo(lA,r,hA,m),wD=rayo(lD,rD,hD,m);
    float en=min(min(wB.x,wT.x),min(wA.x,wD.x)),fin=max(max(wB.y,wT.y),max(wA.y,wD.y));
    if(fin<-1e3)return;
    float d=0.,cerca=1e4;bool toca=false,plana=false;vec3 n=vec3(0.);
    if(en<1e3){
      vec3 b=lB+r*en,t=lT+rT*en,a=lA+r*en,s=lD+rD*en;
      bool iB=wB.x<en+.02,iT=wT.x<en+.02,iA=wA.x<en+.02,iD=wD.x<en+.02,una=iB||iT||iA;
      bool x=(!iB||abs(abs(b.x)-hB.x)<.05)&&(!iT||abs(abs(t.x)-hT.x)<.05)&&(!iA||abs(abs(a.x)-hA.x)<.05)&&(!iD||abs(abs(s.x)-hD.x)<.05);
      if(x&&abs(una?r.x:rD.x)>.3){
        plana=iB&&llana(b,hB,radios.x,canto.x,true)||iT&&llana(t,hT,radios.y,canto.y,true)
          ||eA&&iA&&perfilArco(a+cA)<-min(radios.z,arco.y)-.6||eD&&iD&&perfilDos(s+vec3(0.,1.5,3.5)*U)<-7.1;
        n=una?M[0]*-sign(r.x):M2[0]*-sign(rD.x);
      }else if(!(eA&&iA)&&!(eD&&iD)&&iB!=iT){
        if(iB&&abs(abs(b.z)-hB.z)<.05&&abs(r.z)>.3){plana=llana(b,hB,radios.x,canto.x,false);n=M[2]*-sign(r.z);}
        if(iT&&abs(abs(t.z)-hT.z)<.05&&abs(rT.z)>.3){plana=llana(t,hT,radios.y,canto.y,false);n=(M[2]*dir.x-M[1]*dir.y)*-sign(rT.z);}
      }
      plana=plana&&(iB||mx(abs(b)-hB)>1.2)&&(iT||mx(abs(t)-hT)>1.2)&&(iA||mx(abs(a)-hA)>1.2)&&(iD||mx(abs(s)-hD)>1.2);
    }
    if(plana){toca=true;p.z=-en+.03/max(n.z,.1);}
    else{
      float fondo=max(-fin,-620.);p.z=620.;vec3 pc=p;
      for(int i=0;i<128;i++){
        d=mapa(p);
        if(d<cerca){cerca=d;pc=p;}
        if(d<.06){toca=true;break;}
        p.z-=d*.7;if(p.z<fondo)break;
      }
      if(!toca&&cerca>px)return;
      p=pc;n=vec3(0.);
      for(int i=0;i<4;i++){vec3 e=i==0?vec3(.22,-.22,-.22):i==1?vec3(-.22,-.22,.22):i==2?vec3(-.22,.22,-.22):vec3(.22);n+=e*mapa(p+e);}
      n=normalize(n);
    }
    float cubre=toca?1.:1.-smoothstep(0.,px,cerca);
    lB-=r*p.z;lT-=rT*p.z;lA-=r*p.z;lD-=rD*p.z;
    vec3 q=p/U;
    vec3 v=normalize(vec3(-(q.xy-vec2(-1.2,1.6))*.085,1.)),R=reflect(-v,n);
    float ao=1.;vec3 nq=n*M;
    if(!(libre(lB,nq,hB)&&libre(lT,gira(nq),hT)&&libre(lA,nq,hA)&&libre(lD,n*MD,hD))){
      for(int i=1;i<5;i++){float h=11.*float(i);ao-=(h-mapa(p+n*h))/U*.42/float(i);}ao=clamp(ao,.15,1.);}
    vec3 L=normalize(vec3(-.55,-.72,.62)-vec3((q.xy-vec2(-1.2,1.6))*.06,0.));
    float dif=max(dot(n,L),0.),so=1.,t=4.;
    const vec3 lila=vec3(.784,.729,1.),perla=vec3(.968,.95,1.),al=vec3(.858,.838,.935);
    float fr=pow(1.-max(dot(n,v),0.),3.);
    float s1=caja(R,normalize(vec3(-.5+barra,-.62,.6)),normalize(vec3(.8,-.3,.35)),vec2(.95,.34),.30);
    float s2=caja(R,normalize(vec3(.8,.12,.35)),normalize(vec3(.1,.95,.1)),vec2(1.1,.16),.12);
    float s3=caja(R,normalize(vec3(-.2,.9,.25)),normalize(vec3(1.,0.,0.)),vec2(1.2,.34),.34);
    float s4=caja(R,normalize(vec3(-.17+barra*.8,-.30,1.)),normalize(vec3(.9,-.35,.2)),vec2(.20,.10),.50);
    if(dif+s1+s4>0.){
      vec3 l=L*M;float hasta=min(430.,max(max(alcance(lB,l,hB),alcance(lT,gira(l),hT)),max(alcance(lA,l,hA),alcance(lD,L*MD,hD))));
      for(int i=0;i<18;i++){if(t>hasta)break;float h=mapa(p+L*t);so=min(so,7.*h/t);t+=clamp(h,3.,40.);if(so<.01)break;}
      so=clamp(so,0.,1.);
    }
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
  function compila(v,f){
    const p=gl.createProgram();
    for(const [tipo,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const sh=gl.createShader(tipo);gl.shaderSource(sh,s);gl.compileShader(sh);gl.attachShader(p,sh);gl.deleteShader(sh)}
    gl.linkProgram(p);return p;
  }
  let lista;
  function prepara(){
    return lista||(lista=(async()=>{
      const ext=gl.getExtension('KHR_parallel_shader_compile'),p=compila(VCAJAS,FRAG),q=compila(VERT,FONDO);
      while(ext&&gl.getProgramParameter(p,ext.COMPLETION_STATUS_KHR)===false)await new Promise(r=>(window.ESCENAS_TIC||setTimeout)(r,16));
      for(const x of [p,q])if(!gl.getProgramParameter(x,gl.LINK_STATUS)){
        const error=gl.getAttachedShaders(x).map(s=>gl.getShaderInfoLog(s)).join('')+gl.getProgramInfoLog(x);console.error(error);return false;
      }
      const busca=(x,...L)=>Object.fromEntries(L.map(n=>[n,gl.getUniformLocation(x,n)]));
      loc=busca(p,'M','M2','o','z','base','tapa','estado','ancho','canto','dir','arco','tam','radios','barra','largo','foto','cajas','lado');
      fondo={p:q,...busca(q,'foto','tam','halo')};tex=gl.createTexture();prog=p;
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
    const {t=0}=op;
    if(canaima&&t>=1){ultimo='';canaima.pinta({t:0,transparente:true});return true}
    const c=pose(op,w,h),q=window.ESCENAS_NITIDO||calidad,clave=JSON.stringify([c,w,h,devicePixelRatio,q]);
    if(clave===ultimo&&!op.fuerza)return true;ultimo=clave;
    const usaFoto=canaima&&c.halo>0;
    if(usaFoto&&capturada!==w+'x'+h+'x'+(devicePixelRatio||1))captura(w,h);
    const dpr=Math.min(devicePixelRatio||1,w<h?2:1.5,Math.sqrt(2500000/(w*h)))*(usaFoto?1:q),W=Math.floor(w*dpr),H=Math.floor(h*dpr);
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    const antes=performance.now();
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);
    for(const e of [gl.BLEND,gl.DEPTH_TEST,gl.STENCIL_TEST,gl.SCISSOR_TEST,gl.CULL_FACE])gl.disable(e);
    gl.colorMask(true,true,true,true);gl.viewport(0,0,W,H);gl.depthMask(true);gl.clearDepth(1);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);gl.bindSampler(0,null);gl.bindTexture(gl.TEXTURE_2D,tex);
    if(usaFoto){gl.useProgram(fondo.p);gl.uniform1i(fondo.foto,0);gl.uniform2f(fondo.tam,W,H);gl.uniform1f(fondo.halo,c.halo);gl.drawArrays(gl.TRIANGLES,0,3)}
    gl.useProgram(prog);gl.uniform1i(loc.foto,0);
    const col=M=>[M[0][0],M[1][0],M[2][0],M[0][1],M[1][1],M[2][1],M[0][2],M[1][2],M[2][2]];
    gl.uniformMatrix3fv(loc.M,false,col(c.M));gl.uniformMatrix3fv(loc.M2,false,col(c.M2));
    gl.uniform4f(loc.o,...c.o,...c.o2);gl.uniform4f(loc.z,c.Z,c.Z2,0,w/W);gl.uniform4f(loc.base,...c.base);gl.uniform4f(loc.tapa,...c.tapa);
    gl.uniform4f(loc.estado,c.luz,c.dos,usaFoto?c.revela:-1,usaFoto?c.halo:0);
    gl.uniform3f(loc.ancho,...c.ancho);gl.uniform2f(loc.canto,...c.canto);gl.uniform2f(loc.dir,...c.dir);gl.uniform3f(loc.arco,...c.arco);gl.uniform2f(loc.tam,W,H);
    gl.uniform3f(loc.radios,...c.radios);gl.uniform1f(loc.barra,c.barra);gl.uniform1f(loc.largo,c.largo);
    if(!usaFoto){const m=5.4*lugar(w,h).u,x0=Math.max(0,Math.min(c.o[0],c.o2[0])-m),x1=Math.min(w,Math.max(c.o[0],c.o2[0])+m);gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.floor(x0/w*W),0,Math.ceil((x1-x0)/w*W),H)}
    const cuantas=encaja(c,2*w/W/c.Z+.06);gl.uniform4fv(loc.cajas,datos);gl.uniform2f(loc.lado,w,h);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.drawArraysInstanced(gl.TRIANGLES,0,18,cuantas);gl.disable(gl.DEPTH_TEST);gl.disable(gl.SCISSOR_TEST);
    requestAnimationFrame(()=>{lentos=!window.ESCENAS_ARMANDO&&!(window.ESCENAS_NITIDO>=1)&&performance.now()-antes>45?lentos+1:0;if(lentos>=8&&calidad>.6){calidad=.66;window.ESCENAS_BAJA=true;lentos=0}});
    return true;
  }
  function une(c){canaima=c;capturada='';ultimo=''}
  function olvida(){ultimo=''}
  return {prepara,pinta,pose,une,olvida};
}
