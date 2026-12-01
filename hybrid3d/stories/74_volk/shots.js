import {kit} from '/lib_ru.js';
// 74 Мальчик, который кричал «Волк!» (Эзоп): пастушку перестали верить; друг занял 20 + 20 + 20 = 60 и ни разу не вернул; правило: пока не вернул прошлый долг — новый не даю, и даю только сумму, которую готов подарить
// Цветовая идея: солнечный зелёный луг → тревожный красный «беды» и расписок → спокойная бирюза правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink,talk}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,hx,hy,mood,sp=.08,iris=INK)=>{c.lineWidth=9;c.strokeStyle=INK;c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*hy,w*(mood==='shock'?.055:.045),0,7);c.fill();c.stroke()}
 c.fillStyle=iris;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*(hy+.005),w*.022,0,7);c.fill()}};
// ---------- пастушок (своя рисовка): соломенная шляпа, зелёная рубаха, посох
const boy=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.45,hy=.27;
 c.strokeStyle='#7a4a1a';c.lineWidth=14;c.beginPath();c.moveTo(w*.86,h*.97);c.lineTo(w*.86,h*.2);c.arc(w*.79,h*.2,w*.07,0,PI,true);c.stroke();c.strokeStyle=INK;c.lineWidth=11;
 for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=24;c.beginPath();c.moveTo(w*(hx+s*.07),h*.7);c.lineTo(w*(hx+s*.09),h*.95);c.stroke();c.strokeStyle='#8a6a3a';c.lineWidth=12;c.stroke();c.fillStyle='#4a2a1a';c.fillRect(w*(hx+s*.09)-w*.055,h*.94,w*.11,h*.04)}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#3aa85a';c.beginPath();c.moveTo(w*(hx-.18),h*.43);c.lineTo(w*(hx+.18),h*.43);c.lineTo(w*(hx+.21),h*.73);c.lineTo(w*(hx-.21),h*.73);c.closePath();c.fill();c.stroke();
 c.fillStyle='#8a4a2a';c.fillRect(w*(hx-.2),h*.6,w*.4,h*.03);
 const arms=mood==='shout'?[[.06,.33],[.06,.33]]:mood==='laugh'?[[.32,.62],[.37,.25]]:[[.34,.3],[.37,.3]];
 [-1,1].forEach((s,i)=>{const [ax,ay]=arms[i];const ex=hx+s*ax;c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.moveTo(w*(hx+s*.16),h*.46);c.lineTo(w*ex,h*ay);c.stroke();c.strokeStyle='#3aa85a';c.lineWidth=10;c.stroke();c.fillStyle='#f2c8a0';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*ex,h*ay,w*.036,0,7);c.fill();c.stroke()});c.lineWidth=11;
 c.fillStyle='#f2c8a0';c.beginPath();c.arc(w*hx,h*hy,w*.19,0,7);c.fill();c.stroke();
 c.fillStyle='#f0d060';c.beginPath();c.ellipse(w*hx,h*(hy-.1),w*.32,h*.035,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(w*(hx-.15),h*(hy-.1));c.quadraticCurveTo(w*hx,h*(hy-.25),w*(hx+.15),h*(hy-.1));c.closePath();c.fill();c.stroke();c.fillStyle='#c83a2a';c.fillRect(w*(hx-.15),h*(hy-.135),w*.3,h*.022);
 c.fillStyle='#f08a7a';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.12),h*(hy+.07),w*.03,0,7);c.fill()}
 eyes(c,w,h,hx,hy+.02,mood,.075);c.lineWidth=8;
 if(mood==='shout'||mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.06,h*.04,0,0,7);c.fill();c.stroke()}else{c.fillStyle='#7a1a2a';c.beginPath();c.arc(w*hx,h*(hy+.07),w*.075,0,PI);c.closePath();c.fill();c.stroke()}};
