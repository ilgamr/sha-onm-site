// Local smoke tests. Run with node verify.cjs, no packages needed.
'use strict';
const assert = require('node:assert/strict');
require('./sim.js');
function run(stage,options={}){
  const log=[], visited=[];
  const game=ShiftSim.create(stage,event=>{
    log.push(event);
    if(event==='land'||event==='gate')visited.push(game.p.ground);
  });
  let aim=1;
  for(let i=0;i<120*45&&!game.ended&&!game.falls;i++){
    const p=game.p,a=game.pads[p.ground],input={};
    if(stage===2){
      input.x=1;
      if(p.swing)input.hook=options.auto||p.swing.a<.42;
      else if(game.anchor)input.hook=options.auto||p.x>game.anchor.edge-1;
      else if(a&&p.x>a.x+a.w/2-.65&&!game.hooks.some(h=>h.n===a.i))input.jump=true;
    }else{
      if(a)aim=options.short&&a.i===4?12:a.next;
      const b=game.pads[aim];
      const dx=b.x-p.x,dz=b.z-p.z,dist=Math.hypot(dx,dz);
      input.x=dx/Math.max(1,dist);input.z=dz/Math.max(1,dist);
      if(options.keys){
        for(const k of ['x','z'])input[k]=Math.abs(input[k])<.382?0:Math.sign(input[k]);
      }
      if(a&&a!==b){
        const vx=p.x-a.x,vz=p.z-a.z;
        const edge=Math.max(Math.abs(vx)/(a.w/2),Math.abs(vz)/(a.d/2));
        input.jump=edge>.75&&vx*dx+vz*dz>0&&dist<(stage===1?7.4:8.4);
      }
    }
    game.update(input);
    assert([p.x,p.y,p.z,p.vx,p.vy,p.vz,game.time].every(Number.isFinite));
  }
  assert.equal(game.ended,true,'Did not reach finish of stage '+stage);
  assert.equal(game.falls,0);
  assert.equal(game.goal,[7,8,9][stage]);
  assert.equal(game.collected,game.goal);
  assert.equal(log.filter(e=>e==='finish').length,1);
  if(stage===2){
    assert.equal(log.filter(e=>e==='latch').length,5);
    assert.equal(log.filter(e=>e==='perfect').length,options.auto?0:5);
  }
  if(stage===1)assert(visited.includes(options.short?13:6));
  const t=game.time;game.update({jump:true});game.drop();assert.equal(game.time,t);
  console.log('Stage',stage+1,options,t.toFixed(2)+'s',game.collected+' nuts');
}
for(const keys of [true,false]){
  run(0,{keys});run(1,{keys});run(1,{keys,short:true});
}
run(2);run(2,{auto:true});
const g=ShiftSim.create(0);
for(let i=0;i<100;i++)g.update();
assert.equal(g.time,0);
for(let i=0;i<240&&!g.falls;i++)g.update({x:-1});
assert.equal(g.falls,1);
assert.equal(Math.round((g.time-g.clock)*100),200);
g.drop();assert.equal(g.falls,1);
// A fall enters the same district at each stage. Time and race pickups must not drift.
for(let i=0;i<210;i++)g.update();
assert.equal(g.port,true);
assert.equal(g.p.ground,0);
const before=g.time;
for(let i=0;i<500;i++)g.update({x:1});
assert.equal(g.time,before);
g.resume();assert.equal(g.port,false);assert.equal(g.p.ground,0);
const a=g.pads[3];
Object.assign(g.p,{x:a.x,y:a.y+.001,z:a.z,ground:-1,vy:-1});g.update();
assert.equal(g.checkpoint,3);
g.drop(false);
for(let i=0;i<70;i++)g.update();
assert.equal(g.p.ground,3);assert.equal(g.port,false);
for(const stage of [0,1,2]){
  const h=ShiftSim.create(stage);
  h.update({x:1});h.checkpoint=stage===2?2:3;h.collected=1;
  h.drop();const time=h.time;
  for(let i=0;i<245;i++)h.update();
  assert(h.port);assert.equal(h.time,time);assert.equal(h.falls,1);
  h.update({z:-1,jump:true});assert(h.p.y>0);
  h.resume();assert.equal(h.p.ground,h.checkpoint);assert.equal(h.collected,1);
  assert.equal(h.time,time);assert.equal(h.port,false)
}
console.log('OK: pause, +2 penalty, falls, instant return and checkpoints on all routes.');
const log=[],q=ShiftSim.create(1,ev=>log.push(ev)),d=q.dock;
q.enterPort(true);
const tick=(count,input)=>{for(let i=0;i<count;i++)q.update(input)};
function go(x,z){
  for(let i=0;i<1200;i++){
    const dx=x-q.p.x,dz=z-q.p.z,dist=Math.hypot(dx,dz);
    if(dist<.15){tick(35,{});return}
    const m=Math.max(dist,2.4);q.update({x:dx/m,z:dz/m})
  }
  throw Error('Cannot reach '+[x,z]+' from '+[q.p.x.toFixed(1),q.p.z.toFixed(1)]);
}
const use=k=>{assert.equal(d.near,k);q.update({use:true});tick(16,{})};
go(-3,2.8);use('fork');
assert.equal(d.mode,'fork');
go(-4,4);go(-10,4);go(-10,8);go(-17,8);assert.equal(d.carried,0);
go(-20,5);go(-20,-4);go(-16,-9);go(-9,-12);assert.equal(d.delivered,1);
go(8,-12);go(8,10);go(16,11);assert.equal(d.carried,1);
go(8,10);go(8,-12);go(-9,-12);assert.equal(d.delivered,2);
go(8,-12);go(8,-9);go(9,-3);go(18,-3);go(18,-8);assert.equal(d.carried,2);
go(18,-3);go(8,-3);go(8,-12);go(-9,-12);assert.equal(d.delivered,3);assert(log.includes('manifest'));
go(5,-12);use('exit');go(8,-14);use('berth');
go(6,-28);
for(const b of d.buoys)go(b.x,b.z);
assert.equal(d.beacons,5);assert(log.includes('regatta'));
// Complete the entire buoy route first, then leave and sail back manually.
go(8,-34);go(8,-47);
for(let i=0;i<400&&!d.sea.active;i++)q.update({z:-1});
assert(d.sea.active&&d.beacons===5);
tick(108,{z:1});assert.equal(d.sea.speed,0);
for(let i=0;i<225&&d.angle>.008;i++)q.update({x:1});
assert(Math.abs(d.angle)<.014);
for(let i=0;i<280&&d.sea.active;i++)q.update({z:-1});
assert(!d.sea.active&&d.mode==='boat'&&log.includes('inbound'));
tick(294,{z:-1});
assert(q.p.z>-53&&q.p.z< -26);assert(d.beacons===5&&d.delivered===3);
use('moor');go(9,-10);go(9,0);go(14,0);use('switch');assert.equal(d.lit,false);
go(6,5);use('lift');tick(165);assert(q.port&&q.p.y>10);use('down');tick(165);assert.equal(q.p.y,0);q.resume();
const h=ShiftSim.create(0);
h.update({x:1});h.drop();for(let j=0;j<250;j++)h.update();
Object.assign(h.p,h.dock.places.lift);h.update({use:true});for(let j=0;j<175;j++)h.update();
assert(!h.port);assert.equal(h.p.ground,0);
assert.equal(q.time,0);
assert.equal(q.falls,0);
assert.equal(ShiftSim.create(2,()=>{},d).dock.delivered,3);
assert.equal(ShiftSim.create(1).dock.delivered,0);
console.log('OK: free walk, driving, 3 deliveries, 5 buoys, launch, lights, lift and shared progress.');

