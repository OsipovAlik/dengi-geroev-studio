import {kit} from '/lib_ru.js';
// 91 Колобок (русская народная сказка): ушёл от зайца, волка и медведя; лиса похвалила песенку и попросила сесть к ней на носок — и съела.
// Деньги: лесть и спешка — инструменты продавца; когда хвалят, мы меньше считаем.
// Расчёт: телефон 120 «только сегодня» против 100 в соседнем магазине: (120−100)/100 = 20% переплаты.
// Правило: хвалят и торопят — пауза на сутки, сравни цену в трёх местах, прочитай договор.
// Цветовая идея: тёплый жёлтый лес колобка → хитрый оранжевый лисы и продавца → спокойный зелёный честной цены.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a',ORANGE='#f07a1a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,hx,hy,dx,r,look=0,shock=0)=>{for(const s of[-1,1]){const ex=w*(hx+s*dx),ey=h*hy;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+look*w*r*.4,ey+2,w*r*(shock?.3:.5),0,7);c.fill()}c.lineWidth=9};
// колобок (своя рисовка): румяный круглый, весёлый или испуганный
const kolo=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;
 c.fillStyle='#f5b83a';c.beginPath();c.arc(w*.5,h*.52,w*.42,0,7);c.fill();c.stroke();c.fillStyle='#e8952a';c.globalAlpha=.5;c.beginPath();c.arc(w*.62,h*.66,w*.22,0,7);c.fill();c.globalAlpha=1;
 eyes(c,w,h,.5,.44,.13,.08,0,mood==='shock');c.fillStyle='#ff7a6a';c.globalAlpha=.7;for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.24),h*.58,w*.06,0,7);c.fill()}c.globalAlpha=1;
 c.lineWidth=8;c.beginPath();if(mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*.66,w*.07,h*.06,0,0,7);c.fill();c.stroke()}else{c.moveTo(w*.38,h*.62);c.quadraticCurveTo(w*.5,h*.74,w*.62,h*.62);c.stroke()}};
// лиса (своя рисовка): сидит, большая голова, белая грудка, хвост
const fox=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle=ORANGE;c.beginPath();c.moveTo(w*.66,h*.9);c.quadraticCurveTo(w*.98,h*.86,w*.9,h*.56);c.quadraticCurveTo(w*.86,h*.72,w*.66,h*.78);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(w*.9,h*.58,w*.045,0,7);c.fill();c.stroke();
 c.fillStyle=ORANGE;c.beginPath();c.ellipse(w*.5,h*.76,w*.2,h*.2,0,0,7);c.fill();c.stroke();c.fillStyle='#fff6e8';c.beginPath();c.ellipse(w*.5,h*.74,w*.1,h*.14,0,0,7);c.fill();c.lineWidth=5;c.stroke();c.lineWidth=9;
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.96,w*.06,h*.025,0,0,7);c.fill()}
 c.fillStyle=ORANGE;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.1),h*.24);c.lineTo(w*(.5+s*.24),h*.06);c.lineTo(w*(.5+s*.27),h*.28);c.closePath();c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.moveTo(w*(.5+s*.2),h*.13);c.lineTo(w*(.5+s*.235),h*.1);c.lineTo(w*(.5+s*.245),h*.2);c.closePath();c.fill();c.fillStyle=ORANGE}
 c.beginPath();c.arc(w*.5,h*.33,w*.25,0,7);c.fill();c.stroke();
 c.fillStyle='#fff6e8';c.beginPath();c.moveTo(w*.3,h*.38);c.quadraticCurveTo(w*.5,h*.52,w*.7,h*.38);c.quadraticCurveTo(w*.5,h*.45,w*.3,h*.38);c.fill();c.lineWidth=5;c.stroke();c.lineWidth=9;
 const half=mood==='sly';for(const s of[-1,1]){const ex=w*(.5+s*.1),ey=h*.3;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.05,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*.022,0,7);c.fill();if(half){c.fillStyle=ORANGE;c.beginPath();c.arc(ex,ey,w*.052,PI,0);c.fill();c.stroke()}c.lineWidth=9}
 c.fillStyle=INK;c.beginPath();c.arc(w*.5,h*.39,w*.03,0,7);c.fill();
 c.lineWidth=7;c.beginPath();if(mood==='open'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*.45,w*.07,h*.035,0,0,7);c.fill();c.stroke()}else{c.moveTo(w*.42,h*.43);c.quadraticCurveTo(w*.5,h*.47,w*.6,h*.42);c.stroke()}};