// ---------- волк (своя рисовка): серый, жёлтые глаза, зубы
const wolf=(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const G='#7a8494';
 for(const s of[-1,1])for(const k of[.14,.3]){c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.moveTo(w*(.5+s*k),h*.62);c.lineTo(w*(.5+s*k),h*.96);c.stroke();c.strokeStyle=G;c.lineWidth=10;c.stroke()}c.lineWidth=11;
 c.fillStyle=G;c.beginPath();c.moveTo(w*.82,h*.5);c.quadraticCurveTo(w*.98,h*.35,w*.95,h*.2);c.quadraticCurveTo(w*.86,h*.42,w*.78,h*.55);c.fill();c.stroke();
 c.beginPath();c.ellipse(w*.5,h*.58,w*.36,h*.13,0,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){c.fillStyle=G;c.beginPath();c.moveTo(w*(.5+s*.06),h*.2);c.lineTo(w*(.5+s*.17),h*.02);c.lineTo(w*(.5+s*.2),h*.24);c.closePath();c.fill();c.stroke()}
 c.fillStyle=G;c.beginPath();c.ellipse(w*.5,h*.3,w*.22,h*.15,0,0,7);c.fill();c.stroke();
 c.fillStyle='#c8ced8';c.beginPath();c.ellipse(w*.5,h*.4,w*.13,h*.07,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.35,w*.04,h*.022,0,0,7);c.fill();
 c.fillStyle='#fff';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(w*(.5+i*.035-.015),h*.43);c.lineTo(w*(.5+i*.035),h*.465);c.lineTo(w*(.5+i*.035+.015),h*.43);c.fill()}
 c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.moveTo(w*.38,h*.43);c.lineTo(w*.62,h*.43);c.stroke();
 eyes(c,w,h,.5,.26,'angry',.08,'#e8b020');c.lineWidth=9;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.03),h*.215);c.lineTo(w*(.5+s*.14),h*.19);c.stroke()}};
// ---------- овечка
const sheep=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=10;for(const s of[-1,1])for(const k of[.18,.32]){c.lineWidth=16;c.beginPath();c.moveTo(w*(.5+s*k),h*.6);c.lineTo(w*(.5+s*k),h*.96);c.stroke()}c.lineWidth=10;
 c.fillStyle='#fff';const R=rng(5);for(let i=0;i<9;i++){const a=i/9*PI*2;c.beginPath();c.arc(w*(.5+Math.cos(a)*.27),h*(.5+Math.sin(a)*.17),w*.13,0,7);c.fill();c.stroke()}c.beginPath();c.ellipse(w*.5,h*.5,w*.3,h*.18,0,0,7);c.fill();
 c.fillStyle='#2a2a33';c.beginPath();c.ellipse(w*.2,h*.38,w*.11,h*.13,-.3,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(w*.17,h*.35,w*.03,0,7);c.fill()};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const CH={b:mk(boy,['shout','laugh','shock'],1.4,2.1)};