// The launch must enter through the gap, even before collecting any buoys.
// Steer with the same inputs as the real keyboard, including a powered jump.
function oceanTrial(boost){
  const events=[],game=ShiftSim.create(0,event=>events.push(event)),d=game.dock,p=game.p;
  const step=(n,input)=>{for(let i=0;i<n;i++)game.update(input)};
  game.enterPort(true);
  Object.assign(p,d.places.berth);game.update({use:true});assert.equal(d.mode,'boat');
  p.x=-22;step(460,{z:-1});assert(!d.sea.active&&p.z>=ShiftSim.channel.inner);
  Object.assign(p,{x:8,z:-21,vx:0,vz:0});
  for(let i=0;i<760&&!d.sea.active;i++)game.update({z:-1});
  let sea=d.sea;assert(sea.active);assert(d.beacons<5);assert.equal(game.time,0);
  step(135,{z:-1});const throttle=sea.throttle;
  step(70,{});assert.equal(sea.throttle,throttle);
  step(210,{z:1});assert.equal(sea.speed,0);
  step(120,{x:1});assert(d.angle<Math.PI-1);
  game.update({retry:true});sea=d.sea;
  let height=0,peak=0;
  for(let i=0;i<6600&&!sea.result;i++){
    const next=sea.ships[sea.passed],yaw=Math.PI-d.angle;
    const desired=Math.atan2(next.gx-p.x,Math.max(36,p.z-next.z-45)*.4);
    const turn=Math.abs(desired-yaw)<.008?0:Math.sign(desired-yaw);
    game.update({x:turn,z:-1,boost});
    height=Math.max(height,sea.air);peak=Math.max(peak,sea.speed);
    assert(Number.isFinite(p.x+p.y+p.z+sea.roll+sea.pitch));
  }
  assert(height>1.4&&peak>42&&sea.result>10&&sea.passed===3);
  for(const ev of ['ocean','ramp','splash','transfer','convoy'])assert(events.includes(ev));
  const score=sea.result;step(60,{});assert.equal(sea.time,score);assert.equal(game.time,0);
  game.update({retry:true});sea=d.sea;assert.equal(sea.passed,0);assert(!sea.ramps[0].used);
  const ship=sea.ships[0];p.x=ship.x;p.z=ship.z;game.update();
  assert(Math.abs(p.x-ship.x)>ship.width*.5&&events.includes('fender'));
  game.update({retry:true});d.angle=0;step(8,{z:-1});assert(!d.sea.active&&events.includes('inbound'));
  game.update({use:true});assert.equal(d.mode,'walk');assert.equal(p.x,d.places.berth.x);
  return score;
}
const cruising=oceanTrial(false),boosted=oceanTrial(true);
assert(boosted<cruising);
console.log('OK: fairway, throttle, drift, breakwater, spray, jumps, convoy, restart and return.',cruising.toFixed(2),boosted.toFixed(2));

