// Shanghai O&M mascot. All dimensions include the soles and use the game's metre scale.
(function(root){
'use strict';
root.makePanda=function(T,brand){
  const {PI:pi,sin,cos,abs,exp,sqrt,max,min,pow}=Math,tau=pi*2;
  const clamp=x=>max(0,min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  let seed=13079;
  const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646;
  function group(parent,x=0,y=0,z=0){
    const o=new T.Group();o.position.set(x,y,z);if(parent)parent.add(o);return o;
  }
  const body=group(),anim=group(body),head=group(anim,0,1.615,.015);
  const eyes=[],ears=[],arms=[],legs=[],boots=[],pile=[];
  const vec=T.Vector3;
  function mesh(parent,geometry,material,x=0,y=0,z=0){
    const o=new T.Mesh(geometry,material);o.position.set(x,y,z);parent.add(o);return o;
  }
  const attr=(a,n=3)=>new T.Float32BufferAttribute(a,n);
  function panel(parent,mat,nx,ny,sample,wrap=false){
    const vert=[],uv=[],idx=[],rgb=[];
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const u=i/nx,v=j/ny,[x,y,z,s=u,t=v,shade=1]=sample(u,v);
      vert.push(x,y,z);uv.push(s,t);rgb.push(shade,shade,shade);
      if(i&&j){const k=j*(nx+1)+i;idx.push(k-nx-2,k-nx-1,k,k-nx-2,k,k-1)}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',attr(vert));geo.setAttribute('uv',attr(uv,2));
    geo.setAttribute('color',attr(rgb));geo.setIndex(idx);geo.computeVertexNormals();
    if(wrap){
      const ns=geo.attributes.normal,n=new vec(),r=new vec();
      for(let j=0;j<=ny;j++){
        const k=j*(nx+1);
        n.fromBufferAttribute(ns,k).add(r.fromBufferAttribute(ns,k+nx)).normalize();
        for(const i of [k,k+nx])ns.setXYZ(i,n.x,n.y,n.z);
      }
    }
    return mesh(parent,geo,mat);
  }
  function oval(parent,mat,x,y,z,rx,ry,rz,detail=28,repeat=1){
    const o=panel(parent,mat,detail,Math.ceil(detail*.65),(u,v)=>{
      const a=tau*(u-.5),b=pi*(v-.5);
      return [rx*sin(a)*cos(b),ry*sin(b),rz*cos(a)*cos(b),u*repeat,v*repeat*.65];
    },true);o.position.set(x,y,z);return o;
  }
  function thread(parent,mat,pts,r,closed=false){
    const path=new T.CatmullRomCurve3(pts.map(p=>new vec(...p.slice(0,3))),closed);
    return mesh(parent,new T.TubeGeometry(path,max(14,pts.length*2),r,7,closed),mat);
  }
  function ring(parent,mat,sample,r,count=48){
    return thread(parent,mat,Array.from({length:count},(_,j)=>sample(tau*j/count)),r,true);
  }
  function texture(w,h,draw,repeat=false){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    draw(c.getContext('2d'),w,h);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
    if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
    return t;
  }
  // Softbox and sunset light captured on a unit sphere. Three samples the
  // map per pixel with the current view normal, even while the head turns.
  function lighting(mid,top,low,rim,edge){
    return texture(192,192,(g,w,h)=>{
      const data=g.createImageData(w,h),p=data.data;
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){
        const x=((i+.5)/w-.5)/.495,y=(.5-(j+.5)/h)/.495,z=sqrt(max(0,1-x*x-y*y));
        const a=y*.85-x*.35,light=clamp(a),shadow=clamp(-a-.06);
        const b=pow(1-z,2.6),gold=pow(clamp(-x*.94+y*.31),3)*pow(1-z,1.28);
        const glow=pow(clamp(-x*.94+y*.32),7)*pow(1-z,.48);
        const sun=1.04*gold+.86*glow+.69*pow(clamp(y-.28*x),4)*pow(1-z,1.44);
        const k=(w*j+i)*4;
        for(let q=0;q<3;q++){
          p[k+q]=mid[q]+(top[q]-mid[q])*light+(low[q]-mid[q])*shadow
            +edge[q]*b+rim[q]*sun;
        }
        p[k+3]=255;
      }
      g.putImageData(data,0,0);
    });
  }
  const ivory=lighting([216,189,174],[207,192,193],[132,98,73],[140,48,2],[15,18,18]);
  const charcoal=lighting([29,25,26],[42,37,40],[14,11,14],[255,145,58],[40,36,36]);
  const amber=lighting([247,164,18],[255,196,38],[119,55,6],[144,100,42],[22,7,9]);
  const azure=lighting([0,141,196],[30,190,233],[3,68,90],[96,93,62],[5,14,27]);
  const porcelain=lighting([229,204,190],[250,230,220],[162,128,119],[58,31,12],[14,12,12]);
  function fabric(cap,map=null,gain=1,tone=0xffffff,vertexColors=true){
    const m=new T.MeshMatcapMaterial({matcap:cap,map,vertexColors,color:tone,side:T.DoubleSide});
    m.color.multiplyScalar(gain);return m;
  }
  // Tile short, broken fibres, combining a fine pile with longer tufts.
  const tile=512,lint=new Float32Array(tile*tile);
  function tuft(n,len,amp){
    for(let i=0;i<n;i++){
      const x=rand()*tile,y=rand()*tile,l=len*(.42+rand()*.94);
      const slant=(rand()-.5)*1.24+.36*sin(y*.059+x*.045),bend=.54*rand();
      const weight=(rand()-.53)*amp;
      for(let j=0;j<l;j++){
        const f=j/l,xx=x+slant*j+f*f*bend*j,lo=Math.floor(xx),k=((y+j)&511)*tile;
        const q=weight*(1-abs(2*f-1)*.78);
        lint[k+(lo&511)]+=q*(1-xx+lo);lint[k+((lo+1)&511)]+=q*(xx-lo);
      }
    }
  }
  tuft(16500,27,17);tuft(78000,9,37);
  const grain=(x,y)=>lint[(x&511)+((y&511)<<9)];
  const wool=texture(tile,tile,(g,w,h)=>{
    const img=g.createImageData(w,h),p=img.data;
    for(let i=0;i<lint.length;i++){
      p[4*i]=p[4*i+1]=p[4*i+2]=216+lint[i]*1.64;p[4*i+3]=255;
    }
    g.putImageData(img,0,0);
  },true);
  const knit=texture(256,256,(g,w,h)=>{
    const img=g.createImageData(w,h),p=img.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const k=4*(x+y*w),a=tau*x/8,b=tau*y/8;
      const loop=cos(a+.72*sin(b))*.52+.48*cos(b+1.3*cos(a));
      p[k]=p[k+1]=p[k+2]=218+33*loop+28*(rand()-.5);p[k+3]=255;
    }
    g.putImageData(img,0,0);
  },true);
  const dark=fabric(charcoal,wool,1.39),snow=fabric(ivory,wool,1.37);
  const yellow=fabric(amber,knit,1.32),blue=fabric(azure,knit,1.18),cream=fabric(porcelain,knit,1.32);
  const binding=fabric(azure,null,.82,0xffffff,false),ochre=fabric(amber,null,.78,0xffffff,false);
  const blackThread=fabric(charcoal,wool,.85,0xffffff,false);
  // Fibres transmit warm backlight at grazing angles.
  const filamentWhite=fabric(ivory);
  const filamentDark=fabric(lighting([33,28,28],[50,43,46],[13,11,12],[255,200,85],[65,47,36]));
  // Tapered strands grow in object space. A comb direction varies across
  // each panel, so the fine silhouette follows the limbs through a stride.
  filamentWhite.side=filamentDark.side=T.FrontSide;
  function groom(obj,count,len,black=false,area=''){
    const face=area==='face',sole=area==='sole';
    const {position:pts,normal:normals}=obj.geometry.attributes,idx=obj.geometry.index.array;
    const vert=new Float32Array(count*9),ns=new Float32Array(count*9),colors=new Float32Array(count*9);
    const Idx=count*3>65535?Uint32Array:Uint16Array;
    const order=new Idx(count*6),a=new vec(),n=new vec(),b=new vec(),side=new vec(),tip=new vec();
    let j=0;
    for(let i=0;i<count;i++){
      const k=Math.floor(rand()*idx.length/3)*3,f=sqrt(rand()),v=rand();
      a.set(0,0,0);n.set(0,0,0);
      for(let z=0;z<3;z++){
        const w=z===0?1-f:z===1?f*(1-v):f*v,id=idx[k+z];
        a.addScaledVector(b.fromBufferAttribute(pts,id),w);
        n.addScaledVector(b.fromBufferAttribute(normals,id),w);
      }
      n.normalize();
      const {x,y,z}=a;
      if(sole&&y<-.106&&abs(x)<.113&&z<.123&&z>-.095)continue;
      if(face&&z>0&&abs(x)<.154&&y<-.048&&y>-.229)continue;
      const patch=face&&z>0&&abs(y+.04)<.214&&mask(x,y)<1+(rand()-.5)*.033;
      const l=len*(.42+rand()*.88);
      const flow=.31*sin(y*47+z*31+sin(x*39))+.24*sin(x*63-z*83);
      const spread=face?Math.tanh(9*x)*.84:0;
      side.set(rand()-.5,rand()-.5,rand()-.5).cross(n).normalize().multiplyScalar(.0013+rand()*.0016);
      tip.set(spread+rand()-.5+flow,rand()-1.1,rand()-.5+flow);
      tip.addScaledVector(n,-tip.dot(n)).multiplyScalar(l).addScaledVector(n,l*.76).add(a);
      a.addScaledVector(n,-.0014);
      b.copy(a).sub(side).toArray(vert,j*9);b.copy(a).add(side).toArray(vert,j*9+3);
      tip.toArray(vert,j*9+6);
      n.x+=(rand()-.5)*.18;n.y+=(rand()-.5)*.18;n.z+=(rand()-.5)*.15;n.normalize();
      const base=patch?.007+.019*rand():black?.41+rand()*1.32:.58+rand()*.5;
      for(let q=0;q<3;q++){
        const m=j*9+3*q;
        n.toArray(ns,m);colors[m]=colors[m+1]=colors[m+2]=base*(q===2?1.36:.88);
      }
      const m=3*j,k0=6*j++;
      order[k0]=order[k0+3]=m;order[k0+1]=order[k0+5]=m+1;order[k0+2]=order[k0+4]=m+2;
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(vert,3));g.setAttribute('normal',new T.BufferAttribute(ns,3));
    g.setAttribute('color',new T.BufferAttribute(colors,3));g.setIndex(new T.BufferAttribute(order.subarray(0,j*6),1));
    pile.push(mesh(obj,g,black?filamentDark:filamentWhite));
  }
  // The jaw is wider than the crown. The muzzle, cheek pads and eye sockets
  // are continuous with the head, rather than intersecting ellipsoids.
  const H=.507;
  const breadth=f=>.696*(1-.163*f+.096*f*f+.307*max(0,-f)**4);
  const depth=f=>.535*(1-.11*f+.075*f*f);
  function mask(x,y){
    const h=(y+.04)/.202,q=(abs(x)-.351+.094*h)/(.162-.014*h);
    return h*h+q*q-.19*h*h*q*q;
  }
  function relief(x,y){
    const ax=abs(x);
    const snout=.098*exp(-x*x/.045-(y+.115)**2/.016);
    const pads=.046*exp(-((ax-.073)**2)/.008-(y+.171)**2/.007);
    const eyes=.042*exp(-((ax-.249)**2)/.011-(y+.034)**2/.009);
    const cheeks=.023*exp(-((ax-.293)**2)/.038-(y+.222)**2/.015);
    return snout+pads+cheeks-eyes;
  }
  const fold=(x,y)=>.005*exp(-x*x/.00024)*smooth((y+.001)*7);
  const front=(x,y)=>{
    const f=y/H;
    return depth(f)*sqrt(max(0,1-f*f-(x/breadth(f))**2))+relief(x,y)-fold(x,y);
  };
  function hood(u,v){
    const a=tau*(u-.5),b=pi*(v-.5),f=sin(b),y=f*H,x=breadth(f)*cos(b)*sin(a);
    const z=depth(f)*cos(b)*cos(a),tuck=fold(x,y);
    const ear=.31*exp(-((abs(x)-.509)**2+(y-.335)**2+(z+.06)**2)/.05);
    return [x,y-tuck*f,z+(z>0?relief(x,y):0)-tuck*cos(a)*cos(b),u,v,1-ear];
  }
  // A wraparound pattern shares the surface coordinates with the eyes and
  // nose. Fine and coarse pile meet at an irregular stitched black edge.
  const skin=texture(2048,1024,(g,w,h)=>{
    const img=g.createImageData(w,h),p=img.data,rad=new Float32Array(w);
    for(let x=0;x<w;x++)rad[x]=sin(tau*((x+.5)/w-.5));
    for(let j=0;j<h;j++){
      const angle=pi*(.5-(j+.5)/h),f=sin(angle),y=H*f,span=breadth(f)*cos(angle);
      for(let i=0;i<w;i++){
        const k=(j*w+i)*4,x=rad[i]*span,ax=abs(x),facial=i>w*.25&&i<w*.75;
        const root=i+((y*100+17)*Math.tanh(8*x)|0);
        const t=grain(root,j)+.42*grain(root>>1,j>>1)+.19*grain(i*2,j*2);
        const h1=facial&&abs(y+.044)<.235?mask(x,y):2;
        const border=.028*grain(i,j)/14+.066*(rand()-.5);
        const dark=smooth((1.052+border-h1)*10);
        let l=219+.8*t;
        if(ax<.045&&y>(facial?.006:-.44)){
          const seam=.0043+.0012*sin(j*.26);
          l-=36*exp(-x*x/(seam*seam))*(.72+.27*sin(j*.6))*smooth((y+(facial?-.006:.44))*10);
        }
        if(facial&&ax<.31&&y<.16){
          l-=19*exp(-x*x/.006-(y+.116)**2/.003);
          l+=25*exp(-x*x/.024-(y+.086)**2/.0095);
          const curve=(ax-.064)/.07;
          if(ax<.156&&y<-.12)l-=58*exp(-((y+.209-.032*curve*curve)**2)/.00019)*smooth((.156-ax)*60);
        }
        l-=13*max(0,1-abs(1-h1)*4);
        const ink=max(6,30+t*.81);
        p[k]=l*(1-dark)+ink*dark;p[k+1]=l*(1-dark)+ink*.98*dark;
        p[k+2]=l*(1-dark)+ink*1.06*dark;p[k+3]=255;
      }
    }
    g.putImageData(img,0,0);
  });
  const face=panel(head,fabric(ivory,skin,1.31),152,88,hood,true);
  face.name='face';groom(face,42000,.016,false,'face');
  function lensMap(sign){
    return texture(256,256,g=>{
      function dot(x,y,r,c){
        g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
      }
      g.fillStyle='#261d20';g.fillRect(0,0,256,256);
      const satin=g.createLinearGradient(0,4,0,247);
      satin.addColorStop(0,'#f5e3d7');satin.addColorStop(.6,'#c3a698');satin.addColorStop(1,'#503b33');
      dot(128,128,124,satin);g.lineWidth=2;
      for(let i=0;i<90;i++){
        const a=i*tau/90;g.strokeStyle=i%2?'#47312be0':'#fff3e26a';
        g.beginPath();g.moveTo(128+104*cos(a),128+104*sin(a));
        g.lineTo(128+125*cos(a+.016),128+125*sin(a+.016));g.stroke();
      }
      g.translate(-sign*13,6);
      const iris=g.createLinearGradient(0,15,0,237);
      iris.addColorStop(0,'#0b0a0f');iris.addColorStop(.52,'#090707');iris.addColorStop(1,'#2b1913');
      dot(128,128,112,iris);dot(128,130,97,'#0c0808');
      const sky=g.createRadialGradient(124,28,0,124,52,117);
      sky.addColorStop(0,'#465365');sky.addColorStop(.46,'#202a35');sky.addColorStop(1,'#15101a00');
      g.fillStyle=sky;g.beginPath();g.ellipse(128,105,99,84,0,0,tau);g.fill();
      // A soft, uneven skyline inside the glass, below the catchlight.
      g.save();g.beginPath();g.arc(128,130,96,0,tau);g.clip();
      g.fillStyle='#0b080ab0';g.beginPath();g.moveTo(18,96);
      for(let i=0;i<26;i++){
        const x=20+i*9,y=99+13*sin(i*.66)+5*cos(4*i)-.0016*(x-128)**2;
        g.lineTo(x,y);g.lineTo(x+9,y);
      }
      g.lineTo(243,163);g.lineTo(18,163);g.fill();
      g.strokeStyle='#95704a25';g.lineWidth=6;
      g.beginPath();g.arc(128,129,93,.61,1.86);g.stroke();g.restore();
      const x=128-sign*34;
      dot(x,73,29,'#fff3df1a');dot(x,73,16.8,'#fff9eb');dot(x-3,71,11,'#ffffff');
    });
  }
  for(const s of [-1,1]){
    const ear=group(head,s*.508,.338,-.059);ears.push(ear);
    const shell=oval(ear,dark,0,0,0,.235,.246,.168,36,1.35);
    groom(shell,5700,.023,true);
    const eye=group(head,s*.25,-.029,front(.25,-.029)+.009);
    eyes.push(eye);
    panel(eye,new T.MeshBasicMaterial({map:lensMap(s)}),48,12,(u,v)=>{
      const a=-tau*u,b=v*pi/2,x=cos(a)*sin(b),y=sin(a)*sin(b);
      return [.072*x,.079*y,.056*cos(b),.5+.5*x,.5+.5*y];
    },true);
    const smile=[[0,-.185],[.029,-.201],[.064,-.209],[.099,-.204],[.126,-.186],[.138,-.165]]
      .map(([x,y])=>[s*x,y,front(x,y)+.007]);
    thread(head,blackThread,smile,.0074);
    oval(head,dark,...smile[5],.0078,.0082,.008,12);
  }
  const nose=panel(head,dark,48,24,(u,v)=>{
    const a=tau*(u-.5),b=pi*(v-.5),k=sin(b),x=.069*sin(a)*cos(b)*(1+.385*k),y=-.091+.046*k;
    return [x,y,front(x,y)+.008+.038*cos(a)*cos(b),.45*u,.22*v];
  },true);
  groom(nose,360,.003,true);
  thread(head,blackThread,[-.12,-.14,-.164,-.185].map(y=>[0,y,front(0,y)+.007]),.0071);
  // Stuffed belly, piqué shirt and two folded lapels.
  const belly=oval(anim,snow,0,.535,-.01,.497,.288,.394,52,2.55);
  // Contact darkening below the rolled hem and alongside the stuffed thighs.
  const bellyGeo=belly.geometry.attributes;
  for(let i=0;i<bellyGeo.position.count;i++){
    const x=abs(bellyGeo.position.getX(i)),y=bellyGeo.position.getY(i);
    const shade=.94-.47*smooth((y+.065)*10)-.19*exp(-((x-.24)**2+(y+.177)**2)/.014);
    bellyGeo.color.setXYZ(i,shade,shade,shade);
  }
  groom(belly,5200,.015);
  oval(anim,fabric(ivory,wool,.72),0,1.138,.024,.319,.144,.326,34,1.74);
  const tail=oval(anim,snow,0,.432,-.393,.106,.108,.123);
  groom(tail,760,.014);
  const hemAt=a=>.566-.031*sin(a)+.039*sin(a)**2-.011*sin(2*a);
  const breast=(x,y)=>.416-.69*x*x-.68*(y-.802)**2;
  function polo(a,v){
    const ca=cos(a),sa=sin(a),side=abs(sa);
    const crease=side**2*sin(pi*v)*(.018*sin(15*v+sa*2+5*ca)+.01*sin(24*v-4*sa+8*ca));
    const hem=hemAt(a);
    const y=hem+(1.148-hem)*v;
    const r=.518+.018*sin(v*pi*2)-.105*v**3+crease;
    const x=sa*r,z=.782*r*ca;
    const blend=ca<0?0:smooth((.238-Math.hypot(x,y-.804))/.075);
    const collarShadow=.51*exp(-((y-1.066-.039*ca)**2)/.009)+.34*exp(-((abs(x)-.24)**2+(y-.994)**2)/.009);
    const armpit=.38*exp(-((abs(x)-.468)**2+z*z+(y-.935)**2)/.047);
    const edge=ca>0?.48*exp(-((Math.hypot(x-.005,y-.789)-.144)**2)/.00054):0;
    return [x,y,z+blend*(breast(x,y)-z),(a/tau+.5)*11,v*2.25,max(.14,1-collarShadow-armpit-edge)];
  }
  panel(anim,yellow,96,40,(u,v)=>polo((u-.5)*tau,v),true);
  const cuff=fabric(amber,knit,1.31,0xffffff,false);
  ring(anim,cuff,a=>polo(a,0),.019,80);
  ring(anim,ochre,a=>polo(a,.052),.0033,80);
  // Follow the shirt's creases all the way around the nape.
  function collar(u,v){
    const a=1.33+u*(tau-2.66),ca=cos(a),hem=hemAt(a);
    const lower=1.013+.043*(1+ca)+.104*smooth((ca+.32)/.55);
    const y=lower+(1.214-lower)*v;
    const [x,,z]=polo(a,clamp((y-hem)/(1.148-hem)));
    const r=1.037+.019*sin(pi*v)-.068*smooth((y-1.15)*16);
    return [x*r,y,z*r,u*6.6,y*4.15,.84-.55*v];
  }
  panel(anim,blue,68,10,collar);
  thread(anim,binding,Array.from({length:41},(_,j)=>collar(j/40,0)),.005);
  for(const s of [-1,1]){
    function lapel(u,v){
      const x=(.019+.402*u)*(1-v)+(.197+.025*u)*v+.014*sin(pi*v);
      const y=(1.052+.153*u)*(1-v)+(.955-.004*u)*v+.018*sin(pi*v)+.037*sin(pi*u)*(1-v);
      const z=.42-1.15*x*x+.023*sin(pi*v)+.028*v+.012*sin(pi*u)*(1-v);
      return [x*s,y,z,(x+u*.025)*3.8,y*4.15,.32+.62*smooth(1.8*v)+.03*sin(pi*u)];
    }
    panel(anim,blue,22,14,lapel);
    const seam=[...Array.from({length:12},(_,i)=>lapel(0,i/12)),
      lapel(0,1),lapel(.6,1),...Array.from({length:13},(_,i)=>lapel(1,1-i/12))];
    thread(anim,binding,seam,.0072);
    thread(anim,ochre,[[s*.053,.944,.409],[s*.053,.998,.401],[s*.053,1.053,.39]],.0028);
  }
  oval(anim,yellow,0,.998,.399,.04,.04,.015,18);
  oval(anim,fabric(porcelain),0,1,.411,.032,.032,.012,22);
  for(const s of [-1,1])for(const d of [-1,1])oval(anim,dark,s*.008,1+d*.007,.423,.004,.004,.002,10);
  // One sewn badge, on the chest only, using the actual transparent O&M asset.
  const crest=group(anim,0,.80,0);crest.name='O&M / chest';
  function emblem(mat,dz){
    panel(crest,mat,56,9,(u,v)=>{
      const a=-tau*u,x=.139*v*cos(a),y=.139*v*sin(a),ink=mat.map===brand;
      return [x,y,breast(x,y+.8)+dz,.5+x/(ink?.278:.24),.5+y/(ink?.278:.24)];
    },true);
  }
  emblem(cream,.005);
  const print=fabric(porcelain,brand,1.04);print.alphaTest=.34;
  emblem(print,.008);
  ring(crest,fabric(azure,null,.91,0x91c4ba,false),a=>{
    const x=.137*cos(a),y=.137*sin(a);return [x,y,breast(x,y+.8)+.007];
  },.0074);
  for(const s of [-1,1]){
    const arm=group(anim,s*.405,1.042,.002);arms.push(arm);
    const paw=oval(arm,dark,0,-.306,.006,.159,.261,.16,36,1.32);
    groom(paw,2650,.015,true);
    panel(arm,yellow,44,18,(u,v)=>{
      const a=u*tau,r=.173+.013*sin(pi*v)+.008*sin(a*3+v*7)*v;
      return [r*sin(a),-.192+.273*v,r*cos(a),u*3.9,v*1.06,.96+.04*cos(a*3)];
    },true);
    oval(arm,yellow,0,.062,0,.169,.122,.172,28,3.48);
    panel(arm,yellow,44,5,(u,v)=>{
      const a=u*tau,r=.177+.004*sin(pi*v);
      return [sin(a)*r,-.208+.064*v,cos(a)*r,u*5.5,v*.11];
    },true);
    // Fold the sleeve in around the forearm to close the underside.
    panel(arm,yellow,44,3,(u,v)=>{
      const a=u*tau,r=.175-.054*v;
      return [sin(a)*r,-.205+.02*v,cos(a)*r,u*5.5,v*.16,.68-.54*v];
    },true);
    ring(arm,ochre,a=>[.178*sin(a),-.151,.178*cos(a)],.003);
    ring(arm,cuff,a=>[.175*sin(a),-.205,.175*cos(a)],.007);
    const leg=group(anim,s*.236,.502,.007);legs.push(leg);
    const shin=oval(leg,dark,0,-.11,.014,.198,.308,.216,38,1.52);
    groom(shin,2100,.015,true);
    const boot=group(leg,0,-.311,.046);boots.push(boot);
    const foot=oval(boot,dark,0,0,0,.192,.189,.246,40,1.43);
    const footColors=foot.geometry.attributes;
    for(let i=0;i<footColors.position.count;i++){
      const y=footColors.position.getY(i),q=1-.4*exp(-((y+.122)**2)/.00022)-.24*smooth(y*8);
      footColors.color.setXYZ(i,q,q,q);
    }
    groom(foot,3200,.016,true,'sole');
    function pad(cx,cz,rx,rz){
      panel(boot,cream,32,7,(u,v)=>{
        const a=-tau*u,x=cx+rx*v*cos(a),z=cz+rz*v*sin(a);
        const y=-.189*sqrt(max(.01,1-(x/.192)**2-(z/.246)**2));
        return [x,y-.009+.006*v*v,z,x*2.9+z*.56,z*3.2-x*.46];
      },true);
    }
    pad(0,-.035,.081,.056);
    for(let j=-1;j<=1;j++)pad(.078*j,.082-.033*abs(j),.026,.029);
  }
  // Diving equipment lives on the skeleton and follows the same ankle and head joints.
  const kit=group(anim),visor=group(head),flippers=[];
  const rubber=new T.MeshPhongMaterial({color:0x053745,shininess:24});
  const trim=new T.MeshPhongMaterial({color:0xffb625,shininess:36});
  const vinyl=new T.MeshPhongMaterial({color:0x099cb8,shininess:52});
  const lens=new T.MeshPhongMaterial({color:0x89ebff,transparent:true,opacity:.19,depthWrite:false,shininess:82});
  for(let i=0;i<2;i++){
    const side=i*2-1,shoe=group(boots[i],0,-.074,.046);flippers.push(shoe);
    oval(shoe,rubber,0,-.012,0,.205,.143,.237,16);
    oval(shoe,vinyl,0,-.243,.109,.179,.315,.071,18);
    oval(shoe,trim,0,-.47,.118,.142,.058,.06,18);
    for(const k of [-1,1])oval(shoe,trim,.112*k,-.29,.142,.014,.218,.019,10);
    const glass=group(visor,side*.242,-.017,front(.242,-.017)+.071);
    glass.rotation.y=side*.245;
    mesh(glass,new T.TorusGeometry(.185,.029,7,32),trim).scale.x=1.15;
    oval(glass,lens,0,0,.008,.209,.178,.043,20);
    oval(visor,vinyl,side*.667,.006,.056,.075,.048,.29,14);
    const tank=group(kit,side*.13,.795,-.45);
    oval(tank,vinyl,0,0,0,.126,.373,.135,20);
    mesh(tank,new T.CylinderGeometry(.128,.128,.35,14),trim);
    mesh(tank,new T.CylinderGeometry(.134,.134,.065,14),rubber);
    mesh(tank,new T.CylinderGeometry(.049,.049,.086,10),rubber,0,.371,0);
  }
  oval(visor,vinyl,0,-.036,front(0,-.036)+.089,.087,.036,.032);
  const goggles=new T.TorusGeometry(.712,.035,8,54);
  const strap=mesh(visor,goggles,vinyl,0,.003,-.037);strap.rotation.x=pi/2;strap.scale.y=.728;
  let phase=0,turn=0,landing=0,speed=0,delight=0,wait=0,welcome=0;
  return {body,arms,land(){landing=1},cheer(){delight=1},reset(){
    landing=delight=wait=welcome=speed=phase=0;
  },pose(p,t,dt,display,seat='',close=true,atStart=false,observer=null){
    const ride=!!seat,v=ride?0:Math.hypot(p.vx,p.vz),air=p.ground<0&&!ride&&!display;
    phase+=dt*v*2.14;
    speed+=(min(1,v/6)-speed)*(1-exp(-dt*20));
    landing=max(0,landing-dt*4.9);
    delight=max(0,delight-dt*2.25);
    wait=atStart?wait+dt:0;
    const hello=smooth((wait-3)*1.75)*smooth((5.8-wait)*1.75);
    welcome+=((atStart?hello:0)-welcome)*(1-exp(-dt*24));
    const target=display?.036+(p.previewYaw||0):p.facing-welcome*2.68;
    turn+=Math.atan2(sin(target-turn),cos(target-turn))*(dt>.18||ride?1:1-exp(-dt*24));
    body.rotation.y=turn;
    const wave=sin(phase),crunch=sin(landing*pi),stride=display||ride?0:speed,idle=sin(t*2.63);
    const jump=air?max(-1,min(1,p.vy/9)):0,happy=sin(delight*pi);
    const lift=air?0:stride*wave*wave;
    // Preview balances on the planted foot, with a small breathing cycle.
    // A separate ankle pivot turns the raised sole towards the viewer.
    const roll=display?-.103+.011*idle:.052*stride*wave+.028*welcome;
    anim.position.set(display?1.08*sin(roll):0,display?.027:.005*idle+.058*lift-.018*crunch,0);
    anim.scale.set(1+.047*crunch,1+.005*idle-.087*crunch+.018*happy,1+.04*crunch);
    anim.rotation.x=air?(p.swing?-.19:.08-.08*jump):.115*stride+.048*crunch;
    anim.rotation.z=roll;
    head.position.z=display?.054:.022;
    head.position.x=display?-.044:0;
    head.position.y=display?1.573:1.59;
    head.rotation.x=display?.008*idle:-.05*stride-.02*idle+.078*crunch-.065*happy-.076*jump-.255*welcome;
    head.rotation.y=display?.041+.024*cos(t*1.2):.054*wave*stride+.049*cos(t*1.6)-.425*welcome;
    if(observer&&!ride&&!air){
      const offset=observer.turn-turn;
      const attention=(1-speed)*smooth(.55+.62*cos(offset));
      head.rotation.y+=.43*sin(offset)*attention;
      head.rotation.x-=(observer.zoom<.8?.07:.23)*cos(offset)*attention;
    }
    head.rotation.z=display?.053+.009*idle:.031*wave*stride-.076*welcome+.049*happy;
    tail.position.x=.045*stride*sin(phase-.61);
    tail.position.y=.432+.012*idle-.022*crunch+.026*lift;
    const blink=smooth((abs((t+.76)%5.4-2.7)-.009)/.083);
    for(let i=0;i<2;i++){
      const s=i*2-1,step=s*wave*stride,lag=s*sin(phase-.64)*stride;
      const twitch=sin(2*pi*delight)*happy*(i?.8:1);
      eyes[i].rotation.y=s*.31+.022*sin(t*1.5);
      eyes[i].rotation.x=-.017*idle;
      eyes[i].scale.y=(.065+.935*blink)*(1-.12*happy);
      ears[i].rotation.z=s*(.12+.05*idle-.17*crunch+.125*twitch);
      ears[i].position.y=.338+(display?s*.012:0)+.018*lag+.005*idle-.043*crunch+.038*twitch;
      ears[i].position.x=s*(.508+.021*crunch+.008*lag);
      ears[i].rotation.x=.068*lag-.17*jump;
      legs[i].rotation.x=display?(i?.09:-.855+.031*idle):ride?-.94:air?(p.swing?.62+s*.35:s*(.86+.12*jump)-.1):step*1.05;
      legs[i].rotation.z=s*(display?.096:.037+.071*crunch);
      legs[i].position.y=display&&!i?.428:.502;
      legs[i].position.z=display&&!i?.267:.007;
      boots[i].rotation.x=display?(i?-.1:-.58):ride?-.18:air?-.23:-.31*max(0,-step);
      arms[i].rotation.order='ZXY';
      arms[i].rotation.z=s*(ride?.14:air?(p.swing?.15:1.36-.24*jump):.58+.061*idle+.14*crunch+.09*happy);
      arms[i].rotation.x=ride?-1.17:air?(p.swing?-2.62+p.swing.a:s*.34):(-step*1.04-.14);
      if(display){
        arms[i].rotation.z=s*(1.426+.039*sin(2.5*t+s));
        arms[i].rotation.x=-.116+.055*s;
      }else if(i===1&&welcome>0&&!air&&!ride){
        arms[i].rotation.z+=(1.99+.205*cos(6.2*t)-arms[i].rotation.z)*welcome;
        arms[i].rotation.x+=(-.58-arms[i].rotation.x)*welcome;
      }
    }
    const swimming=seat==='swim';
    kit.visible=visor.visible=swimming;
    for(const fin of flippers)fin.visible=swimming;
    if(swimming){
      const intensity=min(1,Math.hypot(p.vx,p.vy,p.vz)/6),stroke=t*4.65;
      head.rotation.x=-.77+.08*sin(stroke);head.position.z=.134;
      anim.rotation.z=.083*sin(stroke);
      for(let i=0;i<2;i++){
        const s=i*2-1,beat=stroke+i*pi,reach=.41+.54*intensity;
        arms[i].rotation.z=s*(1.39+reach*.77*cos(beat));
        arms[i].rotation.x=-.49+.87*reach*sin(beat);
        legs[i].rotation.x=.13+sin(beat*1.5+i*pi*.5)*(.19+intensity*.43);
        boots[i].rotation.x=.19+.27*cos(beat*1.5+i*pi*.5);
      }
    }
    // The strands are randomly distributed. Drawing a prefix preserves
    // coverage while reducing the triangle count at gameplay distances.
    const density=display?1:observer?4:8;
    for(const strand of pile){
      strand.visible=close;
      const g=strand.geometry;
      g.setDrawRange(0,6*Math.floor(g.index.count/(6*density)));
    }
  }};
};
})(window);
