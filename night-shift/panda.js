/* Articulated Shanghai O&M 3D plush panda mascot (Lite GLB + 17-bone PandaRig).
   Loads offline from window.OM_PANDA_GLB (file:// & HTTP safe) and drives all
   parkour, port, vehicle, Sky Hook rope, turntable, and Pearl Reef dive poses. */
(function(root){
'use strict';
const {sin,cos,abs,min,max,exp,PI:pi}=Math;
const smooth=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)};

const MODEL_SCALE=2.10;

// Lightweight procedural studio/harbor environment map for glossy eye catchlights
// and soft twilight plush fill without modifying the shared scene environment.
function makeStudioEnv(T){
  const c=document.createElement('canvas');
  c.width=256;c.height=128;
  const g=c.getContext('2d');
  const sky=g.createLinearGradient(0,0,0,128);
  sky.addColorStop(0,'#27425d');
  sky.addColorStop(0.36,'#536e86');
  sky.addColorStop(0.50,'#c99c74');
  sky.addColorStop(0.56,'#6a6772');
  sky.addColorStop(1,'#24323f');
  g.fillStyle=sky;
  g.fillRect(0,0,256,128);
  const softbox=(x,y,rx,ry,col,a)=>{
    g.save();
    g.translate(x,y);
    g.scale(1,ry/rx);
    const gr=g.createRadialGradient(0,0,0,0,0,rx);
    gr.addColorStop(0,`rgba(${col},${a})`);
    gr.addColorStop(0.55,`rgba(${col},${a*0.65})`);
    gr.addColorStop(1,`rgba(${col},0)`);
    g.fillStyle=gr;
    g.beginPath();g.arc(0,0,rx,0,pi*2);g.fill();
    g.restore();
  };
  // Bright overhead-front catchlights so the glossy black eyes sparkle crisply
  softbox(96,34,26,18,'255,250,240',1.0);
  softbox(172,38,20,14,'225,244,255',0.88);
  softbox(128,16,44,14,'255,255,255',0.55);
  softbox(28,56,28,16,'255,196,136',0.65);
  softbox(228,54,24,14,'158,220,255',0.55);
  const tex=new T.CanvasTexture(c);
  tex.mapping=T.EquirectangularReflectionMapping;
  tex.colorSpace=T.SRGBColorSpace;
  tex.needsUpdate=true;
  return tex;
}

// Dedicated deep-obsidian reflection map for Mat_EyeBlack: pitch-black dome with
// crisp, small studio catchlights so the plush eyes stay jet-black and sparkly.
function makeEyeEnv(T){
  const c=document.createElement('canvas');
  c.width=256;c.height=128;
  const g=c.getContext('2d');
  g.fillStyle='#020305';
  g.fillRect(0,0,256,128);
  const dot=(x,y,r,a)=>{
    const gr=g.createRadialGradient(x,y,0,x,y,r);
    gr.addColorStop(0,`rgba(255,255,255,${a})`);
    gr.addColorStop(0.55,`rgba(255,253,248,${a*0.85})`);
    gr.addColorStop(1,'rgba(255,255,255,0)');
    g.fillStyle=gr;
    g.beginPath();g.arc(x,y,r,0,pi*2);g.fill();
  };
  // Primary upper-front key catchlights (visible from front & 3/4 angles)
  dot(112,34,11,1.0);
  dot(148,36,8,0.85);
  // Subtle lower rim glint
  dot(94,78,5,0.35);
  dot(164,76,4,0.30);
  const tex=new T.CanvasTexture(c);
  tex.mapping=T.EquirectangularReflectionMapping;
  tex.colorSpace=T.SRGBColorSpace;
  tex.needsUpdate=true;
  return tex;
}

function decodeBase64ToArrayBuffer(b64){
  const bin=atob(b64);
  const len=bin.length;
  const bytes=new Uint8Array(len);
  for(let i=0;i<len;i++)bytes[i]=bin.charCodeAt(i);
  return bytes.buffer;
}