// звери (своя рисовка): заяц, волк, медведь
const beast=(kind)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const col={hare:'#d8d8e0',wolf:'#7a7a8a',bear:'#8a5a2a'}[kind];
 c.fillStyle=col;c.beginPath();c.ellipse(w*.5,h*.74,w*.2,h*.22,0,0,7);c.fill();c.stroke();c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.96,w*.06,h*.025,0,0,7);c.fill()}
 c.fillStyle=col;if(kind==='hare'){for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.09),h*.12,w*.05,h*.12,s*.15,0,7);c.fill();c.stroke()}}else if(kind==='wolf'){for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.08),h*.22);c.lineTo(w*(.5+s*.2),h*.06);c.lineTo(w*(.5+s*.24),h*.26);c.closePath();c.fill();c.stroke()}}else{for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.17),h*.18,w*.07,0,7);c.fill();c.stroke()}}
 c.beginPath();c.arc(w*.5,h*.34,w*.23,0,7);c.fill();c.stroke();eyes(c,w,h,.5,.31,.09,.045,0,0);c.fillStyle=INK;c.beginPath();c.arc(w*.5,h*.4,w*.03,0,7);c.fill();c.lineWidth=6;c.beginPath();c.moveTo(w*.43,h*.45);c.quadraticCurveTo(w*.5,h*.42,w*.57,h*.45);c.stroke()};
