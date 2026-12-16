/* Shanghai terminal. Static scenery is batched by geometry and material.
   Paint, decals and lights are local textures, so the build also works on file://. */
(function(root){
'use strict';
const T=THREE,{clamp}=ShiftSim,PI=Math.PI;
function texture(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  draw(c.getContext('2d'),w,h);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}
function random(seed){return ()=>((seed=seed*16807%2147483647)-1)/2147483646}
function atlas(base){
  return texture(1024,1024,(g,w,h)=>{
    const r=random(611);
    const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
    g.fillStyle=base;g.fillRect(0,0,w,h);
    for(const offset of [0,384]){
      for(let x=23;x<1000;x+=39){
        const grad=g.createLinearGradient(x,0,x+39,0);
        for(const [t,a] of [[0,.19],[.08,.5],[.19,.19],[.48,.13],[.54,.04],[.68,-.29],[.74,-.08],[.98,0]])
          grad.addColorStop(t,a<0?'rgba(235,248,255,'+(-a)+')':'rgba(6,20,38,'+a+')');
        rect(x,offset+14,39,354,grad);
      }
      for(let i=0;i<5;i++){
        const v=offset+[2,10,14,366,380][i]; rect(0,v,1024,4,i%2?'#142439a9':'#fbede870');
      }
    }
    g.fillStyle='#fffcde';g.textAlign='left';g.font='italic 900 81px Arial';
    g.fillText('O&M',65,176);g.font='bold 22px monospace';g.fillText('SHANGHAI   /   CN',69,208);
    for(let i=0;i<3;i++)g.fillText(['OMCU  791624','22G1','CN   4210'][i],765,76+i*25);
    for(let o=0;o<4;o++){
      let x=256*o;rect(x+2,768,4,256,'#172a36');
      rect(x+8,777,237,235,'#0a152a55');
      for(let j=0;j<4;j++){
        rect(x+10,780+j*58,234,48,base);
        rect(x+10,780+j*58,234,4,'#ffe8c442');
      }
      for(let j=0;j<2;j++){
        let v=x+28+j*126;
        rect(v+5,772,10,248,'#112031aa');rect(v,772,6,248,'#a6b2b7');
        rect(v,775,2,240,'#f0e7c6');
        for(let y=790;y<1012;y+=97)rect(v-3,y,14,11,'#404b4d');
        rect(v,935,68,7,'#c9c6aa');
      }
      rect(x+65,801,59,44,'#ffbf27');
      g.font='bold 17px monospace';g.fillStyle='#112335';g.fillText('2.9m',x+75,828);
    }
    for(let j=0;j<15000;j++){
      const x=r()*1024,y=r()*1024;
      rect(x,y,.6+r()*2,.5+r()*4,r()>.5?'#fff4d331':'#281b1d45');
    }
    for(let j=0;j<480;j++){
      const y= [10,366,396,748,780,1014][Math.floor(r()*6)];
      rect(r()*1024,y-5+r()*12,1+r()*11,1+r()*4,'#71311f85');
    }
    for(const v of [0,384]){
      for(const x of [1,1002]){rect(x,v,20,382,'#1121327a');rect(x+3,v,4,382,'#fffffe66')}
    }
  });
}
function decal(kind){
  return texture(256,256,(g)=>{
    g.fillStyle='#fff7cb';
    if(kind==='arrow'){
      for(const j of [46,128]){
        g.beginPath();g.moveTo(19,j+54);g.lineTo(128,j);g.lineTo(237,j+54);g.lineTo(237,j+100);g.lineTo(128,j+46);g.lineTo(19,j+100);g.closePath();g.fill()
      }
    }else if(kind==='stripe'){
      g.fillStyle='#ffb51c';g.fillRect(0,0,256,256);g.fillStyle='#152031';
      for(let x=-64;x<=256;x+=68){g.beginPath();g.moveTo(x,0);g.lineTo(x+32,0);g.lineTo(x+78,256);g.lineTo(x+46,256);g.fill()}
    }else if(kind==='finish'){
      for(let x=0;x<8;x++)for(let y=0;y<4;y++){g.fillStyle=(x+y)%2?'#172535':'#fff6dc';g.fillRect(32*x,64*y,32,64)}
    }else{
      const gr=g.createRadialGradient(128,128,0,128,128,128);
      for(const [stop,a] of (kind==='glow'?[[0,1],[.08,.8],[.22,.3],[.5,.07],[1,0]]:[[0,.85],[.5,.6],[.83,.16],[1,0]]))gr.addColorStop(stop,'rgba(255,255,255,'+a+')');
      g.fillStyle=gr;g.fillRect(0,0,256,256);
    }
  });
}
root.Harbor=function(canvas){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false});
  renderer.setClearColor(0x152644);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.075,310);
  const skyMap=new T.TextureLoader().load(root.SHANGHAI,()=>{canvas.parentElement.dataset.dirty='1'});
  skyMap.minFilter=T.LinearFilter;skyMap.generateMipmaps=false;
  const showcaseBgMap=root.OM_SHOWCASE_BG?new T.TextureLoader().load(root.OM_SHOWCASE_BG,()=>{canvas.parentElement.dataset.dirty='1'}):skyMap;
  showcaseBgMap.minFilter=T.LinearFilter;showcaseBgMap.generateMipmaps=false;
  // Two seamless, independent noise channels for the cloud banks and wavelets.
  const ripples=texture(256,256,(ctx,w,h)=>{
    const image=ctx.createImageData(w,h),data=image.data,rng=random(7459);
    for(let i=0;i<w*h;i++)data[i*4+3]=255;
    for(let channel=0;channel<2;channel++){
      const levels=[8,16,32,64,128].map(n=>({n,samples:Float32Array.from({length:n*n},rng)}));
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        let a=0,weight=.49;
        for(const {n,samples} of levels){
          const u=x*n/w,v=y*n/h,i=Math.floor(u),j=Math.floor(v);
          const f=(u-i)**2*(3-2*(u-i)),g=(v-j)**2*(3-2*(v-j));
          const l=j*n,k=(j+1)%n*n,r=(i+1)%n;
          const p=samples[l+i]*(1-f)+samples[l+r]*f,q=samples[k+i]*(1-f)+samples[k+r]*f;
          a+=weight*((1-g)*p+g*q-.5);weight*=.566;
        }
        data[4*(x+y*w)+channel]=128+a*376;
      }
    }
    ctx.putImageData(image,0,0);
  });
  ripples.colorSpace=T.NoColorSpace;ripples.wrapS=ripples.wrapT=T.RepeatWrapping;
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthTest:false,depthWrite:false,
    uniforms:{img:{value:skyMap},showcaseBg:{value:showcaseBgMap},noiseTex:{value:ripples},horizon:{value:new T.Vector4()},phase:{value:0},ratio:{value:1},aspect:{value:1},shore:{value:.4},mode:{value:0},pan:{value:0}},
    vertexShader:'varying vec2 tc; void main(){tc=uv; gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:[
      'varying vec2 tc; uniform sampler2D img,showcaseBg,noiseTex; uniform vec4 horizon; uniform float phase,aspect,shore,mode,pan;',
      'void main(){',
      'if(mode<0.){',
      '  vec2 p=tc-0.5;',
      '  vec2 suv=aspect>1.0?vec2(p.x,p.y/aspect):vec2(p.x*aspect,p.y);',
      '  suv=suv*0.94+vec2(0.5+pan,0.49);',
      '  vec3 c=texture2D(showcaseBg,clamp(suv,vec2(0.001),vec2(0.999))).rgb;',
      '  c=mix(c,vec3(0.024,0.106,0.141),0.44*smoothstep(0.77,1.0,tc.y));',
      '  c=mix(c,vec3(0.020,0.078,0.110),0.24*smoothstep(0.17,0.0,tc.y));',
      '  gl_FragColor=vec4(c,1.0);return;',
      '}',
      'float y=1.-tc.y;float x=tc.x-.5;float top=(shore-y);',
      'float u=.48+pan+x*clamp(aspect*.50,.54,.98);',
      'float v=.433+top*min(.558/shore,1.28);',
      'if(mode==2.){u=.35+pan+x*clamp(aspect*.40,.32,.75);}',
      'float w=max(0.,-top);',
      'if(w>0.){',
      'float waves=sin(450.*w+phase*1.7+11.*sin(17.*u+phase*.25))+sin(630.*w-phase+u*60.);',
      'v=.432-w*.84+waves*.002;u+=waves*(.0005+w*.009);',
      '}',
      'vec3 c=texture2D(img,vec2(clamp(u,.001,.999),max(.01,abs(v)))).rgb;',
      'c=mix(c*vec3(.90,.94,.99),vec3(.04,.15,.23),.72*smoothstep(.0,.61,w));',
      'if(mode==1.) c=mix(c*vec3(1.25,1.09,.91),vec3(1.,.69,.48),.24*(1.-w));',
      'if(mode==2.) c=c*vec3(.73,.63,.81)+vec3(.055,.0,.09);',
      'if(mode>=3.) c=mix(c,c*vec3(.66,.83,.96),.37);',
      'if(mode>3.) c*=vec3(.41,.54,.72);',
      'c*=1.-.48*max(0.,top*.83)-.48*x*x;',
      'if(horizon.w>0.){',
      '  vec2 pixel=(tc*2.-1.)*vec2(aspect,1.)*horizon.x;',
      '  float yaw=horizon.y; float tilt=horizon.z;',
      '  float pz=cos(tilt)+pixel.y*sin(tilt);',
      '  vec3 ray=normalize(vec3(cos(yaw)*pixel.x-sin(yaw)*pz,cos(tilt)*pixel.y-sin(tilt),-cos(yaw)*pz-sin(yaw)*pixel.x));',
      '  vec3 sunDir=normalize(vec3(.338,.143,-1.));',
      '  float sunDot=max(0.,dot(ray,sunDir));',
      '  float h=max(0.,ray.y);',
      '  vec3 atm=mix(vec3(.99,.614,.392),vec3(.145,.324,.538),smoothstep(.02,.53,h));',
      '  atm=mix(vec3(.69,.67,.703),atm,smoothstep(.0,.063,h));',
      '  vec2 cloudUV=ray.xz*.107/(h+.069)+vec2(phase*.00076,.26);',
      '  float clouds=texture2D(noiseTex,cloudUV).r*.76+texture2D(noiseTex,cloudUV*2.68).g*.24;',
      '  float density=smoothstep(.49,.79,clouds)*smoothstep(.014,.1,h);',
      '  atm=mix(atm,mix(vec3(1.,.75,.635),vec3(.485,.535,.648),smoothstep(.14,.54,h)),density*.77);',
      '  atm+=vec3(.282,.154,.058)*pow(sunDot,14.)+vec3(.42,.329,.23)*pow(sunDot,318.);',
      '  atm=mix(atm,vec3(1.,.972,.819),smoothstep(.99928,.99939,sunDot));',
      '  c=mix(c,atm,horizon.w);',
      '}',
      'gl_FragColor=vec4(c,1.);}'
    ].join('\n')
  }));
  sky.frustumCulled=false;sky.renderOrder=-100;scene.add(sky);
  const uniforms=sky.material.uniforms;
  const sun=new T.DirectionalLight(0xffdfb2,2.12);sun.position.set(-13,19,9);
  const rim=new T.DirectionalLight(0x9fdaff,2.1);rim.position.set(6,8,-10);
  const ambient=new T.HemisphereLight(0xd8e6ff,0x897596,1.61);
  scene.add(sun,ambient,rim);scene.fog=new T.FogExp2(0x345187,.013);
  const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),crate=cube.clone(),cyl=new T.CylinderGeometry(.5,.5,1,10);
  const uv=crate.attributes.uv;
  for(let j=0;j<24;j++){
    const face=Math.floor(j/4),u=uv.getX(j),v=uv.getY(j);
    if(face<2)uv.setXY(j,.002+.495*u,.002+.245*v);
    else uv.setXY(j,.001+.998*u,(face<4?.253:.627)+v*.371);
  }
  const paint=['#057488','#c95327','#164b78','#a73337','#279487','#d5b57e'].map(c=>new T.MeshPhongMaterial({map:atlas(c),specular:0x344967,shininess:24}));
  const steel=new T.MeshPhongMaterial({specular:0x242931,shininess:18});
  const flat=new T.MeshBasicMaterial(),warm=0xffbf37,cold=0x46efff;
  const dec={};
  for(const name of ['arrow','stripe','finish','glow','shadow']){
    const glow=name==='glow',shadow=name==='shadow';
    dec[name]=new T.MeshBasicMaterial({map:decal(name),color:shadow?0x021426:0xffffff,
      alphaTest:name==='arrow'?.34:0,transparent:glow||shadow,depthWrite:!glow&&!shadow,
      blending:glow?T.AdditiveBlending:T.NormalBlending,side:T.DoubleSide});
  }
  const coinGeo=(()=>{
    function hex(path,r,reverse){
      for(let j=0;j<6;j++){let a=(reverse?-1:1)*j*PI/3;path[j?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}
      path.closePath()
    }
    const shape=new T.Shape(),cut=new T.Path();hex(shape,.337,false);hex(cut,.158,true);shape.holes.push(cut);
    const geo=new T.ExtrudeGeometry(shape,{steps:1,depth:.12,bevelEnabled:true,bevelSegments:2,bevelSize:.023,bevelThickness:.027,curveSegments:6});
    geo.center();return geo;
  })();
  const coinMat=new T.MeshStandardMaterial({color:0xffbb0e,emissive:0x884300,metalness:.47,roughness:.26});
  // The polo and the container stencil use one copy of the site's transparent O&M mark.
  const stencil=texture(256,256,()=>{});
  const brand=new T.TextureLoader().load(root.OM_BADGE,asset=>{
    const g=stencil.image.getContext('2d');
    g.beginPath();g.arc(128,128,125,0,2*PI);g.fillStyle='#fff9e7';g.fill();
    g.drawImage(asset.image,9,9,238,238);
    // Paint follows the ribs of the steel under it. Leave the clear corners untouched.
    g.globalCompositeOperation='source-atop';
    for(let x=-12;x<256;x+=44){
      const rib=g.createLinearGradient(x,0,x+44,0);
      rib.addColorStop(0,'#16203208');rib.addColorStop(.16,'#16203242');
      rib.addColorStop(.23,'#11203214');rib.addColorStop(.59,'#13243505');
      rib.addColorStop(.7,'#fff8dc48');rib.addColorStop(.8,'#fff8dc06');rib.addColorStop(1,'#16203208');
      g.fillStyle=rib;g.fillRect(x,0,44,256);
    }
    stencil.needsUpdate=true;canvas.parentElement.dataset.dirty='1';
  });
  brand.colorSpace=T.SRGBColorSpace;brand.anisotropy=4;
  const enamel=new T.MeshPhongMaterial({map:stencil,alphaTest:.45,emissiveMap:stencil,
    emissive:0x696871,shininess:16,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  enamel.name='O&M / painted steel';
  const model=makePanda(T,brand);scene.add(model.body);
  const reducedMotion=root.matchMedia('(prefers-reduced-motion: reduce)');
  const shadow=new T.Mesh(plane,dec.shadow);shadow.rotation.x=-PI/2;shadow.renderOrder=2;scene.add(shadow);
  const rope=new T.Mesh(cyl,new T.MeshBasicMaterial({color:cold}));
  const tether=new T.Mesh(cyl,new T.MeshBasicMaterial({color:0x00ceff,transparent:true,opacity:.25,depthWrite:false,blending:T.AdditiveBlending}));
  scene.add(rope,tether);
  const popGeo=new T.OctahedronGeometry(1);
  const sparks=new T.InstancedMesh(popGeo,flat,88);sparks.frustumCulled=false;scene.add(sparks);
  const up=new T.Vector3(0,1,0),tmp=new T.Object3D(),vec=new T.Vector3(),cc=new T.Color();
  const showcase=new T.Group();scene.add(showcase);
  let docks,voyages,env,game,elapsed=0,impact=0,smoothedY=0,lookX=0,lookZ=0,animTime=0;
  let pickups=[],anchors=[],moving=[],fx=[],boats=[],traffic=[],batch;
  // Small emissive turn indicators at takeoff. The centre stays clear for the player.
  const cue=new T.Group(),cueMat=new T.MeshBasicMaterial({color:cold});
  for(const x of [-1,1]){
    const edge=new T.Mesh(cube,cueMat);edge.scale.set(.91,.042,.145);edge.position.x=x*.78;cue.add(edge);
  }
  scene.add(cue);
  let W=1,H=1,quality=1,rand;
  function resize(){
    W=canvas.clientWidth||innerWidth;H=canvas.clientHeight||innerHeight;
    camera.aspect=W/H;uniforms.aspect.value=W/H;
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75,Math.sqrt(2400000/(W*H)))*quality);
    renderer.setSize(W,H,false);camera.updateProjectionMatrix();
  }
  function pack(geo,mat,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    const key=geo.id+'/'+mat.id;
    if(!batch.has(key))batch.set(key,{geo,mat,items:[]});
    tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ry,rz);
    tmp.updateMatrix();
    batch.get(key).items.push([tmp.matrix.clone(),color]);
  }
  function flush(parent){
    for(const {geo,mat,items} of batch.values()){
      const mesh=new T.InstancedMesh(geo,mat,items.length);
      items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,cc.set(c))});
      parent.add(mesh);
    }
    batch.clear()
  }
  function box(c,x,y,z,w,h,d,mat=steel){pack(cube,mat,c,x,y,z,w,h,d)}
  function beam(c,a,b,size,mat=steel){
    const A=new T.Vector3(...a),B=new T.Vector3(...b);
    tmp.quaternion.setFromUnitVectors(up,vec.subVectors(B,A).normalize());
    const rot=tmp.rotation.clone();
    pack(cube,mat,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,size,A.distanceTo(B),size,rot.x,rot.y,rot.z)
  }
  function lamp(x,y,z,c=warm,r=1){
    pack(plane,dec.glow,c,x,y,z,r,r,1,0,0,0)
  }
  function drawCrate(x,y,z,w,h,d,color,marked){
    const rot=w<d,length=rot?d:w,width=rot?w:d,angle=rot?PI/2:0;
    pack(crate,paint[color],0xffffff,x,y-h*.5,z,length,h,width,0,angle,0);
    // Deterministic livery, independent of the random stream used for the scenery.
    if(marked===undefined)marked=Math.abs(Math.round(x*7+z*3+y*2)+color)%5<2;
    if(!marked)return;
    // The original side lettering ends at U=0.25. Use metres here so that a round
    // badge stays round on short boxes as well as long ones, on either heading.
    const size=Math.min(.60*h,.355*length);
    const offset=.333*length+size/2-length/2,side=width/2+.009;
    for(const s of [-1,1]){
      pack(plane,enamel,0xffffff,x+s*(rot?side:offset),y-.468*h,z+s*(rot?-offset:side),
        size,size,1,0,angle+(s<0?PI:0));
    }
  }
  function gantry(x,z,scale,side){
    const red=0xb9442e,metal=0x243651,pale=0xf18941;
    const pos=(a,b,c)=>[x+side*a*scale,-13+b*scale,z+c*scale];
    const piece=(color,a,b,c,w,h,d,m)=>box(color,...pos(a,b,c),w*scale,h*scale,d*scale,m);
    const bar=(color,a,b,s)=>beam(color,pos(...a),pos(...b),s*scale);
    for(const dir of [-1,1]){
      const f=dir*3;
      for(const s of [-1,1]){
        const t=s*5;bar(red,[t,0,f],[s*3,16,f],.83);piece(metal,t,1,f,1.5,2,4);
        bar(red,[s*4,8,f],[0,16,f],.43);
      }
      piece(red,0,16,f,13,1.1,.9);piece(pale,-4,15.1,f,.25,.28,.28,flat);
      bar(red,[3,16,f],[3,25,f*.6],.58);
      bar(red,[-3,16,f],[3,25,f*.6],.52);
      bar(metal,[3,25,f*.6],[-16,17,f*.5],.095);
      bar(metal,[3,25,f*.6],[9,17,f*.5],.095);
      bar(metal,[3,25,f*.6],[-9,17,f*.5],.095);
      piece(red,-3,17,f*.5,28,1.15,.58);
      piece(pale,-3,17.69,f*.5,28,.105,.12);
      for(let k=-16;k<10;k+=2)bar(metal,[k,16.5,f*.5],[k+1.25,17.5,f*.5],.105);
      lamp(...pos(3,25.4,f*.6),0xff5321,1.3*scale);
    }
    for(const t of [-1,1]){
      piece(red,t*4.2,7.5,0,.69,1,7);piece(red,t*3,16,0,1,1.4,7.6);
      bar(red,[t*4,7.6,-3],[t*3,16,3],.31);
    }
    piece(red,3,25,0,.7,.5,4.2);
    piece(0xe3c2a5,8,17,0,4,3.3,4.2);
    piece(metal,8,17.4,2.15,3.6,.7,.12);
    piece(metal,-8,16.4,0,3,1,4);
    for(const t of [-1,1])bar(0x142739,[-8+t,16,0],[-8+t,8,0],.065);
    piece(0xe6871f,-8,8,0,3.6,.48,2.4);
    for(let k=-16;k<10;k+=5){
      piece(0xffdd96,k,16.38,1.5,.5,.21,.28,flat);lamp(...pos(k,16.4,1.8),0xffbe67,2.3*scale);
    }
  }
  function ship(x,z,s){
    const hull=new T.Group();hull.position.set(x,-13.6,z);hull.scale.setScalar(s);env.add(hull);
    const old=batch;batch=new Map();
    box(0x161f33,0,0,0,36,3.4,7);
    box(0xbb4229,0,-1.1,.05,36,.65,7.09);
    box(0xffebc4,13,4,0,4,5,5);
    box(0x30445c,13,6,0,5,.78,6);
    for(let i=0;i<6;i++)box(0xffe3a5,10.9+i*.77,6,3.02,.52,.34,.04,flat);
    box(0xede8c2,13,7,0,.22,4,.22);
    for(let i=0;i<7;i++)for(let j=0;j<(i%3===1?1:2);j++)drawCrate(-15+4*i,3.42+j*1.76,0,3.9,1.75,5,(i+j)%5);
    for(let i=-16;i<=17;i+=4)lamp(i,1.83,3.6,warm,2);
    flush(hull);batch=old;boats.push({hull,x,z});
  }
  function street(x,start,size){
    box(0x273853,x,-13.45,start,20,.9,size);
    for(const s of [-1,1]){
      box(0xaea490,x+s*9.8,-12.88,start,.32,.3,size);
      box(0xdda452,x+s*4.2,-12.98,start,.09,.04,size);
      for(let i=0;i<size-8;i+=9){
        const z=start+size/2-i-6;
        for(let j=0;j<1+rand()*2.9;j++)drawCrate(x+7*s,-10.5+j*2.52,z,3.6,2.5,8.85,Math.floor(rand()*6));
      }
    }
    for(let n=0;n<size;n+=6)box(0xcecfbb,x,-12.97,start+size/2-n,.105,.02,2.6);
    for(let n=0;n<size;n+=17){
      const z=start+size/2-n;
      box(0x404857,x-4.6,-8.9,z,.11,8.2,.11);
      box(0x404857,x-3.94,-4.76,z,1.44,.12,.12);
      box(0xffe0a8,x-3.2,-4.82,z,.71,.17,.31,flat);lamp(x-3.2,-4.9,z+.2,0xffc776,3.5)
    }
    for(let j=0;j<4;j++){
      const truck=new T.Group(),before=batch;batch=new Map();
      box(0x293447,0,.51,0,1.8,.84,6);
      box(0xffe4be,0,1.34,2.5,1.84,1.7,1.33);box(0x263851,0,1.72,3.18,1.64,.56,.1);
      for(const s of [-1,1]){box(0xffecaa,s*.67,.87,3.24,.29,.17,.08,flat);lamp(.67*s,.9,3.32,0xffd291,2)}
      drawCrate(0,2.75,-.71,1.94,1.89,4.8,(j+1)%5);flush(truck);batch=before;
      truck.rotation.y=j%2*PI;truck.position.set(x+(j%2?-2:2),-13,start);env.add(truck);
      traffic.push({truck,size,start,phase:j*.25,dir:j%2?-1:1})
    }
  }

  function checkpoint(a,x,z){
    const finish=a.tag==='finish',w=(game.stage===2?a.d:a.w)-.22,y=a.y;
    const left=game.stage===2;
    function block(c,dx,dy,dz,w,h,d,m=steel){
      if(left)box(c,x+dz,y+dy,z+dx,d,h,w,m);
      else box(c,x+dx,y+dy,z+dz,w,h,d,m);
    }
    const c=finish?0xffbe19:0x32edff;
    for(const s of [-1,1]){
      block(0x172d43,w*s/2,1.75,0,.2,3.5,.26);
      block(c,w*s/2,1.84,.15,.092,3.4,.065,flat);
      block(0xf79e28,w*s/2,.35,0,.34,.7,.45);
      if(!left||s<0)lamp(x+(left?.12:w*s/2),y+3.55,z+(left?w*s/2:.22),c,1.6);
    }
    block(0x0d2334,0,3.6,0,w+.23,.25,.23);block(c,0,3.6,.14,w,.11,.08,flat);
    pack(plane,finish?dec.finish:flat,finish?0xffffff:c,x,y+.021,z,left?1.25:w,left?w:finish?1.25:.125,1,-PI/2);
  }
  function platform(a){
    const movingPad=!!a.drift;
    const {w,d,y,i}=a,last=a.tag==='finish',side=game.stage===2;
    const x=movingPad?0:a.x,z=movingPad?0:a.z;
    const old=batch;if(movingPad)batch=new Map();
    const tint=(i===0?0:i%2===1?1:i%4===0?4:2);
    drawCrate(x,y,z,w,2.84,d,tint,i%3===0||movingPad);
    if(!movingPad){
      const count=side?2:3;
      for(let k=1;k<=count;k++)drawCrate(x,y-k*2.86,z,w,2.85,d,(tint+k*2)%6,(i+k)%3===0);
      box(0x193045,x,y-13,z,w-.18,2*(13-(count+1)*2.86),d-.21);
      if(y>1||side)box(0x183344,x,y-13,z,w-.19,7.2,d-.22);
    }
    for(const s of [-1,1]){
      for(const v of [-1,1]){
        const X=x+(w/2-.155)*s,Z=z+(d/2-.155)*v;
        box(0xff9424,X,y-.13,Z,.335,.35,.335);
        box(0x28363c,X,y+.041,Z,.18,.033,.1);
        box(0xffe29c,X,y+.08,Z,.185,.055,.15,flat);
        lamp(X,y+.12,Z+.16,0xffa329,1.22);
        if(movingPad)beam(0x20324b,[X,y,Z],[x+w*.19*s,y+6,z+d*.17*v],.054);
      }
      box(0xef992e,x+(w/2-.045)*s,y+.017,z,.064,.032,d-.18);
      box(0xffba39,x,y+.012,z+(d/2-.05)*s,w-.12,.03,.073);
      pack(plane,dec.stripe,0xffffff,x+s*(w/2-.7),y-.15,z+d/2+.016,1.08,.3,1);
    }
    if(movingPad){
      box(0xff951b,x,y+6,z,w*.46,.33,d*.4);
      box(0x324762,x,y+12,z,.1,12,.1);
    }
    if(a.tag==='gate'||last)checkpoint(a,x,z);
    if(!last){
      const b=game.pads[a.next],theta=Math.atan2(b.x0-a.x0,a.z0-b.z0);
      if(game.stage===1&&a.i===4){
        const alt=game.pads[12],ang=Math.atan2(alt.x0-a.x0,a.z0-alt.z0);
        pack(plane,dec.arrow,cold,x+.98,y+.033,z-1.33,1.07,1.3,1,-PI/2,0,-ang);
      }
      const far=side?w*.29:d*.265;
      const ax=x+Math.sin(theta)*far,az=z-Math.cos(theta)*far;
      const isHook=side&&game.hooks.some(h=>h.n===a.i);
      if(game.stage===0){
        for(const sign of [-1,1])pack(plane,dec.arrow,0xfff7df,x+w*.305*sign,y+.033,az,1,1.52,1,-PI/2,0,-theta);
      }else pack(plane,dec.arrow,isHook?cold:0xfff7df,ax,y+.033,az,1.38,1.72,1,-PI/2,0,-theta);
    }
    if(movingPad){
      const holder=new T.Group();flush(holder);env.add(holder);moving.push({holder,a});
      batch=old;
    }
  }
  function craneHook(a){
    const x=a.x,y=a.y;
    for(const s of [-1,1]){
      box(0xe58231,x,y+1.2,s*1.3,14,.7,.42);
      box(0xe9a646,x,y+1.7,s*1.3,14,.1,.1);
      box(0x953718,x+s*5,y*.5-6,-5,.67,y+15,.65);
      beam(0xba532b,[x+s*5,y+1.2,-5],[x+s*5,y+1.2,1.8],.44);
    }
    box(0x132f48,x,y+.51,0,2,.88,2.68);
    box(0xefa422,x,y+.46,0,1.8,.56,2.86);
    pack(plane,dec.stripe,0xffffff,x,y+.46,1.44,1.71,.47,1);
    pack(cyl,flat,cold,x,y,0,1.1,.21,1.1);
    pack(cyl,steel,0x2b3e48,x,y-.19,0,.83,.22,.83);
    lamp(x,y-.15,.63,cold,2.8);
    const mark=new T.Mesh(ringGeo,anchorMat);
    mark.position.set(x,y-.46,.15);env.add(mark);anchors.push({mark,a});
  }
  const ringGeo=new T.TorusGeometry(.49,.048,7,28),anchorMat=new T.MeshBasicMaterial({color:cold});
  function level(g){
    if(env){
      scene.remove(env);env.traverse(o=>{if(o.isInstancedMesh)o.dispose()});
    }
    game=g;model.reset();env=new T.Group();scene.add(env);
    moving=[];pickups=[];anchors=[];fx=[];boats=[];traffic=[];batch=new Map();
    const s=g.stage;
    rand=random(230+s);uniforms.mode.value=s;
    scene.fog.color.set([0x293f70,0x80708a,0x2f2658][s]);
    sun.color.set(s===1?0xffe4a8:0xffddbb);sun.intensity=s===1?2.5:1.95;
    if(s===2){
      for(let n=-24;n<160;n+=21){
        if((n+24)%42===0)gantry(n,-42,1.1,1);
        ship(n-8,-30,.46);
        if((n+24)%42===0)street(n,-70,48)
      }
    }else{
      const width=s?27:18;
      for(const k of [-1,1]){
        street(width*k,-49,145);
        for(let j=0;j<4;j++)gantry(k*(width+8),-12-j*31+(k<0?-17:0),1.04+rand()*.20,k);
        for(let j=0;j<3;j++)ship(k*(width+29),-j*45-13,.85);
      }
      ship(-5,s?-94:-145,.88);
    }
    for(const a of g.pads)platform(a);
    for(const h of g.hooks)craneHook(h);
    flush(env);
    for(const n of g.nuts){
      const mesh=new T.Mesh(coinGeo,coinMat);env.add(mesh);
      const halo=new T.Mesh(plane,dec.glow);halo.scale.setScalar(1.18);env.add(halo);
      pickups.push({mesh,halo,n});
    }
    if(!showcase.children.length){
      const old=env;env=showcase;
      const deck=new T.Group();deck.rotation.y=-.22;deck.position.z=2;
      drawCrate(0,0,0,6.8,2.65,3.45,0);
      for(const side of [-1,1]){
        box(0xffbe40,0,.008,side*1.67,6.8,.024,.062);
        box(0x153559,side*3.29,.035,0,.19,.1,3.44);
        for(let i=-3;i<4;i++){
          const x=side*3.29;lamp(x,.1,i*.46,warm,.9);
          box(0xffde85,x,.09,i*.46,.12,.065,.21,flat);
        }
      }
      flush(deck);showcase.add(deck);
      env=old;
    }
    if(!docks)docks=root.buildQuay(T,g.dock,{scene,box,beam,pack,flush,steel,flat,plane,cyl,drawCrate,gantry,lamp,dec,texture,ripples,cube,badge:stencil});
    lookX=g.p.x;lookZ=g.p.z;smoothedY=g.p.y;impact=0;animTime=0;
  }
  function burst(n,c,x,y,z,v=1){
    for(let i=0;i<n;i++){
      fx.push({x,y,z,dx:(rand()-.5)*v*5,dy:(2+rand()*4)*v,dz:(rand()-.5)*v*5,r:.042+rand()*.065,life:.33+rand()*.33,c});
    }
    fx=fx.slice(-88);
  }
  function event(type){
    if(['nut','perfect','delivery','buoy','finish','transfer','convoy'].includes(type))model.cheer();
    const p=game.p;
    if(type==='overboard'){
      const b=game.dock.sprayBox;burst(78,0xb3eeff,b.x,0,b.z,2.25)
    }
    if(type==='grab'||type==='place'||type==='stack')burst(10,0xffc832,p.x,p.y+.61,p.z,.81);
    if(type==='land'||type==='gate'){
      impact=.1;model.land();burst(8,0xf8d398,p.x,p.y+.04,p.z,.55);
    }
    if(type==='gate'||type==='finish')burst(60,cold,p.x,p.y+.4,p.z,1.4);
    if(type==='nut'||type==='finish')burst(22,warm,p.x,p.y+.8,p.z);
    if(type==='latch'||type==='perfect')burst(12,cold,p.x,p.y+1,p.z);
    if(['buoy','delivery','pickup','regatta','manifest','lightsOn'].includes(type))burst(type==='regatta'||type==='manifest'?78:24,warm,p.x,p.y+1,p.z,1.3);
    if(type==='transfer'||type==='convoy')burst(type==='convoy'?84:40,warm,p.x,p.y+1.6,p.z,2.3);
    if(type==='surface'||type==='spawn'||type==='ocean'||type==='dock'||type==='berth'||type==='moor'){lookX=p.x;lookZ=p.z;smoothedY=p.y;fx=[]}
  }
  function frame(dt,display,freeze=false){
    if(!game||!W)return;
    if(!freeze){elapsed+=dt;animTime+=dt}
    else dt=0;
    const {stage:s,p,pads,port,dock}=game,aspect=W/H,exploring=port&&!display;
    if(exploring&&(dock.mode==='ship'||dock.mode==='swim')){
      if(!voyages)voyages=root.buildVoyages(T,{pack,box,beam,flush,cube,cyl,plane,flat,steel,drawCrate,
        texture,dec,ripples,badge:stencil,hull:docks.hull,blocks:dock.blocks});
      const waterScene=voyages(dock,p,camera,model,dt,quality<.8,reducedMotion.matches);
      renderer.render(waterScene,camera);return
    }
    if(model.body.parent!==scene)scene.add(model.body);
    docks.yard.visible=exploring;
    env.visible=!display&&!port;showcase.visible=display;
    const sea=exploring&&dock.mode==='boat'?ShiftSim.exposure(p.z):0;
    const dim=exploring&&!dock.lit&&sea<.5;
    camera.far=sea>0?780:310;
    uniforms.horizon.value.w=0;
    scene.fog.density=.013-sea*.00854;
    sun.intensity=dim?.56:exploring?1.72:s===1?2.5:1.95;
    ambient.intensity=dim?1.0:1.61;rim.intensity=dim?1.16:2.1;
    scene.fog.color.set(exploring?(dim?0x142941:0x34516b):[0x293f70,0x80708a,0x2f2658][s]);
    if(sea>0)scene.fog.color.lerp(cc.set(0xb0abb3),sea);
    uniforms.mode.value=display?-1:exploring?(dim?4:3):s;
    const portrait=aspect<.88,side=s===2,drone=s===1;
    const breathe=Math.sin(elapsed*.8);
    const f=1-Math.exp(-dt*9);
    const fy=1-Math.exp(-dt*6);
    lookX+=(p.x-lookX)*f;lookZ+=(p.z-lookZ)*f;
    let targetY=p.y;
    if(exploring)targetY=dock.lift?p.y:Math.min(3,p.y*.52);
    else if(p.swing||side)targetY=pads[game.checkpoint].y;
    else if(p.ground<0)targetY=clamp(p.y-.95,pads[game.checkpoint].y,pads[game.checkpoint].y+2.25);
    smoothedY+=(targetY-smoothedY)*fy;impact=Math.max(0,impact-dt*.73);
    const yy=smoothedY-impact;
    camera.clearViewOffset();
    const cam=camera.position;
    if(display){
      // Longer lens for the mascot turntable. Match the running pose on the cover.
      camera.fov=17;
      cam.set(.014+breathe*.021,1.24,p.z+Math.max(8.12,6.88/aspect));
      camera.lookAt(0,1.102,p.z);
      
      uniforms.shore.value=portrait?.53:.56;
    }else if(exploring){
      const ride=dock.mode!=='walk',sailing=dock.mode==='boat',v=dock.sea;
      const sn=Math.sin(dock.turn),cs=Math.cos(dock.turn);
      if(sailing){
        const ratio=v.speed/46,r=(portrait?13.52:10.76)*dock.zoom;
        const choppy=reducedMotion.matches?0:1;
        camera.fov=(portrait?64:54)+ratio*9*choppy;
        // Follow the actual keel in XZ. Smoothing absolute position at 46 m/s
        // costs metres of lag and hides the boat during a turn.
        const seaView=sea;
        const lead=(1-seaView)*1.4+seaView*(4.55+2.4*ratio);
        const height=1.36+r*(dock.zoom<.8?.275:.495-.169*seaView);
        const bounce=yy*.62+v.air*.115;
        cam.set(p.x+sn*r,height+bounce,p.z+cs*r);
        // When looking back across a ship, slide along the side of its hull.
        // Keeping the launch in sight takes priority over the camera boom.
        if(v.active)for(const ship of v.ships){
          const dx=p.x-ship.x,dz=p.z-ship.z,b=ship.width*.5+1.2,l=ship.length*.5+1.15;
          if(Math.abs(dx)>r+b||Math.abs(dz)>r+l)continue;
          if(Math.abs(dx)>=b&&Math.abs(dz)<l&&dx*(cam.x-ship.x)<b*Math.abs(dx)){
            cam.x=ship.x+Math.sign(dx)*b;
          }else if(Math.abs(dz)>=l&&Math.abs(dx)<b&&dz*(cam.z-ship.z)<l*Math.abs(dz)){
            cam.z=ship.z+Math.sign(dz)*l;
          }
        }
        const aimY=.795+bounce,ax=p.x-(cam.x-p.x)*lead/r,az=p.z-(cam.z-p.z)*lead/r;
        const sx=cam.x-ax,sz=cam.z-az;
        camera.lookAt(ax,aimY,az);
        uniforms.horizon.value.set(Math.tan(camera.fov*PI/360),Math.atan2(sx,sz),Math.atan2(cam.y-aimY,Math.hypot(sx,sz)),seaView);
      }else{
        const r=(portrait?8.2:6.8)*(ride?1.5:1)*dock.zoom;
        camera.fov=portrait?62:54;
        const vertical=dock.zoom<.8?.21:ride?(dock.haul>=0?.81:.62):.426;
        cam.set(lookX+sn*r,yy+1.15+vertical*r,lookZ+cs*r);
        const lead=dock.zoom<.8?.1:ride?1.35:.93;
        camera.lookAt(lookX-sn*lead,yy+1.09,lookZ-cs*lead);
      }
      uniforms.shore.value=dock.zoom<.8?.385:.25;
      docks.update(p,dock,cam,dt,quality<.8);
    }else if(side){
      camera.fov=53;
      const z=clamp(21/aspect,13.6,37);
      cam.set(lookX+3.7,yy+4.65,z);camera.lookAt(lookX+3.7,yy+2.92,0);
      uniforms.shore.value=.54;
    }else if(drone){
      camera.fov=47;
      const lens=clamp(1.15/aspect,1,2.37);
      cam.set(lookX,yy+10.4*lens,lookZ+10.7*lens);
      camera.lookAt(lookX,yy+.38,lookZ-3.65);
      uniforms.shore.value=.18;
    }else{
      camera.fov=portrait?68:56;
      cam.set(lookX*.91,yy+3.85,lookZ+(portrait?6.2:5.65));
      camera.lookAt(lookX*.91,yy+1.09,lookZ-3.2);
      uniforms.shore.value=.34;
    }
    camera.updateProjectionMatrix();
    uniforms.pan.value=display?clamp(Math.sin(p.previewYaw||0)*.024+breathe*.004,-.028,.028):exploring?Math.sin(dock.turn)*.125+.001*lookX:clamp(.00048*lookX+.00012*lookZ,-.017,.017);
    uniforms.phase.value=elapsed;
    model.body.position.set(p.x,p.y,p.z);
    const seat=exploring&&dock.mode!=='walk'?dock.mode:'';
    const waiting=!display&&!port&&!s&&!game.started&&!reducedMotion.matches;
    const close=quality>.79&&(display||exploring||s===0);
    model.pose(p,animTime,dt,display,seat,close,waiting,exploring?dock:null);
    const tilt=seat==='boat'&&!reducedMotion.matches;
    model.body.rotation.set(tilt?dock.sea.pitch:0,model.body.rotation.y,tilt?dock.sea.roll||0:0,'YXZ');
    for(const {a,holder} of moving)holder.position.set(a.x,0,a.z);
    for(const {mark,a} of anchors){
      mark.scale.setScalar((1+Math.sin(elapsed*6)*.11)*(game.anchor===a?1.5:1));
    }
    for(const {mesh,halo,n} of pickups){
      mesh.visible=halo.visible=!n.taken;
      if(n.taken)continue;
      const [x,y,z]=ShiftSim.center(n,pads);
      mesh.position.set(x,y+.1*Math.sin(elapsed*3+x+z),z);
      mesh.rotation.set(.16*Math.cos(elapsed),elapsed*2.6+x,.21);
      halo.position.copy(mesh.position);halo.position.z-=.06;
    }
    for(const {hull,x,z} of boats){hull.position.x=x+Math.sin(elapsed*.09+z)*4;hull.position.y=-13.65+.06*Math.sin(elapsed+x)}
    for(const {truck,start,size,dir,phase} of traffic){
      truck.position.z=start+(((elapsed*6.2/size+phase)%1)-.5)*(size-7)*dir;
    }
    let floor=-100;
    for(const a of pads)if(a.y<=p.y+.05&&Math.abs(p.x-a.x)<a.w/2&&Math.abs(p.z-a.z)<a.d/2)floor=Math.max(floor,a.y);
    if(exploring)floor=dock.lift?p.y+.05:ShiftSim.groundAt(dock,p.x,p.z,.35);
    shadow.visible=!seat&&floor>-30;
    shadow.position.set(p.x+(display?.126:0),floor+(display?.023:.06),p.z);shadow.scale.set(display?1.31:1.65,display?.86:.99,1);shadow.material.opacity=clamp(.96-(p.y-floor)*.16,.36,.96);
    cue.visible=false;
    if(!display&&!exploring&&!game.respawn&&!game.ended&&p.ground>=0){
      const a=pads[p.ground],b=pads[a.next];
      if(a!==b){
        const dx=b.x-a.x,dz=b.z-a.z;
        // Intersect the aim vector with the border of the container.
        const k=.5/Math.max(Math.abs(dx)/a.w,Math.abs(dz)/a.d);
        const xx=Math.abs(dx)*a.d>Math.abs(dz)*a.w;
        const cx=xx?dx*k:clamp(dx*k,-a.w/2+1.31,a.w/2-1.31);
        const cz=xx?clamp(dz*k,-a.d/2+1.31,a.d/2-1.31):dz*k;
        cue.position.set(a.x+cx,a.y+.045,a.z+cz);
        cue.rotation.y=xx?PI/2:0;
        cue.visible=true;
        cueMat.color.set(game.anchor?cold:0xffde44).multiplyScalar(1.6+.65*Math.sin(9*animTime));
      }
    }
    rope.visible=tether.visible=!!p.swing;
    if(p.swing){
      const a=p.swing.h;
      model.body.updateMatrixWorld(true);
      const hand=model.arms[0].localToWorld(new T.Vector3(0,-.46,.02));
      const end=new T.Vector3(a.x,a.y-.39,0);
      rope.position.copy(hand).lerp(end,.5);
      rope.quaternion.setFromUnitVectors(up,vec.subVectors(end,hand).normalize());
      rope.scale.set(.059,end.distanceTo(hand),.059);
      tether.position.copy(rope.position);tether.quaternion.copy(rope.quaternion);tether.scale.copy(rope.scale);tether.scale.x=tether.scale.z=.155;
    }
    fx=fx.filter(l=>l.life>0);sparks.count=fx.length;
    fx.forEach((a,i)=>{
      a.x+=a.dx*dt;a.y+=a.dy*dt;a.z+=a.dz*dt;a.dy-=13*dt;a.life-=dt;
      tmp.position.set(a.x,a.y,a.z);tmp.rotation.set(a.life*7,i,0);
      tmp.scale.setScalar(a.r*clamp(a.life*4,0,1));tmp.updateMatrix();sparks.setMatrixAt(i,tmp.matrix);
      sparks.setColorAt(i,cc.set(a.c))
    });
    sparks.instanceMatrix.needsUpdate=true;if(sparks.instanceColor)sparks.instanceColor.needsUpdate=true;
    renderer.render(scene,camera);
  }
  resize();
  return {level,frame,resize,event,setQuality(q){quality=q;resize()}};
};
})(window);
