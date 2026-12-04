import {kit} from '/lib_ru.js';
// 80 Молочница и кувшин (Эзоп): мечтала о покупках на выручку и разбила кувшин до рынка; деньги: покупка в долг под обещанную премию 100, премию урезали до 50 — долг 50 + проценты; правило: тратим только то, что уже пришло
// Цветовая идея: розовые «мечты» на солнечной дороге → холодный серо-синий после удара → спокойный зелёный правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- молочница (своя рисовка): голубое платье, белый фартук, косынка, коса; правая рука поднята к кувшину на голове
const maid=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.3;
 for(const s of[-1,1]){c.fillStyle='#6a4024';c.lineWidth=8;c.beginPath();c.roundRect(w*(.5+s*.09)-w*.07,h*.94,w*.14,h*.04,8);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#5aa0e0';c.beginPath();c.moveTo(w*.34,h*.47);c.lineTo(w*.66,h*.47);c.lineTo(w*.8,h*.95);c.lineTo(w*.2,h*.95);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffffff';c.beginPath();c.moveTo(w*.4,h*.56);c.lineTo(w*.6,h*.56);c.lineTo(w*.66,h*.9);c.lineTo(w*.34,h*.9);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ff7aa8';for(let i=0;i<3;i++){c.beginPath();c.arc(w*(.42+i*.08),h*.8,w*.018,0,7);c.fill()}
 for(const s of[-1,1]){let xx=.28,yy=.72;if(s>0&&mood!=='shock'&&mood!=='sad'){xx=.2;yy=.1}if(mood==='shock'){xx=.42;yy=.3}if(mood==='happy'&&s<0){xx=.34;yy=.38}if(mood==='sad'){xx=.18;yy=.66}
  c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.15),h*.5);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle='#5aa0e0';c.lineWidth=11;c.stroke();c.fillStyle='#f6cfa8';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.045,0,7);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#d89a3a';c.beginPath();c.moveTo(w*(hx+.13),h*(hy+.02));c.quadraticCurveTo(w*(hx+.3),h*(hy+.12),w*(hx+.22),h*(hy+.22));c.lineTo(w*(hx+.17),h*(hy+.2));c.quadraticCurveTo(w*(hx+.22),h*(hy+.1),w*(hx+.1),h*(hy+.04));c.closePath();c.fill();c.stroke();
 c.fillStyle='#f6cfa8';c.beginPath();c.arc(w*hx,h*hy,w*.19,0,7);c.fill();c.stroke();
 c.fillStyle='#ff5a7a';c.beginPath();c.arc(w*hx,h*(hy-.01),w*.2,PI*1.02,PI*1.98);c.lineTo(w*(hx+.2),h*(hy-.02));c.quadraticCurveTo(w*hx,h*(hy-.06),w*(hx-.2),h*(hy-.02));c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.arc(w*(hx-.12+i*.08),h*(hy-.075),w*.016,0,7);c.fill()}
 c.fillStyle='rgba(255,110,130,.45)';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.12),h*(hy+.035),w*.04,0,7);c.fill()}
 for(const s of[-1,1]){c.fillStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(w*(hx+s*.075),h*(hy-.005),w*.045,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+s*.075),h*(hy-.002),w*(mood==='shock'?.014:.022),0,7);c.fill()}
 c.lineWidth=8;c.strokeStyle=INK;
 if(mood==='sad'){for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.13),h*(hy-.05));c.lineTo(w*(hx+s*.04),h*(hy-.07));c.stroke()}c.beginPath();c.arc(w*hx,h*(hy+.11),w*.05,PI*1.15,PI*1.85);c.stroke();c.fillStyle='#8ad0ff';c.beginPath();c.arc(w*(hx+.11),h*(hy+.05),w*.02,0,7);c.fill()}
 else if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.09),w*.04,h*.025,0,0,7);c.fill();c.stroke()}
 else{c.fillStyle='#7a1a2a';c.beginPath();c.arc(w*hx,h*(hy+.07),w*.055,0,PI);c.closePath();c.fill();c.stroke()}};
