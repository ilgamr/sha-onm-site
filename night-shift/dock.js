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
      if(j%6===0&&(j!==0||s<0)){rod(ink,j,.17,16.72*s,.28,.36);rod(yellow,j,.36,16.72*s,.39,.10)}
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
  // Leave the direct path from spawn to the water clear between the moorings.
  const diveMark=mapMat(texture(384,160,g=>{
    g.lineWidth=10;g.strokeStyle='#a3f3f1';g.lineCap='round';
    for(const y of [90,132]){
      g.beginPath();
      for(let i=0;i<=300;i++)g.lineTo(42+i,y+10*sin(i*pi/50));
      g.stroke()
    }
    g.fillStyle='#a3f3f1';g.beginPath();g.moveTo(152,9);g.lineTo(232,9);g.lineTo(192,59);g.fill()
  }),.85);
  floor(diveMark,white,0,.032,15.06,3.45,1.44);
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
  // Ghost just the load when the driver reverses toward the camera. Shared
  // container paint is also used by the rest of the port and must stay opaque.
  const faded=new Map();
  for(const b of d.blocks){
    if(b.h===12||b.h===1.75)continue;
    const obj=group(yard,b.x,b.base||0,b.z);rack.push({obj,index:d.blocks.indexOf(b)});
    if(b.state){
      drawCrate(0,2.8,0,b.w,2.8,b.d,b.shade,b.id%3!==1);
    }else crate(b.w,b.h-.18,b.d);
    floor(dec.shadow,0x070f19,0,.026,0,b.w+2,b.d+2);flush(obj);
    if(b.state)for(const part of obj.children){
      const mat=part.material;part.solid=mat;
      if(mat===dec.shadow)continue;
      if(!faded.has(mat)){
        const ghost=mat.clone();ghost.opacity=.24;ghost.transparent=true;ghost.depthWrite=false;
        faded.set(mat,ghost)
      }
    }
  }
  for(const c of d.crates){
    const obj=group(yard);crate();flush(obj);
    const mark=group(yard,c.x,0,c.z);
    floor(dec.glow,0xffbd31,0,.079,0,6.75,6.75);
    pack(plane,dec.arrow,0xffce45,0,2.24,0,.98,.84,1,0,0,pi);
    flush(mark);cargo.push({obj,c,mark})
  }
  // Per-box transforms also drive the collision footprints in the simulation.
  const pickupFrame=group(yard),marks=new T.MeshBasicMaterial({color:blue,depthWrite:false,transparent:true,opacity:.9});
  for(const s of [-1,1]){
    for(const u of [-1,1]){
      box(white,.48*s,0,.39*u,.022,.14,.23,marks);
      box(white,.39*s,0,.48*u,.21,.14,.023,marks)
    }
  }
  flush(pickupFrame);
  const truck=group(yard),mast=group(truck,0,0,1.22),carriage=group(mast),beacon=group(truck,.65,3.52,-.69);
  const badgeTruck=new T.MeshBasicMaterial({map:kit.badge,transparent:true,depthWrite:false});
  const amber=0xffac13,rubber=0x111c24,chrome=0xcad4d8;
  const axle=new T.CylinderGeometry(.5,.5,1,24);
  truck.name='O&M • H35 terminal lift';
  box(rubber,0,.48,-.06,1.92,.47,2.69);
  box(amber,0,.8,-.14,1.94,.64,2.41);
  // Tapered counterweight, radiator, exhaust, warning stickers and tow pin.
  hull(truck,[[-1.66,.68,1.34,.34],[-1.51,.925,1.44,.34],[-.84,.97,1.41,.3]],
    [[.9,0],[1,.14,ink],[1,.68,yellow],[.98,.93,amber],[.94,1,ink]],paint);
  box(rubber,0,.92,-1.665,1.03,.65,.075);
  for(let i=0;i<7;i++)box(0x536472,0,.704+.073*i,-1.71,.97,.024,.04);
  box(ink,0,.45,-1.72,.37,.16,.18);rod(chrome,0,.46,-1.79,.08,.31);
  pack(plane,badgeTruck,white,0,.93,-1.74,.39,.39,1,0,pi);
  rod(metal,-.72,1.89,-1.23,.122,1.27);rod(rubber,-.72,2.59,-1.23,.155,.17);
  rod(chrome,-.72,1.86,-1.23,.16,.66);
  for(let j=0;j<5;j++)rod(ink,-.72,1.7+.079*j,-1.23,.165,.018);
  // Seat, lap belt, wheel, lever bank and column display.
  box(metal,0,1.16,-.07,1.04,.14,.93);box(rubber,0,1.29,-.12,.94,.17,.81);
  box(ink,0,1.63,-.61,.88,.84,.18);box(rubber,0,1.97,-.653,.81,.29,.21);
  box(orange,0,1.39,-.45,.88,.074,.077);
  beam(ink,[0,1.01,.78],[0,1.79,.54],.133);
  pack(new T.TorusGeometry(.248,.034,8,20),steel,rubber,0,1.81,.535,1,1,1,1.04);
  rod(metal,0,1.81,.535,.113,.09);
  for(const s of [-1,1])beam(metal,[0,1.81,.535],[s*.234,1.81,.535],.04);
  box(ink,0,1.66,.818,.56,.29,.126);box(blue,0,1.68,.748,.37,.154,.022,flat);
  for(let j=0;j<3;j++){rod(ink,.57,1.41,.12+.17*j,.046,.61);rod(j===1?red:orange,.57,1.747,.12+.17*j,.089,.109)}
  // Slotted overhead cage with side mirrors, access steps and work lights.
  for(let i=-3;i<=3;i++)box(metal,i*.26,3.235,-.12,.12,.067,1.93);
  for(const s of [-1,1]){
    const x=.895*s;
    box(ink,x,2.23,-.96,.126,2.13,.15);
    beam(ink,[x,1,.939],[x,3.21,.729],.121);
    box(amber,x,3.226,-.128,.149,.18,2.052);box(ink,0,3.212,s*.962-.13,1.92,.156,.132);
    box(ink,x,1.35,-.41,.081,.075,.97);
    box(chrome,x,1.63,-.94,.052,.51,.052);box(ink,x,2.67,.95,.18,.14,.4);
    box(rubber,s*1.01,2.65,1.085,.29,.38,.097);box(chrome,s*1.01,2.66,1.031,.226,.317,.025);
    for(let j=0;j<2;j++){box(metal,1.02*s,.45+j*.246,-.09,.28,.083,.69);
      for(let k=0;k<5;k++)box(chrome,1.05*s,.492+j*.246,-.33+k*.12,.199,.018,.037)}
    box(ink,s*.711,1.24,-1.54,.246,.227,.124);
    box(red,s*.711,1.28,-1.614,.21,.09,.06,flat);box(orange,s*.711,1.165,-1.618,.18,.069,.053,flat);
    box(ink,s*.65,3.229,.951,.402,.228,.16);box(white,s*.65,3.236,1.046,.322,.127,.044,flat);
    lamp(s*.65,3.236,1.074,warm,1.05);
    pack(plane,badgeTruck,white,s*.983,.935,-.56,.302,.302,1,0,s*pi/2);
    for(const z of [-1,.925])box(amber,s*.89,1.036,z,.669,.103,1.156);
    // Nested lift channels and polished hydraulic rams.
    box(ink,s*.677,1.79,1.24,.205,3.41,.21);box(metal,s*.68,1.8,1.368,.086,3.36,.063);
    rod(ink,s*.49,.998,1.119,.16,1.61);rod(chrome,s*.49,2.52,1.119,.097,1.54);
    beam(yellow,[s*.81,.64,.74],[s*.81,1.42,1.218],.113)
  }
  rod(ink,.65,3.381,-.69,.313,.103);rod(orange,.65,3.524,-.69,.209,.222,flat);
  box(ink,0,3.39,1.239,1.62,.19,.217);face(dec.stripe,0,3.394,1.36,1.56,.169);
  floor(dec.shadow,0x011829,0,.053,0,3.85,4.32);flush(truck);
  lamp(0,0,0,orange,1.65);lamp(0,0,0,warm,.8);flush(beacon);
  for(const s of [-1,1]){
    box(metal,s*.61,.065,.99,.196,.122,1.81);
    pack(kit.cube,steel,chrome,s*.61,.067,1.884,.195,.087,.25,.123);
    box(ink,s*.61,.52,.11,.165,1.06,.19);
    box(chrome,s*.84,-.376,-.056,.083,1.96,.09);
  }
  box(yellow,0,.41,0,1.938,.366,.218);box(ink,0,.924,0,1.836,.128,.215);
  for(let j=-3;j<=3;j++)box(metal,.228*j,.685,.015,.046,.47,.089);
  face(dec.stripe,0,.409,.127,1.92,.295);flush(carriage);
  for(const s of [-1,1])for(const z of [-.99,.873]){
    const wheel=group(truck,s*.957,.478,z),tread=0x273137;
    for(const [c,r,w] of [[rubber,.944,.375],[metal,.606,.398],[yellow,.494,.424],[ink,.204,.46]]){
      pack(axle,steel,c,0,0,0,r,w,r,0,0,pi/2)
    }
    for(let j=0;j<20;j++){
      const a=tau*j/20;
      pack(kit.cube,steel,tread,0,.473*cos(a),.473*sin(a),.357,.037,.083,a,0,0);
      if(j%2===0)box(chrome,.216*s,.179*cos(a),.179*sin(a),.043,.046,.046);
    }
    flush(wheel);wheels.push(wheel)
  }
  const rings=[];
  for(let i=0;i<3;i++){
    const mat=new T.MeshBasicMaterial({color:0xcaefff,transparent:true,opacity:.65,depthWrite:false,side:T.DoubleSide});
    const ring=new T.Mesh(new T.RingGeometry(.89,1,48),mat);
    ring.rotation.x=-pi/2;yard.add(ring);rings.push(ring)
  }
  // Cross sections run from transom to bow. Each coloured band follows
  // the keel, chine and raised sheer instead of cutting through a box.
  function hull(parent,sections,bands,deck){
    const pts=[],rgb=[],tint=new T.Color();
    function tri(a,b,c,col){
      if(a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]||b[0]===c[0]&&b[1]===c[1]&&b[2]===c[2])return;
      tint.set(col);
      for(const v of [a,b,c]){pts.push(...v);rgb.push(tint.r,tint.g,tint.b)}
    }
    const quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
    const at=(s,b,dir)=>[dir*s[1]*b[0],s[3]+(s[2]-s[3])*b[1],s[0]];
    const last=bands[bands.length-1];
    for(let j=1;j<sections.length;j++){
      const a=sections[j-1],b=sections[j];
      for(let i=1;i<bands.length;i++){
        const lo=bands[i-1],hi=bands[i];
        for(const dir of [-1,1])quad(at(a,lo,dir),at(a,hi,dir),at(b,hi,dir),at(b,lo,dir),hi[2]);
        if(j===1)quad(at(a,lo,-1),at(a,hi,-1),at(a,hi,1),at(a,lo,1),hi[2]);
        if(j===sections.length-1)quad(at(b,lo,-1),at(b,hi,-1),at(b,hi,1),at(b,lo,1),hi[2]);
      }
      quad(at(a,last,-1),at(b,last,-1),at(b,last,1),at(a,last,1),deck);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();
    const shape=new T.Mesh(geo,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x385462,shininess:46}));
    parent.add(shape);return shape;
  }
  const boat=group(yard);boat.name='O&M • Pilot 07';
  hull(boat,[[-2.36,1.07,.38,-1.13],[-1.96,1.39,.42,-1.16],[-.7,1.47,.47,-1.25],
    [.85,1.43,.49,-1.24],[1.74,1.27,.58,-1.13],[2.51,.89,.68,-.92],[3.34,.083,.84,-.31]],
    [[0,0],[.76,.25,0x873b2e],[.97,.37,0xed6434],[1,.42,white],[1,.75,0x065465],
      [1,.805,0xf7ac43],[.99,.91,white],[1.023,.955,ink],[.995,1,white]],0xe0dad0);
  const tyre=new T.TorusGeometry(.27,.08,7,20);
  const logo=new T.MeshBasicMaterial({map:kit.badge,transparent:true,side:T.DoubleSide,depthWrite:false});
  box(ink,0,.49,-.36,2.18,.13,2.88);box(orange,0,.53,-.38,2.07,.083,2.83);
  for(let j=-4;j<=4;j++)box(0xac6733,j*.222,.578,-.38,.012,.007,2.78);
  box(ink,0,.542,-.14,1.02,.12,1.27);box(0x9d5825,0,.68,-.59,.95,.58,.28);
  box(ink,0,.915,-.646,1.03,.346,.26);box(0xffa330,0,1.095,-.646,.94,.032,.23);
  // Forward console, curved wheel, tinted screen, instruments and bow light.
  box(white,0,.883,1.02,1.84,.833,.71);
  box(ink,0,1.293,1.01,1.9,.119,.79);
  box(paint,0,1.15,.62,.92,.36,.088);
  pack(tyre,steel,ink,0,1.16,.481,.7,.7,.74,-.36);
  for(let j=-1;j<=1;j++){
    const a=j*tau/3;
    beam(metal,[0,1.16,.48],[.166*sin(a),1.16+.163*cos(a),.48-.06*cos(a)],.033);
    box(blue,j*.29,1.36,.85,.214,.021,.153,flat);
  }
  const glass=new T.MeshPhongMaterial({color:0x6acbd4,transparent:true,opacity:.47,side:T.DoubleSide,depthWrite:false,shininess:85});
  pack(plane,glass,white,0,1.551,1.195,1.97,.537,1,-.53);
  box(ink,0,1.784,1.06,2,.048,.055);
  rod(ink,0,.773,2.49,.32,.089);rod(warm,0,.84,2.49,.194,.086,flat);
  for(const side of [-1,1]){
    const x=side*1.235,nav=side===1?0xff5133:0x30ffd3;
    box(white,x,.552,-.29,.28,.28,3.5);box(paint,x,.699,-.31,.218,.049,3.37);
    beam(white,[side*.97,1.31,1.34],[side*.97,1.79,1.06],.056);
    beam(metal,[side*1.201,.806,1.45],[side*.835,.96,2.48],.048);
    beam(metal,[side*.835,.96,2.48],[0,1.03,3.22],.047);
    for(const z of [-1.75,-.89])rod(metal,x,.824,z,.065,.31);
    box(white,x,.99,-1.32,.079,.072,1.021);
    box(nav,x,.753,1.17,.18,.12,.32,flat);lamp(x,.786,1.17,nav,1.18);
    for(const z of [-1.43,.08,1.27])pack(tyre,steel,ink,1.46*side,.109,z,1,1,.91,0,pi/2);
    // Pair of outboard motors, cooling slats and stainless propeller hubs.
    const mx=.63*side;
    box(metal,mx,-.31,-2.51,.299,1.32,.43);
    box(ink,mx,.379,-2.48,.686,.94,.761);
    box(0x284558,mx,.797,-2.489,.693,.202,.693);
    box(orange,mx,.612,-2.49,.691,.105,.776);
    for(let j=0;j<3;j++)box(0x637a80,mx,.224+.083*j,-2.865,.469,.026,.032);
    pack(cyl,steel,metal,mx,-.743,-2.76,.35,.66,.35,pi/2);
    box(red,mx,.71,-2.844,.279,.069,.059,flat);
  }
  box(ink,0,.451,-2.323,.66,.6,.11);
  const plate=stencil('O&M  07');
  pack(plane,plate,white,0,.48,-2.387,.64,.191,1,0,pi);
  pack(plane,logo,white,0,.922,-.784,.332,.332,1,0,pi);
  flush(boat);
  // Offshore traffic is batched per vessel. Local +Z points forward.
  const marine=group(yard),fleet=[],jumps=[];
  marine.name='Pilot relay';
  const pennants=[0x11546a,0xb24933,0x12355a];
  const ivory=0xffefd0;
  for(const [i,spec] of d.sea.ships.entries()){
    const ship=group(marine),L=spec.length*.5,B=spec.width*.5,col=pennants[i];
    ship.name='O&M Express 0'+(i+1);ship.rotation.y=pi;
    hull(ship,[[-L,.84*B,4.6,-3.65],[-.86*L,B,4.6,-3.8],[.47*L,B,4.6,-3.8],
      [.7*L,B*.94,4.78,-3.73],[.87*L,B*.68,5.19,-3.5],[L,B*.044,5.77,-1.78]],
      [[0,0],[.94,.269,0x9b3023],[1,.391,0xda542d],[1,.913,col],[1,.947,white],[1,1,ink]],0x6e7878);
    const aft=-L+9;
    box(white,0,7.21,aft,B*1.46,5.33,4.21);
    box(white,0,10.81,aft,B*1.8,2,4.76);box(ink,0,11.06,aft,B*1.84,.83,4.87);
    box(white,0,11.919,aft,B*1.94,.26,5.07);box(col,0,12.097,aft,B*1.96,.17,5.11);
    for(let j=-5;j<=5;j++){
      const x=j*B*.151;
      box(j%3===1?warm:0x76aaba,x,11.1,aft-2.449,.67,.53,.048,flat);
      for(let k=0;k<2;k++)box(ink,x,8.91-k*1.37,aft-2.116,.47,.47,.06)
    }
    for(const side of [-1,1]){
      box(white,side*B*.715,7.52,aft,.51,.208,5.99);
      for(let j=-2;j<=2;j++)box(0x93c6cb,B*.926*side,11.1,aft+j*.83,.07,.524,.61,flat);
      for(let j=-4;j<=5;j++){
        box(ink,side*B*.987,4.905,j*L*.117-.17*L,.061,.624,.061);
        box(warm,side*B*1.008,4.18,j*L*.117-.17*L,.06,.14,.49,flat);
      }
      box(white,side*B*.99,5.202,-.11*L,.069,.066,L*1.058);
      box(side===1?red:blue,side*B*.927,12.21,aft,.24,.34,.28,flat);
      beam(white,[0,12.2,aft],[side*2.3,14.9,aft],.089);
    }
    rod(white,0,14.32,aft,.22,4.29);box(white,0,14.92,aft,5.22,.124,.124);
    box(ink,0,13.42,aft,3.22,.18,.26);rod(red,0,16.54,aft,.23,.34,flat);lamp(0,16.7,aft,red,2.8);
    box(col,-2,8.17,-L+3.45,2.32,7.15,2.62);box(ink,-2,11.62,-L+3.45,2.47,.7,2.76);
    box(orange,-2,10.27,-L+3.45,2.355,.73,2.66);
    const hullName=stencil('O&M    0'+(i+1));
    pack(plane,hullName,white,0,2.58,-L-.029,7.2,1.58,1,0,pi);
    for(const side of [-1,1])pack(plane,hullName,white,side*(B+.027),2.31,-2,11.3,2.4,1,0,side*pi/2);
    const cols=5,span=(B*2-.5)/cols,rows=Math.floor((L*1.68-12)/5.88);
    for(let j=0;j<rows;j++)for(let n=0;n<cols;n++){
      const level=2+((j+n+i)%3===0?1:0)+(i===2&&j>1?1:0);
      for(let k=0;k<level;k++)drawCrate((n-2)*span,4.64+2.14*(k+1),-L+14.87+j*5.88,span-.07,2.115,5.79,
        (n*3+j*5+k*2+i)%6,(n===0||n===4)&&(k+j+i)%3===0);
    }
    rod(white,0,7.92,L*.85,.2,5.63);box(white,0,10.07,L*.85,3.3,.09,.08);
    rod(warm,0,10.81,L*.85,.31,.27,flat);lamp(0,10.95,L*.85,warm,2.5);
    flush(ship);
    // The gold arch travels with the ship, on the side facing the centre route.
    const gate=group(marine);gate.name='Transfer 0'+(i+1);
    for(const side of [-1,1]){
      rod(ink,side*8.31,.39,0,1.34,1.76);rod(yellow,side*8.31,1.5,0,1.09,.89);
      rod(0xffb625,side*8.31,2.54,0,.354,2.61,flat);
      for(let j=0;j<3;j++)rod(white,side*8.31,.52+j*.43,0,1.38,.142,flat);
      lamp(8.31*side,2.2,0,orange,4.15);
    }
    for(let j=0;j<32;j++){
      const q=k=>[8.31*cos(k*pi/32),3.45+6.21*sin(k*pi/32),0];
      beam(0xffac22,q(j),q(j+1),.44,flat);
      if(j%4!==0)beam(0xfff2af,q(j),q(j+1),.455,flat);
      if(j%4===2)lamp(...q(j),orange,3.25);
    }
    pack(plane,dec.arrow,0xffcf54,0,6.95,0,2.15,1.77,1,0,0,pi);
    flush(gate);fleet.push({ship,gate});
  }
  for(let i=0;i<d.sea.ramps.length;i++){
    const pad=group(marine);pad.name='Wave jump';
    pack(kit.cube,steel,0x0a6677,0,.416,0,10.57,.36,9.48,.158);
    for(let j=0;j<3;j++)pack(plane,dec.arrow,0x65ffeb,0,.664-.39*(j-1),2.4*(j-1),5.22,2.18,1,-pi/2+.158);
    for(const side of [-1,1]){
      beam(blue,[side*5.27,.075,4.65],[side*5.27,1.539,-4.65],.255,flat);
      rod(paint,side*5.42,.87,-4.65,.41,2.76);rod(blue,side*5.42,2.13,-4.65,.437,1.15,flat);
      lamp(side*5.42,2.31,-4.63,blue,3.54);
    }
    flush(pad);jumps.push(pad);
  }
  for(const b of d.buoys){
    const obj=group(yard,b.x,0,b.z),signal=group(obj);
    rod(orange,0,.14,0,.94,.54);rod(ink,0,.4,0,.86,.15);rod(white,0,.83,0,.37,.85);rod(red,0,.82,0,.385,.28);
    rod(orange,0,1.3,0,.24,.24,flat);flush(obj);
    lamp(0,1.4,0,warm,2.53);pack(plane,dec.arrow,warm,0,2.21,0,.83,.87,1,0,0,pi);
    flush(signal);buoys.push({obj,signal,b});
  }
  // Concentrate vertices around the camera. The outer rings reach beyond the
  // haze without spending fine tessellation on the horizon.
  const profile=ShiftSim.swells.map(v=>'  swell(vec4('+v.map(n=>n.toFixed(4)).join(',')+'),q,h,slope);').join('\n');
  const seaVertex=`
    varying vec3 posWS;
    varying vec2 gradient;
    uniform float clockS;
    void swell(vec4 f, vec2 pos, inout float h, inout vec2 slope){
      float w=dot(f.xy,pos)+clockS*f.z;
      h+=sin(w)*f.w;
      slope+=f.xy*(cos(w)*f.w);
    }
    void main(){
      vec4 dst=modelMatrix*vec4(position,1.);
      vec2 q=dst.xz;
      float exposureK=.14+.86*smoothstep(42.,98.,-q.y);
      float h=0.;
      vec2 slope=vec2(0.);
`+profile+`
      dst.y=-.62+h*exposureK;
      gradient=slope*exposureK;
      posWS=dst.xyz;
      gl_Position=projectionMatrix*viewMatrix*dst;
    }`;
  const seaFragment=`
    varying vec3 posWS;
    varying vec2 gradient;
    uniform float clockS, lit, offshore;
    uniform sampler2D ripples;
    uniform vec4 fleetPos[3];
    uniform vec4 boatAxis;
    uniform float sprayForce;
    float wash(vec2 wake,float beam,float extent){
      float v=wake.y/extent;
      float distanceX=abs(wake.x);
      float side=beam+v*12.;
      float line=abs(distanceX-side);
      float envelope=(1.-smoothstep(.05,1.,v))*smoothstep(-.16,.0,v);
      float edge=1.-smoothstep(.0,1.4+v*2.2,line);
      return envelope*(edge+.52*(1.-smoothstep(beam*.26,side,distanceX)));
    }
    void main(){
      vec2 q=posWS.xz;
      vec3 viewDir=normalize(cameraPosition-posWS);
      float dist=distance(posWS,cameraPosition);
      float fade=1.-smoothstep(39.,185.,dist);
      vec2 a=texture2D(ripples,q*vec2(.028,.067)+clockS*vec2(.011,-.047)).rg-.5;
      vec2 b=texture2D(ripples,q.yx*vec2(.056,.035)+clockS*vec2(.032,.013)).gr-.5;
      vec2 ripple=(a+.58*b)*(.16+.17*fade);
      vec3 n=normalize(vec3(-gradient.x+ripple.x,1.,-gradient.y+ripple.y));
      vec3 reflected=reflect(-viewDir,n);
      vec3 sun=normalize(vec3(.338,.143,-1.));
      float fresnel=pow(1.-clamp(dot(n,viewDir),0.,1.),3.);
      float ray=max(dot(sun,reflected),0.);
      vec3 dusk=vec3(1.,.718,.48);
      vec3 shore=mix(vec3(.294,.45,.60),vec3(.69,.67,.703),offshore);
      vec3 sky=mix(shore,vec3(.145,.356,.58),smoothstep(.03,.75,reflected.y));
      float depth=clamp(.48+(posWS.y+.62)*.44+gradient.y*.8+ripple.y,0.,1.);
      vec3 blueWater=mix(vec3(.026,.094,.189),vec3(.043,.445,.493),depth);
      vec3 color=mix(blueWater,sky,.15+.59*fresnel);
      color+=vec3(.09,.30,.29)*smoothstep(-.46,.135,posWS.y)*fade;
      color+=dusk*(.26*pow(ray,12.)+.64*pow(ray,75.)+2.06*pow(ray,475.))*(.43+offshore*.66);
      float harbour=pow(.5+.5*sin(q.x*.86+7.*a.x+7.*gradient.y),8.);
      color+=vec3(1.,.51,.182)*harbour*lit*(.17+1.1*max(0.,a.y))*(1.-offshore);
      float foam=.0;
      for(int j=0;j<3;j++){
        vec4 hull=fleetPos[j];vec2 delta=q-hull.xy;
        vec2 rel=abs(delta)-hull.zw;
        foam+=wash(delta-vec2(0.,hull.w),hull.z,82.);
        float rail=length(max(rel,vec2(0.)));
        foam+=.67*(1.-smoothstep(0.,2.6,rail));
        color*=.64+.36*smoothstep(0.,6.,rail);
      }
      vec2 offset=q-boatAxis.xy;
      float behind=-dot(offset,boatAxis.zw);
      float across=abs(dot(offset,vec2(boatAxis.w,-boatAxis.z)));
      float distanceToBow=abs(across-(1.04+.225*(behind+1.)+.51*a.y));
      float sideWake=smoothstep(-2.65,-.32,behind)*(1.-smoothstep(1.,8.,behind));
      foam+=sprayForce*(1.-smoothstep(.08,1.07,distanceToBow))*sideWake*1.6;
      color*=1.-.31*(1.-smoothstep(.91,2.17,across))*(1.-smoothstep(1.66,3.34,abs(behind)));
      foam+=.6*smoothstep(.0,.115,posWS.y)*smoothstep(.08,.22,length(gradient));
      color=mix(color,vec3(.865,.985,1.),smoothstep(.1,1.25,foam*(.76+2.1*a.x+1.6*b.y)));
      color*=.53+.47*max(lit,offshore);
      float mist=mix(118.,397.,offshore);
      color=mix(color,shore,smoothstep(.27*mist,mist,dist));
      gl_FragColor=vec4(color,1.);
    }`;
  const seaUniforms={clockS:{value:0},lit:{value:1},offshore:{value:0},ripples:{value:kit.ripples},
    boatAxis:{value:new T.Vector4()},sprayForce:{value:0},
    fleetPos:{value:fleet.map(()=>new T.Vector4(0,-2000,6,30))}};
  const seaMaterial=new T.ShaderMaterial({uniforms:seaUniforms,vertexShader:seaVertex,fragmentShader:seaFragment,side:T.DoubleSide});
  function grid(n){
    const geom=new T.PlaneGeometry(2,2,n,n),pos=geom.attributes.position;
    const radius=u=>u*(48+472*u**4);
    for(let i=0;i<pos.count;i++)pos.setXYZ(i,radius(pos.getX(i)),0,-radius(pos.getY(i)));
    return geom;
  }
  const full=grid(178),economy=grid(102);
  const ocean=new T.Mesh(full,seaMaterial);ocean.name='Rolling water';ocean.frustumCulled=false;yard.add(ocean);
  // A trail records where the motor actually went, so the wake curves through a turn.
  const wakeCount=46,trail=[],foamPos=new T.BufferAttribute(new Float32Array(wakeCount*9),3);
  const foamUV=[],foamIdx=[];
  for(let i=0;i<wakeCount;i++){
    const j=i*3;
    for(let k=0;k<3;k++)foamUV.push(k*.5,i/(wakeCount-1));
    if(i)for(const b of [j,j+1])foamIdx.push(b-3,b,b-2,b-2,b,b+1);
  }
  const trailGeo=new T.BufferGeometry();
  trailGeo.setAttribute('position',foamPos);trailGeo.setAttribute('uv',new T.Float32BufferAttribute(foamUV,2));
  trailGeo.setIndex(foamIdx);
  const wake=new T.Mesh(trailGeo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{clockS:seaUniforms.clockS,noise:seaUniforms.ripples,force:{value:0}},
    vertexShader:'varying vec2 tc;void main(){tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 tc;uniform sampler2D noise;uniform float clockS,force;
      void main(){
        vec2 q=tc*vec2(1.2,4.8);vec2 n=texture2D(noise,q-vec2(.0,clockS*.63)).rg;
        float d=abs(2.*tc.x-1.);
        float edge=abs(d-.77+.32*(n.y-.5));
        float alpha=1.-smoothstep(.018,.274,edge);
        alpha+=.68*(1.-smoothstep(.34,.83,d))*(1.-tc.y);
        float f=force*(1.-smoothstep(.12,1.,tc.y))*smoothstep(0.,.08,tc.y+.044);
        f*=1.-smoothstep(.79,.998,d+.094*(n.x-.5));
        gl_FragColor=vec4(.78+.22*n.y,.975,1.,f*clamp(alpha*(.07+n.x*1.54),.0,1.));
      }`
  }));
  wake.name='Stern wash';wake.frustumCulled=false;wake.renderOrder=1;yard.add(wake);
  const sprayCount=580,spray=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
    new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.81,depthWrite:false}),sprayCount);
  spray.frustumCulled=false;spray.name='Bow spray';spray.renderOrder=3;yard.add(spray);
  let dropSeed=50291,lastTrip;
  const random=()=>((dropSeed=dropSeed*16807%2147483647)-1)/2147483646;
  const drops=Array.from({length:sprayCount},(_,i)=>({life:0,side:i%2?1:-1}));
  const particle=new T.Object3D(),up=new T.Vector3(0,1,0),velocity=new T.Vector3();
  for(let i=0;i<sprayCount;i++)spray.setColorAt(i,new T.Color(i%4===1?0x99e3fa:0xf6ffff));
  function wash(d,p,dt,low){
    const sea=d.sea,speed=sea.speed,angle=d.angle,sn=sin(angle),cs=cos(angle);
    if(lastTrip!==sea||d.mode!=='boat'){
      trail.length=0;lastTrip=sea;for(const q of drops)q.life=0;
    }
    const afloat=d.mode==='boat'&&speed>1.1&&sea.air<.45;
    const x=p.x-sn*2.14,z=p.z-cs*2.14,t=d.time,k=Math.min(1,speed/46);
    if(afloat&&dt>0&&(!trail.length||t-trail[0].born>.027)){
      trail.unshift({x,z,sn,cs,born:t});
      if(trail.length>wakeCount)trail.pop();
    }
    if(trail.length&&t-trail[0].born>1.4)trail.length=0;
    wake.visible=trail.length>1;
    if(wake.visible){
      const age=t-trail[0].born;
      wake.material.uniforms.force.value=(.41+.57*k)*Math.max(0,1-age*1.83);
      for(let i=0;i<wakeCount;i++){
        const q=trail[Math.min(i,trail.length-1)],width=1.43+(i/wakeCount)*(3.72+5.82*k);
        for(let j=-1;j<=1;j++){
          const u=q.x+j*q.cs*width,v=q.z-j*q.sn*width;
          foamPos.setXYZ(i*3+1+j,u,ShiftSim.water(u,v,t)+.12,v);
        }
      }
      foamPos.needsUpdate=true;
    }
    const power=sea.splash>0?1:k;
    const limit=(afloat||sea.splash>0)?Math.floor((low?199:sprayCount)*Math.min(1,.115+power*1.1)):0;
    let live=0;
    for(let i=0;i<drops.length;i++){
      const a=drops[i],side=a.side;
      if(a.life<=0&&i<limit&&dt>0){
        const bow=i%3!==1,offset=bow?1.53-random()*1.63:-1.94;
        const spread=side*(1.08+random()*.41),sideV=side*(.73+random()*(1.95+power*6.68));
        const speedV=speed*(bow?.56+random()*.25:.07+random()*.26)-random()*1.7;
        a.x=p.x+cs*spread+sn*offset;a.z=p.z-sn*spread+cs*offset;
        a.y=p.y-.81+random()*.28;
        a.dx=sn*speedV+cs*sideV;a.dz=cs*speedV-sn*sideV;
        a.dy=1.04+random()*(1.85+power*6.26);a.size=(.009+.032*random()**1.7)*(.68+power);
        a.life=.21+random()*.59;
      }
      if(a.life<=0)continue;
      a.life-=dt;a.dy-=19.4*dt;a.x+=dt*a.dx;a.y+=dt*a.dy;a.z+=dt*a.dz;
      if(a.y<ShiftSim.water(a.x,a.z,t)-.17){a.life=0;continue}
      const r=a.size*Math.min(1,Math.max(0,a.life*7));
      particle.position.set(a.x,a.y,a.z);
      velocity.set(a.dx-sn*speed,a.dy,a.dz-cs*speed).normalize();
      particle.quaternion.setFromUnitVectors(up,velocity);
      particle.scale.set(r,r*(1.38+k*1.17),r);particle.updateMatrix();spray.setMatrixAt(live++,particle.matrix);
    }
    spray.visible=live>0;spray.count=live;spray.instanceMatrix.needsUpdate=true;
  }
  // Neighbouring terminals and parked ships across the harbour.
  const distant=group(yard,0,12.3,0);
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      gantry(s*(37+i*11),-48+i*35,.92+i*.085,s);
      box(ink,47*s,-14.1,-7,29,2.4,125);
      for(let j=0;j<7;j++)drawCrate(s*37,-10.16,-48+i*35+j*4.4,8.8,2.74,4.28,(i+j)%5)
    }
    if(s===1)box(ink,0,-14.16,62*s,130,2.65,10);
    for(let i=0;i<22;i++){
      const x=-51+i*4.8;
      if(s===-1&&Math.abs(x-8)<16.75)continue;
      drawCrate(x,-10.3,s*62,4.68,2.6,8.95,i%6);
      if(i%4)drawCrate(x,-7.67,s*62,4.68,2.58,8.95,(i+3)%5);
      lamp(x,-6.13,s*57,warm,1.83)
    }
  }
  gantry(-17,-64,1.27,-1);gantry(32,-61,1.1,1);gantry(17,66,1.32,1);
  flush(distant);
  // Keep the path through the buoy basin aligned with the physical fairway.
  const mouth=ShiftSim.channel,harbourEdge=group(yard);
  for(const side of [-1,1]){
    const x=mouth.x+side*(mouth.half+3.03),nav=side>0?0x2effb0:0xff624b;
    const outer=side*69,inner=mouth.x+side*(mouth.half+2.19);
    box(ink,.5*(outer+inner),-.37,-62.41,Math.abs(outer-inner),1.93,14.95);
    for(let j=0;j<4;j++){
      const z=-55.35-j*4.71;
      rod(ink,x,.16,z,1.64,2.44);rod(yellow,x,1.33,z,1.67,.48);
      box(white,x,.56,z,1.29,.11,2.81);
      if(j===1||j===2){rod(nav,x,1.69,z,.54,.54,flat);lamp(x,1.93,z,nav,2.9);continue}
      const h=j?4.43:6.75;
      rod(white,x,h*.5+1.55,z,1.38,h);
      for(let n=1;n<4;n+=2)rod(side===1?paint:red,x,1.58+h*n/4,z,1.429,h*.204);
      rod(ink,x,h+1.56,z,2.22,.29);rod(nav,x,h+2.18,z,1.14,1.11,flat);rod(ink,x,h+2.78,z,1.75,.26);
      lamp(x,h+2.08,z,nav,6.9);
    }
  }
  for(let j=0;j<3;j++)floor(dec.arrow,blue,8,-.367,-46-j*4.02,3.8,2.85);
  const sign=stencil('OCEAN  ↑','#ffdd91');
  box(ink,23.27,3.72,-54.88,7.61,2.12,.26);
  face(sign,23.27,3.72,-54.731,6.8,1.78);
  for(const x of [20.07,26.47])box(metal,x,1.69,-54.88,.144,3.37,.14);
  flush(harbourEdge);
  // The breakwater recedes to haze on both sides, even on a long detour.
  const coast=group(yard),rocks=new T.DodecahedronGeometry(1,0);
  for(let j=-6;j<=6;j++){
    const tile=group(coast);
    box(ink,0,-1.5,-58,88,4.24,21.7);
    for(let n=0;n<26;n++)pack(rocks,steel,n%3?0x4e5960:0x71675d,n*3.45-43,.38+sin(n),-67,3.17,1.9+cos(n),3.25,.45*n,.91*n,0);
    rod(white,0,3.27,-61,1.93,6.86);rod(red,0,5.39,-61,1.99,1.5);rod(warm,0,7.01,-61,1.62,.69,flat);
    flush(tile)
  }
  // A small flock banks over the water. Keep it clear of the racing line.
  const birds=group(marine),wings=[];
  const wingGeo=new T.BufferGeometry();
  wingGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.54,.15,.26,1.26,.08,-.18,0,0,0,1.26,.08,-.18,.45,.07,-.1],3));
  const feather=new T.MeshBasicMaterial({color:0xffead0,side:T.DoubleSide});
  for(let i=0;i<9;i++){
    const gull=group(birds);
    for(const side of [-1,1]){
      const wing=new T.Mesh(wingGeo,feather);wing.scale.x=side;gull.add(wing);wings.push({wing,side,i})
    }
  }
  function updateSea(p,d,dt,cam,low){
    const y=d.time,s=d.sea,sail=d.mode==='boat',offshore=s.active;
    ocean.geometry=low?economy:full;
    ocean.position.set(Math.floor(cam.x*2)*.5,0,Math.floor(cam.z*2)*.5);
    seaUniforms.clockS.value=y;seaUniforms.lit.value=d.lit?1:0;
    seaUniforms.offshore.value=sail?ShiftSim.exposure(p.z):0;
    marine.visible=sail&&p.z< -44;
    const forward=sail?d.angle:pi;
    seaUniforms.boatAxis.value.set(sail?p.x:d.places.berth.x,sail?p.z:-20.4,sin(forward),cos(forward));
    seaUniforms.sprayForce.value=sail&&s.air<.37?Math.min(1,s.speed/29):0;
    coast.visible=sail&&p.z>-530;
    if(coast.visible)coast.children.forEach((piece,i)=>{
      const index=Math.round(p.x/88)+i-6;
      piece.position.x=index*88+Math.sign(index)*24.9;piece.visible=index!==0
    });
    const at=d.places.berth;
    boat.position.set(sail?p.x:at.x,sail?p.y-.29:ShiftSim.water(at.x,-20.4,y)+.62,sail?p.z:-20.4);
    boat.rotation.set(sail?s.pitch:.016*sin(y*1.77),sail?d.angle:pi,sail?s.roll||0:.024*sin(y*2.9),'YXZ');
    if(sail||lastTrip!==s)wash(d,p,dt,low);
    if(!sail){spray.visible=false;wake.visible=false}
    for(let j=0;j<fleet.length;j++){
      const q=s.ships[j],{ship,gate}=fleet[j];
      const visible=marine.visible&&Math.hypot(p.x-q.x,p.z-q.z)<470;
      seaUniforms.fleetPos.value[j].set(q.x,visible?q.z:-40000,q.width*.5,q.length*.5);
      if(!marine.visible)continue;
      ship.visible=visible;gate.visible=visible&&j===s.passed;
      ship.position.set(q.x,ShiftSim.water(q.x,q.z,y)*.19,q.z);
      ship.rotation.z=.008*sin(y*.828+j);
      gate.position.set(q.gx,-.35+.14*sin(y*1.7),q.z);
    }
    if(!marine.visible)return;
    jumps.forEach((pad,i)=>{
      const q=s.ramps[i];pad.visible=!q.used&&Math.hypot(q.x-p.x,q.z-p.z)<365;
      pad.position.set(q.x,ShiftSim.water(q.x,q.z,y)+.09,q.z)
    });
    birds.visible=!low&&offshore;
    const offset=(y%23)-11.5;
    birds.children.forEach((g,i)=>{
      g.position.set(p.x+offset*7+(i%2?1:-1)*i*2,10+1.2*sin(y*.8+i)+i*.34,p.z-49-i*1.42+offset*2.4);
      g.rotation.y=1.85+.22*sin(y*.77+i*.54);
    });
    for(const b of wings)b.wing.rotation.z=b.side*(.21+.36*sin(5.63*y+b.i*1.34));
  }
  const pierItems=yard.children.filter(o=>![boat,ocean,wake,spray,marine,coast].includes(o));
  function update(p,d,cam,dt,low){
    const drive=d.mode==='fork',sail=d.mode==='boat',y=d.time;
    updateSea(p,d,dt,cam,low);
    const inView=!sail||Math.hypot(p.x,p.z)<455;
    if(quay.visible!==inView)for(const item of pierItems)item.visible=inView;
    if(!inView)return;
    lights.visible=lampMachine.visible=d.lit;
    const f=d.places.fork;
    const plan=ShiftSim.forkPlan(d);
    truck.position.set(f.x,0,f.z);truck.rotation.y=f.angle;
    beacon.visible=drive;beacon.rotation.y=y*6.7;
    carriage.position.y=.26+2.95*d.raise+(d.carried===null?0:.11);
    pickupFrame.visible=drive&&!!plan;
    if(pickupFrame.visible){
      const {b,action}=plan;
      const pick=action==='grab';
      marks.color.set(pick?0x6bfff9:action==='tip'?0xffad22:action==='blocked'?0xff4e43:0x51efae);
      pickupFrame.position.set(plan.x,pick?b.h+.09:action==='tip'?-.31:plan.base+.08,plan.z);
      pickupFrame.scale.set(b.w,1,b.d);
      marks.opacity=.78+.21*sin(5*y)
    }
    for(const [i,ring] of rings.entries()){
      const b=d.sprayBox,age=b?b.age-.71-i*.15:10;
      ring.visible=age>=0&&age<1.7;
      if(ring.visible){
        ring.position.set(b.x,ShiftSim.water(b.x,b.z,y)+.16,b.z);
        ring.scale.setScalar(1.8+age*4);ring.material.opacity=.69*Math.max(0,1-age/1.7)
      }
    }
    for(const w of wheels)w.rotation.x=d.forks*2.09;
    lift.position.set(6,d.lift?p.y:0,5);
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
      obj.position.y=ShiftSim.water(obj.position.x,obj.position.z,y)+.095;obj.rotation.z=.098*sin(y*2.1+i);signal.visible=!d.buoys[i].done;
    });
    for(const {name,sprite} of labels){
      const pos=d.places[name],dist=Math.hypot(p.x-pos.x,p.z-pos.z);
      sprite.visible=!sail&&(name==='crane'?drive:name!=='fork'||!drive)&&!d.lift;
      sprite.position.set(pos.x,(name==='fork'?4.48:name==='crane'?2.25:3.01)+.15*sin(y*2.7),pos.z);
      sprite.scale.setScalar(Math.min(2.9,1.12+dist*.052));
    }
    // Hide individual stacks only when they are between the camera and the player.
    for(const {index,obj} of rack){
      const b=d.blocks[index];
      obj.rotation.set(0,0,0);
      if(b.state==='sunk'){obj.visible=false;continue}
      if(b.state==='lift'){
        const k=ShiftSim.clamp(d.raise,0,1),rise=k*k*(3-2*k);
        obj.visible=true;
        obj.position.set(b.fromX+(plan.x-b.fromX)*rise,b.fromY+(3.28-b.fromY)*rise,b.fromZ+(plan.z-b.fromZ)*rise);
        const x=obj.position.x-p.x,z=obj.position.z-p.z,sn=sin(d.turn),cs=cos(d.turn);
        const between=x*sn+z*cs>.36&&Math.abs(x*cs-z*sn)<(Math.abs(cs)*b.w+Math.abs(sn)*b.d)*.5+.72;
        for(const part of obj.children){
          part.visible=part.solid!==dec.shadow;
          part.material=between&&part.visible?faded.get(part.solid):part.solid
        }
        obj.raised=true;continue;
      }
      if(obj.raised){
        for(const part of obj.children){part.visible=true;part.material=part.solid}
        obj.raised=false
      }
      if(b.state==='fall'){
        obj.visible=b.base>-7;obj.position.set(b.x,b.base,b.z);
        for(const part of obj.children)part.visible=part.solid!==dec.shadow;
        obj.raised=true;
        obj.rotation.set(b.dz*.09*b.spin,.14*b.spin,-b.dx*.09*b.spin);continue
      }
      const f0=Math.min(1,(b.settle||0)/.38);
      obj.position.set(b.x,(b.base||0)+(3.28-(b.base||0))*f0*f0*(3-2*f0),b.z);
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
  return {yard,update,hull}
};
})(window);