// Port expansion. Only the starting positions are fixtures. All operations go
// through the same fixed-step input handler used for keyboard and touch.
function districtTrial(){
  const events=[],game=ShiftSim.create(0,ev=>events.push(ev));
  game.enterPort(true);
  const step=(count,keys={})=>{for(let i=0;i<count;i++)game.update(keys)};
  return {game,p:game.p,d:game.dock,events,step}
}
{
  const {d,p,step,events}=districtTrial();
  assert.equal(d.blocks.filter(b=>b.state==='yard').length,11);
  Object.assign(p,d.places.fork);step(1,{use:true});assert.equal(d.mode,'fork');
  const park=(x,z,angle)=>{Object.assign(p,{x,z,vx:0,vz:0});d.angle=angle;step(1)};
  const act=action=>{assert.equal(ShiftSim.forkPlan(d)?.action,action);step(1,{jump:true});assert.equal(events.at(-1),action)};
  park(-20.05,-9,-Math.PI/2);
  assert.equal(ShiftSim.groundAt(d,-23.5,-9,0),5.6);
  act('grab');const upper=d.haul;assert(d.blocks[upper].base===2.8);
  assert.equal(ShiftSim.groundAt(d,-23.5,-9,0),2.8);step(69);
  act('stack');assert.equal(ShiftSim.groundAt(d,-23.5,-9,0),5.6);step(65);
  park(-4,-1.6,Math.PI);act('grab');assert.equal(d.haul,4);
  assert.equal(ShiftSim.groundAt(d,-7,-5,0),0);
  step(80);park(-4,2.7,0);
  act('blocked');assert.equal(d.haul,4);
  // The load stays on the mast when the driver gets out.
  step(1,{use:true});assert.equal(d.mode,'walk');assert.equal(d.haul,4);
  step(1,{use:true});assert.equal(d.mode,'fork');
  park(-4,-1.6,Math.PI);
  const plan=ShiftSim.forkPlan(d);act('place');step(60);
  assert.equal(d.moves,2);assert.equal(ShiftSim.groundAt(d,plan.x,plan.z,0),2.8);
  assert.equal(ShiftSim.groundAt(d,-7.7,-5,0),0);
  act('grab');step(74);park(1.4,-15,Math.PI);act('tip');
  assert.equal(d.haul,-1);assert.equal(d.blocks[4].state,'fall');
  step(600);assert.equal(d.sunk,1);assert.equal(d.blocks[4].state,'sunk');
  assert.equal(events.filter(e=>e==='overboard').length,1);
  step(1,{use:true});step(100,{z:-1});assert.equal(d.mode,'swim');assert.equal(d.sunk,1);
  step(1,{use:true});assert.equal(d.mode,'walk');assert.equal(d.sunk,1);
  console.log('OK: lift, stack, invalid footprint, park with load, place, drop and dive after cargo.');
}
{
  const {d,step}=districtTrial();
  step(290,{z:1});assert.equal(d.mode,'swim','the centre lane from spawn must open directly onto the water');
  const h=ShiftSim.create(2);h.checkpoint=2;h.drop();
  for(let i=0;i<250;i++)h.update();
  const paused=h.time;
  for(let i=0;i<420;i++)h.update({z:1});
  assert.equal(h.dock.mode,'swim');h.resume();
  assert(!h.port);assert.equal(h.time,paused);assert.equal(h.falls,1);assert.equal(h.p.ground,2)
}
for(const [x,z,vx,vz] of [[25.94,-3,1,0],[-25.94,3,-1,0],[2.7,-16.94,0,-1],[-1.3,16.94,0,1]]){
  const {d,p,step,events,game}=districtTrial();Object.assign(p,{x,z});
  step(120,{x:vx,z:vz});assert.equal(d.mode,'swim');assert.equal(events.filter(e=>e==='dive').length,1);
  step(5);const startY=p.y;step(60,{sink:true});assert(p.y<startY-1);
  step(90,{boost:true});assert(p.vy>0);
  const c=d.reef;
  for(let i=0;i<7200&&c.next;i++){
    const q=c.next,dx=q.x-p.x,dz=q.z-p.z,dy=q.y-p.y,cs=Math.cos(d.turn),sn=Math.sin(d.turn);
    const m=Math.max(Math.hypot(dx,dz),2.3);
    game.update({x:(dx*cs-dz*sn)/m,z:(dx*sn+dz*cs)/m,sink:dy<-.58,boost:dy>.58});
  }
  assert.equal(c.found,5);assert.equal(c.next,null);assert(c.result>0&&Number.isFinite(c.metAt));
  assert.equal(events.filter(e=>e==='pearl').length,4);assert.equal(events.filter(e=>e==='manta').length,1);
  step(200);assert.equal(c.time,c.result);step(1,{use:true});assert.equal(d.mode,'walk');
  assert.equal(d.near,'berth');assert.equal(game.time,0);assert.equal(p.y,0)
}
console.log('OK: four open edges, 3D swimming, all five pearls with movement controls, manta and surface.');
{
  const {game,d,p,step,events}=districtTrial();
  Object.assign(p,d.places.berth);step(1,{use:true});
  for(let i=0;i<800&&!d.sea.active;i++)game.update({z:-1});
  assert.equal(d.mode,'boat');assert(d.sea.active);
  // Cover over three km in tight circles without actually leaving the harbour area.
  Object.assign(p,{x:130,z:-550});d.sea.throttle=d.sea.speed=23;
  step(17000,{x:1});assert.equal(d.mode,'boat');assert(ShiftSim.pierDistance(d,p)<640);
  Object.assign(p,{x:8,z:-3015});d.angle=Math.PI;d.sea.throttle=d.sea.speed=0;
  step(1);assert.equal(ShiftSim.pierDistance(d,p),3000);assert.equal(d.mode,'boat');
  step(1,{z:-1});assert.equal(d.mode,'ship');assert.equal(d.sea.passed,0);
  function watch(race){
    const c=d.storm;
    let maxPitch=0,maxRoll=0,wet=false;
    for(let i=0;i<9600&&c.crests<8;i++){
      const diff=d.angle-Math.PI-ShiftSim.stormBearing;
      game.update(race?{boost:true,z:-1}:{x:Math.abs(diff)<.07?0:Math.sign(diff)});
      assert(Number.isFinite(p.x+p.z+p.y+d.sea.roll+d.sea.pitch+d.sea.speed));
      assert.equal(c.removed.size,24-c.remaining);assert(c.remaining>=0);
      maxPitch=Math.max(maxPitch,Math.abs(d.sea.pitch));maxRoll=Math.max(maxRoll,Math.abs(d.sea.roll));
      if(c.lost.some(b=>b.wet))wet=true
    }
    assert(maxPitch>.08&&maxRoll>.03);assert.equal(c.crests,8);assert.equal(c.rating,c.remaining);
    assert.equal(game.time,0);assert.equal(d.mode,'ship');
    if(race){assert(d.sea.speed>46);assert(wet);assert(events.includes('lost'))}
    return c.rating
  }
  const careful=watch(false);assert.equal(careful,24);
  step(1,{retry:true});assert.equal(d.storm.crests,0);
  const reckless=watch(true);assert(reckless<careful);
  step(2500,{boost:true});assert(d.storm.crests>8);assert.equal(d.storm.remaining,0);assert.equal(d.mode,'ship');
  step(1,{retry:true});assert.equal(d.storm.remaining,24);assert.equal(d.storm.lost.length,0);
  step(1,{use:true});assert.equal(d.mode,'walk');assert(!d.sea.active&&p.z===-14);
  assert.equal(events.filter(e=>e==='watch').length,2);
  console.log('OK: >3000 m from pier, safe vs full boost ('+careful+' vs '+reckless+' retained), cargo motion, free sail, new watch and return.');
}
{
  const {game,d,p,step}=districtTrial();
  Object.assign(p,d.places.berth);step(1,{use:true});
  let i=0;
  while(d.mode==='boat'&&i<120*110){game.update({z:-1,boost:true});i++}
  assert.equal(d.mode,'ship');assert.equal(d.storm.remaining,24);
  console.log('OK: continuous trip through the fairway to the storm in '+(i/120).toFixed(1)+'s.');
}