const WO=drawn(2.0,1.5,wolf);scene.add(WO);WO.visible=false;
const SH=[];for(let i=0;i<7;i++){const m=drawn(1.1,.8,sheep);scene.add(m);m.visible=false;SH.push(m)}
const BB=[...Object.values(CH.b),WO,...SH];
const put=(md,x,z,t,bob=1)=>{const m=CH.b[md];m.visible=true;m.position.set(x,Math.abs(Math.sin(t*3.4))*.04*bob,z)};
const SHP=[[-2.4,-1.2],[2.2,-1.8],[-1.2,-3.2],[1.4,-.6],[3.4,-3.6],[-3.4,-3.0],[.2,-4.4]];
const flock=(t,scat=0)=>SH.forEach((m,i)=>{const R=rng(70+i);const [x,z]=SHP[i];m.visible=true;m.position.set(x+(R()-.5)*scat*6,Math.abs(Math.sin(t*2+i))*.03,z+scat*(2+R()*3))});
// villagers
const vil=[['man',1.85,'#c0302a','#3a2a1a'],['woman',1.75,'#6a4fa3','#8a5a2a'],['big',1.95,'#e8a020','#2a1a1a']].map(([k,h,col,hair])=>{const p=new Puppet(k,h);scene.add(p.m);p.hide();return{p,col,hair}});
const crowd=(t,k,expr='angry')=>vil.forEach((v,i)=>v.p.pose(lerp(-9+i*1.2,-3.2+i*1.1,k),lerp(4+i*.6,1.4+i*.5,k),{col:v.col,hair:v.hair,expr,walk:Math.sin(t*9+i)*(k<1?1:0),aL:[.6,.4],aR:i===1?[1.4,1.0]:[.6,.4],blink:blink(t,i*.3),look:1}));
// ---------- 1. луг
const gV=new THREE.Group();
const grassT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#6ac24a';c.fillRect(0,0,w,h);const R=rng(17);for(let i=0;i<300;i++){c.strokeStyle=`rgba(40,${120+R()*50},40,.7)`;c.lineWidth=3;const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(R()-.5)*8,y-12);c.stroke()}},{wrap:true});grassT.repeat.set(30,30);
gV.add(Object.assign(plane(300,300,lam('#fff',{map:grassT}),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<9;i++){const R=rng(30+i);const hl=new THREE.Mesh(new THREE.SphereGeometry(7+R()*6,16,10),lam(i%2?'#4aa83a':'#5ab84a',{flatShading:true}));hl.scale.y=.35;hl.position.set((R()-.5)*80,-.5,-28-R()*30);gV.add(hl)}
for(let i=0;i<12;i++){const R=rng(300+i);const s=i%2?1:-1;const tr=new THREE.Group();tr.add(cyl(.16,1.4,'#6a3a1a',0,.7,0));const cr=new THREE.Mesh(new THREE.SphereGeometry(1.1+R()*.4,10,8),lam('#2a8a3a',{flatShading:true}));cr.position.y=2.2;tr.add(cr);tr.position.set(s*(6+R()*12),0,-6-R()*16);tr.traverse(o=>{if(o.isMesh)o.castShadow=true});gV.add(tr)}
for(let i=0;i<14;i++){const x=-6.5+i;gV.add(box(.14,1.0,.14,'#8a5a2a',x,.5,1.0+(i%2)*.02));}gV.add(box(14,.12,.08,'#a8703a',0,.75,1.0),box(14,.12,.08,'#a8703a',0,.4,1.0));
const village=new THREE.Group();[[-10,6,'#e8d0a0'],[-13,3,'#f0c090']].forEach(([x,z,c])=>{village.add(box(3,2.2,3,c,x,1.1,z));const r=new THREE.Mesh(new THREE.ConeGeometry(2.5,1.6,4),lam('#a8302a',{flatShading:true}));r.position.set(x,3.0,z);r.rotation.y=PI/4;village.add(r)});village.traverse(o=>{if(o.isMesh)o.castShadow=true});gV.add(village);
const vSign=K.stand(1.6,.8,'#ffd23f',[{t:'ДЕРЕВНЯ',s:52,y:.55,c:'#15131a'}],-7,1.6,2.6,.5);gV.add(vSign);
gV.add(new THREE.HemisphereLight('#fff','#4a7a3a',3.2));const vSun=sunRig(gV,[-8,16,10],[0,0,-1],'#fff1d0',2.4,16);addSet('meadow',gV);
const meadow=(t,{dusk=0}={})=>{gV.visible=true;scene.background=new THREE.Color().lerpColors(new THREE.Color('#9fd8ff'),new THREE.Color('#c8503a'),dusk)};
// ---------- 2. стол сверху: телефон, расписки, итог, штамп
const gD=new THREE.Group();
const wood=canvasTex(1024,1024,(c,w,h)=>{const R=rng(74);for(let i=0;i<8;i++){const x=i*w/8,v=R()*26;c.fillStyle=`rgb(${150+v},${100+v*.7},${60+v*.4})`;c.fillRect(x,0,w/8,h);c.strokeStyle='rgba(50,25,10,.75)';c.lineWidth=4;c.strokeRect(x,-5,w/8,h+10)}},{wrap:true});wood.repeat.set(6,6);
gD.add(Object.assign(plane(40,40,lam('#fff',{map:wood}),0,0,0,-PI/2),{receiveShadow:true}));
const scr=(lines,bg)=>canvasTex(440,840,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';lines.forEach(([t,s,y,col,bub])=>{if(bub){c.fillStyle=bub;c.beginPath();c.roundRect(30,h*y-50,w-60,100,24);c.fill()}c.fillStyle=col;c.font=`800 ${s}px Pop`;c.fillText(t,w/2,h*y,w-60)})});
const SC={ask:scr([['ДРУГ',60,.1,'#fff'],['ЗАЙМИ 20',54,.3,'#15131a','#fff'],['ДО ПЯТНИЦЫ!',48,.45,'#15131a','#fff'],['ЕЩЁ 20?',54,.62,'#15131a','#fff'],['И ЕЩЁ…',54,.79,'#15131a','#fff']],'#2a6ac8'),
 zero:scr([['БАЛАНС',64,.32,'#fff'],['0',260,.6,'#ff5a3a']],'#15131a')};
const phone=new THREE.Group();phone.add(box(2.2,.14,4.2,'#15131a',0,.07,0));const pScr=plane(1.96,3.8,new THREE.MeshBasicMaterial({map:SC.ask}),0,.15,0,-PI/2);phone.add(pScr);phone.traverse(o=>{if(o.isMesh)o.castShadow=true});gD.add(phone);
const iou=(x,z,r)=>{const m=plane(1.8,1.2,new THREE.MeshBasicMaterial({map:label(360,240,'#fff6e8',[{t:'РАСПИСКА',s:38,y:.24,c:'#15131a'},{t:'20',s:110,y:.66,c:'#c8302a'}],{border:INK,bw:8})}),x,.2,z,-PI/2);m.rotation.z=r;gD.add(m);return m};
const IO=[iou(-2.4,-1.2,.14),iou(2.4,-.4,-.12),iou(-2.3,1.3,-.08)];const IOz=IO.map(b=>b.position.clone());
const total=plane(2.4,1.0,new THREE.MeshBasicMaterial({map:label(480,200,'#ffd23f',[{t:'ИТОГО 60',s:96,y:.55,c:'#15131a'}],{border:INK,bw:10})}),2.3,.22,1.9,-PI/2);gD.add(total);
const stamp=plane(3.6,1.4,new THREE.MeshBasicMaterial({map:label(720,280,'rgba(0,0,0,0)',[{t:'ВОЗВРАТ: 0',s:120,y:.55,c:'#d0173a'}],{border:'#d0173a',bw:18}),transparent:true}),0,.3,.2,-PI/2);stamp.rotation.z=.18;gD.add(stamp);
const deb=[];for(let i=0;i<16;i++){const m=box(.16,.16,.16,i%2?'#c8302a':'#fff6e8',0,0,0);m.visible=false;gD.add(m);deb.push(m)}
gD.add(new THREE.HemisphereLight('#fff','#8a7a6a',3.0));sunRig(gD,[-5,22,6],[0,0,-1],'#fff1d9',2.4,12);addSet('desk74',gD);
const desk=(t,{s='ask',ious=[99,99,99],tot=0,st=-1,boom=-1,bg='#2a2a48'}={})=>{gD.visible=true;scene.background=new THREE.Color(bg);pScr.material.map=SC[s];
 IO.forEach((b,i)=>{const k=ss(ious[i],ious[i]+.35,t);b.visible=k>0;b.position.set(IOz[i].x,lerp(3,.2+i*.01,k),IOz[i].z)});total.visible=tot>0;
 const ks=st>=0?ss(st,st+.15,t):0;stamp.visible=ks>0;stamp.scale.setScalar(lerp(2.2,1,ks));
 deb.forEach((m,i)=>{const R=rng(800+i);const k=boom>=0?t-boom:-1;m.visible=k>0&&k<1.4;if(m.visible){m.position.set((R()-.5)*k*6,.3+k*(2+R()*3)-6*k*k,(R()-.5)*k*5);m.rotation.set(k*9*R(),k*7,0)}})};
// ---------- 3. комната: друг просит
const rD=K.room('rD','#5ab0c8');
const fr=new Puppet('man',1.85);const FR={col:'#e8a020',hair:'#3a2a1a'};const me=new Puppet('woman',1.8);const ME={col:'#2a6ac8',hair:'#8a5a2a'};[fr,me].forEach(p=>{scene.add(p.m);p.hide()});
const sign=K.stand(1.7,1.0,'#fff3d0',[{t:'ДО',s:54,y:.3,c:'#15131a'},{t:'ПЯТНИЦЫ!',s:58,y:.7,c:'#c8302a'}],-1.75,2.4,-3.95);rD.g.add(sign);
const room=(t,u=0)=>{resetRoom(rD);rD.col(u,'#c8302a')};
// ---------- 4. правило
const tR=K.makeTable('tR74','ПРАВИЛО',[['НЕ ВЕРНУЛ — НЕ ДАЮ','новый долг только после старого'],['ДАЮ, СКОЛЬКО НЕ ЖАЛКО','сумму, которую готов подарить']],'#b58a5e');
const rule=(t,hl)=>{tR.g.visible=true;scene.background=new THREE.Color('#8ad8d0');tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set('#7dffd8')})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ЗАЙМОВ',0,9,-26,16,9,'#7dffd8');K.billboard(city.g,'ДАЛЬШЕ','ВОРОНА И КУВШИН',0,9,24,16,9,'#ffd23f');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const pb=T('Пастушок из басни'),vk=T('«Волк!»'),zr=T('звал людей зря.'),ak=T('А когда пришёл'),nv=T('настоящий волк,'),nk=T('никто'),
 d20=T('Друг занял 20'),p2=T('Потом'),p3=T('Потом ещё'),it=T('Итого 60,'),vz=T('возврата.'),nb=T('настоящая беда,'),vu=T('вы уже'),ip=T('и помочь'),
 pv=T('пока не вернул'),nd=T('новый не даю.'),id2=T('И даю только'),pd=T('подарить.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const shots=[
{id:'hook',t0:0,t1:pb,out:'whipR',f(t,u){meadow(t);put('shout',0,0,t);flock(t);camPath(u,[1.2,.8,5.0],[.6,1.0,3.8],[0,1.2,0],[0,1.25,0],[60,56],-.03);fx.draw=K.hook(['ДРУГ ПРОСИТ','В 3-Й РАЗ?'],-1,pb-.05)}},
{id:'cry',t0:pb,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){meadow(t);put('shout',-.2,0,t);flock(t);const a=lerp(-.7,-.1,u);cam.position.set(Math.sin(a)*4.2,lerp(4.0,1.5,ease(u)),Math.cos(a)*4.2);cam.lookAt(0,1.3,-.3);cam.fov=56;cam.updateProjectionMatrix();shake(t,vk,.08,.4);fx.draw=K.big('ВОЛК!',vk-.05,S('s02')-.05,'#ff5a3a',260,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'run',t0:S('s03'),t1:ak,in:'whipL',out:'whipR',f(t,u){meadow(t);put(t>zr?'laugh':'shout',0,0,t);flock(t);crowd(t,ss(S('s03'),zr+.3,t),t>zr?'shock':'angry');const a=lerp(.9,.35,u);cam.position.set(Math.sin(a)*13,lerp(9,5,ease(u)),Math.cos(a)*13);cam.lookAt(-2,.8,1.5);cam.fov=55;cam.updateProjectionMatrix();fx.draw=K.big('ЗРЯ',zr,ak-.05,'#ffd23f',240,.13)}},
{id:'wolf',t0:ak,t1:nk,in:'whipR',out:'whipUp',f(t,u){meadow(t,{dusk:.5});flock(t,ss(nv,nv+1,t)*.4);WO.visible=true;WO.position.set(lerp(-6,-2.4,ss(ak,nv+.3,t)),0,-1.8);put('shock',1.2,.4,t);camPath(u,[-4.4,1.9,4.6],[-3.4,1.6,3.4],[-3.0,.7,-1.8],[-2.4,.8,-1.8],[56,50],.03);shake(t,nv,.1,.5);fx.draw=K.big('НАСТОЯЩИЙ ВОЛК',nv-.05,nk-.05,'#ff5a3a',120,.13)}},
{id:'alone',t0:nk,t1:S('s04'),in:'whipUp',out:'zoom',f(t,u){meadow(t,{dusk:.7});put('shock',0,0,t,0);flock(t,.6);{const a=lerp(-.5,.4,u);cam.position.set(Math.sin(a)*6.5,lerp(8,5,ease(u)),Math.cos(a)*6.5);cam.lookAt(0,.6,-.8);cam.fov=56;cam.updateProjectionMatrix()};fx.draw=K.big('НИКТО',nk,S('s04')-.05,'#ffffff',220,.13)}},
{id:'debt',t0:S('s04'),t1:d20,in:'zoom',out:'whipUp',f(t,u){room(t,0);fr.pose(-.6,-1.6,{...FR,expr:'sly',aR:[1.7+.2*Math.sin(t*5),.6],aL:[.3,.2],talk:talk(t),blink:blink(t),look:1});me.pose(1.0,-1.2,{...ME,expr:'neutral',aL:[.3,.2],aR:[.3,.2],blink:blink(t,.4),look:-1});camPath(u,[0,3.2,3.6],[.3,1.6,2.6],[.2,1.2,-2.4],[.2,1.3,-2.2],[60,56],0);fx.draw=K.big('С ДОЛГАМИ ТАК ЖЕ',S('s04')+.05,d20-.05,'#ffd23f',110,.13)}},
{id:'iou1',t0:d20,t1:p2,in:'whipUp',out:'whipL',f(t,u){desk(t,{ious:[d20+.1,99,99]});topv(u,-.3,.15,9.6,8.6,0,0,.3,60);fx.draw=K.big('20 ДО ПЯТНИЦЫ',d20+.1,p2-.05,'#ffffff',130,.13)}},
{id:'iou2',t0:p2,t1:p3,in:'whipL',out:'whipR',f(t,u){desk(t,{ious:[-9,p2+.3,99]});topv(u,.15,-.2,9.0,8.4,.4,0,.1,60);fx.draw=K.big('+20',p2+.3,p3-.05,'#ff8a5a',240,.13)}},
{id:'iou3',t0:p3,t1:it,in:'whipR',out:'whipUp',f(t,u){desk(t,{ious:[-9,-9,p3+.3]});topv(u,-.2,.3,8.8,9.8,0,0,.3,60);fx.draw=K.big('+20',p3+.3,it-.05,'#ff8a5a',240,.13)}},
{id:'boom',t0:it,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){const h=t-vz;desk(t,{ious:[-9,-9,-9],tot:1,st:vz-.15,boom:vz,bg:'#3a1a2a'});topv(u,.3,-.1,8.0,6.6,.3,0,.6,62);shake(t,vz,.35,.7);if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.3,.2],a:clamp(h*3),seed:74}}fx.draw=K.big(t<vz?'60':'ВОЗВРАТ 0',it+.05,S('s06')-.05,'#ff5a3a',t<vz?300:160,.13)}},
{id:'trouble',t0:S('s06'),t1:vu,in:'whipL',out:'whipR',f(t,u){room(t,ss(S('s06'),nb+.3,t));fr.pose(-.4,-1.6,{...FR,expr:'shock',aL:[2.2,.6],aR:[2.2,.6],blink:false,look:1});camPath(u,[-1.6,1.0,2.6],[-1.0,1.4,1.4],[-.4,1.4,-1.6],[-.4,1.5,-1.6],[58,52],.03);fx.draw=K.big('НАСТОЯЩАЯ БЕДА',nb-.05,vu-.05,'#ffffff',120,.13)}},
{id:'nobelieve',t0:vu,t1:ip,in:'whipR',out:'whipUp',f(t,u){room(t,1);me.pose(.6,-1.2,{...ME,expr:'angry',aL:[1.2,-1.4],aR:[1.2,-1.4],blink:blink(t),look:-1});fr.pose(-1.4,-2.2,{...FR,expr:'shock',aL:[1.6,.4],aR:[1.6,.4],blink:false,look:1});linPath(u,[2.4,1.3,2.2],[1.4,1.5,1.4],[.4,1.4,-1.4],[.5,1.45,-1.3],[56,52],-.02);fx.draw=K.big('НЕ ПОВЕРИТЕ',vu+.05,ip-.05,'#ff5a3a',150,.13)}},
{id:'zero',t0:ip,t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){desk(t,{s:'zero',ious:[-9,-9,-9],bg:'#3a1a2a'});topv(u,-.4,.2,7.0,5.0,0,0,0,58);fx.draw=K.big('ПОМОЧЬ НЕЧЕМ',ip+.05,S('s07')-.05,'#ffffff',120,.13)}},
{id:'rule1',t0:S('s07'),t1:id2,in:'whipL',out:'zoom',f(t,u){rule(t,[t>pv-.1,0]);topv(u,-.4,.25,10.6,9.0,.6,0,0,60);fx.draw=K.big('НЕ ВЕРНУЛ? НЕ ДАЮ',nd-.6,id2-.05,'#ffffff',100,.13)}},
{id:'rule2',t0:id2,t1:S('s08'),in:'zoom',out:'whipUp',f(t,u){rule(t,[0,1]);topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['ДАЙ СТОЛЬКО,','СКОЛЬКО НЕ ЖАЛКО'],id2+.05,S('s08')-.05,['#ffffff','#7dffd8'])}},
{id:'next',t0:S('s08'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){meadow(t);put('laugh',0,1.6,t);flock(t);camPath(u,[1.0,1.0,7.2],[.2,1.1,6.0],[0,1.1,1.0],[0,1.15,1.0],[56,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>m.visible=false);fr.hide();me.hide();vil.forEach(v=>v.p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