const KO={};for(const md of['happy','shock'])KO[md]=drawn(.5,.5,kolo(md));
const FX={};for(const md of['sly','smile','open'])FX[md]=drawn(1.1,1.4,fox(md));
const BS={};for(const k of['hare','wolf','bear'])BS[k]=drawn(.9,k==='hare'?1.2:1.15,beast(k));
const BB=[...Object.values(KO),...Object.values(FX),...Object.values(BS)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z)=>{m.visible=true;m.position.set(x,y,z)};
// ---------- 1. лес: тропинка и поляна
const gF=new THREE.Group();
gF.add(Object.assign(plane(300,300,lam('#5a9a3a'),0,0,0,-PI/2),{receiveShadow:true}));
const path=plane(40,1.6,lam('#d8b878'),0,.02,0,-PI/2);path.receiveShadow=true;gF.add(path);
for(let i=0;i<80;i++){const R=rng(500+i);const x=-25+R()*50,z=R()<.6?-(2.2+R()*14):(9+R()*8);const tr=new THREE.Group();tr.add(cyl(.18,1.4,'#5a3a1a',0,.7,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(.9+R()*.4,2.4+R(),7),lam(['#2a7a32','#3a8a3a','#226a2a'][i%3],{flatShading:true}));cr.position.y=2.4;tr.add(cr);tr.position.set(x,0,z);tr.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gF.add(tr)}
const stump=cyl(.45,.5,'#8a5a2a',14,.25,-.9);stump.castShadow=true;gF.add(stump);
gF.add(new THREE.HemisphereLight('#fff','#5a7a3a',3.0));sunRig(gF,[-10,30,12],[0,0,0],'#fff0c8',2.5,30);addSet('forest91',gF);
const forest=(bg='#9ad0f0')=>{gF.visible=true;scene.background=new THREE.Color(bg)};
const KX=(t,t0,t1)=>lerp(-12,10,clamp((t-t0)/(t1-t0)));
// ---------- 2. магазин: прилавок, телефон, табличка «только сегодня»
const rS=K.room('rS91','#e8a050');
const counter=box(3.4,1.0,1.0,'#8a4a2a',0,.5,-1.6);counter.castShadow=true;counter.receiveShadow=true;rS.g.add(counter);
const phoneM=new THREE.Group();phoneM.add(box(.5,.06,.9,'#20222a',0,0,0));phoneM.add(plane(.44,.82,new THREE.MeshBasicMaterial({color:'#6ac0f0'}),0,.035,0,-PI/2));phoneM.position.set(0,1.04,-1.6);phoneM.traverse(m=>{if(m.isMesh)m.castShadow=true});rS.g.add(phoneM);
const tag=K.stand(.9,.45,'#fff8e8',[{t:'120',s:90,y:.55,c:RED}],.75,1.02,-1.3);tag.rotation.x=-PI/2;rS.g.add(tag);
const today=K.stand(3.0,.9,RED,[{t:'ТОЛЬКО СЕГОДНЯ!',s:84,y:.55,c:'#ffffff'}],0,2.4,-3.93);rS.g.add(today);
const seller=new Puppet('woman',1.7);scene.add(seller.m);seller.hide();const buyer=new Puppet('man',1.75);scene.add(buyer.m);buyer.hide();
const shop=(t,red=0)=>{resetRoom(rS);rS.col(red,'#f06a2a')};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 3. улица с двумя ларьками: 120 и 100
const gM=new THREE.Group();
gM.add(Object.assign(plane(200,200,lam('#d8cbb8'),0,0,0,-PI/2),{receiveShadow:true}));
const kiosk=(x,col,price,sub,sc)=>{const g=new THREE.Group();g.add(box(3,2.2,2,'#f4ead8',0,1.1,0));g.add(box(3.4,.18,1.2,col,0,2.3,1.2));g.add(box(2.6,.9,.1,'#cfe8f8',0,1.4,1.02));g.add(box(3,.9,1.0,col,0,.45,1.4));
 const b=K.stand(2.6,1.2,'#ffffff',[{t:price,s:200,y:.45,c:sc},...(sub?[{t:sub,s:62,y:.86,c:sc}]:[])],0,3.2,.2);g.add(b);g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});g.position.set(x,0,-2);gM.add(g);return g};