// One-click entries should be playable immediately, with no pre-earned progress.
{
  const modes={pallets:'fork',containers:'fork',buoys:'boat',reef:'swim',relay:'boat',storm:'ship'};
  for(const [key,mode] of Object.entries(modes)){
    const game=ShiftSim.create(0),d=game.dock;
    game.enterPort(true,key);
    assert(game.port&&game.free);
    assert.equal(d.mode,mode,key);
    assert.equal(d.sea.active,key==='relay'||key==='storm');
    assert.equal(d.delivered+d.beacons+d.moves+d.sunk+d.sea.passed,0);
    assert.equal(d.carried,null);assert.equal(d.haul,-1);
    if(key==='pallets'){
      assert(!ShiftSim.forkPlan(d),'No container should be selected at the pallet start');
      for(let i=0;i<60;i++)game.update({z:-1});
      assert.notEqual(d.carried,null);
    }else if(key==='containers'){
      assert.equal(ShiftSim.forkPlan(d)?.action,'grab');
      game.update({jump:true});assert(d.haul>=0);
    }else if(key==='buoys'){
      const z=game.p.z;
      for(let i=0;i<60;i++)game.update({z:-1});
      assert(game.p.z<z&&!d.sea.active);
    }else if(key==='reef'){
      const y=game.p.y;
      assert.equal(d.reef.found,0);
      for(let i=0;i<60;i++)game.update({sink:true});
      assert(game.p.y<y&&y<0);
    }else if(key==='relay'){
      assert.equal(d.sea.ships.length,3);
      assert(d.sea.speed>0&&game.p.z<ShiftSim.channel.outer);
    }else{
      assert.equal(d.storm.remaining,24);assert.equal(d.storm.crests,0);
    }
    game.update();assert.equal(d.mode,mode);assert.equal(game.time,0);
    game.update({use:true});assert.equal(d.mode,'walk',key);
    assert(!d.sea.active&&game.free&&game.port);
  }
  console.log('OK: all six direct port entries, fresh objectives, first inputs and disembarking.');
}
