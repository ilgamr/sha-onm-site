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