const kA=kiosk(-3,ORANGE,'120','ТОЛЬКО СЕГОДНЯ',RED),kB=kiosk(3,GREEN,'100','',GREEN);
for(let i=0;i<10;i++){const R=rng(60+i);const h=4+R()*6;const b=box(4,h,4,['#b8a8c8','#a8c0d0','#d0b8a0'][i%3],-22+i*5,h/2,-9);b.castShadow=true;b.receiveShadow=true;gM.add(b)}
const plus=K.stand(3.2,1.3,'#ffffff',[{t:'+20%',s:190,y:.55,c:RED}],-3,5.3,-1.6);gM.add(plus);
const mdeb=[];{const geo=new THREE.CylinderGeometry(.1,.1,.03,14);for(let i=0;i<24;i++){const R=rng(800+i);const m=new THREE.Mesh(geo,lam(GOLD));m.castShadow=true;m.userData={v:[(R()-.5)*5,2+R()*4,(R()-.5)*3+1],r:R()*12};m.visible=false;gM.add(m);mdeb.push(m)}}
gM.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gM,[-8,20,12],[0,0,0],'#fff0d0',2.4,16);addSet('market91',gM);
const market=(t,{pl=0,boom=-1}={})=>{gM.visible=true;scene.background=new THREE.Color('#a8d8f0');plus.visible=pl>0;plus.scale.setScalar(Math.max(.01,pl));
 mdeb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(-3+v[0]*k*.4,Math.max(.03,2.4+v[1]*k-4.9*k*k),-1+v[2]*k*.4);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 4. правило
const tR=K.makeTable('tR91','ПРАВИЛО',[['ПАУЗА НА СУТКИ','не решай под похвалу'],['3 ЦЕНЫ','сравни в трёх местах'],['ДОГОВОР','прочитай до оплаты']],'#c58a4e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПРОТИВ ЛИСЫ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЩУКА И КОТ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const tk=T('Так Колобка'),ot=T('от зайца,'),vo=T('волка'),im=T('и медведя.'),al=T('А лиса'),pp=T('похвалила песенку'),ip=T('и попросила'),sn=T('сесть на носок.'),
 lsp=T('Лесть и спешка —'),kh=T('когда нас хвалят,'),ms=T('мы меньше считаем.'),t120=T('Телефон за 120'),sm=T('а в соседнем магазине —'),z100=T('за 100.'),ku=T('Купил'),p20=T('переплатил 20%.'),
 pz=T('возьми паузу'),sc=T('сравни цену'),pd=T('и прочитай договор.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
// колобок на носу лисы: чуть ближе к камере
const onNose=(fx_,fz)=>{const dx=cam.position.x-fx_,dz=cam.position.z-fz,l=Math.hypot(dx,dz)||1;return[fx_+dx/l*.35,.78,fz+dz/l*.35]};
const FXP=[14,0,-.9];
const shots=[
{id:'hook',t0:0,t1:tk,out:'whipR',f(t,u){shop(t,.1);seller.pose(-.9,-2.3,{expr:'sly',col:ORANGE,aR:[1.6,.5],talk:1,blink:blink(t)});show(KO.happy,.6,1.0,-1.4);camPath(u,[1.2,1.6,1.8],[.8,1.5,1.0],[.2,1.3,-1.8],[.2,1.3,-1.9],[58,54],.03);fx.draw=K.hook(['ХВАЛЯТ','И ТОРОПЯТ?'],-1,tk-.05,['#ffffff','#ffd23f'])}},
{id:'eaten',t0:tk,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){forest();show(FX.open,FXP[0],0,FXP[1]);camPath(u,[FXP[0]+.9,.9,2.4],[FXP[0]+.4,.95,1.8],[FXP[0],.9,FXP[1]],[FXP[0],.9,FXP[1]],[54,50],-.03);const p=onNose(FXP[0],FXP[1]);const k=ss(tk+.3,tk+.9,t);show(KO.shock,p[0],lerp(p[1],1.2,k),p[2]);KO.shock.scale.setScalar(Math.max(.01,1-k));fx.draw=K.big('КОЛОБОК',tk+.05,S('s02')-.05,'#ffd23f',170,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'run',t0:S('s03'),t1:im,in:'whipL',out:'whipR',f(t,u){forest();const x=KX(t,S('s03'),al);show(KO.happy,x,Math.abs(Math.sin(t*10))*.12,0);KO.happy.rotation.z=0;show(BS.hare,KX(ot+.4,S('s03'),al),0,-1.4);show(BS.wolf,KX(vo+.4,S('s03'),al),0,-1.4);linPath(u,[x-4,3.6,6.5],[x-2,2.2,4.6],[x,0,-.4],[x+.4,.3,-.4],[58,54],.04);fx.tags=[{txt:'ЗАЯЦ',t:ot,xy:[.22,.12]},{txt:'ВОЛК',t:vo,xy:[.5,.12]}]}},
{id:'bear',t0:im,t1:al,in:'whipR',out:'whipL',f(t,u){forest();const x=KX(t,S('s03'),al);show(KO.happy,x,Math.abs(Math.sin(t*10))*.12,0);const bxp=KX(im+.4,S('s03'),al);show(BS.bear,bxp,0,-1.4);cam.position.set(x-.6,.7,3.0);look(x+.6,.6,-.6,54);fx.tags=[{txt:'МЕДВЕДЬ',t:im,xy:[.5,.12]}]}},
{id:'fox',t0:al,t1:ip,in:'whipL',out:'zoom',f(t,u){forest('#f0c890');show(FX[t>pp?'smile':'sly'],FXP[0],0,FXP[1]);show(KO.happy,FXP[0]-1.1,0,FXP[1]+.4);camPath(u,[FXP[0]-.4,.5,3.4],[FXP[0]-.2,.7,2.6],[FXP[0]-.3,.8,FXP[1]],[FXP[0]-.3,.85,FXP[1]],[56,50],.03);fx.tags=[{txt:'ЛЕСТЬ',t:pp,xy:[.5,.12]}]}},
{id:'nose',t0:ip,t1:S('s04'),in:'zoom',out:'whipUp',f(t,u){forest('#f0a870');show(FX[t>sn+.6?'open':'sly'],FXP[0],0,FXP[1]);const a=lerp(.7,-.4,u);cam.position.set(FXP[0]+Math.sin(a)*2.6,lerp(.9,1.2,u),FXP[1]+Math.cos(a)*2.6);look(FXP[0],.9,FXP[1],54);const p=onNose(FXP[0],FXP[1]);const k=ss(ip,sn,t);show(KO.happy,lerp(FXP[0]-1.1,p[0],k),lerp(0,p[1],k)+Math.sin(k*PI)*.5,lerp(FXP[1]+.4,p[2],k));fx.draw=K.big('НА НОСОК',sn,S('s04')-.05,'#ffffff',170,.13)}},
{id:'flatter',t0:S('s04'),t1:kh,in:'whipUp',out:'zoom',f(t,u){shop(t,.4);seller.pose(-.9,-2.3,{expr:'smile',col:ORANGE,aR:[2.0,.4],aL:[1.4,.6],talk:1,blink:blink(t)});buyer.pose(.5,-.3,{expr:'smile',col:'#3a6aa8',blink:blink(t+.3)});const a=lerp(-.5,.3,u);cam.position.set(Math.sin(a)*3.8,lerp(1.5,1.8,u),-.8+Math.cos(a)*3.8);look(.1,1.4,-1.4,58);fx.draw=K.hook(['ЛЕСТЬ','+ СПЕШКА'],lsp+.05,kh-.05,['#ffffff','#ffb060'])}},
{id:'count',t0:kh,t1:S('s05'),in:'zoom',out:'whipR',f(t,u){shop(t,.6);topv(u,-.4,.5,3.4,2.4,.2,1.04,-1.5,56);fx.draw=K.big('МЕНЬШЕ СЧИТАЕМ',ms,S('s05')-.05,'#ffffff',120,.13)}},
{id:'market',t0:S('s05'),t1:ku,in:'whipR',out:'whipL',f(t,u){market(t);const x=lerp(-3.4,3.2,ss(sm-.2,z100+.2,t));cam.position.set(x,2.6,6.4);look(x,2.6,-2,60);fx.draw=K.big('СРАВНИ',z100+.1,ku-.05,'#ffffff',150,.13)}},
{id:'overpay',t0:ku,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){const b=p20+.1;market(t,{pl:ss(b,b+.2,t),boom:b});camPath(u,[1,4.5,13],[-.4,3.8,10],[0,2.6,-2],[-1,3.0,-2],[58,56],.02);shake(t,b,.22,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[-3,.02,0],a:clamp(h*3),seed:91}}}},
{id:'rule',t0:S('s06'),t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){table([t>pz-.1?1:0,t>sc-.1?1:0,t>pd-.1?1:0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.5,0,.6,60);shake(t,pd,.05,.3)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){forest('#f0b880');show(FX.sly,FXP[0],0,FXP[1]);camPath(u,[FXP[0]+1.2,.8,3.2],[FXP[0]+.6,.9,2.6],[FXP[0],.9,FXP[1]],[FXP[0],.9,FXP[1]],[54,50],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});seller.hide();buyer.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
