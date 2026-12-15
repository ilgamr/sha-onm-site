/* Night Shift — fixed-step simulation. Units are metres, seconds. */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const move=(a,b,d)=>a+clamp(b-a,-d,d);
const step=1/120;
function build(stage){
  const pads=[],nuts=[],hooks=[];
  function pad(x,forward,y,w,d,tag='',drift=0){
    const i=pads.length;
    pads.push({i,x,z:-forward,y,w,d,x0:x,z0:-forward,tag,drift,checkpoint:tag==='gate'||i===0});
    if(i&&tag!=='finish'&&tag!=='gate')nuts.push({pad:i,dx:0,dz:0,taken:false});
  }
  if(!stage){
    pad(0,0,0,5.6,11);
    pad(0,11,0,5,7);
    pad(1,20.5,.45,5.2,7);
    pad(3.5,30,.9,5.3,7.5,'gate');
    pad(1.4,40,1,4.6,6.5,'lift',1.2);
    pad(-2,49,1.6,4.6,6);
    pad(-3,58.5,1.4,5.2,7,'gate');
    pad(.2,68,2.05,4.7,6.5);
    pad(3.4,77.5,2.15,4.6,6,'lift',1.45);
    pad(.6,87,2.85,5.3,7);
    pad(0,98,3.1,6,9,'finish');
  }else if(stage===1){
    pad(0,0,0,6.5,7);
    pad(5.9,5.6,.5,5,5.1);
    pad(12,10.7,1,5.6,5,'lift',1.45);
    pad(7.1,16.5,1.5,5.5,5.6,'gate');
    pad(.4,21.3,2,5.4,4.9);
    pad(-6.4,25.6,2.25,5.2,5.6,'lift',-1.25);
    pad(-9.6,32.8,2.6,5.1,5);
    pad(-3.1,38,3,6.3,5.8,'gate');
    pad(4.9,39.5,3.1,5,5,'lift',-1.6);
    pad(10.5,46,3.6,5,5.6);
    pad(5.1,52,3.9,5.7,5.7);
    pad(0,58.9,4.25,7,6.6,'finish');
    // The two parallel routes share two collectible slots.
    pad(3.6,28.6,1.9,4.6,5.1,'bonus',1);
    pad(1.5,34.1,2.45,3.8,3.2,'bonus');
  }else{
    pad(0,0,0,10,4.4);
    pad(21,0,.15,10,4.4);
    pad(31,0,.8,4.8,4.4,'gate');
    pad(51,0,.6,10,4.4);
    pad(72,0,1.05,10,4.4,'gate');
    pad(83,0,1.55,6,4.4);
    pad(104,0,1.3,10,4.4);
    pad(126,0,1.9,12,4.4,'finish');
    for(const n of [0,2,3,5,6]){
      const a=pads[n],b=pads[n+1],edge=a.x+a.w/2;
      hooks.push({n,x:(edge+b.x-b.w/2)/2,y:a.y+7.4,edge,base:a.y});
    }
    for(const h of hooks)nuts.push({hook:h,taken:false});
  }
  const finish=pads.find(p=>p.tag==='finish');
  for(const a of pads){
    a.next=a.i===12?13:a.i===13?7:Math.min(a.i+1,finish.i);
    a.rank=a.i===12?5:a.i===13?6:a.i;
  }
  const slots=new Set();
  for(const n of nuts){
    n.slot=n.hook?'hook-'+n.hook.n:'pad-'+pads[n.pad].rank;
    slots.add(n.slot);
  }
  return {pads,hooks,nuts,finish,goal:slots.size};
}
function center(n,pads){
  if(n.hook)return [n.hook.x, n.hook.base+1.7,0];
  const a=pads[n.pad];return [a.x+n.dx,a.y+.95,a.z+n.dz];
}
// A shift shares one terminal across falls and stages. Only the race clock is paused.
function terminal(){
  const places={
    crane:{x:-9,z:-12}, berth:{x:8,z:-15}, switch:{x:15,z:0},
    lift:{x:6,z:5},fork:{x:-4,z:1,angle:Math.PI*.75}
  };
  const crates=[[-17,8],[16,11],[19,-8]].map(([x,z])=>({x,z,done:false}));
  const buoys=[[-22,-24],[-10,-36],[4,-28],[16,-39],[25,-25]].map(([x,z])=>({x,z,done:false}));
  // The renderer and the collision solver use the same rack footprints and heights.
  const blocks=[
    [-23.5,-9,3.6,8,5.6],[-15.5,0,4,3.4,2.8],[-15,13.4,10,3,2.8],
    [-6,10,3,6,2.8],[-7,-5,7,3,2.8],[3,-7,5,3.1,2.8],
    [11,13.2,4,3.2,2.8],[22,4,4,10,5.6],[21,-13.2,7,3.1,2.8],
    [12,-6,3,2,1.12],[13,-8.5,3,2,2.12],[15.5,-10.9,3,2,3.12],
    [-14,4,2,2,1],[-14,2,2,2,1.92],[2,11,2.2,2.2,1.15],
    [15,-1.2,1.6,1,1.75],[-14,-15,1.25,1.6,12],[-4,-15,1.25,1.6,12]
  ].map(([x,z,w,d,h])=>({x,z,w,d,h}));
  return {places,crates,buoys,blocks,mode:'walk',time:0,carried:null,lit:true,angle:0,near:'',lift:0,
    forks:0,flash:0,delivered:0,beacons:0,turn:0,zoom:1,horn:0,loadAge:5,picked:-1};
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function groundAt(d,x,z,r){
  let y=0;
  for(const b of d.blocks)if(Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)y=Math.max(y,b.h);
  return y;
}
function nearby(d,p){
  if(d.mode==='fork')return 'exit';
  if(d.mode==='boat')return 'moor';
  if(p.ground<0||d.lift>0)return '';
  return ['fork','berth','switch','lift'].find(k=>distance(p,d.places[k])<(k==='fork'?3.1:2.65))||'';
}
function walk(d,p,x,z,jump,use,emit,back,free){
  const dt=step,r=d.places;
  d.time+=dt;d.loadAge+=dt;d.horn-=dt;d.flash=Math.max(0,d.flash-dt);
  if(d.lift){
    if(free&&d.lift>=1.23&&!d.lowering){
      d.near='down';if(use){d.lowering=true;d.near='';emit('lift')}
      return
    }
    d.lift=clamp(d.lift+(d.lowering?-dt:dt),0,1.23);
    p.y=7*d.lift*d.lift;p.vx=p.vz=0;
    if(d.lift===0)d.lowering=false;
    if(!free&&d.lift>=1.23){d.lift=0;back()}
    return;
  }
  d.near=nearby(d,p);
  if(use&&d.near){
    const k=d.near;
    if(k==='switch'){
      d.lit=!d.lit;emit(d.lit?'lightsOn':'lightsOff');
    }else if(k==='lift'){
      p.x=r.lift.x;p.z=r.lift.z;d.lift=dt;d.near='';emit('lift');return;
    }else{
      p.vx=p.vz=p.vy=0;p.ground=0;
      if(k==='fork'){
        d.mode='fork';p.x=r.fork.x;p.z=r.fork.z;d.angle=r.fork.angle;p.y=.89;
      }else if(k==='berth'){
        d.mode='boat';p.x=r.berth.x;p.z=-21;d.angle=Math.PI;p.y=.24;
      }else{
        d.mode='walk';p.y=0;
        if(k==='moor'){p.x=r.berth.x;p.z=-14}
        else{
          // Step out on a clear side, even when parked against the quay wall.
          for(let i=0;i<12;i++){
            const u=p.x+2.25*Math.cos(i*.524),v=p.z+2.25*Math.sin(i*.524);
            if(Math.abs(u)<25.5&&Math.abs(v)<16.5&&!groundAt(d,u,v,.33)){p.x=u;p.z=v;break}
          }
        }
        d.angle=0;
      }
      emit(k);p.facing=d.angle;d.near=nearby(d,p);return;
    }
  }
  const boat=d.mode==='boat',fork=d.mode==='fork',driving=fork||boat;
  const cs=Math.cos(d.turn),sn=Math.sin(d.turn),dx=x*cs+z*sn,dz=z*cs-x*sn;
  const speed=(boat?12.4:fork?9.4:6.6)/Math.max(1,Math.hypot(dx,dz));
  const accel=boat?17:fork?31:p.ground<0?23:47;
  p.vx=move(p.vx,dx*speed,accel*dt);p.vz=move(p.vz,dz*speed,accel*dt);
  if(dx||dz){
    const delta=Math.atan2(dx,dz)-d.angle;
    d.angle+=Math.atan2(Math.sin(delta),Math.cos(delta))*(driving?dt*10:1);
    p.facing=d.angle;
  }
  if(jump&&driving&&d.horn<0){d.horn=.68;emit(boat?'fogHorn':'beep')}
  if(boat){
    const nx=clamp(p.x+dt*p.vx,-32,32),nz=clamp(p.z+dt*p.vz,-44,-19.55);
    if(p.z<=-25||Math.abs(nx+9)>8.4)p.x=nx;else p.vx=0;
    if(nz<=-25||Math.abs(p.x+9)>8.4)p.z=nz;else p.vz=0;
    p.y=.24+.075*Math.sin(d.time*3.1);
    for(const b of d.buoys)if(!b.done&&distance(b,p)<2.85){
      b.done=true;d.beacons++;d.flash=.65;emit(d.beacons===d.buoys.length?'regatta':'buoy')
    }
  }else{
    const rad=fork?1.35:.35;
    const tx=clamp(p.x+p.vx*dt,-26+rad,26-rad),tz=clamp(p.z+p.vz*dt,-17+rad,17-rad);
    const clear=(u,v)=>groundAt(d,u,v,rad)<(fork?.08:p.y+.055)&&(fork||p.y>2.5||Math.hypot(u-r.fork.x,v-r.fork.z)>1.25);
    if(clear(tx,p.z))p.x=tx;else p.vx=0;
    if(clear(p.x,tz))p.z=tz;else p.vz=0;
    if(fork){
      Object.assign(r.fork,{x:p.x,z:p.z,angle:d.angle});
      d.forks+=Math.hypot(p.vx,p.vz)*dt;
      if(d.carried===null){
        const i=d.crates.findIndex(c=>!c.done&&distance(p,c)<2.5);
        if(i>=0){d.carried=i;emit('pickup')}
      }else if(distance(p,r.crane)<3.25){
        d.picked=d.carried;d.crates[d.carried].done=true;d.carried=null;
        d.delivered++;d.loadAge=0;d.flash=.7;emit(d.delivered===d.crates.length?'manifest':'delivery')
      }
    }else{
      if(jump&&p.ground>=0){p.vy=9.25;p.ground=-1;emit('jump')}
      p.vy-=23*dt;p.y+=p.vy*dt;
      const floor=groundAt(d,p.x,p.z,rad);
      if(p.y<=floor&&p.vy<=0){
        if(p.ground<0&&p.vy< -3)emit('land');
        p.y=floor;p.vy=0;p.ground=0
      }else p.ground=-1;
    }
  }
  d.near=nearby(d,p);
}
function create(stage,emit=()=>{},dock=terminal()){
  const map=build(stage),{pads,hooks,nuts,finish}=map;
  const p={x:0,z:0,y:0,angle:stage===2?Math.PI/2:Math.PI};
  const game={...map,stage,p,dock,port:false,pending:false,free:false,clock:0,time:0,checkpoint:0,progress:0,falls:0,collected:0,
    ended:false,respawn:0,started:false,anchor:null,streak:0};
  function spawn(){
    const a=pads[game.checkpoint];
    Object.assign(p,{x:a.x,y:a.y,z:a.z+(a.i?0:stage===0?2:0),vx:0,vy:0,vz:0,
      ground:a.i,coyote:.11,buffer:0,swing:null,boost:0,facing:stage===2?Math.PI/2:Math.PI});
    game.anchor=null;
  }
  spawn();
  function resume(){
    if(!game.port&&!game.respawn)return;
    dock.lift=0;dock.mode='walk';
    game.port=false;game.respawn=0;game.pending=false;spawn();emit('spawn')
  }
  function enterPort(free=false){
    if(game.ended||game.port)return;
    game.free=free;game.port=true;game.pending=false;game.anchor=null;
    dock.mode='walk';dock.lift=0;dock.lowering=false;dock.angle=0;dock.turn=0;dock.near='';
    const x=distance({x:0,z:6},dock.places.fork)<2.4?-3:0;
    Object.assign(p,{x,z:6,y:free?0:3.85,vx:0,vz:0,vy:free?0:-4,swing:null,
      facing:free?0:Math.PI,ground:free?0:-1,boost:0,buffer:0,coyote:0});
    emit('dock')
  }
  function drop(explore=true){
    if(game.respawn||game.ended||game.port)return;
    game.pending=explore;game.switched=false;
    game.respawn=.54; game.falls++; game.streak=0; p.swing=null;
    game.time+=2;emit('fall');
  }
  function pickHook(){
    if(stage!==2||p.swing||p.boost>0)return null;
    return hooks.find(h=>p.x>=h.edge-3.3 && p.x<h.x-.35 && p.y>h.base-2 && p.y<h.y-1)||null;
  }
  function update({x=0,z=0,jump=false,hook=false,use=false}={}){
    if(game.ended)return;
    const dt=step;
    if(game.respawn>0){
      game.respawn=Math.max(0,game.respawn-dt);
      if(game.respawn<=.27&&!game.switched){
        game.switched=true;
        if(game.pending)enterPort();
        else if(!game.port){spawn();emit('spawn')}
      }
      return;
    }
    if(game.port)return walk(dock,p,x,z,jump,use,emit,resume,game.free);
    if(!game.started){
      if(!x&&!z&&!jump&&!hook)return;
      game.started=true;
    }
    game.clock+=dt;
    for(const a of pads){
      if(!a.drift)continue;
      const dx=a.drift>0?a.drift*Math.sin(game.clock*1.38+a.i):0;
      const dz=a.drift<0?-a.drift*Math.sin(game.clock*1.52+a.i):0;
      if(p.ground===a.i){p.x+=a.x0+dx-a.x;p.z+=a.z0+dz-a.z}
      a.x=a.x0+dx;a.z=a.z0+dz;
    }
    game.time+=dt;
    if(stage===2){x=clamp(x-z,-1,1);z=0}
    if(jump)p.buffer=.14;
    p.buffer-=dt; p.boost-=dt;
    const h=pickHook();
    if(h&&hook){
      const dx=p.x-h.x,dy=h.y-p.y-1;
      p.swing={h,r:Math.hypot(dx,dy),a:Math.atan2(dx,dy),omega:.66+Math.max(0,p.vx)*.045};
      p.ground=-1;p.coyote=0;p.buffer=0;emit('latch');
    }
    const oldY=p.y,oldGround=p.ground;
    if(p.swing){
      const s=p.swing;
      s.omega+=(-22*Math.sin(s.a)/s.r+1.05)*dt;
      s.omega=Math.min(1.91,s.omega);
      s.a+=s.omega*dt;s.r=move(s.r,6,6.5*dt);
      p.x=s.h.x+s.r*Math.sin(s.a);p.y=s.h.y-1-s.r*Math.cos(s.a);
      p.vx=s.omega*s.r*Math.cos(s.a);p.vy=s.omega*s.r*Math.sin(s.a);
      p.facing=Math.PI/2;
      if(!hook||s.a>.88){
        const sweet=s.a>.17&&s.a<.76;
        p.swing=null;p.boost=.42;
        p.vx=clamp(p.vx+1,7.6,11);
        p.vy=clamp(5+5*Math.sin(s.a),1,8.4);
        emit(sweet?'perfect':'release');
      }
    }else{
      const d=Math.max(1,Math.hypot(x,z)),speed=stage===1?7.1:8.2;
      const accel=p.ground>=0?48:23;
      if(p.boost<=0||x<0)p.vx=move(p.vx,speed*x/d,accel*dt);
      p.vz=move(p.vz,speed*z/d,accel*dt);
      if(x||z)p.facing=Math.atan2(x,z);
      if(p.buffer>0&&p.coyote>0){
        p.vy=9.5;p.coyote=0;p.buffer=0;p.ground=-1;emit('jump');
      }
      if(p.ground<0)p.coyote-=dt;
      p.vy-=23*dt;
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
      p.ground=-1;
      if(p.vy<=0){
        for(const a of pads){
          if(Math.abs(p.x-a.x)>a.w/2+.135||Math.abs(p.z-a.z)>a.d/2+.135)continue;
          if(oldY>=a.y-.001&&p.y<=a.y){
            p.ground=a.i;p.y=a.y;p.vy=0;p.coyote=.115;p.boost=0;
            if(oldGround!==a.i){
              if(a.rank>game.progress){game.streak++;game.progress=a.rank}
              if(a.checkpoint&&a.i>game.checkpoint){game.checkpoint=a.i;emit('gate')}
              else emit('land');
            }
            break;
          }
        }
      }
    }
    game.anchor=pickHook();
    if(p.y<pads[game.checkpoint].y-4.8)return drop();
    for(const n of nuts){
      if(n.taken)continue;
      const [nx,ny,nz]=center(n,pads);
      if(Math.hypot(nx-p.x,nz-p.z)<1.14&&Math.abs(ny-p.y-.92)<1.62){
        for(const other of nuts)if(other.slot===n.slot)other.taken=true;
        game.collected++;emit('nut');
      }
    }
    if(p.ground===finish.i&& (stage===2?p.x>=finish.x-.5:p.z<=finish.z+.65)){
      game.ended=true;emit('finish');
    }
  }
  return Object.assign(game,{update,drop,enterPort,resume});
}
root.ShiftSim={create,step,center,clamp,terminal,groundAt,nearby};
})(typeof window==='undefined'?globalThis:window);

