// O&M plush. Parametric panels share the same curved surfaces for fabric and embroidery.
(function(root){
'use strict';
root.makePanda=function(T,brand){
  const pi=Math.PI,tau=2*pi,{sin,cos,sqrt,exp,abs}=Math;
  let seed=11254;
  const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646;
  function group(parent,x=0,y=0,z=0){
    const obj=new T.Group();obj.position.set(x,y,z);if(parent)parent.add(obj);return obj
  }
  const body=group(),anim=group(body),head=group(anim,0,1.558,.015),eyes=[],ears=[],arms=[],legs=[];
  function cloth(knit){
    const c=document.createElement('canvas');c.width=c.height=256;
    const g=c.getContext('2d');g.fillStyle=knit?'#f4f4f4':'#fbf9f7';g.fillRect(0,0,256,256);
    if(knit){
      g.lineWidth=1.2;
      for(let i=0;i<=256;i+=4)for(let j=0;j<=256;j+=4){
        g.strokeStyle='#d9d2cb';g.beginPath();g.moveTo(i-1,j-2);g.lineTo(i,j+1);g.lineTo(i+1,j-2);g.stroke();
        g.fillStyle='#fff';g.fillRect(i,j,1,2);
      }
    }else{
      for(let s=0;s<18500;s++){
        const x=rand()*256,y=rand()*256;
        g.strokeStyle=rand()<.56?'#ffffff6e':'#857d741f';g.lineWidth=.42+rand()*.58;
        g.beginPath();g.moveTo(x,y);g.lineTo(x+rand()*4-2,y+rand()*5);g.stroke()
      }
    }
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(knit?4:3,knit?1.2:1.65);t.anisotropy=4;return t;
  }
  const nap=cloth(false),pique=cloth(true);
  function material(color,map=null){
    const m=new T.MeshStandardMaterial({color,map,roughness:.95,side:T.DoubleSide});
    if(map){m.bumpMap=map;m.bumpScale=map===nap?.004:.0022}
    if(map===nap)m.onBeforeCompile=s=>{
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',[
        'float velvet=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);',
        'outgoingLight+=mix(vec3(.11,.135,.185),vec3(.37,.225,.106),max(0.,-normal.x))*pow(velvet,2.8);',
        '#include <opaque_fragment>'
      ].join('\n'))
    };
    return m;
  }
  const snow=material(0xfffcf7,nap),coal=material(0x18171e,nap),felt=material(0x312431,nap),
    gold=material(0xffc21c,pique),cuff=material(0xf4a519,pique),blue=material(0x00a6dc,pique),
    piping=material(0x0979a3),thread=material(0xffce54),cream=material(0xffefd8),ink=material(0x161119);
  const ball=new T.SphereGeometry(1,26,18),detail=new T.SphereGeometry(1,14,10);
  function mesh(parent,geo,mat,x=0,y=0,z=0){
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m;
  }
  function orb(parent,mat,x,y,z,a,b,c){
    const m=mesh(parent,a<.09?detail:ball,mat,x,y,z);m.scale.set(a,b,c);return m
  }
  function seam(parent,mat,pts,r,closed=false){
    const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),closed);
    return mesh(parent,new T.TubeGeometry(path,Math.max(12,pts.length*2),r,6,closed),mat)
  }
  function sheet(parent,m,nx,ny,surface){
    const v=[],uv=[],indices=[];
    for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++){
      const u=j/nx,vv=i/ny;v.push(...surface(u,vv));uv.push(u,vv);
      if(i&&j){
        const n=i*(nx+1)+j;indices.push(n-nx-2,n-nx-1,n,n-nx-2,n,n-1)
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
    return mesh(parent,geo,m)
  }
  // Bake soft contact shadows into the fabric once, without a shadow-map pass.
  function shadePanel(panel,shade){
    const geo=panel.geometry,ps=geo.attributes.position,colors=[];
    for(let i=0;i<ps.count;i++){
      const amount=shade(ps.getX(i),ps.getY(i),ps.getZ(i));
      colors.push(1-.88*amount,1-.98*amount,1-amount);
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    panel.material.vertexColors=true;
  }
  // Pile is bound to the moving panels, never to the screen or camera.
  const pile=[];
  function fuzz(obj,count,len,shade,oval=false){
    const points=[],rgb=[],geo=obj.geometry,ps=geo.attributes.position,ns=geo.attributes.normal;
    const base=new T.Color(shade),a=new T.Vector3(),b=new T.Vector3(),normal=new T.Vector3();
    const index=geo.index.array,scale=obj.scale;
    for(let i=0;i<count;i++){
      const k=Math.floor(rand()*(index.length/3))*3;
      const f=sqrt(rand()),g=rand(),weights=[1-f,f*(1-g),f*g];
      a.set(0,0,0);normal.set(0,0,0);
      for(let j=0;j<3;j++){
        const id=index[k+j];
        a.addScaledVector(b.fromBufferAttribute(ps,id),weights[j]);
        normal.addScaledVector(b.fromBufferAttribute(ns,id),weights[j]);
      }
      if(oval)a.normalize();
      if(obj.name==='face'&&a.z>0){
        const h=(a.y+.052)/.221;
        if(Math.hypot((abs(a.x)-.336+.067*h)/(.163*(1-.158*h)),h)<1.025)continue;
        if(abs(a.x)<.158&&a.y<-.062&&a.y>-.24)continue;
      }
      a.multiply(scale);normal.divide(scale).normalize();
      if(!oval&&obj.name==='mask'&&normal.z<0)normal.negate();
      const l=len*(.58+rand()*.75),q=(.8+rand()*.37)*(.87+.2*normal.y-.07*normal.x);
      b.copy(a).addScaledVector(normal,l);
      const comb=obj.name==='face'?Math.tanh(9*a.x)*.58:0;
      b.x+=l*(rand()-.5+comb);b.y+=l*(rand()-1.04);b.z+=l*(rand()-.5)*.8;
      points.push(...a.toArray(),...b.toArray());
      rgb.push(base.r*q*.67,base.g*q*.67,base.b*q*.67,base.r*q,base.g*q,base.b*q);
    }
    const fur=new T.BufferGeometry();fur.setAttribute('position',new T.Float32BufferAttribute(points,3));fur.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    const strands=new T.LineSegments(fur,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.38,depthWrite:false}));
    strands.scale.set(1/scale.x,1/scale.y,1/scale.z);obj.add(strands);pile.push(strands);
  }
  // Cut the eye panels and the snout from the same curved pattern as the head.
  const breadth=f=>.754*(1-.114*f+.074*f*f);
  const halfHeight=.591,depth=.586;
  const crown=(x,y)=>.009*exp(-(x*x)/.00058)*Math.max(0,Math.min(1,(y-.07)*6));
  function muzzle(x,y){
    const snout=.068*exp(-x*x/.038-(y+.131)**2/.016);
    const cheeks=.043*exp(-((abs(x)-.078)**2)/.0087-(y+.189)**2/.0089);
    return snout+cheeks+.009*exp(-x*x/.1-(y+.235)**2/.009);
  }
  const front=(x,y)=>depth*sqrt(Math.max(0,1-(x/breadth(y/halfHeight))**2-(y/halfHeight)**2))+muzzle(x,y)-crown(x,y);
  const face=sheet(head,material(0xfffcf7,nap),112,68,(u,v)=>{
    const a=(u-.5)*tau,b=(v-.5)*pi,f=sin(b),x=sin(a)*cos(b)*breadth(f),y=f*halfHeight;
    const z=depth*cos(a)*cos(b);
    return [x,y,z+(cos(a)>0?muzzle(x,y)-crown(x,y):crown(x,y))];
  });
  shadePanel(face,(x,y,z)=>{
    const ear=.33*exp(-((abs(x)-.485)**2+(y-.418)**2+(z+.042)**2)/.045);
    const join=.11*exp(-x*x/.00084)*Math.min(1,abs(z)*5);
    if(z<0)return ear+join;
    const h=(y+.052)/.221;
    const edge=Math.hypot((abs(x)-.336+.067*h)/(.163*(1-.158*h)),h);
    const snout=.29*exp(-x*x/.007-(y+.154)**2/.0026);
    return ear+.23*exp(-((edge-1)**2)/.054)+snout+(y>.15?join:0);
  });
  face.name='face';fuzz(face,21400,.0128,0xfff5e4);
  // A shallow channel across the crown continues down the rear panel.
  const stitches=Array.from({length:53},(_,i)=>{
    const a=-.91+i*.067;
    return [0,halfHeight*sin(a),-(depth+.001)*cos(a)+Math.sign(cos(a))*crown(0,halfHeight*sin(a))];
  });
  seam(head,material(0xe1d4c4),stitches,.0027);

  // Both glass domes share a single small texture. Keeping the catchlights on
  // the dome avoids gaps between the eye and the reflection at smaller sizes.
  function eyeLens(){
    const c=document.createElement('canvas');c.width=c.height=256;
    const g=c.getContext('2d');
    function disc(x,y,r,color){
      g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
    }
    g.fillStyle='#231e22';g.fillRect(0,0,256,256);
    const rim=g.createLinearGradient(0,10,0,240);
    rim.addColorStop(0,'#fffdf5');rim.addColorStop(.58,'#f4e7da');rim.addColorStop(1,'#8e7470');
    disc(128,128,124,rim);
    g.lineWidth=2;g.strokeStyle='#69566660';
    for(let i=0;i<86;i++){
      const a=i*tau/86;
      g.beginPath();g.moveTo(128+106*cos(a),128+106*sin(a));
      g.lineTo(128+125*cos(a+.016),128+125*sin(a+.016));g.stroke();
    }
    const iris=g.createRadialGradient(128,119,52,128,128,116);
    iris.addColorStop(0,'#100e17');iris.addColorStop(.8,'#5a3b32');iris.addColorStop(1,'#170e16');
    disc(128,131,112,iris);
    disc(128,126,91,'#080813');
    const sky=g.createLinearGradient(0,18,0,152);
    sky.addColorStop(0,'#86b5da');sky.addColorStop(.53,'#38435e');sky.addColorStop(1,'#17243400');
    g.fillStyle=sky;g.beginPath();g.ellipse(126,94,94,72,-.15,0,tau);g.fill();
    disc(91,82,31,'#fff9e828');disc(91,82,23,'#fffdf5');disc(165,167,9,'#f4fbff');
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return new T.MeshBasicMaterial({map});
  }
  const lens=eyeLens(),earShell=new T.SphereGeometry(1,36,26);
  const ep=earShell.attributes.position;
  for(let i=0;i<ep.count;i++){
    const z=ep.getZ(i);
    if(z>0)ep.setZ(i,z-.38*z**7);
  }
  earShell.computeVertexNormals();
  for(const s of [-1,1]){
    const ear=group(head,s*.494,.412,-.048);ears.push(ear);
    const round=mesh(ear,earShell,coal);round.scale.set(.219,.226,.163);
    fuzz(round,2600,.017,0x39333e);
    // The smaller velvet cup sits inside a rolled black rim.
    const inset=sheet(ear,felt,40,9,(u,v)=>{
      const a=-tau*u,r=.001+.999*v;
      return [.127*cos(a)*r,.134*sin(a)*r,.127-.021*r*r-.013*(1-r*r)**3];
    });
    inset.rotation.y=s*.014;
    const soot=sheet(head,coal,56,18,(u,v)=>{
      const a=-tau*u,r=.0001+.9999*v,h=sin(a)*r;
      const x=s*(.336-.067*h)+.163*cos(a)*r*(1-.158*h);
      const y=-.052+.221*h;
      return [x,y,front(x,y)+.005+.013*(1-r*r)];
    });
    soot.name='mask';fuzz(soot,2450,.009,0x302832);
    const eye=group(head,s*.266,-.029,front(.266,-.029)+.014);eyes.push(eye);
    const dome=sheet(eye,lens,44,10,(u,v)=>{
      const a=-tau*u,b=(.001+.999*v)*pi/2;
      return [.087*cos(a)*sin(b),.098*sin(a)*sin(b),.047*cos(b)];
    });
    const {position,uv}=dome.geometry.attributes;
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+position.getX(i)/.174,.5+position.getY(i)/.196);
    const smile=[[0,-.198],[.038,-.221],[.084,-.224],[.122,-.211],[.145,-.18]]
      .map(([x,y])=>[s*x,y,front(x,y)+.008]);
    seam(head,ink,smile,.0092);
    orb(head,ink,...smile[4],.0096,.0096,.0096);
  }
  const noseFelt=material(0x241c23,nap);noseFelt.roughness=.63;
  const nose=sheet(head,noseFelt,42,22,(u,v)=>{
    const a=tau*u,b=pi*(v-.5),y=-.119+.056*sin(b);
    const x=.081*sin(a)*cos(b)*(1+.345*sin(b));
    return [x,y,front(x,y)+.008+.051*cos(a)*cos(b)];
  });
  nose.name='nose';
  seam(head,ink,[-.14,-.16,-.18,-.201].map(y=>[0,y,front(0,y)+.01]),.009);
  // Short-sleeve piqué polo. The embroidery conforms to the curved chest panel.
  orb(anim,snow,0,.415,0,.451,.29,.355);
  const tail=orb(anim,snow,0,.357,-.359,.116,.116,.119);
  fuzz(tail,560,.014,0xfff4ed,true);
  const breast=(x,y)=>.405-.72*x*x-.86*(y-.693)**2;
  function shirt(a,f){
    const side=abs(sin(a));
    const gather=.014*sin(22*f+a*3)*side+.01*cos(36*f-a*4)*side*side;
    const ripple=.006*sin(8*a+f*3)+.005*cos(12*a-f*2)+gather;
    const radius=.5+.042*sin(f*2.5)-.113*f**4+ripple;
    const hem=.445+.599*f+(.012*cos(5*a)+.016*sin(2*a))*(1-f);
    const x=sin(a)*radius,z=cos(a)*radius*.745;
    const blend=z<0?0:Math.min(1,Math.max(0,(.24-Math.hypot(x,hem-.693))/.072));
    return [x,hem,z+blend*(breast(x,hem)-z)];
  }
  const polo=sheet(anim,material(0xffc21c,pique),80,32,(u,v)=>shirt((u-.5)*tau,v));
  shadePanel(polo,(x,y,z)=>{
    const collar=.28*exp(-((y-.93-.14*z)**2)/.005);
    const sleeve=.29*exp(-((abs(x)-.48)**2+z*z+(y-.865)**2)/.05);
    const edge=z>0?Math.hypot(x,y-.684)-.146:1;
    return collar+sleeve+.18*exp(-edge*edge/.00062);
  });
  const seamRing=(m,f,r)=>seam(anim,m,Array.from({length:72},(_,j)=>shirt(tau*j/72,f)),r,true);
  seamRing(cuff,.004,.016);seamRing(thread,.052,.004);
  // Turned collar, a rounded blue edge across the back, two overlapping lapels.
  function collar(a,v){
    const r=.537-.122*v+.017*sin(pi*v);
    return [r*sin(a),.94+.142*v+(.068-.031*v)*cos(a)-.017*sin(a)**2,r*.822*cos(a)];
  }
  sheet(anim,blue,72,10,(u,v)=>collar((u-.5)*tau,v));
  seam(anim,piping,Array.from({length:66},(_,i)=>collar(i*tau/66,0)),.009,true);
  const satin=material(0x33bfeb);
  for(const s of [-1,1]){
    function tip(u,v){
      const x=.022+.463*u+v*(.175-.373*u);
      const y=1.046-.069*u-v*(.177-.112*u)+.029*sin(u*pi)*(1-v);
      const z=.419-.952*x*x+.026*sin(v*pi)+.031*v+.029*sin(pi*u);
      return [x*s,y,z];
    }
    sheet(anim,blue,26,12,tip);
    const edge=[...Array.from({length:10},(_,i)=>tip(0,i*.1)),
      ...Array.from({length:9},(_,i)=>tip(i/8,1)),...Array.from({length:10},(_,i)=>tip(1,.9-i*.1))];
    seam(anim,piping,edge,.008);
    seam(anim,satin,Array.from({length:12},(_,i)=>tip(.04+.92*i/11,.94)),.0035);
    seam(anim,cuff,[[s*.055,.883,.395],[s*.055,.958,.39],[s*.055,1.023,.39]],.005);
  }
  orb(anim,cuff,0,.934,.395,.042,.04,.014);
  orb(anim,cream,0,.935,.406,.035,.034,.014);
  for(const s of [-1,1])for(const side of [-1,1])orb(anim,ink,s*.009,.935+side*.008,.419,.004,.004,.002);
  const patch=group(anim,0,.693,0);patch.name='O&M / chest';
  const patchZ=(x,y)=>breast(x,y+.693)+.006;
  function patchLayer(mat,offset){
    const layer=sheet(patch,mat,52,8,(u,v)=>{
      const a=-tau*u,x=.146*v*cos(a),y=.146*v*sin(a);
      return [x,y,patchZ(x,y)+offset];
    });
    const {position,uv}=layer.geometry.attributes;
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+position.getX(i)/.292,.5+position.getY(i)/.292);
  }
  patchLayer(material(0xfffcf3),0);
  patchLayer(new T.MeshStandardMaterial({map:brand,alphaTest:.32,emissiveMap:brand,emissive:0x756645,roughness:.86}),.003);
  seam(patch,material(0x066074),Array.from({length:52},(_,i)=>{
    const x=.144*cos(tau*i/52),y=.144*sin(tau*i/52);
    return [x,y,patchZ(x,y)+.002];
  }),.006,true);
  for(const s of [-1,1]){
    const arm=group(anim,s*.439,.918);arms.push(arm);
    const paw=orb(arm,coal,0,-.373,.026,.143,.238,.151);
    fuzz(paw,1160,.012,0x34303a,true);
    const thumb=orb(arm,coal,-s*.061,-.458,.126,.062,.079,.058);
    thumb.rotation.x=-.34;
    sheet(arm,gold,33,10,(u,v)=>{
      const a=tau*u,r=.152+v*.029+.013*sin(a*3)*v;
      return [sin(a)*r,-.298+.367*v,r*cos(a)]
    });
    orb(arm,gold,0,.053,0,.18,.116,.174);
    for(const [y,mat,w] of [[-.274,cuff,.022],[-.24,thread,.004]]){
      seam(arm,mat,Array.from({length:22},(_,i)=>[.158*cos(tau*i/22),y,.158*sin(tau*i/22)]),w,true)
    }
    const leg=group(anim,s*.23,.40,-.004);legs.push(leg);
    orb(leg,coal,0,-.143,0,.164,.201,.159);
    const foot=orb(leg,coal,0,-.226,.079,.198,.171,.238);
    fuzz(foot,1080,.012,0x322e35,true);
    // Pads stay stitched to the underside when the feet turn up mid-stride.
    function toe(cx,cz,rx,rz){
      sheet(leg,cream,18,4,(u,v)=>{
        const x=cx+rx*v*cos(tau*u),z=cz-rz*v*sin(tau*u);
        const sole=.171*sqrt(1-(x/.198)**2-((z-.079)/.238)**2);
        return [x,-.226-sole-.006+.004*v*v,z];
      });
    }
    toe(0,.044,.082,.067);
    for(let j=-1;j<2;j++)toe(.079*j,.186-abs(j)*.025,.031,.037);
  }
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  let phase=0,turn=0,landing=0,speed=0,delight=0,wait=0,welcome=0;
  return {body,arms,land(){landing=1},cheer(){delight=1},reset(){
    landing=delight=wait=welcome=speed=phase=0;
  },pose(p,t,dt,display,seat='',close=true,atStart=false,observer=null){
    const ride=!!seat,v=ride?0:Math.hypot(p.vx,p.vz),air=p.ground<0&&!ride&&!display;
    phase+=dt*v*2.14;
    speed+=(Math.min(1,v/6)-speed)*(1-exp(-dt*20));
    landing=Math.max(0,landing-dt*4.9);
    delight=Math.max(0,delight-dt*2.25);
    // One invitation on the start line. The simulation and timer never wait for it.
    wait=atStart?wait+dt:0;
    const hello=smooth((wait-3)*1.75)*smooth((5.8-wait)*1.75);
    welcome+=((atStart?hello:0)-welcome)*(1-exp(-dt*24));
    const target=display?-.16+(p.previewYaw||0):p.facing-welcome*2.68;
    turn+=Math.atan2(sin(target-turn),cos(target-turn))*(dt>.18||ride?1:1-exp(-dt*24));
    body.rotation.y=turn;
    const wave=sin(phase),crunch=sin(landing*pi),stride=display||ride?0:speed,idle=sin(t*2.9);
    const jump=air?Math.max(-1,Math.min(1,p.vy/9)):0,happy=sin(delight*pi);
    const lift=air?0:stride*wave*wave;
    const greeting=display?.5+.5*smooth(2.4*cos(.99*t)+.65):welcome;
    anim.position.y=.006*idle+.044*lift-.018*crunch;
    anim.scale.set(1+.047*crunch,1+.005*idle-.087*crunch+.018*happy,1+.04*crunch);
    anim.rotation.x=air?(p.swing?-.19:.08-.08*jump):.115*stride+.048*crunch;
    anim.rotation.z=display?.018*idle:.046*stride*wave+.027*welcome;
    head.rotation.x=display?.013*idle:-.061*stride-.02*idle+.078*crunch-.065*happy-.076*jump-.255*welcome;
    head.rotation.y=display?.142+.078*cos(t*1.2):.054*wave*stride+.049*cos(t*1.6)-.425*welcome;
    // In the yard a stationary panda follows the visitor's camera with its gaze.
    if(observer&&!ride&&!air){
      const offset=observer.turn-turn;
      const attention=(1-speed)*smooth(.55+.62*cos(offset));
      head.rotation.y+=.43*sin(offset)*attention;
      head.rotation.x-=(observer.zoom<.8?.07:.23)*cos(offset)*attention;
    }
    head.rotation.z=display?-.064+.036*idle:.031*wave*stride-.076*welcome+.049*happy;
    tail.position.x=.045*stride*sin(phase-.61);
    tail.position.y=.357+.012*idle-.022*crunch+.026*lift;
    const blink=smooth((abs((t+.6)%4.8-2.4)-.014)/.092);
    for(let i=0;i<2;i++){
      const s=i*2-1,step=s*wave*stride,lag=s*sin(phase-.64)*stride;
      const twitch=sin(2*pi*delight)*happy*(i?.8:1);
      eyes[i].rotation.y=s*.32+.046*sin(t*1.5);
      eyes[i].rotation.x=-.026*idle;
      eyes[i].scale.y=(.085+.915*blink)*(1-.12*happy);
      ears[i].rotation.z=s*(.12+.05*idle-.17*crunch+.125*twitch);
      ears[i].position.y=.422+.018*lag+.007*idle-.043*crunch+.038*twitch;
      ears[i].position.x=s*(.494+.021*crunch+.008*lag);
      ears[i].rotation.x=.068*lag-.17*jump;
      legs[i].rotation.x=ride?-.94:air?(p.swing?.62+s*.35:s*(.86+.12*jump)-.1):step*1.05;
      legs[i].rotation.z=s*(.037+.071*crunch);
      arms[i].rotation.order='ZXY';
      arms[i].rotation.z=s*(ride?.14:air?(p.swing?.15:1.36-.24*jump):.51+.061*idle+.14*crunch+.09*happy);
      arms[i].rotation.x=ride?-1.17:air?(p.swing?-2.62+p.swing.a:s*.34):(-step*1.04-.14);
      if(i===1&&greeting>0&&!air&&!ride){
        arms[i].rotation.z+=(1.99+.205*cos(6.2*t)-arms[i].rotation.z)*greeting;
        arms[i].rotation.x+=(-.58-arms[i].rotation.x)*greeting;
      }
    }
    for(const l of pile)l.visible=close;
  }};
};
})(window);