const MD=['dream','happy','shock','sad'];const MM={};MD.forEach(md=>{MM[md]=drawn(1.1,2.0,maid(md));scene.add(MM[md]);MM[md].visible=false});
const BB=Object.values(MM);
const putM=(md,x,z,t,walk=0)=>{const m=MM[md];m.visible=true;m.position.set(x,Math.abs(Math.sin(t*(walk?7:2.6)))*(walk?.05:.02),z)};
// кувшин — настоящий 3D-предмет на голове (верх головы ≈ 1.75 м)
const jug=new THREE.Group();jug.add(cyl(.17,.3,'#d8783a',0,.15,0));jug.add(cyl(.12,.1,'#d8783a',0,.34,0));jug.add(cyl(.14,.03,'#ffffff',0,.395,0));jug.add(box(.36,.04,.04,'#f0e0c0',0,.2,0));jug.children.forEach(m=>m.castShadow=true);scene.add(jug);jug.visible=false;
const putJug=(x,y,z,rz=0)=>{jug.visible=true;jug.position.set(x,y,z);jug.rotation.set(0,0,rz)};
const shards=[];for(let i=0;i<14;i++){const R=rng(80+i);const m=box(.06+R()*.08,.05,.04+R()*.06,i%3?'#d8783a':'#b85a2a',0,0,0);m.castShadow=true;m.visible=false;scene.add(m);shards.push(m)}
const puddle=plane(1,1,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.95}),0,.015,0,-PI/2);scene.add(puddle);puddle.visible=false;
const smash=(t,t0,x,z)=>{const k=t-t0;shards.forEach((m,i)=>{const R=rng(300+i);const a=R()*PI*2,v=.8+R()*1.6;m.visible=k>0;if(k>0){const kk=Math.min(k,.7);m.position.set(x+Math.cos(a)*v*kk,Math.max(.03,.15+(2+R()*2)*kk-6*kk*kk),z+Math.sin(a)*v*kk);m.rotation.set(k*8*R(),k*6,k*5*R())}});puddle.visible=k>0;if(k>0){const s=.2+1.3*clamp(k*2.2);puddle.scale.set(s,s*.8,1);puddle.position.set(x,.015,z)}};
// ---------- 1. солнечная дорога к рынку
const gR=new THREE.Group();
gR.add(Object.assign(plane(120,120,lam('#8ad070'),0,0,0,-PI/2),{receiveShadow:true}));
const roadT=canvasTex(256,1024,(c,w,h)=>{c.fillStyle='#e8c890';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,80,40,.5)';c.lineWidth=5;const R=rng(5);for(let i=0;i<40;i++){c.beginPath();c.arc(R()*w,R()*h,4+R()*8,0,7);c.stroke()}c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(4,0);c.lineTo(4,h);c.moveTo(w-4,0);c.lineTo(w-4,h);c.stroke()});
gR.add(Object.assign(plane(3,80,lam('#fff',{map:roadT}),0,.01,-20,-PI/2),{receiveShadow:true}));
for(let i=0;i<22;i++){const z=6-i*2.2;for(const s of[-1,1]){const p=box(.1,.8,.1,'#8a5a30',s*2.2,.4,z);p.castShadow=true;gR.add(p)}gR.add(box(.06,.08,2.2,'#a86a38',-2.2,.6,z-1.1));gR.add(box(.06,.08,2.2,'#a86a38',2.2,.6,z-1.1))}
for(let i=0;i<14;i++){const R=rng(60+i);const x=(R()>.5?1:-1)*(5+R()*14),z=8-R()*50;const tr=cyl(.18,1.6,'#7a4a2a',x,.8,z);tr.castShadow=true;gR.add(tr);const cr=new THREE.Mesh(new THREE.SphereGeometry(1+R()*.6,10,8),lam(['#3aa04a','#2a8a3a','#5ab84a'][i%3]));cr.position.set(x,2.2,z);cr.castShadow=true;gR.add(cr)}
const market=new THREE.Group();market.add(box(6,2.6,2.5,'#f0e0c0',0,1.3,0));market.add(box(6.6,.25,3,'#c8302a',0,2.75,.3));market.add(K.stand(4,1.1,'#ffd23f',[{t:'РЫНОК',s:150,y:.52,c:'#15131a'}],0,3.6,1.3));market.position.set(0,0,-34);market.traverse(m=>{if(m.isMesh)m.castShadow=true});gR.add(market);
// пузыри мечты: монеты → цыплята → платье
const bubbles=[];const bub=(txt,col,x,y,z)=>{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.CircleGeometry(.62,40),new THREE.MeshBasicMaterial({map:label(512,512,col,[{t:txt,s:90,y:.5,c:'#15131a'}],{border:INK,bw:14}),transparent:true,side:THREE.DoubleSide}));g.add(m);g.position.set(x,y,z);gR.add(g);bubbles.push(g);return g};
bub('МОНЕТЫ','#ffd23f',-1.1,2.6,0);bub('ЦЫПЛЯТА','#fff07a',0,3.0,0);bub('ПЛАТЬЕ','#ffb0d0',1.1,2.6,0);
gR.add(new THREE.HemisphereLight('#fff','#7a9a6a',3.0));const rSun=sunRig(gR,[-8,14,8],[0,1,-2],'#fff1d9',2.6,14);addSet('road',gR);
const road=(t,{bub:nb=0,bz=0,bx=0,cold=0}={})=>{gR.visible=true;scene.background=new THREE.Color().lerpColors(new THREE.Color('#ffd0e8'),new THREE.Color('#9aa8c0'),cold);
 bubbles.forEach((b,i)=>{b.visible=i<nb;b.position.z=bz;b.position.x=bx+(i-1)*1.15;b.position.y=(i===1?3.1:2.6)+Math.sin(t*2+i)*.05;b.scale.setScalar(1);face(b)})};
