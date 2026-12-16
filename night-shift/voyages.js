/* Night Shift — independent underwater and heavy-weather environments.
   Both scenes are created on first entry, never per frame or per restart. */
(function(root){
'use strict';
const {sin,cos,PI:pi}=Math,tau=2*pi,{clamp}=ShiftSim;
root.buildVoyages=function(T,kit){
  const {pack,box,beam,flush,cube,cyl,plane,flat,steel,drawCrate,texture,dec,ripples,badge,hull}=kit;
  let seed=50742;
  const random=()=>((seed=seed*16807%2147483647)-1)/2147483646;
  const group=(parent,x=0,y=0,z=0)=>{
    const o=new T.Group();parent.add(o);o.position.set(x,y,z);return o
  };
  const mesh=(parent,geo,mat,x=0,y=0,z=0)=>{
    const o=new T.Mesh(geo,mat);o.position.set(x,y,z);parent.add(o);return o
  };
  const tmp=new T.Object3D(),tint=new T.Color();
  function instance(o,n,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix();
    o.setMatrixAt(n,tmp.matrix)
  }
  function many(g,geo,mat,n){
    const o=new T.InstancedMesh(geo,mat,n);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);g.add(o);return o
  }
  function backdrop(sc,fragment,clock){
    const sky=mesh(sc,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      depthTest:false,depthWrite:false,uniforms:{tm:clock,noiseMap:{value:ripples}},
      vertexShader:`varying vec3 dir;
        void main(){vec4 eye=vec4(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.,1.);
          dir=eye.xyz*mat3(viewMatrix);gl_Position=vec4(position.xy,1.,1.);}`,
      fragmentShader:'uniform sampler2D noiseMap;uniform float tm;varying vec3 dir;\n'+fragment
    }));
    sky.frustumCulled=false;sky.renderOrder=-1000;return sky;
  }
  // A soft caustic network, projected in world coordinates.
  function makeReef(){
    const sc=new T.Scene(),clock={value:0},blue=0x075575;
    sc.fog=new T.FogExp2(blue,.037);
    sc.add(new T.HemisphereLight(0xafffff,0x5496ab,1.76));
    const sun=new T.DirectionalLight(0xfff4ce,2.1);sun.position.set(10,22,5);sc.add(sun);
    backdrop(sc,`void main(){
      vec3 v=normalize(dir);float h=smoothstep(-.18,.75,v.y);
      vec3 c=mix(vec3(.024,.291,.418),vec3(.15,.834,.845),h);
      vec2 uv=v.xz/(.18+max(.0,v.y));
      float a=texture2D(noiseMap,uv*.19+vec2(.015,.009)*tm).r;
      float b=texture2D(noiseMap,uv*.27-vec2(.012,.019)*tm).g;
      float rays=pow(max(0.,dot(v,normalize(vec3(.23,.87,-.39)))),7.);
      c+=h*(.08+.59*rays)*(.65+vec3(.4,.9,1.)*smoothstep(.3,.83,a+b-.37));
      c+=vec3(.78,.97,1.)*h*.51*pow(1.-min(1.,abs(a-b)),36.);
      gl_FragColor=vec4(c,1.);
    }`,clock);
    const sandGeo=new T.PlaneGeometry(210,210,180,180);sandGeo.rotateX(-pi/2);
    const pos=sandGeo.attributes.position;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),z=pos.getZ(i);
      pos.setY(i,-18.28+.29*sin(x*.31+z*.19)+.21*sin(z*.64)+.08*sin(z*2.5+x*.61))
    }
    sandGeo.computeVertexNormals();
    mesh(sc,sandGeo,new T.ShaderMaterial({
      uniforms:{noiseMap:{value:ripples},tm:clock},
      vertexShader:'varying vec3 wp;void main(){wp=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec3 wp;uniform float tm;uniform sampler2D noiseMap;
        void main(){
          vec2 p=wp.xz;
          float n=texture2D(noiseMap,p*.042).g;
          float a=texture2D(noiseMap,p*.053+vec2(.009,-.016)*tm).r;
          float b=texture2D(noiseMap,p*.073+vec2(-.014,.01)*tm).g;
          float l=pow(max(0.,1.-abs(a-b)),18.);
          float dunes=.46+.18*sin(p.y*5.+1.7*sin(p.x*.92)+n*6.)+n*.65;
          vec3 c=vec3(.34,.68,.65)*dunes+vec3(.41,.57,.44)*l*.69;
          c=mix(c,vec3(.026,.307,.435),smoothstep(5.,46.,distance(cameraPosition,wp)));
          gl_FragColor=vec4(c,1.);
        }`
    }));
    const rock=new T.DodecahedronGeometry(1,0),orb=new T.SphereGeometry(1,12,9);
    const branch=new T.CylinderGeometry(.55,1,1,6);
    const sprig=(x,y,z,k,phase,col)=>{
      for(let j=-1;j<=1;j++){
        const a=phase+j*.67,dx=sin(a)*k,dz=cos(a)*k;
        const xx=x+dx*.59,zz=z+dz*.59;
        pack(branch,steel,col,xx,y+.56*k,zz,.144*k,1.56*k,.144*k,.72,a);
        for(let u=-1;u<=1;u++){
          const X=x+dx*(1.05+u*.41),Z=z+dz*(1.05+u*.41),Y=y+(1.35+.42*random())*k;
          beam(col,[xx,y+.58*k,zz],[X,Y,Z],.132*k);
          pack(orb,steel,col,X,Y,Z,.09*k,.21*k,.09*k)
        }
      }
    };
    const colors=[0xff6649,0xffae36,0xefa2ad,0xca59a4,0xff8452,0x9166df];
    for(let i=0;i<149;i++){
      const a=i*2.4,r=i<46?51+random()*8:6+random()*44;
      const x=sin(a)*r,z=cos(a)*r,h=i<46?5+random()*9:.47+random()*1.5,w=.84+random()*2.75;
      pack(rock,steel,[0x22495d,0x377378,0x446674,0x225e6d][i%4],x,-18,z,w,h,w*.88,.18,a,.06);
      if(i>=46){
        sprig(x,-18+h*.65,z,.48+random()*.92,a,colors[i%6]);
        for(let j=0;j<6;j++){
          const u=x+sin(j)*w,v=z+cos(j)*w,l=.34+random()*.72;
          pack(orb,steel,j%2?0xe49d48:0xf97a5f,u,-17.78+l*.23,v,l,.124,l*.795,.21,a,.21);
          pack(orb,steel,0x12877c,u-.2,-17.65,v+.46,.099,.42+random(),.102,.45,j,.18)
        }
      }
    }
    // Broken ship ribs and a half-buried propeller.
    for(let i=0;i<8;i++){
      const x=-12+i*2.3;
      for(const s of [-1,1]){
        const a=[x,-17.9,-19+s*.9],b=[x,-15,-19+s*3.2],end=[x,-12+random()*2,-19+s*3.69];
        beam(0x624331,a,b,.32);beam(0x8f5b38,b,end,.34);
      }
    }
    for(let i=0;i<3;i++)box(0x775243,-4.5,-15.8+i*.47,-22.18,15-i*1.08,.39,.173);
    beam(0x76583a,[-6,-18,-19],[-3.6,-6.1,-18],.39);
    beam(0x885b34,[-8,-8,-18],[-.3,-9.31,-18],.246);
    for(let i=0;i<4;i++){
      const a=i*pi/2+.31;
      pack(orb,steel,0xbc8144,6.4+sin(a)*1.34,-15+cos(a)*1.34,-20,.64,1.47,.132,.1,.38,-a-.23);
    }
    pack(cyl,steel,0x9b6648,6.4,-15,-20,1.1,1.9,1.1,pi/2);
    for(let j=0;j<13;j++){
      const a=j*tau/13;
      pack(cyl,steel,0x304655,sin(a)*47,-9,cos(a)*47,1.24,22,1.24);
    }
    flush(sc);
    const crateModels=[];
    for(const b of kit.blocks){
      if(!b.state)continue;
      const obj=group(sc);drawCrate(0,2.8,0,b.w,2.8,b.d,b.shade,true);flush(obj);
      crateModels.push({id:b.id,obj});
    }
    const targets=[];
    const shine=new T.MeshPhongMaterial({color:0xffda74,emissive:0xf68b1d,emissiveIntensity:.64,shininess:92,specular:0xffffe0});
    const band=new T.TorusGeometry(.97,.044,10,52);
    for(let i=0;i<5;i++){
      const b=group(sc),glint=mesh(b,new T.SphereGeometry(.39,22,14),shine);
      const ring=mesh(b,band,new T.MeshBasicMaterial({color:0xffe79c}));
      for(let n=-4;n<=4;n++){
        const a=n*.32;
        pack(orb,steel,n%2?0xd2626c:0xf5b790,.48*sin(a),-.79,-.16+.32*cos(a),.177,.126,.512,.23,a,0)
      }
      pack(plane,dec.glow,0xffae3e,0,0,-.03,3.9,3.9,1);flush(b);
      targets.push({b,ring,glint})
    }
    // Each shoal shares one instanced mesh per body part. A trailing, hinged tail
    // and side fins give the fish a swimming motion even during a turn.
    const fishCount=96;
    const bodies=many(sc,orb,steel,fishCount),tails=many(sc,new T.ConeGeometry(.41,.67,3),steel,fishCount);
    const fins=many(sc,orb,steel,fishCount),eyes=many(sc,orb,flat,fishCount*2);
    const fishColors=[0xff9937,0x31cce7,0xffcf37,0x44e2cb,0xfe8251,0x7797f5,0x45e3f4,0xffbf44];
    for(let i=0;i<fishCount;i++){
      const col=fishColors[Math.floor(i/12)];
      bodies.setColorAt(i,tint.set(col));tails.setColorAt(i,tint.set(i%3?col:0xfadf62));fins.setColorAt(i,tint.set(i%4?0xffedaa:0x29628a));
      eyes.setColorAt(i*2,tint.set(0x14212f));eyes.setColorAt(i*2+1,tint.set(0x14212f))
    }
    const manta=group(sc);
    const rayMat=new T.MeshPhongMaterial({color:0x184368,specular:0x96d3cc,shininess:16,side:T.DoubleSide});
    pack(orb,steel,0x123450,0,0,0,.98,.32,1.49);
    pack(orb,steel,0xcde7e5,0,-.12,.04,1,.209,1.39);
    for(const s of [-1,1]){
      pack(orb,steel,0x143e58,s*.62,0,1.23,.176,.158,.593,0,.21*s);
      pack(orb,flat,0x94fbff,s*.72,.15,.744,.083,.082,.083);
      for(let i=0;i<9;i++)pack(orb,flat,0x72bec0,s*(.24+.36*sin(i*4)**2),.28-.069*sin(i)**2,cos(i*8)*.76,.056,.024,.038);
    }
    beam(0x17445c,[0,0,-.87],[0,.11,-4.32],.063);
    flush(manta);
    const wings=[];
    for(const s of [-1,1]){
      const wing=new T.PlaneGeometry(1,1,20,8),v=wing.attributes.position;
      for(let i=0;i<v.count;i++){
        const u=v.getX(i)+.5,k=v.getY(i);
        v.setXYZ(i,s*(.52+u*3.2),0,k*(2.21-2.09*u)-1.07*u+.45*(1-u)**2)
      }
      const m=mesh(manta,wing,rayMat);m.frustumCulled=false;wings.push(wing)
    }
    const motes=new T.BufferGeometry(),specks=[];
    for(let j=0;j<3200;j++)specks.push((random()-.5)*115,-random()*19,(random()-.5)*115);
    motes.setAttribute('position',new T.Float32BufferAttribute(specks,3));
    const softDot=texture(32,32,g=>{
      const grad=g.createRadialGradient(16,16,1,16,16,15);
      grad.addColorStop(0,'#ffffffff');grad.addColorStop(1,'#ffffff00');
      g.fillStyle=grad;g.fillRect(0,0,32,32)
    });
    const dust=new T.Points(motes,new T.PointsMaterial({map:softDot,size:.079,color:0xadffff,transparent:true,opacity:.52,depthWrite:false}));sc.add(dust);
    const bubbles=many(sc,orb,new T.MeshPhongMaterial({color:0xcffcff,opacity:.36,transparent:true,depthWrite:false,shininess:100,specular:0xffffff}),116);
    const rayTex=texture(128,128,(g,w,h)=>{
      const grad=g.createLinearGradient(0,0,w,0);grad.addColorStop(0,'#91edff00');grad.addColorStop(.47,'#b4ffff28');grad.addColorStop(1,'#91edff00');
      g.fillStyle=grad;g.fillRect(0,0,w,h)
    });
    const shaft=new T.MeshBasicMaterial({map:rayTex,transparent:true,opacity:.39,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
    for(let j=0;j<31;j++)pack(plane,shaft,0xffffff,random()*84-42,-8.9,random()*84-42,1.7+random()*5.4,23,1,.17,0,-.29);
    flush(sc);
    let lastDive,aimDepth=0;
    function frame(d,p,camera,model,dt,low,calm){
      const c=d.reef,t=clock.value=d.time;
      const cs=cos(d.turn),sn=sin(d.turn),r=(camera.aspect<.8?8.3:6.6)*d.zoom;
      if(c!==lastDive){lastDive=c;aimDepth=0}
      const target=c.next,dx=target?target.x-p.x:0,dz=target?target.z-p.z:0;
      const offset=target&&!calm&&dx*sn+dz*cs<1.4?clamp((target.y-p.y)/(4+Math.hypot(dx,dz)),-1.62,1.62):0;
      aimDepth+=(offset-aimDepth)*(1-Math.exp(-dt*3.6));
      const slope=aimDepth+clamp(p.vy*.12,-.62,.62);
      camera.fov=camera.aspect<.8?68:57;
      camera.position.set(p.x+sn*r,clamp(p.y+1.32-slope,-16.9,-.65),p.z+cs*r);
      camera.lookAt(p.x-1.68*sn,p.y+.24+slope,p.z-1.68*cs);
      camera.updateProjectionMatrix();
      if(model.body.parent!==sc)sc.add(model.body);
      model.pose(p,t,dt,false,'swim',!low,false,d);
      const tilt=1.04-clamp(p.vy*.12,-.62,.62)*.82+.048*sin(4*t);
      model.body.rotation.set(tilt,p.facing,.068*sin(t*4),'YXZ');
      model.body.position.set(p.x-sin(p.facing)*sin(tilt),p.y-cos(tilt),p.z-cos(p.facing)*sin(tilt));
      dust.position.set(sin(.2*t),.53*sin(.4*t),cos(.29*t));
      for(const {id,obj} of crateModels){
        const b=d.blocks[id];obj.visible=b.state==='sunk'||(b.state==='fall'&&b.wet);
        if(obj.visible){obj.position.set(b.x,b.base,b.z);obj.rotation.set(.025,.17*b.spin,-.038)}
      }
      targets.forEach(({b,ring,glint},i)=>{
        const q=c.pearls[i];b.visible=!q.taken;
        b.position.set(q.x,q.y+.115*sin(t*2+i),q.z);b.rotation.y=d.turn;
        glint.position.y=.08*sin(4*t);ring.scale.setScalar(1+.088*cos(3*t));
      });
      const count=low?60:fishCount;
      bodies.count=fins.count=tails.count=count;eyes.count=count*2;
      for(let i=0;i<count;i++){
        const school=Math.floor(i/12),j=i%12,a=school*2.14+.21*t+.072*j;
        const h=-4.2-(school*2.89)%10+1.34*sin(.73*t+i*3)+.24*(j%4);
        const radius=9+school*1.54+1.8*sin(j*4);
        const x=sin(a)*radius+sin(school*7)*11,z=cos(a)*radius+cos(school*7)*8;
        const near=camera.position;
        const k=(.61+.55*sin(i*3.97)**2)*clamp((Math.hypot(x-near.x,h-near.y,z-near.z)-.9)*.48,0,1);
        const yaw=a+pi/2+.087*sin(t*6+i),ss=sin(yaw),cc=cos(yaw),swish=.62*sin(t*8+i);
        instance(bodies,i,x,h,z,.144*k,.239*k,.49*k,.086*cos(t+i),yaw);
        instance(fins,i,x-ss*.061*k,h+.139*k,z-cc*.061*k,.066*k,.18*k,.214*k,-.46,yaw);
        for(let n=0;n<2;n++){
          const side=(n?1:-1)*.112*k;
          instance(eyes,i*2+n,x+ss*.294*k+cc*side,h+.051*k,z+cc*.294*k-ss*side,.039*k,.041*k,.041*k)
        }
        instance(tails,i,x-.516*k*ss,h,z-.516*k*cc,.185*k,.544*k,.706*k,pi/2,yaw+swish);
      }
      for(const o of [bodies,tails,eyes,fins])o.instanceMatrix.needsUpdate=true;
      manta.visible=!!c.result;
      if(manta.visible){
        // Glide ahead of the diver and bank at the ends of a figure eight.
        const a=(t-c.metAt)*.52,side=(camera.aspect<.8?3.5:6.8)*sin(a),ahead=10.6+2.6*sin(2*a);
        manta.position.set(p.x+cs*side-sn*ahead,clamp(p.y+1.1+.79*cos(a*2),-14,-2.2),p.z-sn*side-cs*ahead);
        manta.rotation.set(.14*sin(t),d.turn+Math.atan2(6.2*cos(a),-5.2*cos(2*a)),-.31*sin(a),'YXZ');
        manta.scale.setScalar(.86*clamp((t-c.metAt)*1.8,.01,1));
        for(const w of wings){
          const v=w.attributes.position;
          for(let i=0;i<v.count;i++){
            const u=(Math.abs(v.getX(i))-.52)/3.2;
            v.setY(i,u*(1.1*sin(t*2.8-1.8*u)+.21)+.076*sin(v.getZ(i)*1.96))
          }
          v.needsUpdate=true;w.computeVertexNormals()
        }
      }
      for(let i=0;i<116;i++){
        const near=i<36,a=(i*.616+t*(near?.39:.16))%1,rad=.022+.045*(1-a);
        const x=near?p.x+.35*sin(i+t)+.22:a*sin(i)+cos(i*2.1)*21;
        const z=near?p.z+.16*cos(i*4):sin(i*2.1)*21;
        instance(bubbles,i,x,(near?p.y+.45:-18)+a*(near?6:17),z,rad,rad,rad)
      }
      bubbles.instanceMatrix.needsUpdate=true;
    }
    return {sc,frame}
  }
  function makeStorm(){
    const sc=new T.Scene(),clock={value:0},flash={value:0};
    const ink=0x102939,teal=0x006474,honey=0xe5a251,white=0xf1efe0,light=0xffe1a2;
    sc.fog=new T.FogExp2(0x8aa2b2,.00253);
    const key=new T.DirectionalLight(0xffdda1,2.28),rim=new T.DirectionalLight(0xa2ddff,1.9);
    key.position.set(-8,19,2);rim.position.set(6,12,-13);
    sc.add(new T.HemisphereLight(0xc6e6ff,0x8398ab,1.37),key,rim);
    const sky=backdrop(sc,`uniform float blink;
      void main(){
        vec3 v=normalize(dir);
        vec2 uv=v.xz/(.08+abs(v.y));
        vec2 shift=vec2(-.004,.008)*tm;
        float bank=texture2D(noiseMap,uv*.059+shift).r*.64+
          texture2D(noiseMap,uv*.158+shift*1.9).g*.25+texture2D(noiseMap,uv*.42+shift*3.).r*.11;
        float gap=1.-smoothstep(.19,.56,bank+.26*v.y);
        float glow=pow(max(dot(v,normalize(vec3(.18,.104,-1.))),0.),12.);
        vec3 c=mix(vec3(.415,.556,.642),vec3(.037,.077,.161),smoothstep(.15,.61,bank+.41*v.y));
        c+=glow*vec3(.98,.52,.21)*(.12+gap)+blink*vec3(.48,.69,.95)*(.91-bank);
        c=mix(vec3(.5,.606,.66)+vec3(.37,.18,.08)*glow,c,smoothstep(.0,.18,v.y+.032));
        gl_FragColor=vec4(c,1.);
      }`,clock);
    sky.material.uniforms.blink=flash;
    const wave=ShiftSim.stormWaves.map(w=>new T.Vector4(...w));
    const world={wave:{value:wave},tm:clock,noiseMap:{value:ripples},axis:{value:new T.Vector4()},force:{value:0},blink:flash};
    const waterMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:world,
      vertexShader:`uniform vec4 wave[4];uniform float tm;varying vec3 wp;varying vec2 slope;
        void main(){
          vec4 w=modelMatrix*vec4(position,1.);
          vec2 p=w.xz;
          float a=dot(p,wave[0].xy)-tm*wave[0].z;
          float amp=wave[0].w+2.4*sin(.19*tm);
          w.y=amp*(sin(a)-.19*cos(2.*a));
          slope=amp*(cos(a)+.38*sin(2.*a))*wave[0].xy;
          for(int i=1;i<4;i++){
            float phase=dot(p,wave[i].xy)-tm*wave[i].z;
            w.y+=wave[i].w*sin(phase);
            slope+=wave[i].w*cos(phase)*wave[i].xy;
          }
          wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
        }`,
      fragmentShader:`uniform sampler2D noiseMap;uniform vec4 axis;uniform float tm,force,blink;
        varying vec3 wp;varying vec2 slope;
        void main(){
          vec2 q=wp.xz;
          vec2 a=texture2D(noiseMap,q*vec2(.006,.017)+tm*vec2(.009,-.022)).rg;
          vec2 b=texture2D(noiseMap,q.yx*vec2(.028,.04)-tm*vec2(.024,.013)).gr;
          vec2 n=(a-.5)*.46+(b-.5)*.28;
          vec3 V=normalize(cameraPosition-wp),N=normalize(vec3(n.x-slope.x,1.,n.y-slope.y));
          vec3 R=reflect(-V,N);
          float fr=pow(1.-clamp(dot(V,N),0.,1.),3.);
          float ray=max(0.,dot(R,normalize(vec3(.18,.104,-1.))));
          float translucent=smoothstep(-7.,15.,wp.y+6.*(a.x-.5));
          vec3 deep=mix(vec3(.014,.07,.155),vec3(.028,.49,.52),translucent*.74);
          vec3 c=mix(deep,vec3(.44,.585,.689),.09+.67*fr);
          c+=vec3(1.,.613,.34)*(.26*pow(ray,15.)+.93*pow(ray,142.));
          vec2 rel=q-axis.xy;
          float across=abs(dot(rel,vec2(axis.w,-axis.z))),along=dot(rel,axis.zw);
          float span=12.-.29*max(0.,along-34.);
          float rail=across-span;
          float foam=smoothstep(6.,15.,wp.y+5.*(a.x-.35))*1.12+.28*smoothstep(.29,.59,length(slope));
          float side=(1.-smoothstep(.0,8.,abs(rail+4.*(a.x-.5))))*(1.-smoothstep(61.,72.,abs(along)));
          float trail=max(0.,-along-60.);
          float edge=abs(across-(12.+trail*.265+6.*(a.y-.5)));
          float wake=(1.-smoothstep(1.,6.+.06*trail,edge))+.46*(1.-smoothstep(4.,19.+.12*trail,across));
          foam+=(.45+1.62*force)*(side+wake*(1.-smoothstep(2.,145.,trail))*smoothstep(56.,67.,-along));
          float froth=texture2D(noiseMap,q*.083+vec2(.015,.034)*tm).r;
          foam=smoothstep(.55,1.39,foam*(.06+1.31*a.x+.82*b.y+.32*froth))*(.67+.33*froth);
          c=mix(c,vec3(.88,.98,1.),foam*.93);
          c+=blink*vec3(.26,.39,.52)*(.3+fr);
          c=mix(c,vec3(.5,.606,.66),smoothstep(190.,676.,distance(wp,cameraPosition)));
          gl_FragColor=vec4(c,1.);
        }`});
    function waves(n){
      const g=new T.PlaneGeometry(2,2,n,n),v=g.attributes.position;
      const bend=x=>x*(225+674*x**4);
      for(let i=0;i<v.count;i++)v.setXYZ(i,bend(v.getX(i)),0,-bend(v.getY(i)));
      return g;
    }
    const full=waves(218),small=waves(130);
    const sea=mesh(sc,full,waterMat);sea.frustumCulled=false;
    const ship=group(sc);ship.name='O&M • Shanghai Star';
    hull(ship,[[-66,10,9.5,-13],[-61,12,9.5,-14],[-53,12.3,9.5,-14],
      [35,12.3,9.5,-14],[46,11.8,10.1,-13],[58,8.4,11.4,-10],[68,.23,13.36,-5]],
      [[.1,0],[.84,.17,0xb5392a],[1,.461,0xe05536],[1,.492,ink],[1,.88,teal],[1,.91,honey],[1,1,ink]],0x677778);
    const title=texture(1024,160,(g,w,h)=>{
      g.fillStyle='#fffae8';g.textAlign='center';g.textBaseline='middle';g.font='bold 102px Arial';
      g.fillText('SHANGHAI   STAR',w/2,h/2,990)
    });
    const name=new T.MeshBasicMaterial({map:title,transparent:true,depthWrite:false});
    const logo=new T.MeshBasicMaterial({map:badge,transparent:true,depthWrite:false});
    pack(plane,name,white,0,6.9,-66.09,15.4,2.51,1,0,pi);
    for(let s of [-1,1]){
      pack(plane,name,white,s*12.36,5.8,-26,24,3.53,1,0,s*pi/2);
      pack(plane,logo,white,s*12.38,5.7,-10.32,4.5,4.5,1,0,s*pi/2);
      for(let j=0;j<36;j++){
        const z=-59+j*3.08;
        box(white,12*s,10.17,z,.069,1.35,.082);
        if(j%3===0)box(light,s*12.32,9.71,z,.16,.26,1.14,flat)
      }
      for(const y of [10.07,10.86])box(white,s*12,y,-5,.087,.09,109);
      for(let i=0;i<4;i++){
        const z=42+i*6,y=10.67+i*.62;
        beam(white,[s*(11-i*1.8),y,z],[s*(9.2-i*1.8),y+.62,z+6],.091);
        box(ink,s*(11-i*1.8),y-.5,z,.13,1.1,.13);
      }
      const lamp=s>0?0x42fff0:0xff5636;
      box(lamp,s*11.55,28.07,-48,.43,.56,.59,flat);
      pack(plane,dec.glow,lamp,s*11.55,28.07,-48,4.5,4.5,1)
    }
    // Bridge wings, warm chart room windows, radar, vents and twin funnels.
    box(white,0,16.39,-48,16.8,13.86,8.48);
    box(ink,0,10.35,-48,17.49,1.09,8.92);
    for(let j=0;j<4;j++){
      const y=13.31+j*2.94;
      box(white,0,y-1.14,-48,18.1,.26,9.5);
      for(const s of [-1,1]){
        for(let u=-5;u<=5;u++)box((u+j)%4?ink:light,u*1.35,y,-48+s*4.261,.68,.853,.094,(u+j)%4?steel:flat);
        for(let u=-2;u<=2;u++)box(ink,s*8.43,y,-48+u*1.36,.052,.817,.67)
      }
    }
    box(white,0,25.15,-48,22.86,3.51,9.36);box(ink,0,25.59,-48,23.14,1.84,9.75);
    for(const s of [-1,1]){
      for(let j=-8;j<=8;j++)box(j%5?0x8cc5d1:light,j*1.293,25.71,-48+s*4.91,1.116,1.25,.086,flat);
      for(let j=-3;j<=3;j++)box(light,s*11.62,25.66,-48+j*1.33,.048,1.12,1.18,flat);
      for(const z of [-60,-56]){
        box(teal,s*6.71,16.8,z,3.8,14.26,3.74);
        box(honey,s*6.71,21.1,z,3.85,1.12,3.79);box(ink,s*6.71,24.04,z,3.98,1.16,3.96);
        pack(cyl,steel,ink,s*6.71,25.01,z,2.64,1.21,2.64)
      }
      pack(plane,logo,white,s*6.71,17.6,-61.92,3.24,3.24,1,0,pi);
      beam(white,[s*3.22,27.4,-48],[0,32.37,-48],.246);
      box(ink,4*s,29,-48,.12,5.7,.12);
      box(white,4*s,30.9,-48,2.3,.37,.24)
    }
    box(white,0,27.05,-48,23.78,.51,10.2);box(teal,0,27.38,-48,23.8,.19,10.25);
    // Bridge rail, twin capstans and mooring lines across the forecastle.
    for(const s of [-1,1]){
      for(let i=0;i<7;i++){
        const z=47+i*3.4,x=s*(i<3?11.2-i*.87:8.9-(i-2)*2.14),y=10.43+i*.49;
        pack(cyl,steel,white,x,y+.48,z,.11,1.24,.11);
        if(i>0){
          const prev=i<=3?11.2-(i-1)*.87:8.9-(i-3)*2.14;
          beam(white,[s*prev,y+.53,z-3.4],[x,y+1.02,z],.084)
        }
      }
      pack(cyl,steel,teal,s*3.6,11.94,55.4,2.47,1.38,2.47);
      pack(cyl,steel,ink,s*3.6,12.69,55.4,2.81,.33,2.81);
      pack(cyl,steel,honey,s*3.6,12.94,55.4,1.44,.24,1.44);
      beam(ink,[s*3.78,12.3,56],[s*2.55,12.86,63],.29)
    }
    const radar=group(ship,0,33,-48),eye=new T.Vector3(),aim=new T.Vector3();
    box(white,0,31.8,-48,.45,9.3,.45);
    box(white,0,35.1,-48,5.48,.134,.156);
    box(0xff5443,0,36.61,-48,.35,.52,.35,flat);
    box(white,0,15.32,59,.31,8.35,.34);box(white,0,18.81,59,4.96,.22,.26);
    box(light,0,19.71,59,.49,.58,.47,flat);
    for(let row=0;row<12;row++){
      const z=-34+row*6.72;
      for(let lane=-4;lane<=4;lane++){
        const count=Math.abs(lane)===4?3:3+((row*5+lane+6)%4?1:0)+(row<9&&row>2&&Math.abs(lane)<3?1:0);
        for(let level=0;level<count;level++){
          drawCrate(lane*2.538,9.55+2.12*(level+1),z,2.46,2.075,6.48,(lane+row*5+level*3+12)%6,
            Math.abs(lane)===4&&(row+level)%3===1);
        }
      }
      if(row%3===2)box(ink,0,12.07,z+3.33,22.7,5.17,.139)
    }
    flush(ship);box(white,0,0,0,8.19,.42,.49);box(ink,0,.21,0,6.3,.14,.52);flush(radar);
    const tops=[];
    for(let i=0;i<24;i++){
      const slot=ShiftSim.deckSlot(i),obj=group(ship,slot.x,slot.y,slot.z);
      drawCrate(0,1.055,0,2.46,2.075,6.48,slot.shade,i%3===0);flush(obj);tops.push(obj)
    }

    // Rain streaks stay near the camera, the bow plume stays in world space.
    const dropGeo=new T.BufferGeometry(),lines=[];
    for(let i=0;i<1950;i++){
      const x=(random()-.5)*196,y=(random()-.5)*124,z=(random()-.5)*196;
      lines.push(x,y,z,x+.32,y-1.15,z+.084)
    }
    dropGeo.setAttribute('position',new T.Float32BufferAttribute(lines,3));
    const rain=new T.LineSegments(dropGeo,new T.LineBasicMaterial({color:0xc2eeff,transparent:true,opacity:.26,depthWrite:false}));
    sc.add(rain);
    const foam=many(sc,new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xeaffff,opacity:.84,transparent:true,depthWrite:false}),850);
    const particles=Array.from({length:850},(_,i)=>({a:random(),k:random(),s:i%2?1:-1,l:random(),j:random()}));
    function frame(d,p,camera,model,dt,low,calm){
      const c=d.storm,v=d.sea,t=clock.value=c.time,sn=sin(d.angle),cs=cos(d.angle),intensity=v.speed/47;
      const light=calm?0:Math.max(0,1-(t%14.3)*3.1)*.82;
      key.intensity=2.16+light*3;flash.value=light;
      sea.geometry=low?small:full;
      sea.position.set(2*Math.floor(p.x*.5),0,2*Math.floor(p.z*.5));
      world.axis.value.set(p.x,p.z,sn,cs);
      world.force.value=intensity;
      ship.position.set(p.x,p.y,p.z);ship.rotation.set(v.pitch,d.angle,v.roll,'YXZ');
      radar.rotation.y=t*2.91;
      for(let i=0;i<tops.length;i++){
        const obj=tops[i],lost=c.removed.has(i);
        if(!lost&&obj.parent!==ship){
          const q=ShiftSim.deckSlot(i);
          ship.add(obj);obj.position.set(q.x,q.y,q.z);obj.rotation.set(0,0,0)
        }
        obj.visible=!lost
      }
      for(const b of c.lost){
        const obj=tops[b.id];if(obj.parent!==sc)sc.add(obj);
        obj.visible=b.age<7;obj.position.set(b.x,b.y,b.z);
        obj.rotation.set(b.wet?.05*sin(t+b.id):b.age*.65,b.angle+b.age*.47,b.wet?.24*sin(t*2):-b.side*b.age*1.85,'YXZ')
      }
      const portrait=camera.aspect<.84;
      // The nearest lens rides on the bridge. Use local coordinates so the
      // view stays attached to the deck during pitch, roll and heading changes.
      if(d.zoom<.8){
        const turn=clamp(v.look,-1.42,1.42);
        camera.fov=portrait?86:72;
        eye.set(0,26.25,-42.71).applyQuaternion(ship.quaternion).add(ship.position);
        aim.set(-sin(turn),-.164,cos(turn)).applyQuaternion(ship.quaternion).add(eye);
        camera.position.copy(eye);
        if(!calm)camera.up.set(0,1,0).applyQuaternion(ship.quaternion);
        camera.lookAt(aim);camera.up.set(0,1,0);
      }else{
        const yaw=d.turn+(portrait?.18:.64),r=(portrait?178:149)*d.zoom;
        const heave=calm?0:p.y*.42+1.2*c.impact;
        camera.fov=(portrait?64:49)+(calm?0:intensity*4.7);
        camera.position.set(p.x+r*sin(yaw),heave+15+r*(portrait?.485:.312),p.z+r*cos(yaw));
        camera.lookAt(p.x+sn*5,heave+12.3,p.z+cs*5);
      }
      camera.updateProjectionMatrix();
      rain.visible=!calm;rain.position.copy(camera.position);
      rain.position.y-=t*37%29;rain.position.x+=t*10%13;
      dropGeo.setDrawRange(0,low?1540:3900);
      const pow=clamp(.25+intensity*.55+c.impact*.7,0,1);
      foam.count=Math.floor((low?395:850)*pow);
      for(let i=0;i<foam.count;i++){
        const q=particles[i],f=(q.a+t*(.73+.36*q.j))%1,front=i%5!==0;
        const along=front?57-q.k*24-f*(8+19*intensity):-64-f*(8+27*intensity);
        const across=q.s*((front?11-.24*(along-34):10)+f*(4+q.l*14));
        const x=p.x+sn*along+cs*across,z=p.z+cs*along-sn*across;
        const crest=ShiftSim.stormWater(x,z,t);
        const y=crest+4*f*(1-f)*(.4+q.l*(front?5+12*pow:3.2));
        const scale=(.072+.31*q.j)*(1-f)*(.6+pow);
        instance(foam,i,x,y,z,scale,scale*2,scale*1.44,f*1.6,d.angle,.23)
      }
      foam.instanceMatrix.needsUpdate=true;
    }
    return {sc,frame}
  }
  let reef,storm;
  return function(d,p,camera,model,dt,low,calm){
    const level=d.mode==='swim'?(reef||(reef=makeReef())):(storm||(storm=makeStorm()));
    camera.clearViewOffset();camera.far=d.mode==='swim'?160:1250;
    level.frame(d,p,camera,model,dt,low,calm);return level.sc
  }
};
})(window);