root.makePanda=function(T,brand){
  const body=new T.Group(),anim=new T.Group();
  body.add(anim);

  // Sky Hook rope anchor compatibility: port.js reads
  // model.arms[0].localToWorld(new T.Vector3(0, -0.46, 0.02))
  const armAnchorR=new T.Object3D();
  const armAnchorL=new T.Object3D();
  armAnchorR.position.set(-0.38,1.02,0.02);
  armAnchorL.position.set(0.38,1.02,0.02);
  anim.add(armAnchorR,armAnchorL);
  const arms=[armAnchorR,armAnchorL];

  // State shared with async GLB parse completion
  const bones={};
  const boneMeta={};
  let glbRoot=null,pawTipR=null,pawTipL=null;
  let kit=null,visor=null,flippers=[],eyelids=[];
  let ready=false;
  let lastPoseArgs=null;

  // Scratch math objects (zero per-frame GC allocations)
  const _eul=new T.Euler(0,0,0,'XYZ');
  const _qDelta=new T.Quaternion();
  const _qTmp=new T.Quaternion();
  const _vTmp=new T.Vector3();
  const _vPaw=new T.Vector3();

  function cacheBoneRest(bone,parentWorldQuat){
    const restQuat=bone.quaternion.clone();
    const restPos=bone.position.clone();
    const restWorldQuat=parentWorldQuat.clone().multiply(restQuat);
    const restWorldQuatInv=restWorldQuat.clone().invert();
    const parentRestWorldQuatInv=parentWorldQuat.clone().invert();
    bones[bone.name]=bone;
    boneMeta[bone.name]={
      restQuat,
      restPos,
      restWorldQuat,
      restWorldQuatInv,
      parentRestWorldQuatInv
    };
    for(const child of bone.children){
      if(child.isBone)cacheBoneRest(child,restWorldQuat);
    }
  }

  // Apply intuitive character-space rotation (Y-up: +X Left, +Y Up, +Z Forward)
  // conjugated cleanly into the bone's rest-pose local space so bone rolls never twist.
  function poseBone(name,rx,ry,rz,order='XYZ',dx=0,dy=0,dz=0){
    const b=bones[name],m=boneMeta[name];
    if(!b||!m)return;
    _eul.set(rx,ry,rz,order);
    _qDelta.setFromEuler(_eul);
    // Q_local = Q_rest * (Q_rest_world^-1 * Q_delta * Q_rest_world)
    _qTmp.copy(m.restWorldQuatInv).multiply(_qDelta).multiply(m.restWorldQuat);
    b.quaternion.copy(m.restQuat).multiply(_qTmp);
    if(dx||dy||dz){
      _vTmp.set(dx,dy,dz).applyQuaternion(m.parentRestWorldQuatInv);
      b.position.copy(m.restPos).add(_vTmp);
    }else{
      b.position.copy(m.restPos);
    }
  }

  // Create a character-aligned attachment frame (+X Left, +Y Up, +Z Forward) rigidly
  // parented to a bone's head so diving accessories & eyelids follow skinning seamlessly.
  function makeBoneFrame(boneName){
    const b=bones[boneName],m=boneMeta[boneName];
    const g=new T.Group();
    if(b&&m){
      g.quaternion.copy(m.restWorldQuatInv);
      b.add(g);
    }
    return g;
  }

  function buildAccessories(){
    const sphere=new T.SphereGeometry(1,16,12);
    const oval=(parent,mat,x,y,z,rx,ry,rz)=>{
      const m=new T.Mesh(sphere,mat);
      m.position.set(x,y,z);
      m.scale.set(rx,ry,rz);
      parent.add(m);
      return m;
    };
    const addMesh=(parent,geo,mat,x=0,y=0,z=0)=>{
      const m=new T.Mesh(geo,mat);
      m.position.set(x,y,z);
      parent.add(m);
      return m;
    };

    // Soft charcoal plush upper-eyelid caps for the natural 5.4s blink cycle
    const headFrame=makeBoneFrame('Head');
    const lidMat=new T.MeshStandardMaterial({
      color:0x141517,
      roughness:0.94,
      metalness:0.0
    });
    const lidGeo=new T.SphereGeometry(0.0415,16,10,0,pi*2,0,pi*0.58);
    eyelids=[];
    for(const s of [-1,1]){
      // Eye center in glTF: (±0.105, 0.723, +0.191), Head bone head: (0, 0.575, +0.004)
      const pivot=new T.Group();
      pivot.position.set(s*0.105,0.148,0.187);
      pivot.rotation.y=s*0.20;
      const cap=new T.Mesh(lidGeo,lidMat);
      cap.scale.set(1.04,1.04,0.98);
      pivot.add(cap);
      pivot.visible=false;
      headFrame.add(pivot);
      eyelids.push(pivot);
    }

    // Pearl Reef diving gear — mounted on Head, Chest, Foot_R, Foot_L bone frames
    const rubber=new T.MeshPhongMaterial({color:0x053745,shininess:24});
    const trim=new T.MeshPhongMaterial({color:0xffb625,shininess:36});
    const vinyl=new T.MeshPhongMaterial({color:0x099cb8,shininess:52});
    const lens=new T.MeshPhongMaterial({color:0x89ebff,transparent:true,opacity:0.22,depthWrite:false,shininess:86});

    visor=new T.Group();
    headFrame.add(visor);
    for(const s of [-1,1]){
      const glass=new T.Group();
      glass.position.set(s*0.106,0.148,0.232);
      glass.rotation.y=s*0.27;
      const rim=addMesh(glass,new T.TorusGeometry(0.072,0.013,8,28),trim);
      rim.scale.x=1.14;
      oval(glass,lens,0,0,0.004,0.080,0.068,0.016);
      visor.add(glass);
      // Side strap clips hugging the plush cheeks
      oval(visor,vinyl,s*0.280,0.150,0.036,0.030,0.022,0.105);
    }
    // Goggle nose bridge & head strap wrapping around Head (maxX=0.280, minZ=-0.217)
    oval(visor,vinyl,0,0.140,0.252,0.036,0.015,0.014);
    const strap=addMesh(visor,new T.TorusGeometry(0.286,0.015,8,48),vinyl,0,0.152,0.016);
    strap.rotation.x=pi/2;
    strap.scale.y=0.84;

    // Twin scuba oxygen tanks on the back of Chest (PoloShirt minZ=-0.198, Chest head=(0,0.425,-0.006))
    const chestFrame=makeBoneFrame('Chest');
    kit=new T.Group();
    chestFrame.add(kit);
    for(const s of [-1,1]){
      const tank=new T.Group();
      tank.position.set(s*0.060,-0.042,-0.234);
      oval(tank,vinyl,0,0,0,0.056,0.156,0.058);
      addMesh(tank,new T.CylinderGeometry(0.057,0.057,0.145,14),trim);
      addMesh(tank,new T.CylinderGeometry(0.060,0.060,0.028,14),rubber);
      addMesh(tank,new T.CylinderGeometry(0.022,0.022,0.042,10),rubber,0,0.158,0);
      kit.add(tank);
    }
    // Harness bar connecting tanks to back
    oval(kit,rubber,0,-0.042,-0.198,0.115,0.036,0.028);

    // Diving flippers on Foot_R (index 0) and Foot_L (index 1)
    // Foot bone head=(±0.100, 0.106, -0.006), sole y=0.000 -> dy=-0.106, toe maxZ=+0.146 -> dz=+0.152
    flippers=[];
    for(const bName of ['Foot_R','Foot_L']){
      const fFrame=makeBoneFrame(bName);
      const shoe=new T.Group();
      shoe.position.set(0,-0.062,0.038);
      // Boot pocket
      oval(shoe,rubber,0,-0.004,0.005,0.095,0.064,0.112);
      // Wide cyan fin blade extending forward from toe
      const blade=new T.Group();
      blade.position.set(0,-0.028,0.148);
      blade.rotation.x=0.14;
      oval(blade,vinyl,0,0,0.042,0.088,0.018,0.145);
      oval(blade,trim,0,0,0.172,0.074,0.016,0.028);
      for(const k of [-1,1])oval(blade,trim,k*0.056,0.006,0.064,0.009,0.011,0.102);
      shoe.add(blade);
      fFrame.add(shoe);
      flippers.push(shoe);
    }

    kit.visible=visor.visible=false;
    for(const fin of flippers)fin.visible=false;
  }

  function onModelLoaded(gltf){
    glbRoot=gltf.scene;
    glbRoot.scale.setScalar(MODEL_SCALE);
    anim.add(glbRoot);

    const studioEnv=makeStudioEnv(T);
    const eyeEnv=makeEyeEnv(T);

    // Traverse meshes & materials: disable frustum culling on skinned meshes,
    // calibrate studio envMap & texture filtering for crisp eye catchlights and plush look.
    let skeletonRootBone=null;
    glbRoot.traverse(o=>{
      if(o.isBone&&!o.parent.isBone){
        skeletonRootBone=o;
      }
      if(o.isMesh){
        o.frustumCulled=false;
        const mats=Array.isArray(o.material)?o.material:[o.material];
        for(const mat of mats){
          if(!mat)continue;
          const n=mat.name||'';
          for(const k of ['map','normalMap','roughnessMap','sheenColorMap']){
            if(mat[k])mat[k].anisotropy=4;
          }
          if(mat.isMeshStandardMaterial||mat.isMeshPhysicalMaterial){
            mat.envMap=n==='Mat_EyeBlack'?eyeEnv:studioEnv;
            if(n==='Mat_EyeBlack'){
              mat.color.setRGB(0.004,0.004,0.005);
              mat.envMapIntensity=1.45;
              mat.roughness=0.04;
              if('clearcoat' in mat){mat.clearcoat=1.0;mat.clearcoatRoughness=0.02}
            }else if(n==='Mat_EyeRim'||n==='Mat_ButtonWhite'){
              mat.envMapIntensity=0.85;
            }else if(n==='Mat_ChestBadge'){
              mat.envMapIntensity=0.30;
              mat.roughness=0.82;
            }else if(n==='Mat_BlueCollar'){
              // Keep the deep ocean-teal collar rich and vivid under port sunset/night lighting
              mat.envMapIntensity=0.28;
              if('sheen' in mat)mat.sheen=0.35;
            }else if(n==='Mat_YellowPolo'){
              mat.envMapIntensity=0.30;
              if('sheen' in mat)mat.sheen=0.32;
            }else if(n==='Mat_BlackFur'||n==='Mat_NoseMouth'){
              mat.envMapIntensity=0.32;
              if('sheen' in mat)mat.sheen=0.45;
            }else{
              // Mat_WhiteFur, Mat_HeadFur, Mat_PawPad
              mat.envMapIntensity=0.26;
              if('sheen' in mat)mat.sheen=0.48;
            }
            mat.needsUpdate=true;
          }
        }
      }
    });

    glbRoot.updateMatrixWorld(true);
    if(skeletonRootBone){
      // Compute rest quaternions relative to glbRoot
      const rootParentQuat=new T.Quaternion();
      if(skeletonRootBone.parent&&skeletonRootBone.parent!==glbRoot){
        // Accumulate non-bone ancestor rotations up to glbRoot
        const chain=[];
        let cur=skeletonRootBone.parent;
        while(cur&&cur!==glbRoot){chain.push(cur);cur=cur.parent}
        for(let i=chain.length-1;i>=0;i--)rootParentQuat.multiply(chain[i].quaternion);
      }
      cacheBoneRest(skeletonRootBone,rootParentQuat);
    }

    // Exact paw tip markers on Hand_R and Hand_L (bone local +Y runs head -> tail, length ~0.116)
    if(bones.Hand_R){
      pawTipR=new T.Object3D();
      pawTipR.position.set(0,0.112,0);
      bones.Hand_R.add(pawTipR);
    }
    if(bones.Hand_L){
      pawTipL=new T.Object3D();
      pawTipL.position.set(0,0.112,0);
      bones.Hand_L.add(pawTipL);
    }

    buildAccessories();
    ready=true;

    // Immediately re-apply last pose and mark frame dirty so paused/home views update at once
    if(lastPoseArgs)applyPose(...lastPoseArgs);
    const appEl=document.getElementById('app');
    if(appEl)appEl.dataset.dirty='1';
  }

  // Kick off offline GLB parse immediately from window.OM_PANDA_GLB (or fallback HTTP load)
  if(T.GLTFLoader){
    const loader=new T.GLTFLoader();
    if(root.OM_PANDA_GLB){
      try{
        const buf=decodeBase64ToArrayBuffer(root.OM_PANDA_GLB);
        loader.parse(buf,'',onModelLoaded,err=>console.error('Panda GLB parse error:',err));
      }catch(err){
        console.error('Panda GLB decode error:',err);
      }
    }else{
      loader.load('assets/panda-lite.glb',onModelLoaded,undefined,err=>console.error('Panda GLB load error:',err));
    }
  }else{
    console.error('THREE.GLTFLoader is not loaded.');
  }

  // Rest-pose arm abduction offset in our GLB: UpperArm_L/R rest at ~43 deg (~0.745 rad) from vertical
  const ARM_REST_ABDUCT=0.745;

  let phase=0,turn=0,landing=0,speed=0,delight=0,wait=0,welcome=0;

  function applyPose(p,t,dt,display,seat='',close=true,atStart=false,observer=null){
    const ride=!!seat,v=ride?0:Math.hypot(p.vx,p.vz),air=p.ground<0&&!ride&&!display;
    phase+=dt*v*2.14;
    speed+=(min(1,v/6)-speed)*(1-exp(-dt*20));
    landing=max(0,landing-dt*4.9);
    delight=max(0,delight-dt*2.25);
    wait=atStart?wait+dt:0;
    const hello=smooth((wait-3)*1.75)*smooth((5.8-wait)*1.75);
    welcome+=((atStart?hello:0)-welcome)*(1-exp(-dt*24));
    const target=display?0.036+(p.previewYaw||0):p.facing-welcome*2.68;
    turn+=Math.atan2(sin(target-turn),cos(target-turn))*(dt>0.18||ride?1:1-exp(-dt*24));
    body.rotation.y=turn;

    const wave=sin(phase),crunch=sin(landing*pi),stride=display||ride?0:speed,idle=sin(t*2.63);
    const jump=air?max(-1,min(1,p.vy/9)):0,happy=sin(delight*pi);
    const lift=air?0:stride*wave*wave;
    const swimming=seat==='swim';

    // Root body lean, hop, squash-and-stretch
    const roll=swimming?0.083*sin(t*4.65):display?-0.103+0.011*idle:0.052*stride*wave+0.028*welcome;
    const seatDrop=seat==='fork'?-0.22:seat==='boat'?-0.10:0;
    const seatZ=seat==='fork'?0.08:0;
    const seatScale=seat==='fork'?0.94:1;
    anim.position.set(
      display?0.52*sin(roll):0,
      display?0.022:seatDrop+0.005*idle+0.058*lift-0.018*crunch,
      seatZ
    );
    anim.scale.set(
      seatScale*(1+0.047*crunch),
      seatScale*(1+0.005*idle-0.087*crunch+0.018*happy),
      seatScale*(1+0.040*crunch)
    );
    anim.rotation.x=swimming?0:air?(p.swing?-0.19:0.08-0.08*jump):0.115*stride+0.048*crunch;
    anim.rotation.z=roll;

    if(!ready)return;

    // Spine & chest subtle breathing and counter-twist
    const hipsY=display?0.004*idle:0.006*idle+0.014*lift-0.010*crunch;
    poseBone('Hips',
      display?0.04:0.03*stride+0.04*crunch,
      display?-0.05:0.10*stride*wave,
      display?0.03:0.04*stride*wave,
      'XYZ',0,hipsY,0
    );
    poseBone('Spine',
      display?0.03+0.015*idle:0.04*stride+0.03*crunch-0.04*happy,
      display?0.04:-0.08*stride*wave,
      display?0.02:0
    );
    poseBone('Chest',
      display?0.02:0.02*stride-0.03*jump,
      display?0.03:-0.10*stride*wave,
      0
    );

    // Head tracking, expressions & swimming look-ahead
    let headRx=display?0.010*idle:-0.05*stride-0.02*idle+0.078*crunch-0.065*happy-0.076*jump-0.255*welcome;
    let headRy=display?0.045+0.028*cos(t*1.2):0.054*wave*stride+0.049*cos(t*1.6)-0.425*welcome;
    let headRz=display?0.058+0.012*idle:0.031*wave*stride-0.076*welcome+0.049*happy;
    if(observer&&!ride&&!air){
      const offset=observer.turn-turn;
      const attention=(1-speed)*smooth(0.55+0.62*cos(offset));
      headRy+=0.43*sin(offset)*attention;
      headRx-=(observer.zoom<0.8?0.07:0.23)*cos(offset)*attention;
    }
    if(swimming){
      const stroke=t*4.65;
      headRx=-0.68+0.08*sin(stroke);
      headRy=0.05*cos(stroke*0.5);
      headRz=0.04*sin(stroke);
    }
    poseBone('Neck',headRx*0.28,headRy*0.28,headRz*0.25);
    poseBone('Head',headRx*0.72,headRy*0.72,headRz*0.75);

    // Tail bounce & wag
    poseBone('Tail',
      -0.14*lift+0.08*idle-0.10*crunch,
      0.26*stride*sin(phase-0.61)+0.16*sin(t*3.1),
      0
    );

    // Natural 5.4s blink cycle via dark charcoal upper eyelids
    const blink=smooth((abs((t+0.76)%5.4-2.7)-0.009)/0.083);
    const closed=1-blink;
    for(let i=0;i<eyelids.length;i++){
      const lid=eyelids[i];
      lid.visible=closed>0.03;
      if(lid.visible){
        // Rotate lid forward-down from tucked above eye (-1.35) to covering eye (+0.75)
        lid.rotation.x=-1.35+2.10*closed;
      }
    }

    // Limbs: i=0 -> Right (s=-1, -X), i=1 -> Left (s=+1, +X)
    const stroke=t*4.65;
    const swimIntensity=swimming?min(1,Math.hypot(p.vx,p.vy,p.vz)/6):0;

    for(let i=0;i<2;i++){
      const s=i*2-1;
      const side=i===0?'R':'L';
      const step=s*wave*stride;
      const lag=s*sin(phase-0.64)*stride;
      const twitch=sin(2*pi*delight)*happy*(i?0.8:1);

      // Ears wiggle dynamically on running, jumping, landing, and cheering
      poseBone('Ear_'+side,
        0.07*lag-0.16*jump,
        0,
        s*(0.06+0.05*idle-0.16*crunch+0.14*twitch)
      );

      // Legs & feet (anatomic plush bounds: Thigh_R/L, Foot_R/L)
      let legRx,legRz,footRx;
      if(swimming){
        const beat=stroke+i*pi;
        legRx=0.18+sin(beat*1.5+i*pi*0.5)*(0.22+swimIntensity*0.44);
        legRz=s*0.06;
        footRx=0.28+0.28*cos(beat*1.5+i*pi*0.5);
      }else if(display){
        // Iconic cover pose: Right leg (i=0) lifted forward flashing light-gray paw pads!
        legRx=i?0.09:-0.82+0.032*idle;
        legRz=s*0.09;
        footRx=i?-0.08:-0.48;
      }else if(ride){
        // Seated in forklift cabin or boat cockpit
        legRx=-1.05;
        legRz=s*0.14;
        footRx=-0.16;
      }else if(air){
        legRx=p.swing?(0.56+s*0.32):(s*(0.76+0.12*jump)-0.08);
        legRz=s*0.06;
        footRx=-0.20;
      }else{
        legRx=step*0.92;
        legRz=s*(0.03+0.06*crunch);
        footRx=-0.30*max(0,-step)+0.22*max(0,step);
      }
      poseBone('Thigh_'+side,legRx,0,legRz);
      poseBone('Foot_'+side,footRx,0,0);

      // Arms & hands (adjusting by ARM_REST_ABDUCT since our GLB arms rest at ~43 deg outward)
      let armAbsZ,armRx,handZ=0,handX=0;
      if(swimming){
        const beat=stroke+i*pi,reach=0.41+0.54*swimIntensity;
        armAbsZ=1.39+reach*0.72*cos(beat);
        armRx=-0.52+0.84*reach*sin(beat);
        handX=-0.18+0.20*sin(beat);
      }else if(display){
        armAbsZ=1.34+0.042*sin(2.5*t+s);
        armRx=-0.12+0.055*s;
        handZ=s*0.10;
      }else if(ride){
        armAbsZ=0.22;
        armRx=-1.12;
        handX=-0.12;
      }else if(air){
        if(p.swing){
          armAbsZ=0.18;
          armRx=-2.58+p.swing.a;
          handX=-0.15;
        }else{
          armAbsZ=1.32-0.22*jump;
          armRx=s*0.32;
        }
      }else{
        armAbsZ=0.62+0.055*idle+0.13*crunch+0.14*happy;
        armRx=-step*0.96-0.12;
        handX=-step*0.20;
        if(i===1&&welcome>0){
          armAbsZ+=(1.92+0.24*cos(6.4*t)-armAbsZ)*welcome;
          armRx+=(-0.54-armRx)*welcome;
          handZ+=s*(0.16+0.22*sin(6.4*t))*welcome;
        }
      }
      const armRz=s*(armAbsZ-ARM_REST_ABDUCT);
      poseBone('UpperArm_'+side,armRx,0,armRz,'ZXY');
      poseBone('Hand_'+side,handX,0,handZ,'ZXY');
    }

    // Show/hide Pearl Reef diving accessories
    if(kit&&visor){
      kit.visible=visor.visible=swimming;
      for(const fin of flippers)fin.visible=swimming;
    }

    // Keep model.arms[0] synced to the exact gripping paw tip of Hand_R so port.js's
    // Sky Hook rope calculation `arms[0].localToWorld(new Vector3(0, -0.46, 0.02))`
    // lands squarely inside the panda's paw regardless of bone roll or pose.
    if(pawTipR){
      body.updateMatrixWorld(true);
      pawTipR.getWorldPosition(_vPaw);
      anim.worldToLocal(_vPaw);
      armAnchorR.position.set(_vPaw.x,_vPaw.y+0.46,_vPaw.z-0.02);
    }
    if(pawTipL){
      pawTipL.getWorldPosition(_vPaw);
      anim.worldToLocal(_vPaw);
      armAnchorL.position.set(_vPaw.x,_vPaw.y+0.46,_vPaw.z-0.02);
    }
  }

  return {
    body,
    arms,
    land(){landing=1},
    cheer(){delight=1},
    reset(){
      landing=delight=wait=welcome=speed=phase=0;
    },
    pose(p,t,dt,display,seat='',close=true,atStart=false,observer=null){
      lastPoseArgs=[p,t,dt,display,seat,close,atStart,observer];
      applyPose(p,t,dt,display,seat,close,atStart,observer);
    }
  };
};
})(window);
