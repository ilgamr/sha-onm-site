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
// The harbour and offshore scene share metres, the tide and one launch.
// Forward along the channel is -Z. The breakwater has a real opening at x=8.
const channel={x:8,half:9,inner:-53,outer:-72};
const swells=[
  [.128,.244,1.39,.36],[-.277,.124,-1.81,.224],[.495,.389,2.23,.108],[-.603,.82,2.74,.049]
];
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
const exposure=z=>smooth((-z-42)/56);
function water(x,z,t){
  let lift=0;
  for(const w of swells)lift+=w[3]*Math.sin(w[0]*x+w[1]*z+w[2]*t);
  return -.62+(.14+.86*exposure(z))*lift;
}
function voyage(){
  // Speeds are in m/s. Each transfer lane is on the inboard side of its ship.
  const ships=[[-10,-221,13,60,12,1],[49,-398,16,68,13,-1],[-34,-614,19,74,14,1]]
    .map(([x,start,speed,length,width,side],i)=>({x,z:start,start,speed,length,width,side,gx:x+side*18,number:i+1}));
  const ramps=[[8,-146],[8,-365],[30,-526],[13,-795],[-16,-1010],[-6,-1310],[22,-1575],[8,-1810],[8,-2110],[8,-2420],[8,-2730]]
    .map(([x,z])=>({x,z,used:false}));
  return {active:false,ships,ramps,time:0,result:0,passed:0,throttle:0,speed:0,bank:0,pitch:0,roll:0,
    charge:1,boost:false,kick:0,air:0,up:0,splash:0,contact:0,orbit:0,look:0};
}
function launchPose(d,p){
  const s=d.sea,t=d.time,x=p.x,z=p.z,sn=Math.sin(d.angle),cs=Math.cos(d.angle);
  const bow=water(x+2.15*sn,z+2.15*cs,t),aft=water(x-2.15*sn,z-2.15*cs,t);
  const rate=s.speed/46;
  const pitch=Math.atan2(aft-bow,4.3)-.052*rate-.019*s.up;
  const bank=(water(x+cs,z-sn,t)-water(x-cs,z+sn,t))*.38;
  s.pitch=move(s.pitch,pitch,step*1.43);
  s.roll=bank+s.bank;
  p.y=.29+.5*(water(x,z,t)+.62)+.25*(bow+aft+1.24)+s.air+.097*rate;
}
function castOff(d,p,emit,retry=false){
  const speed=retry?12:clamp(-p.vz,6,12.4);
  if(retry){p.x=channel.x;p.z=channel.outer-.1}
  const s=d.sea=voyage();
  s.active=true;s.speed=s.throttle=speed;
  d.turn=0;d.angle=p.facing=Math.PI;p.vx=0;p.vz=-speed;
  d.zoom=1;launchPose(d,p);emit('ocean');
}
function sail(d,p,x,z,boost,retry,emit){
  const s=d.sea,dt=step;
  if(retry){castOff(d,p,emit,true);return}
  if(!s.result)s.time+=dt;
  s.contact=Math.max(0,s.contact-dt);s.kick=Math.max(0,s.kick-dt);
  s.splash=Math.max(0,s.splash-dt);
  // A retained throttle lets the player trim speed, then steer one-handed.
  const helm=clamp(x,-1,1),lever=clamp(-z,-1,1);
  s.throttle=clamp(s.throttle+lever*(lever<0?24:13)*dt,0,34);
  s.boost=lever>-.2&&(s.kick>0||(boost&&s.charge>0&&s.throttle>2));
  if(s.boost&&s.kick<=0)s.charge=Math.max(0,s.charge-dt*.205);
  else if(!boost&&!s.boost)s.charge=Math.min(1,s.charge+dt*.028);
  s.speed=move(s.speed,s.boost?46:s.throttle,dt*(s.boost?28:lever<0?31:16));
  const ratio=s.speed/46,grip=s.air>0?.42:1;
  d.angle-=helm*dt*(1.85-.88*ratio)*grip;
  p.facing=d.angle;
  const sn=Math.sin(d.angle),cs=Math.cos(d.angle);
  s.bank=move(s.bank,helm*.31*ratio,dt*1.17);
  s.look=move(s.look,s.orbit,dt*4);
  d.turn=d.angle-Math.PI+s.look;
  p.vx=sn*s.speed;p.vz=cs*s.speed;p.x+=p.vx*dt;p.z+=p.vz*dt;
  if(s.air>0||s.up>0){
    s.up-=17.5*dt;s.air+=s.up*dt;
    if(s.air<=0){s.up=s.air=0;s.splash=.53;emit('splash')}
  }
  function bump(){
    if(s.contact<=0){s.splash=.41;s.contact=1.1;s.throttle=s.speed=Math.min(s.speed,9);s.kick=0;emit('fender')}
  }
  // The solid coast outside the fairway prevents entering the scenery from behind.
  if(p.z>=channel.outer&&Math.abs(p.x-channel.x)<=channel.half){
    d.turn=Math.PI;d.angle=p.facing=0;p.vx=0;p.vz=Math.min(s.speed,12.4);
    d.sea=voyage();p.z=channel.outer+.08;launchPose(d,p);emit('inbound');return
  }
  if(p.z>channel.outer&&Math.abs(p.x-channel.x)>channel.half){
    p.z=channel.outer-.02;p.vz=0;bump();
  }
  for(const boat of s.ships){
    boat.z-=boat.speed*dt;
    // Rounded bows deflect the launch instead of trapping it against a flat stern.
    const dx=p.x-boat.x,dz=p.z-boat.z,r=boat.width*.5+1.65;
    const end=Math.max(0,Math.abs(dz)-boat.length*.5+r-2.5);
    if(Math.abs(dx)<r&&dx*dx+end*end<r*r){
      p.x=boat.x+(Math.sign(dx)||boat.side)*(Math.sqrt(r*r-end*end)+.04);p.vx=0;bump()
    }
  }
  for(const ramp of s.ramps){
    if(!ramp.used&&s.speed>12&&cs<-.38&&s.air===0&&Math.abs(p.x-ramp.x)<5.35&&Math.abs(p.z-ramp.z)<2.4){
      ramp.used=true;s.up=7.55+ratio*1.85;s.kick=1.45;
      s.charge=Math.min(1,s.charge+.43);emit('ramp');
    }
  }
  const next=s.ships[s.passed];
  if(next&&Math.abs(p.x-next.gx)<8.35&&Math.abs(p.z-next.z)<4.4){
    s.passed++;s.charge=Math.min(1,s.charge+.32);
    if(s.passed===s.ships.length){s.result=s.time;emit('convoy')}
    else emit('transfer');
  }
  launchPose(d,p);
  if(pierDistance(d,p)>shipRange)takeHelm(d,p,emit);
}
// Freight on the apron is part of the collision map. A stacked pair has
// two separate IDs; removing its top exposes the next playable surface.
function splitStacks(blocks){
  for(const [i,b] of blocks.slice().entries()){
    if(b.h!==5.6&&b.h!==2.8)continue;
    const two=b.h===5.6;
    Object.assign(b,{state:'yard',base:0,h:2.8,id:i,shade:i%6});
    if(two)blocks.push({...b,base:2.8,h:5.6,id:blocks.length,shade:(i+2)%6});
  }
}
const overlaps=(a,b,gap=0)=>Math.abs(a.x-b.x)<(a.w+b.w)/2+gap&&Math.abs(a.z-b.z)<(a.d+b.d)/2+gap;
const onDeck=b=>!b.state||b.state==='yard';
function forkPlan(d){
  if(d.carried!==null)return null;
  const f=d.places.fork,sn=Math.sin(f.angle),cs=Math.cos(f.angle);
  if(d.haul<0){
    let best=Infinity,target=null;
    for(const b of d.blocks){
      if(b.state!=='yard'||d.blocks.some(a=>a.state==='yard'&&a.base>b.base&&overlaps(a,b)))continue;
      const dx=b.x-f.x,dz=b.z-f.z;
      const dist=Math.hypot(Math.max(0,Math.abs(dx)-b.w*.5),Math.max(0,Math.abs(dz)-b.d*.5));
      const score=dist-.8*(dx*sn+dz*cs)/Math.hypot(dx,dz);
      if(dist<3.35&&score<best){best=score;target=b}
    }
    return target?{action:'grab',b:target,x:target.x,z:target.z}:null;
  }
  const b=d.blocks[d.haul];
  // Snap parallel to the quay. The forks reach the near face, even on long boxes.
  const extent=Math.min((b.w*.5+1.65)/(Math.abs(sn)||1e-6),(b.d*.5+1.65)/(Math.abs(cs)||1e-6));
  const plan={action:'place',x:f.x+extent*sn,z:f.z+extent*cs,w:b.w,d:b.d,base:0,b};
  if(Math.abs(plan.x)>=26||Math.abs(plan.z)>=17){plan.action='tip';return plan}
  const hits=d.blocks.filter(a=>onDeck(a)&&overlaps(plan,a,.09));
  if(hits.length===1){
    const a=hits[0];
    if(a.state==='yard'&&a.base===0&&Math.abs(a.w-b.w)<.7&&Math.abs(a.d-b.d)<.7
      &&Math.abs(a.x-plan.x)<.9&&Math.abs(a.z-plan.z)<.9){
      Object.assign(plan,{x:a.x,z:a.z,base:2.8,action:'stack'});
    }
  }
  const blocked=Math.abs(plan.x)+b.w/2>25.35||Math.abs(plan.z)+b.d/2>16.5||
    d.blocks.some(a=>onDeck(a)&&a.h>plan.base+.01&&overlaps(plan,a,.12))||
    d.crates.some(c=>!c.done&&overlaps(plan,{...c,w:2.6,d:2.6}))||
    [d.places.berth,d.places.switch,d.places.lift,d.places.crane,{x:0,z:6}].some(c=>overlaps(plan,{...c,w:4.6,d:4.6}))||
    overlaps(plan,{...f,w:2.8,d:2.8});
  if(blocked)plan.action='blocked';
  return plan;
}
function handleBox(d,plan,emit){
  if(!plan)return false;
  const {b,action}=plan,f=d.places.fork;
  if(action==='grab'){
    d.haul=b.id;b.state='lift';d.raise=0;
    b.fromX=b.x;b.fromZ=b.z;b.fromY=b.base;
  }else if(action==='tip'){
    d.haul=-1;
    const dx=Math.sin(f.angle),dz=Math.cos(f.angle);
    Object.assign(b,{x:plan.x,z:plan.z,base:3.28,state:'fall',dx:dx*6.5,dz:dz*6.5,
      spin:0,age:0,vy:1.7,wet:false});
  }else if(action!=='blocked'){
    Object.assign(b,{state:'yard',x:plan.x,z:plan.z,base:plan.base,h:plan.base+2.8,settle:.38});
    d.haul=-1;d.moves++;
  }
  emit(action);
  return true;
}
function settleCargo(d,emit){
  d.raise=move(d.raise,d.haul>=0?1:0,step*2.1);
  for(const b of d.blocks){
    if(b.settle>0)b.settle=Math.max(0,b.settle-step);
    if(b.state!=='fall')continue;
    b.age+=step;
    b.vy=Math.max(-11,b.vy-(b.wet?2.4:15)*step);
    b.x+=b.dx*step;b.z+=b.dz*step;b.base+=b.vy*step;
    b.spin+=step*(b.wet?.49:1.14);
    if(!b.wet&&b.base<-.54){
      b.wet=true;d.sunk++;d.sprayBox=b;b.vy=-1.7;b.dx*=.18;b.dz*=.18;emit('overboard')
    }
    if(b.base<=-17.8){b.base=-17.8;b.state='sunk'}
  }
}
function dive(d,p,emit){
  const pearls=[[-6,-5.5,-7],[12,-11,-16],[22,-7,7],[0,-15,20],[-22,-10,5]]
    .map(([x,y,z])=>({x,y,z,taken:false}));
  const c=d.reef={pearls,found:0,time:0,result:0,next:null,entry:.54};
  d.mode='swim';d.near='surface';d.zoom=1;
  c.next=nearestPearl(c,p);
  d.turn=Math.atan2(p.x-c.next.x,p.z-c.next.z);
  d.angle=p.facing=d.turn+Math.PI;
  Object.assign(p,{vx:0,vy:-6,vz:0,y:-1.6,ground:-1});emit('dive')
}
function nearestPearl(c,p){
  let next=null,best=Infinity;
  for(const q of c.pearls)if(!q.taken){
    const r=Math.hypot(q.x-p.x,q.z-p.z,q.y-p.y);
    if(r<best){best=r;next=q}
  }
  return next
}
function swim(d,p,x,z,up,down,emit){
  const c=d.reef,dt=step,sn=Math.sin(d.turn),cs=Math.cos(d.turn),k=7.2/Math.max(1,Math.hypot(x,z));
  c.entry=Math.max(0,c.entry-dt);
  // Let the initial plunge finish before applying the new camera-relative inputs.
  if(c.entry>0)x=z=0;
  if(!c.result)c.time+=dt;
  p.vx=move(p.vx,(x*cs+z*sn)*k,dt*19);
  p.vz=move(p.vz,(z*cs-x*sn)*k,dt*19);
  p.vy=move(p.vy,c.entry>0?-5.4:down?-5.1:up?5.1:0,dt*19);
  p.x+=dt*p.vx;p.z+=dt*p.vz;p.y=clamp(p.y+dt*p.vy,-16.4,-2.3);
  if((p.y===-16.4&&p.vy<0)||(p.y===-2.3&&p.vy>0))p.vy=0;
  const r=Math.hypot(p.x,p.z);
  if(r>53){p.x*=53/r;p.z*=53/r}
  if(Math.hypot(p.vx,p.vz)>.35){
    const delta=Math.atan2(p.vx,p.vz)-d.angle;
    d.angle+=Math.atan2(Math.sin(delta),Math.cos(delta))*dt*8;
  }
  p.facing=d.angle;
  for(const q of c.pearls){
    if(q.taken||Math.hypot(q.x-p.x,q.z-p.z,q.y-p.y)>2.1)continue;
    q.taken=true;c.found++;
    if(c.found===c.pearls.length){c.result=c.time;c.metAt=d.time;emit('manta')}
    else emit('pearl');
  }
  c.next=nearestPearl(c,p);
}
const shipRange=3000;
const pierDistance=(d,p)=>distance(d.places.berth,p);
// Wavelengths and phase speeds drive both the hull samples and the ocean mesh.
// The primary train has a narrow crest and alternates between sets.
const stormWaves=[[.005,.028,.75,9.8],[-.026,.013,-.61,3.15],[.042,.051,1.17,1.36],[.095,-.047,-1.67,.54]];
const front=stormWaves[0],stormBearing=Math.atan2(front[0],front[1]);
function stormPhase(x,z,t){return front[0]*x+front[1]*z-front[2]*t}
function stormWater(x,z,t){
  const a=stormPhase(x,z,t);
  let y=(front[3]+2.4*Math.sin(t*.19))*(Math.sin(a)-.19*Math.cos(2*a));
  for(let i=1;i<stormWaves.length;i++){
    const w=stormWaves[i];y+=w[3]*Math.sin(w[0]*x+w[1]*z-w[2]*t)
  }
  return y;
}
function takeHelm(d,p,emit){
  // Use local sea coordinates for precision even on very long runs.
  d.mode='ship';d.near='moor';d.zoom=1;d.turn=0;d.angle=Math.PI;
  const v=d.sea;
  Object.assign(v,{active:true,speed:14,throttle:14,orbit:0,look:0,pitch:0,roll:0,boost:false,charge:1});
  Object.assign(p,{x:0,z:0,y:0,vx:0,vy:0,vz:-14,facing:Math.PI,ground:0});
  d.storm={time:0,phase:stormPhase(0,-55,0),rollV:0,pitchV:0,helm:0,impact:0,flash:0,
    crests:0,danger:false,km:0,remaining:24,hitSide:1,lost:[],removed:new Set(),rating:0};
  emit('ship');
}
function jettison(d,p,count){
  const c=d.storm,v=d.sea,cs=Math.cos(d.angle),sn=Math.sin(d.angle);
  // Start on the low rail and alternate ends, leaving actual holes in the top tier.
  for(let k=0;k<count&&c.remaining;k++){
    let id;
    for(let j=0;j<24;j++){
      id=(c.hitSide>0?0:12)+((c.crests*5+j)%12);
      if(j>=12)id=(id+12)%24;
      if(!c.removed.has(id))break;
    }
    c.removed.add(id);c.remaining--;
    const slot=deckSlot(id),side=Math.sign(slot.x),out=side*(10+2*k);
    c.lost.push({id,age:0,x:p.x+cs*slot.x+sn*slot.z,z:p.z-sn*slot.x+cs*slot.z,
      y:p.y+slot.y+v.roll*slot.x-v.pitch*slot.z,vx:p.vx*.82+out*cs,vz:p.vz*.82-out*sn,
      vy:5+k*1.5,angle:d.angle,side,wet:false});
  }
}
function deckSlot(i){
  return {x:(i<12?1:-1)*10.15,z:-34+(i%12)*6.72,y:16.9,shade:(i*5+2)%6}
}
function command(d,p,x,z,boost,retry,emit){
  if(retry){takeHelm(d,p,emit);return}
  const c=d.storm,v=d.sea,dt=step;
  c.time+=dt;c.impact=Math.max(0,c.impact-dt*1.42);c.flash=Math.max(0,c.flash-dt);
  v.throttle=clamp(v.throttle-z*dt*8,0,32);
  v.boost=boost&&z<.15;
  v.speed=move(v.speed,v.boost?47:v.throttle,dt*(z>0?12:v.boost?8.8:5.9));
  c.helm=move(c.helm,clamp(x,-1,1),dt*1.37);
  // Broad gusts gradually turn the hull off the swell. Steering counters that drift.
  const gust=.052*Math.sin(c.time*.31)+.063*Math.sin(c.time*.15+.35)+.024*Math.sin(c.time*1.13);
  const yaw=gust*(1.16-.008*v.speed)-c.helm*(.14+.185*Math.min(1,v.speed/20));
  d.angle+=dt*yaw;
  const sn=Math.sin(d.angle),cs=Math.cos(d.angle);
  p.facing=d.angle;p.vx=v.speed*sn;p.vz=v.speed*cs;
  p.x+=p.vx*dt;p.z+=p.vz*dt;c.km+=v.speed*dt*.001;
  v.look=move(v.look,v.orbit,dt*2.3);d.turn=d.angle-Math.PI+v.look;
  const sample=(a,b=0)=>stormWater(p.x+sn*a+cs*b,p.z+cs*a-sn*b,c.time);
  const bow=sample(52),stern=sample(-52),mid=sample(0);
  const heave=(bow+stern+2*mid+sample(26)+sample(-26))/6;
  p.y+=(heave-p.y)*dt*2.95;
  const pitch=Math.atan2(stern-bow,104)-.025*v.speed/32;
  const roll=.55*Math.atan2(sample(0,10)-sample(0,-10),20)+yaw*v.speed*.022;
  c.pitchV+=((pitch-v.pitch)*9-c.pitchV*3.7)*dt;
  c.rollV+=((roll-v.roll)*5.7-c.rollV*2.1)*dt;
  v.pitch=clamp(v.pitch+c.pitchV*dt,-.36,.36);v.roll=clamp(v.roll+c.rollV*dt,-.59,.59);
  const heading=Math.cos(d.angle-Math.PI-stormBearing),phase=stormPhase(p.x+55*sn,p.z+55*cs,c.time);
  const crossed=Math.floor((phase-Math.PI/2)/(2*Math.PI))!==Math.floor((c.phase-Math.PI/2)/(2*Math.PI));
  c.phase=phase;
  const beamSea=Math.sqrt(Math.max(0,1-heading*heading));
  const risk=v.speed/34+Math.abs(v.roll)*1.15+beamSea*.64+.09*Math.sin(c.time*.19)+
    Math.max(0,-heading)*.37+.49*Math.max(0,1-v.speed/8);
  c.danger=risk>.93&&c.remaining>0;
  v.charge=clamp(1-risk/1.52,0,1);
  if(crossed&&c.flash===0){
    c.crests++;c.impact=1;c.flash=1.65;
    c.hitSide=Math.abs(v.roll)>.032?-Math.sign(v.roll):c.crests%2?1:-1;
    c.rollV-=c.hitSide*(.095+.17*risk);c.pitchV+=.14*risk;
    const lost=c.danger?Math.min(c.remaining,1+Math.floor((risk-.93)*2.35)):0;
    c.lastLoss=lost;
    if(lost){jettison(d,p,lost);emit('lost')}
    else emit('crest');
    if(c.crests===8){c.rating=c.remaining;emit('watch')}
  }
  for(const b of c.lost){
    b.age+=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;b.vy-=dt*10;
    if(b.y<stormWater(b.x,b.z,c.time)+1){b.wet=true;b.age=Math.max(b.age,3.2)}
    if(b.wet){b.y=stormWater(b.x,b.z,c.time)+.35-(b.age-3.2)*.9;b.vx*=.982;b.vz*=.982}
  }
  while(c.lost.length&&c.lost[0].age>7)c.lost.shift();
}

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
  splitStacks(blocks);
  return {places,crates,buoys,blocks,haul:-1,raise:0,moves:0,sunk:0,sea:voyage(),mode:'walk',time:0,carried:null,lit:true,angle:0,near:'',lift:0,
    forks:0,flash:0,delivered:0,beacons:0,turn:0,zoom:1,horn:0,loadAge:5,picked:-1};
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function groundAt(d,x,z,r){
  if(Math.abs(x)>26||Math.abs(z)>17)return -100;
  let y=0;
  for(const b of d.blocks)if(onDeck(b)&&Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)y=Math.max(y,b.h);
  return y;
}
function nearby(d,p){
  if(d.mode==='fork')return 'exit';
  if(d.mode==='swim')return 'surface';
  if(d.mode==='boat'||d.mode==='ship')return 'moor';
  if(p.ground<0||d.lift>0)return '';
  return ['fork','berth','switch','lift'].find(k=>distance(p,d.places[k])<(k==='fork'?3.1:2.65))||'';
}
// Normal boarding and the home screen use the same vehicle pose and controls.
function board(d,p,key){
  const {fork,berth}=d.places;
  if(key==='fork'){
    d.mode='fork';d.angle=fork.angle;
    Object.assign(p,{x:fork.x,z:fork.z,y:.89});
  }else{
    d.mode='boat';d.sea=voyage();d.turn=0;d.zoom=1;d.angle=Math.PI;
    Object.assign(p,{x:berth.x,z:-21,y:.29});
  }
  Object.assign(p,{vx:0,vy:0,vz:0,ground:0,facing:d.angle});
  d.near=nearby(d,p);
}
function walk(d,p,x,z,jump,use,emit,back,free,boost,retry,sink){
  const dt=step,r=d.places;
  d.time+=dt;d.loadAge+=dt;d.horn-=dt;d.flash=Math.max(0,d.flash-dt);
  settleCargo(d,emit);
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
      if(k==='fork'||k==='berth'){
        board(d,p,k);
      }else{
        p.vx=p.vz=p.vy=0;p.ground=0;
        d.mode='walk';p.y=0;
        if(k==='moor'||k==='surface'){
          d.sea=voyage();d.turn=0;d.zoom=1;p.x=r.berth.x;p.z=-14;
          if(distance(p,r.fork)<1.6)p.x+=2.3;
          p.y=groundAt(d,p.x,p.z,.35)
        }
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
  if(d.mode==='swim')return swim(d,p,x,z,boost||jump,sink,emit);
  if(d.mode==='ship')return command(d,p,x,z,boost,retry,emit);
  if(boat&&d.sea.active)return sail(d,p,x,z,boost,retry,emit);
  const cs=Math.cos(d.turn),sn=Math.sin(d.turn),dx=x*cs+z*sn,dz=z*cs-x*sn;
  const speed=(boat?12.4:fork?(d.haul>=0?6.8:9.4):6.6)/Math.max(1,Math.hypot(dx,dz));
  const accel=boat?17:fork?31:p.ground<0?23:47;
  p.vx=move(p.vx,dx*speed,accel*dt);p.vz=move(p.vz,dz*speed,accel*dt);
  if(dx||dz){
    const delta=Math.atan2(dx,dz)-d.angle;
    d.angle+=Math.atan2(Math.sin(delta),Math.cos(delta))*(driving?dt*10:1);
    p.facing=d.angle;
  }
  if(jump&&fork&&handleBox(d,forkPlan(d),emit))jump=false;
  if(jump&&driving&&d.horn<0){d.horn=.68;emit(boat?'fogHorn':'beep')}
  if(boat){
    const sea=d.sea,gate=channel;
    const nz=Math.min(-19.7,p.z+dt*p.vz);
    const lane=p.z<gate.inner,span=lane?gate.half:30.9;
    const cx=lane?gate.x:0;
    const nx=clamp(p.x+dt*p.vx,cx-span,cx+span);
    if(p.z<=-25||Math.abs(nx+9)>8.4)p.x=nx;else p.vx=0;
    if(nz<gate.inner&&Math.abs(p.x-gate.x)>gate.half){
      p.z=gate.inner+.001;p.vz=0;
    }else if(nz<=-25||Math.abs(p.x+9)>8.4)p.z=nz;else p.vz=0;
    if(p.z<gate.outer){castOff(d,p,emit);return}
    sea.speed=Math.hypot(p.vx,p.vz);
    launchPose(d,p);
    for(const b of d.buoys)if(!b.done&&distance(b,p)<2.85){
      b.done=true;d.beacons++;d.flash=.65;emit(d.beacons===d.buoys.length?'regatta':'buoy')
    }
  }else{
    const rad=fork?1.35:.35;
    // Only the vehicle has a wheel stop. Pedestrians can leave every open edge.
    const tx=fork?clamp(p.x+p.vx*dt,-26+rad,26-rad):p.x+p.vx*dt;
    const tz=fork?clamp(p.z+p.vz*dt,-17+rad,17-rad):p.z+p.vz*dt;
    const clear=(u,v)=>{
      if(!fork){
        const ax=Math.abs(u),az=Math.abs(v);
        if(Math.abs(ax-25.35)<.4&&Math.abs(v-Math.round(v/8)*8)<.4)return false;
        const post=Math.round(u/6)*6;
        if(p.y<.41&&(post!==0||v<0)&&Math.abs(az-16.72)<.54&&Math.abs(u-post)<.54)return false;
        if(p.y<2.5&&Math.hypot(u-r.fork.x,v-r.fork.z)<1.25)return false;
      }
      return groundAt(d,u,v,rad)<(fork?.08:p.y+.055)
    };
    if(clear(tx,p.z))p.x=tx;else p.vx=0;
    if(clear(p.x,tz))p.z=tz;else p.vz=0;
    if(fork){
      Object.assign(r.fork,{x:p.x,z:p.z,angle:d.angle});
      d.forks+=Math.hypot(p.vx,p.vz)*dt;
      if(d.haul>=0)return;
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
      if(floor<0&&p.y<=water(p.x,p.z,d.time)){dive(d,p,emit);return}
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
    dock.lift=0;dock.mode='walk';dock.sea=voyage();
    game.port=false;game.respawn=0;game.pending=false;spawn();emit('spawn')
  }
  function enterPort(free=false,entry='walk'){
    if(game.ended||game.port)return;
    game.free=free;game.port=true;game.pending=false;game.anchor=null;
    dock.mode='walk';dock.sea=voyage();dock.lift=0;dock.lowering=false;dock.angle=0;dock.turn=0;dock.near='';
    const x=distance({x:0,z:6},dock.places.fork)<2.4?-3:0;
    Object.assign(p,{x,z:6,y:free?0:3.85,vx:0,vz:0,vy:free?0:-4,swing:null,
      facing:free?0:Math.PI,ground:free?0:-1,boost:0,buffer:0,coyote:0});
    // Shortcuts set up a fresh activity without granting deliveries, pickups
    // or relay gates. Falling during a run still uses the original free-roam spawn.
    if(free){
      if(entry==='pallets'||entry==='containers'){
        const pallet=dock.crates[1],box=dock.blocks[4];
        const spot=entry==='pallets'?{x:pallet.x+.65,z:pallet.z+3.7}:{x:box.x,z:box.z+box.d/2+1.8};
        Object.assign(dock.places.fork,spot,{angle:Math.PI});
        board(dock,p,'fork');emit('fork');
      }else if(entry==='buoys'){
        board(dock,p,'berth');emit('berth');
      }else if(entry==='reef'){
        p.x=26.8;p.z=14;dive(dock,p,emit);
      }else if(entry==='relay'){
        dock.mode='boat';dock.near='moor';castOff(dock,p,emit,true);
      }else if(entry==='storm'){
        takeHelm(dock,p,emit);
      }
    }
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
  function update({x=0,z=0,jump=false,hook=false,use=false,boost=false,retry=false,sink=false}={}){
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
    if(game.port)return walk(dock,p,x,z,jump,use,emit,resume,game.free,boost,retry,sink);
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
root.ShiftSim={forkPlan,pierDistance,shipRange,stormWaves,stormBearing,stormWater,deckSlot,create,step,center,clamp,terminal,groundAt,nearby,channel,swells,water,exposure};
})(typeof window==='undefined'?globalThis:window);