// ---------- 2. магазин: покупка в долг под премию
const rB=K.room('rB','#c05a9a');
const counter=box(3,1,1,'#8a5a30',0,.5,-1.8);rB.g.add(counter);
const tv=new THREE.Group();tv.add(box(1.5,.95,.12,'#15131a',0,.5,0));tv.add(plane(1.36,.8,new THREE.MeshBasicMaterial({map:label(512,300,'#5ad0ff',[{t:'НОВОЕ',s:110,y:.5,c:'#15131a'}],{})}),0,.5,.065));tv.add(box(.3,.06,.3,'#333',0,.02,0));tv.position.set(-.5,1,-1.8);tv.traverse(m=>{if(m.isMesh)m.castShadow=true});rB.g.add(tv);
const tag=K.stand(1.1,.6,'#ffffff',[{t:'В ДОЛГ',s:60,y:.3,c:'#c8302a'},{t:'100',s:90,y:.72,c:'#15131a'}],.75,1.35,-1.25,-.2);rB.g.add(tag);
const sign=K.stand(2.2,.9,'#ffd23f',[{t:'ПРЕМИЯ 100?',s:110,y:.52,c:'#15131a'}],-1.6,2.2,-3.92);rB.g.add(sign);
const debtTag=K.stand(1.5,.8,'#ff5a3a',[{t:'ДОЛГ 50',s:100,y:.38,c:'#ffffff'},{t:'+ ПРОЦЕНТЫ',s:56,y:.78,c:'#ffffff'}],.9,1.55,-1.2,-.2);rB.g.add(debtTag);
const buyer=new Puppet('man',1.8);scene.add(buyer.m);buyer.hide();
const shop=(t,cold=0,debt=false)=>{resetRoom(rB);rB.col(cold,'#6a7a9a');tag.visible=!debt;debtTag.visible=debt};
// ---------- 3. поле «премия»: башни 100 и 50
const gP=new THREE.Group();
gP.add(Object.assign(plane(80,80,lam('#c8c0e0'),0,0,0,-PI/2),{receiveShadow:true}));
const gridT=canvasTex(1024,1024,(c,w,h)=>{c.fillStyle='#e0d8f0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(40,30,70,.35)';c.lineWidth=4;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}});
gP.add(Object.assign(plane(8,8,lam('#fff',{map:gridT}),0,.01,0,-PI/2),{receiveShadow:true}));
const tw=K.tower('#ffd23f',-1,0);gP.add(tw.g);tw.g.traverse(m=>{if(m.isMesh)m.castShadow=true});
const twD=K.tower('#ff5a3a',1.2,0);gP.add(twD.g);twD.g.traverse(m=>{if(m.isMesh)m.castShadow=true});
const labP=K.stand(1.7,.7,'#ffd23f',[{t:'ПРЕМИЯ',s:80,y:.52,c:'#15131a'}],-1,.5,1.0);gP.add(labP);
const labD=K.stand(1.7,.7,'#ff5a3a',[{t:'ДОЛГ',s:80,y:.52,c:'#ffffff'}],1.2,.5,1.0);gP.add(labD);
gP.add(new THREE.HemisphereLight('#fff','#7a7a9a',3.0));sunRig(gP,[-6,16,8],[0,1,0],'#fff1d9',2.4,10);addSet('prem',gP);
const prem=(t,p=10,d=10,cold=0)=>{gP.visible=true;scene.background=new THREE.Color().lerpColors(new THREE.Color('#f0d8ff'),new THREE.Color('#8a98b8'),cold);tw.set(p);twD.set(d)};
// ---------- 4. стол сверху: правило
const tR=K.makeTable('tR80','ПРАВИЛО',[['ТРАТИМ ТОЛЬКО','то, что уже на счёте'],['СНАЧАЛА ДЕНЬГИ','потом покупка']],'#b58a5e');
const table=(tb,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ДЛЯ КОШЕЛЬКА',0,9,-26,16,9,'#ffb0d0');K.billboard(city.g,'ДАЛЬШЕ','ГОРОДСКАЯ МЫШЬ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const mo=T('Молочница'),ms=T('и мечтала:'),pd=T('продам,'),kc=T('куплю цыплят,'),np=T('новое платье.'),th=T('Тряхнула головой —'),ir=T('и кувшин'),rz=T('разбился.'),
 pr=T('премию 100 —'),pk=T('покупаем'),vd=T('в долг на 100.'),ur=T('до 50.'),po=T('Покупка'),dl=T('а долг 50'),sp=T('с процентами.'),
 tt=T('тратим только то,'),sd=T('Сначала деньги,'),pp=T('потом покупка.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const RZ=rz+.05;
const jugOn=(x,z)=>putJug(x+.06,1.74,z);
const shots=[
{id:'hook',t0:0,t1:mo,out:'whipR',f(t,u){road(t);const z=lerp(2,0,u);putM('dream',0,z,t,1);jugOn(0,z);camPath(u,[-1.4,.7,z+3.6],[-.9,.9,z+2.7],[0,1.4,z],[0,1.55,z],[60,56],-.03);fx.draw=K.hook(['ТРАТИТЕ ПРЕМИЮ,','КОТОРОЙ ЕЩЁ НЕТ?'],-1,mo-.05,['#ffffff','#ffd23f'])}},
{id:'maid',t0:mo,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){road(t);putM('dream',0,0,t);jugOn(0,0);const a=lerp(-.8,.5,u);cam.position.set(Math.sin(a)*3,lerp(2.2,1.5,ease(u)),Math.cos(a)*3);look(0,1.5,0,54);fx.draw=K.big('КУВШИН',T('так и разбила'),S('s02')-.05,'#ffd23f',230,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'walk',t0:S('s03'),t1:ms,in:'whipL',out:'whipUp',f(t,u){road(t);const z=lerp(-1,-4,u);putM('happy',0,z,t,1);jugOn(0,z);linPath(u,[3.4,1.2,z+1.2],[3.2,1.3,z-1.4],[0,1.3,z],[0,1.4,z-1],[56,54],.02);fx.tags=[{txt:'НА РЫНОК',t:T('молоко на рынок'),xy:[.3,.18]}]}},
{id:'dream1',t0:ms,t1:kc,in:'whipUp',out:'whipR',f(t,u){road(t,{bub:t>pd?1:0,bz:-4});putM('dream',0,-4,t);jugOn(0,-4);camPath(u,[-.2,3.5,-2.0],[.3,3.1,-2.5],[.06,1.55,-4],[.06,1.6,-4],[56,52],.03);fx.draw=K.big('МЕЧТЫ...',ms,pd+.4,'#ffb0d0',200,.13)}},
{id:'dream2',t0:kc,t1:th,in:'whipR',out:'whipL',f(t,u){road(t,{bub:t>np?3:2,bz:-4});putM('dream',0,-4,t);jugOn(0,-4);camPath(u,[-.8,2.05,.6],[0,2.05,-.1],[0,2.05,-4],[0,2.05,-4],[60,60],.03)}},
{id:'break',t0:th,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){const c=ss(RZ,RZ+.4,t);road(t,{cold:c*.8});putM(t<ir?'happy':(t<RZ?'shock':'sad'),0,-4,t);
  const k=clamp((t-th)/(RZ-th));if(t<RZ){const tilt=Math.sin(Math.min(k,.5)*PI)*.5+ (k>.5?(k-.5)*2.6:0);putJug(.06+(k>.5?(k-.5)*1.1:0),1.74-(k>.5?Math.pow((k-.5)*2,2)*1.6:0),-4+(k>.5?(k-.5)*1.2:0),-tilt)}else jug.visible=false;
  smash(t,RZ,.6,-3.4);camPath(u,[-2.2,.5,-.4],[-1.6,.6,-1.2],[.2,1.0,-4],[.4,.4,-3.5],[58,54],.04);shake(t,RZ,.16,.7);const h=t-RZ;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[.6,.05,-3.4],a:clamp(h*3),seed:80}}fx.draw=K.big('РАЗБИЛСЯ',RZ,S('s04')-.05,'#ff5a3a',220,.13)}},
{id:'bonus',t0:S('s04'),t1:pk,in:'zoom',out:'whipR',f(t,u){shop(t);buyer.pose(-1.7,-1.0,{expr:'smile',aR:[1.2,.4],blink:1});linPath(u,[-2.2,1.5,3.2],[-.6,1.8,2.6],[-1.6,2.0,-3.9],[-1.2,1.8,-3],[60,58],.02);fx.draw=K.big('ПРЕМИЯ 100',pr,pk-.05,'#ffd23f',200,.13)}},
{id:'buy',t0:pk,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){shop(t);buyer.pose(-1.6,-1.0,{expr:'smile',aR:[.9,.3],propR:'card'});camPath(u,[1.8,1.3,1.4],[1.1,1.45,.1],[.2,1.2,-1.6],[.7,1.35,-1.25],[56,50],-.02);fx.tags=[{txt:'В ДОЛГ',t:vd,xy:[.3,.16]}]}},
{id:'cut',t0:S('s05'),t1:po,in:'whipUp',out:'whipL',f(t,u){const k=ss(ur-.1,ur+.4,t);const p=Math.round(lerp(10,5,k));prem(t,p,10,k*.6);const a=lerp(-.5,.4,u);cam.position.set(Math.sin(a)*7.5,lerp(4.5,2.6,ease(u)),Math.cos(a)*7.5);look(0,1.6,0,56);shake(t,ur+.3,.1,.4);fx.draw=K.big(t<ur?'100':'100 → 50',S('s05'),po-.05,t<ur?'#ffd23f':'#ff5a3a',220,.13)}},
{id:'debt',t0:po,t1:dl,in:'whipL',out:'whipR',f(t,u){shop(t,.4);buyer.pose(-1.6,-1.0,{expr:'shock',aR:[.6,.2],propR:'card'});const a=lerp(.6,-.2,u);cam.position.set(Math.sin(a)*3.4-.4,lerp(1.9,1.5,ease(u)),-1.6+Math.cos(a)*3.4);look(-.4,1.3,-1.6,56);fx.draw=K.big('УЖЕ ВАША',T('уже ваша,'),dl-.05,'#ffffff',200,.13)}},
{id:'debt2',t0:dl,t1:S('s06'),in:'whipR',out:'whipUp',f(t,u){shop(t,.8,true);buyer.pose(-1.6,-1.0,{expr:'rage',aR:[2.2,.4],aL:[2.2,.4]});camPath(u,[1.1,1.1,2.8],[.9,1.4,1.6],[.9,1.5,-1.2],[.9,1.55,-1.2],[56,50],.0);shake(t,sp,.12,.5);if(t>sp)fx.flash=Math.max(0,.6-(t-sp)*3)}},
{id:'rule1',t0:S('s06'),t1:sd,in:'whipUp',out:'whipL',f(t,u){table(tR,[t>tt-.1?1:0,0],'#7dffb8','#9ae0b8');topv(u,-.4,.25,10.6,9.0,.6,0,-.4,60);fx.draw=K.big('ТОЛЬКО ТО, ЧТО ПРИШЛО',tt,sd-.05,'#ffffff',110,.13)}},
{id:'rule2',t0:sd,t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table(tR,[1,t>sd+.2?1:0],'#7dffb8','#9ae0b8');topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['СНАЧАЛА ДЕНЬГИ,','ПОТОМ ПОКУПКА'],sd+.05,S('s07')-.05,['#ffffff','#7dffb8'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){road(t);putM('happy',0,-1,t);jugOn(0,-1);camPath(u,[-1.3,1.3,1.8],[-.8,1.35,1.2],[0,1.2,-1],[0,1.25,-1],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});buyer.hide();jug.visible=false;shards.forEach(m=>m.visible=false);puddle.visible=false;f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
