// Lower quay. All scene objects are built once, then shared across the full shift.
(function(root){
'use strict';
root.buildQuay=function(T,d,kit){
  const {scene,box,beam,pack,flush,steel,flat,plane,cyl,drawCrate,gantry,lamp,dec,texture}=kit;
  const pi=Math.PI,tau=pi*2,{sin,cos}=Math,ink=0x102d37,paint=0x136b79,red=0xbd4c32,yellow=0xe99d23,
    white=0xf9f3df,metal=0x3d515c,orange=0xffae37,warm=0xffd78e,blue=0x6df3ec;
  const group=(par,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);if(par)par.add(g);return g};
  const yard=group(scene),quay=group(yard),rack=[],labels=[],cargo=[],buoys=[],wheels=[],lights=group(yard),fixed=d.places;
  yard.visible=false;
  const rod=(c,x,y,z,r,h,m=steel)=>pack(cyl,m,c,x,y,z,r,h,r);
  const floor=(mat,c,x,y,z,w,h,a=0)=>pack(plane,mat,c,x,y,z,w,h,1,-pi/2,0,a);
  const face=(mat,x,y,z,w,h)=>pack(plane,mat,0xffffff,x,y,z,w,h,1);
  const mapMat=(map,opacity=1)=>new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity,side:T.DoubleSide});
  function stencil(line,color='#fff5de'){
    return mapMat(texture(512,128,g=>{
      g.fillStyle=color;g.font='bold 91px Arial';g.textAlign='center';g.textBaseline='middle';
      g.fillText(line,256,66,495)
    }),.9)
  }
  function icon(name,draw){
    const tex=texture(160,160,g=>{
      g.fillStyle='#11282f';g.strokeStyle='#f9d590';g.lineWidth=7;g.lineJoin='round';g.lineCap='round';
      g.beginPath();g.arc(80,78,68,0,tau);g.fill();g.stroke();
      g.fillStyle=g.strokeStyle='#fff7e1';draw(g);
    });
    const sprite=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
    const loc=fixed[name];
    sprite.position.set(loc.x,3.3,loc.z);yard.add(sprite);labels.push({name,sprite});
  }
  const line=(g,...coords)=>{g.beginPath();for(let i=0;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);g.stroke()};
  icon('fork',g=>{g.fillRect(36,72,49,20);line(g,50,74,50,49,72,49,82,72);line(g,95,43,95,90,123,90);
    for(const x of [47,78]){g.beginPath();g.arc(x,103,9,0,tau);g.fill()}});
  icon('berth',g=>{line(g,44,78,80,65,116,78,102,100,58,100,44,78);line(g,61,71,61,51,99,51,99,71);line(g,80,46,80,36);line(g,48,115,112,115)});
  icon('switch',g=>{g.beginPath();g.arc(80,68,22,0,tau);g.stroke();line(g,70,99,90,99);line(g,75,111,85,111);
    for(const a of [0,pi,-pi/2,-.75*pi,-.25*pi])line(g,80+35*cos(a),68+35*sin(a),80+44*cos(a),68+44*sin(a))});
  icon('lift',g=>{line(g,43,80,80,43,117,80);line(g,80,47,80,108);line(g,46,117,114,117)});
  icon('crane',g=>{line(g,80,34,80,64);line(g,49,58,80,87,111,58);line(g,43,86,43,108,117,108,117,86)});
  // Procedural rubber marks, scored concrete seams and quay markings.
  const slab=texture(1024,1024,(g,w,h)=>{
    g.fillStyle='#52606a';g.fillRect(0,0,w,h);
    let s=91;const r=()=>((s=s*16807%2147483647)-1)/2147483646;
    for(let i=0;i<51000;i++){
      g.fillStyle=r()<.5?'#c9c6b820':'#0f263c29';g.fillRect(r()*w,r()*h,.3+r()*2.4,.5+r()*2.3);
    }
    for(let n=0;n<1024;n+=256){
      g.fillStyle='#273948b0';g.fillRect(n,0,2,h);g.fillRect(0,n,w,2);
      g.fillStyle='#a3a39f77';g.fillRect(n+2,0,1,h);g.fillRect(0,n+2,w,1);
    }
    for(let k=0;k<14;k++){
      const x=r()*w,y=r()*h,a=r()*2;
      for(let t=0;t<2;t++){g.beginPath();g.arc(x,y,167+38*t,a,a+1.8);g.strokeStyle='#16243524';g.lineWidth=7;g.stroke()}
    }
  });
  slab.wrapS=slab.wrapT=T.RepeatWrapping;slab.repeat.set(3,2);
  const concrete=new T.MeshPhongMaterial({map:slab,specular:0x414b5d,shininess:24});
  box(0x2a3c48,0,-.9,0,52,1.79,34);
  floor(concrete,0xffffff,0,0,0,52,34);
  for(const s of [-1,1]){
    box(yellow,0,.008,16.7*s,52,.014,.10);box(yellow,25.66*s,.009,0,.12,.014,34);
    for(let j=-24;j<=24;j+=3){
      box(ink,j,-.42,17*s,.56,.85,.32);
      if(j%6===0){rod(ink,j,.17,16.72*s,.28,.36);rod(yellow,j,.36,16.72*s,.39,.10)}
    }
    for(let z=-14;z<=14;z+=3.4)box(white,s*2.95,.012,z,.095,.018,1.55);
    for(let x=-24;x<=24;x+=3.4)if(Math.abs(x)>3.3)box(white,x,.013,s===1?6.6:-2,1.2,.018,.088);
    for(let z=-16;z<=16;z+=8){
      const x=25.35*s;
      box(metal,x,3,z,.13,6,.13);box(metal,x-s*.55,6,z,1.17,.13,.13);
      box(ink,x-s*1.15,6,z,1.04,.29,.51);
    }
  }
  for(let j=0;j<12;j++)box(0xc0bdb3,-1.85+j*.35,.015,-2.7,.2,.02,1.15);
  floor(stencil('O&M    /    07'),white,1,.019,11.1,6.9,1.45);
  const yardLabel=stencil('BERTH   07');
  floor(yardLabel,white,8,.023,-11.6,5.1,1.34);
  const r=fixed.crane;
  for(let s of [-1,1]){
    box(orange,r.x+3*s,.028,r.z,.12,.04,5.6);box(orange,r.x,.028,r.z+s*2.8,6.1,.04,.12);
    floor(dec.stripe,0xffffff,r.x,.049,r.z+2.66*s,5.84,.43);
    box(yellow,r.x+5*s,6,-15,.87,12,.88);
    beam(yellow,[r.x+s*5,7.8,-15],[r.x+s*2.9,11.4,-15],.38);
    box(ink,r.x+5*s,.52,-15,1.4,1.1,1.75);
  }
  floor(stencil('LOAD'),white,r.x,.035,r.z,4.5,1.4);
  box(yellow,r.x,11.62,-15,12,1,.95);box(ink,r.x,12.17,-15,12.5,.19,1.08);
  box(paint,r.x,11.23,-17,1.12,.69,13);box(yellow,r.x,11.64,-17,1.2,.24,13);
  box(white,r.x+3,10.3,-15,1.96,1.8,1.65);box(ink,r.x+3,10.54,-14.16,1.71,.87,.06);
  // A moored lighter accepts the three loads. The trolley follows the travelling bridge.
  box(ink,-9,-.21,-20.9,12.6,1.19,3.92);
  box(red,-9,-.33,-20.9,12.68,.36,4.03);
  box(0x86938c,-9,.44,-20.9,12.66,.15,3.97);
  box(white,-13.7,1.39,-20.9,2.32,1.78,3.26);
  box(paint,-13.7,2.38,-20.9,2.52,.23,3.45);
  box(ink,-13.7,1.7,-19.24,1.9,.51,.095);box(ink,-12.51,1.7,-20.9,.095,.51,2.99);
  box(yellow,-13.7,2.98,-20.9,.092,1.22,.092);
  lamp(-13.7,3.61,-20.9,warm,1.75);
  for(let i=0;i<6;i++){
    pack(cyl,steel,0x141d23,-14.4+i*2.15,.15,-18.91,.71,.18,.71,pi/2,0,0);
    box(yellow,-14.4+i*2.15,.65,-22.73,.09,.39,.09);
  }
  box(yellow,-9,.86,-22.73,12.12,.072,.072);
  // Control pedestal, power plant, ladders and lift.
  box(paint,15,.83,-1.2,1.6,1.68,1);box(ink,15,1.1,-.68,1.25,.74,.08);
  for(let i=0;i<5;i++)box(0x496774,14.58+i*.205,.53,-.68,.09,.24,.08);
  box(orange,15,.102,-1.2,1.78,.21,1.19);
  for(const x of [4.32,7.68]){
    box(metal,x,6.4,3.56,.18,12.8,.23);box(yellow,x,6.45,3.73,.09,12.85,.12);
  }
  for(let j=0;j<14;j++)beam(metal,[4.32+.03,1+j*.85,3.5],[7.68,1.8+j*.85,3.5],.067);
  box(ink,6,12.8,3.68,3.73,.42,.48);face(stencil('UP'),6,12.8,3.93,1.5,.37);
  for(let i=0;i<5;i++){
    box(paint,7.2,.15-i*.235,-17.22,.075,.069,.21);
    box(orange,8,.15-i*.235,-17.29,1.51,.059,.1)
  }
  for(const x of [7.25,8.75])box(orange,x,-.2,-17.25,.078,1.5,.1);
  for(const c of d.crates){
    for(const s of [-1,1]){
      box(warm,c.x+s*1.5,.02,c.z,.076,.025,3);box(warm,c.x,.02,c.z+s*1.5,3,.025,.075)
    }
  }
  flush(quay);
  const lampMachine=group(yard);
  box(blue,15,1.10,-.63,.82,.36,.065,flat);lamp(15,1.1,-.54,0x27ffc9,1.93);flush(lampMachine);
  for(const s of [-1,1]){
    for(let z=-16;z<=16;z+=8){
      const x=24.2*s;
      box(warm,x,5.84,z,.97,.089,.48,flat);lamp(x,5.78,z+.1,warm,3.8);
      floor(dec.glow,warm,x-s*2.25,.071,z,15,13)
    }
  }
  for(let i=-21;i<=21;i+=6)lamp(i,.43,-16.6,0xffb75b,2);
  flush(lights);
  const hoist=group(yard),wire=group(yard),lift=group(yard),bridge=group(yard);
  box(ink,0,10.91,0,8.66,.33,.77);box(orange,0,11.07,0,8.69,.113,.83);flush(bridge);
  box(orange,0,.38,0,2.51,.38,1.55);face(dec.stripe,0,.38,.78,2.42,.36);
  for(const x of [-1,1])box(ink,x,.085,0,.185,.26,1.65);flush(hoist);
  for(const x of [-.93,.93])box(metal,x,.5,0,.048,1,.048);flush(wire);
  box(ink,0,-.11,0,3.24,.29,2.78);
  floor(dec.stripe,0xffffff,0,.04,1.2,3.2,.32);
  floor(dec.arrow,blue,0,.043,0,1.45,1.45);
  for(const x of [-1.56,1.56]){
    for(const z of [-1.25,1.25])box(yellow,x,.54,z,.083,1.12,.083);
    box(yellow,x,1.08,0,.083,.083,2.61);
  }
  flush(lift);
  const crate=(w=1.92,h=1.36,depth=1.51)=>{
    box(0xc88746,0,h/2+.14,0,w,h,depth);
    for(const s of [-1,1]){
      for(let j=0;j<3;j++)box(0xf2bd71,0,.2+(h-.1)*j/2,s*(depth/2+.02),w,.12,.067);
      for(let j=0;j<3;j++)box(0xe2a962,s*(w/2+.031),.21+(h-.1)*j/2,0,.071,.108,depth);
      box(0x663f2b,s*w*.32,.071,0,.25,.14,depth);
      box(0x243745,s*w*.32,h/2+.14,0,.093,h+.09,depth+.12)
    }
    box(white,0,h*.65,depth/2+.05,w*.3,.28,.041)
  };
  for(const b of d.blocks){
    if(b.h===12||b.h===1.75)continue;
    const obj=group(yard,b.x,0,b.z);rack.push({obj,b});
    if(b.h===5.6||b.h===2.8){
      for(let j=0;j<Math.round(b.h/2.8);j++){
        const marked=(b.w>=5&&b.d<=3.1&&b.z<0)||(rack.length+j)%4===0;
        drawCrate(0,2.8*(j+1),0,b.w,2.8,b.d,(rack.length+j)%5,marked);
      }
    }else crate(b.w,b.h-.18,b.d);
    floor(dec.shadow,0x070f19,0,.026,0,b.w+2,b.d+2);flush(obj)
  }
  for(const c of d.crates){
    const obj=group(yard);crate();flush(obj);
    const mark=group(yard,c.x,0,c.z);
    floor(dec.glow,0xffbd31,0,.079,0,6.75,6.75);
    pack(plane,dec.arrow,0xffce45,0,2.24,0,.98,.84,1,0,0,pi);
    flush(mark);cargo.push({obj,c,mark})
  }
  // Wheels spin around the axle. Forks and load rotate with the chassis.
  const truck=group(yard);
  box(ink,0,.5,0,1.84,.48,2.52);box(yellow,0,.8,-.3,1.87,.61,1.96);
  box(paint,0,1.12,-.87,1.76,.48,.52);box(ink,0,1.38,-.87,1.72,.08,.48);
  box(ink,0,.99,0,.93,.23,.94);box(ink,0,1.45,-.54,.9,.82,.21);
  box(metal,0,1.26,.57,.14,.75,.15);rod(ink,0,1.62,.53,.5,.095);
  box(ink,0,3.21,-.12,1.92,.12,1.99);box(yellow,0,3.29,-.12,1.95,.11,2.03);
  rod(orange,.58,3.48,-.62,.24,.32,flat);lamp(.58,3.55,-.62,orange,1.54);
  for(const s of [-1,1]){
    box(metal,s*.79,1.98,-.86,.085,2.46,.085);box(ink,s*.83,1.97,.88,.088,2.46,.088);
    box(ink,s*.66,1.68,1.25,.15,3.1,.2);box(metal,s*.61,1.65,1.39,.07,2.93,.12);
    box(0xaabbc1,s*.57,.32,2.19,.158,.112,1.69);
    box(warm,s*.66,.92,1.12,.26,.23,.12,flat);
    box(red,s*.67,.86,-1.32,.26,.17,.06,flat)
  }
  box(ink,0,2.99,1.25,1.47,.18,.18);face(dec.stripe,0,3,1.36,1.46,.171);
  floor(dec.shadow,0x011829,0,.053,0,3.85,4.32);flush(truck);
  for(const x of [-.93,.93])for(const z of [-.84,.89]){
    const wheel=group(truck,x,.43,z);
    pack(cyl,steel,0x191e25,0,0,0,.87,.33,.87,0,0,pi/2);
    pack(cyl,steel,0x9facb5,0,0,0,.52,.36,.52,0,0,pi/2);
    pack(cyl,steel,ink,0,0,0,.24,.39,.24,0,0,pi/2);
    box(metal,Math.sign(x)*.19,.17,0,.028,.11,.061);
    flush(wheel);wheels.push(wheel)
  }
  const boat=group(yard),wake=group(boat);
  box(ink,0,-.57,0,2.7,1.04,4.52);box(red,0,-.65,0,2.79,.44,4.64);
  box(white,0,-.042,0,2.83,.17,4.59);box(paint,0,.103,0,2.58,.19,4.32);
  box(orange,0,.27,-.04,1.94,.19,2.44);box(white,0,.62,.89,1.83,.92,.74);
  box(ink,0,1.11,.91,1.84,.135,.71);box(metal,0,1.13,.64,.7,.21,.2);
  for(const s of [-1,1]){
    box(white,s*1.16,.43,.2,.21,.47,3.02);
    rod(ink,s*.9,.92,-1.58,.34,1.67);rod(red,s*.9,1.55,-1.58,.36,.18);
    box(s===1?0xff5540:blue,s*1.16,.8,1.6,.21,.21,.19,flat);
    lamp(s*1.16,.86,1.64,s===1?0xff5540:blue,1.4);
    for(let j=-1;j<=1;j++)pack(cyl,steel,ink,1.42*s,-.07,j*1.39,.59,.19,.59,0,0,pi/2);
  }
  flush(boat);
  for(const s of [-1,1])for(let i=0;i<16;i++){
    const t=i*.46;
    floor(dec.glow,0xb7efff,s*(1.3+t*.37+sin(12*i)*.22),-.73,-1.06-t,.84+s*.2,1.95)
  }
  flush(wake);
  for(const b of d.buoys){
    const obj=group(yard,b.x,0,b.z),signal=group(obj);
    rod(orange,0,.14,0,.94,.54);rod(ink,0,.4,0,.86,.15);rod(white,0,.83,0,.37,.85);rod(red,0,.82,0,.385,.28);
    rod(orange,0,1.3,0,.24,.24,flat);flush(obj);
    lamp(0,1.4,0,warm,2.53);pack(plane,dec.arrow,warm,0,2.21,0,.83,.87,1,0,0,pi);
    flush(signal);buoys.push({obj,signal,b});
  }
  const ocean=new T.Mesh(new T.PlaneGeometry(340,340),new T.ShaderMaterial({
    uniforms:{time:{value:0},lit:{value:1}},vertexShader:[
      'varying vec3 p;',
      'void main(){vec4 t=modelMatrix*vec4(position,1.);p=t.xyz;gl_Position=projectionMatrix*viewMatrix*t;}'
    ].join('\n'),
    fragmentShader:[
      'varying vec3 p;uniform float time,lit;',
      'float wave(vec2 o){return sin(o.y*3.2+sin(o.x*1.86+time*.64)+time*1.75)*.56+sin(o.y*6.3+cos(o.x*3.43-time*.64)-time*1.56)*.21+sin(o.x*.82-o.y*1.7+time*.52)*.23;}',
      'void main(){vec2 q=p.xz;float w=wave(q);',
      'float v=pow(max(0.,.54+.43*w),7.);',
      'float l=.52+.48*cos(.45*q.x+1.4*w);',
      'vec3 c=mix(vec3(.028,.13,.18),vec3(.14,.31,.42),.47+.46*w);',
      'c+=vec3(.12,.29,.46)*v+vec3(1.,.56,.21)*pow(l,8.)*(.16+v*1.7)*(.5+.5*lit);',
      'float d=distance(p,cameraPosition);c=mix(c,vec3(.21,.32,.46),smoothstep(36.,126.,d));gl_FragColor=vec4(c,1.);}'
    ].join('\n')
  }));
  ocean.rotation.x=-pi/2;ocean.position.y=-.62;yard.add(ocean);
  // Neighbouring terminals and parked ships across the harbour.
  const distant=group(yard,0,12.3,0);
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      gantry(s*(37+i*11),-48+i*35,.92+i*.085,s);
      box(ink,47*s,-14.1,-7,29,2.4,125);
      for(let j=0;j<7;j++)drawCrate(s*37,-10.16,-48+i*35+j*4.4,8.8,2.74,4.28,(i+j)%5)
    }
    box(ink,0,-14.16,62*s,130,2.65,10);
    for(let i=0;i<22;i++){
      const x=-51+i*4.8;
      drawCrate(x,-10.3,s*62,4.68,2.6,8.95,i%6);
      if(i%4)drawCrate(x,-7.67,s*62,4.68,2.58,8.95,(i+3)%5);
      lamp(x,-6.13,s*57,warm,1.83)
    }
  }
  gantry(-17,-64,1.27,-1);gantry(32,-61,1.1,1);gantry(17,66,1.32,1);
  flush(distant);
  function update(p,d,cam,dt){
    const drive=d.mode==='fork',sail=d.mode==='boat',y=d.time;
    lights.visible=lampMachine.visible=d.lit;
    ocean.material.uniforms.time.value=y;ocean.material.uniforms.lit.value=d.lit?1:0;
    const f=d.places.fork,boatPos=d.places.berth;
    truck.position.set(f.x,0,f.z);truck.rotation.y=f.angle;
    for(const w of wheels)w.rotation.x=d.forks*2.32;
    lift.position.set(6,d.lift?p.y:0,5);
    boat.position.set(sail?p.x:boatPos.x,.075*sin(y*3.1),sail?p.z:-20.4);
    boat.rotation.set(.016*sin(y*1.77),sail?d.angle:pi,.024*sin(y*2.9));
    wake.visible=sail&&Math.hypot(p.vx,p.vz)>1.65;
    const t=Math.min(1,d.loadAge/3.75),rise=Math.min(1,t*3),slide=Math.max(0,Math.min(1,3*t-1)),end=Math.max(0,t*3-2);
    const hy=1.72+7.2*rise-6.86*end,hz=-12-8.9*slide,slot=i=>-10.92+2.76*i;
    hoist.position.set(t<1?r.x+(slot(d.picked)-r.x)*slide:r.x,t<1?hy:9.2,t<1?hz:-12);
    bridge.position.set(r.x,0,hoist.position.z);
    wire.position.copy(hoist.position);wire.scale.y=11.06-hoist.position.y;
    cargo.forEach(({obj,mark},i)=>{
      const c=d.crates[i];
      const attached=d.carried===i,raising=c.done&&d.picked===i&&t<1;
      obj.visible=true;mark.visible=!c.done&&!attached;
      obj.rotation.y=attached?f.angle:0;
      if(raising)obj.position.set(hoist.position.x,hy-1.53,hz);
      else if(c.done)obj.position.set(slot(i),.53,-20.9);
      else if(attached)obj.position.set(f.x+2.13*sin(f.angle),.39,f.z+2.13*cos(f.angle));
      else obj.position.set(c.x,0,c.z);
      mark.position.y=.032+.022*sin(y*5+i)
    });
    buoys.forEach(({obj,signal,b},i)=>{
      obj.position.y=-.52+.067*sin(y*2+i);obj.rotation.z=.098*sin(y*2.1+i);signal.visible=!d.buoys[i].done;
    });
    for(const {name,sprite} of labels){
      const pos=d.places[name],dist=Math.hypot(p.x-pos.x,p.z-pos.z);
      sprite.visible=!sail&&(name==='crane'?drive:name!=='fork'||!drive)&&!d.lift;
      sprite.position.set(pos.x,(name==='fork'?4.48:name==='crane'?2.25:3.01)+.15*sin(y*2.7),pos.z);
      sprite.scale.setScalar(Math.min(2.9,1.12+dist*.052));
    }
    // Hide individual stacks only when they are between the camera and the player.
    for(const {b,obj} of rack){
      const vx=cam.x-p.x,vz=cam.z-p.z,slack=.32;
      let low=.02,high=.99;
      for(const [start,speed,center,size] of [[p.x,vx,b.x,b.w],[p.z,vz,b.z,b.d]]){
        const ad=Math.abs(speed)<.0001?.0001:speed;
        const a=(center-size*.5-start-slack)/ad,c=(center+size*.5-start+slack)/ad;
        low=Math.max(low,Math.min(a,c));high=Math.min(high,Math.max(a,c))
      }
      obj.visible=high<=low||p.y+.14+(cam.y-p.y-.14)*low>b.h;
    }
  }
  return {yard,update}
};
})(window);
