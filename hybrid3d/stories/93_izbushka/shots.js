import {kit} from '/lib_ru.js';
// 93 Заюшкина избушка (русская народная сказка): у лисы ледяная избушка растаяла весной, она попросилась к зайцу в лубяную — и выгнала хозяина.
// Деньги: карта, телефон, имя в договоре — та же избушка: пустил «на минутку», а долг на тебе.
// Расчёт: 1000 под 30% годовых на 2 года, аннуитет: r=2,5% в месяц, n=24, платёж = 1000·0,025/(1−1,025^−24) ≈ 55,9; всего ≈ 1342 → «около 1340».
// Правило: карту, телефон и имя не давай никому; хочешь помочь — дай сумму, которую готов не вернуть.
// Цветовая идея: холодный голубой лёд лисы → тёплое дерево заячьей избушки → красный долга → зелёный правила.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a',ORANGE='#f07a1a',ICE='#a8e0ff';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// заяц (своя рисовка): светло-серый, длинные уши, крупная голова
const hare=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const col='#e4e4ec';
 c.fillStyle=col;c.beginPath();c.ellipse(w*.5,h*.78,w*.2,h*.18,0,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(w*.72,h*.84,w*.07,0,7);c.fill();c.stroke();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.97,w*.07,h*.022,0,0,7);c.fill()}
 for(const s of[-1,1]){c.fillStyle=col;c.beginPath();c.ellipse(w*(.5+s*.1),h*.17,w*.06,h*.15,s*(mood==='sad'?.6:.12),0,7);c.fill();c.stroke();c.fillStyle='#f0a8b8';c.beginPath();c.ellipse(w*(.5+s*.1),h*.18,w*.025,h*.1,s*(mood==='sad'?.6:.12),0,7);c.fill()}
 c.fillStyle=col;c.beginPath();c.arc(w*.5,h*.42,w*.24,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){const ex=w*(.5+s*.1),ey=h*.39;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.06,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+3,w*(mood==='shock'?.018:.028),0,7);c.fill();
  if(mood==='sad'){c.beginPath();c.moveTo(ex-s*w*.07,ey-h*.06);c.lineTo(ex+s*w*.04,ey-h*.075);c.stroke()}c.lineWidth=9}
 c.fillStyle='#f08aa0';c.beginPath();c.arc(w*.5,h*.47,w*.025,0,7);c.fill();c.lineWidth=6;c.beginPath();
 if(mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*.53,w*.04,h*.03,0,0,7);c.fill();c.stroke()}else if(mood==='sad'){c.moveTo(w*.44,h*.535);c.quadraticCurveTo(w*.5,h*.5,w*.56,h*.535);c.stroke()}else{c.moveTo(w*.44,h*.51);c.quadraticCurveTo(w*.5,h*.55,w*.56,h*.51);c.stroke()}
 c.fillStyle='#fff';c.fillRect(w*.475,h*.5,w*.05,h*.03);c.strokeRect(w*.475,h*.5,w*.05,h*.03)};
// лиса (своя рисовка): стоит, рыжая, белый кончик хвоста, хитрые глаза
const fox=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle=ORANGE;c.beginPath();c.moveTo(w*.34,h*.86);c.quadraticCurveTo(w*.02,h*.84,w*.1,h*.5);c.quadraticCurveTo(w*.18,h*.7,w*.36,h*.74);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(w*.1,h*.52,w*.05,0,7);c.fill();c.stroke();
 c.fillStyle=ORANGE;c.beginPath();c.ellipse(w*.52,h*.76,w*.18,h*.2,0,0,7);c.fill();c.stroke();c.fillStyle='#fff6e8';c.beginPath();c.ellipse(w*.52,h*.74,w*.09,h*.13,0,0,7);c.fill();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.52+s*.09),h*.97,w*.06,h*.022,0,0,7);c.fill()}
 c.fillStyle=ORANGE;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.52+s*.1),h*.24);c.lineTo(w*(.52+s*.22),h*.06);c.lineTo(w*(.52+s*.26),h*.28);c.closePath();c.fill();c.stroke()}
 c.beginPath();c.arc(w*.52,h*.34,w*.24,0,7);c.fill();c.stroke();c.fillStyle='#fff6e8';c.beginPath();c.moveTo(w*.32,h*.39);c.quadraticCurveTo(w*.52,h*.52,w*.72,h*.39);c.quadraticCurveTo(w*.52,h*.46,w*.32,h*.39);c.fill();
 for(const s of[-1,1]){const ex=w*(.52+s*.1),ey=h*.31;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.05,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+w*.01,ey+2,w*.022,0,7);c.fill();if(mood!=='beg'){c.fillStyle=ORANGE;c.beginPath();c.arc(ex,ey,w*.053,PI,0);c.fill();c.stroke()}c.lineWidth=9}
 if(mood==='beg'){c.lineWidth=5;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.52+s*.04),h*.24);c.lineTo(w*(.52+s*.15),h*.26);c.stroke()}}
 c.fillStyle=INK;c.beginPath();c.arc(w*.52,h*.4,w*.03,0,7);c.fill();c.lineWidth=7;c.beginPath();
 if(mood==='angry'){c.fillStyle='#7a1a1a';c.ellipse(w*.52,h*.46,w*.08,h*.035,0,0,7);c.fill();c.stroke();c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.52+s*.05),h*.435);c.lineTo(w*(.52+s*.03),h*.46);c.lineTo(w*(.52+s*.07),h*.44);c.fill()}}else{c.moveTo(w*.44,h*.44);c.quadraticCurveTo(w*.52,h*(mood==='beg'?.42:.48),w*.62,h*.43);c.stroke()}};
const HR={};for(const md of['happy','shock','sad'])HR[md]=drawn(.8,1.2,hare(md));
const FX={};for(const md of['sly','beg','angry'])FX[md]=drawn(1.0,1.3,fox(md));
const BB=[...Object.values(HR),...Object.values(FX)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z)=>{m.visible=true;m.position.set(x,y,z)};
// ---------- 1. лесная поляна: ледяная избушка лисы и лубяная зайца
const gF=new THREE.Group();
const snowM=lam('#f4f8ff');const grassM=lam('#6aaa4a');const ground=plane(300,300,snowM,0,0,0,-PI/2);ground.receiveShadow=true;gF.add(ground);
const path=plane(1.6,30,lam('#d8c8a8'),0,.02,6,-PI/2);path.receiveShadow=true;gF.add(path);
const hut=(mat,roofMat)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(2.6,2,2.2),mat);b.position.y=1;g.add(b);const r=new THREE.Mesh(new THREE.ConeGeometry(2.2,1.4,4),roofMat);r.rotation.y=PI/4;r.position.y=2.7;g.add(r);g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return g};
const iceMat=new THREE.MeshLambertMaterial({color:ICE,transparent:true,opacity:.85});
const iceHut=hut(iceMat,new THREE.MeshLambertMaterial({color:'#d8f2ff',transparent:true,opacity:.85,flatShading:true}));iceHut.position.set(-3.2,0,-3);gF.add(iceHut);
const iceE=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6,2,2.2)),new THREE.LineBasicMaterial({color:INK}));iceE.position.y=1;iceHut.add(iceE);
const puddle=new THREE.Mesh(new THREE.CircleGeometry(2,32),lam('#6ab8e8'));puddle.rotation.x=-PI/2;puddle.position.set(-3.2,.03,-3);gF.add(puddle);
const logHut=hut(lam('#c8904a'),lam('#7a4a2a',{flatShading:true}));logHut.position.set(2.2,0,-3);gF.add(logHut);
for(let i=0;i<5;i++){const l=box(2.64,.04,2.24,'#5a3a1a',0,.35+i*.38,0);logHut.add(l)}
const door=box(.8,1.3,.06,'#6a3a1a',2.2,.65,-1.88);gF.add(door);const win=box(.6,.5,.06,'#ffe08a',2.9,1.3,-1.88);gF.add(win);
for(let i=0;i<60;i++){const R=rng(500+i);const x=-30+R()*60,z=-9-R()*20;const tr=new THREE.Group();tr.add(cyl(.18,1.4,'#5a3a1a',0,.7,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(1+R()*.4,2.6+R(),7),lam(['#2a7a32','#3a8a3a','#226a2a'][i%3],{flatShading:true}));cr.position.y=2.5;tr.add(cr);tr.position.set(x,0,z);tr.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gF.add(tr)}
gF.add(new THREE.HemisphereLight('#fff','#8a9aaa',3.0));sunRig(gF,[-10,26,14],[0,0,-3],'#fff4dc',2.4,22);addSet('forest93',gF);
// melt: 0 зима → 1 весна (лёд растаял)
const forest=(t,{melt=0,bg='#b8dcf4'}={})=>{gF.visible=true;scene.background=new THREE.Color(bg);ground.material=melt>.5?grassM:snowM;iceHut.scale.set(1,Math.max(.02,1-melt),1);iceHut.visible=melt<.98;puddle.visible=melt>.1;puddle.scale.setScalar(.4+melt*.8)};
// ---------- 2. внутри заячьей избушки
const rH=K.room('rH93','#d8a868');
const stove=box(1.4,1.6,1.2,'#f0ece0',-2.0,.8,-3.2);stove.castShadow=true;rH.g.add(stove);
const inside=(t,red=0)=>{resetRoom(rH);rH.col(red,'#e0502a')};
// ---------- 3. «избушка» сегодня: карта, телефон, паспорт на столе
const tD=K.makeTable('tD93','КРЕДИТНЫЙ ДОГОВОР',[['ЗАЁМЩИК: ТЫ','платить — тебе'],['СУММА: 1000','под 30% на 2 года'],['ПОДПИСЬ','твоё имя']],'#a87a4a');
const card=box(.86,.03,.54,'#2a6ad0',-1.6,.05,-2.2);tD.g.add(card);const chip=box(.16,.01,.12,GOLD,-1.85,.07,-2.25);tD.g.add(chip);
const phone=new THREE.Group();phone.add(box(.5,.06,.95,'#20222a',0,0,0));phone.add(plane(.44,.86,new THREE.MeshBasicMaterial({color:'#6ac0f0'}),0,.035,0,-PI/2));phone.position.set(1.8,.05,-2.2);phone.traverse(m=>{if(m.isMesh)m.castShadow=true});tD.g.add(phone);
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 4. площадь: 1000 → около 1340
const gT=new THREE.Group();gT.add(Object.assign(plane(200,200,lam('#d8cbb8'),0,0,0,-PI/2),{receiveShadow:true}));
const twA=K.tower(GREEN,-1.6,-2);twA.g.scale.setScalar(1.5);gT.add(twA.g);const twB=K.tower(RED,1.6,-2);gT.add(twB.g);
const sA=K.stand(2.4,1.0,'#ffffff',[{t:'1000',s:170,y:.55,c:GREEN}],-1.6,5.4,-2);gT.add(sA);
const sB=K.stand(2.6,1.0,'#ffffff',[{t:'≈1340',s:160,y:.55,c:RED}],1.6,7.0,-2);gT.add(sB);
for(let i=0;i<10;i++){const R=rng(60+i);const h=5+R()*7;const b=box(4,h,4,['#b8a8c8','#a8c0d0','#d0b8a0'][i%3],-22+i*5,h/2,-11);b.castShadow=true;b.receiveShadow=true;gT.add(b)}
const deb=[];{const geo=new THREE.BoxGeometry(.5,.16,.32);for(let i=0;i<26;i++){const R=rng(700+i);const m=new THREE.Mesh(geo,lam(i%3?RED:GOLD));m.castShadow=true;m.userData={v:[(R()-.5)*7,2+R()*4,(R()-.5)*4+1],r:R()*12};m.visible=false;gT.add(m);deb.push(m)}}
const payer=new Puppet('man',1.8);scene.add(payer.m);payer.hide();
gT.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gT,[-8,22,12],[0,0,-2],'#fff0d0',2.4,16);addSet('tower93',gT);
const towers=(t,{a=10,b=0,bs=1,sb=0,boom=-1,bg='#a8d8f0'}={})=>{gT.visible=true;scene.background=new THREE.Color(bg);twA.set(a);twB.set(b);twB.g.scale.set(1.5,1.5*bs,1.5);sB.visible=sb>0;sB.scale.setScalar(Math.max(.01,sb));
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(1.6+v[0]*k*.5,Math.max(.08,5+v[1]*k-4.9*k*k),-2+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 5. правило
const tR=K.makeTable('tR93','ПРАВИЛО',[['КАРТА И ТЕЛЕФОН','только твои'],['ИМЯ В ДОГОВОРЕ','не одалживай'],['ПОМОЧЬ?','дай сумму, которую не жалко']],'#c58a4e');
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО: ДОМ И ДЕНЬГИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ВОЛК И ЯГНЁНОК',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const zt=T('Заяц тоже'),pl=T('пустил лису'),ul=T('У лисы растаяла'),li=T('ледяная избушка.'),op=T('Она попросилась'),kz=T('к зайцу погреться —'),iv=T('и выгнала хозяина.'),
 tk=T('Твоя карта,'),tf=T('телефон'),im=T('или имя в договоре —'),ti=T('та же избушка:'),dl=T('а долг'),
 k1=T('Кредит на 1000'),p30=T('под 30%'),y2=T('на 2 года —'),o13=T('около 1340'),dp=T('Друг перестал платить —'),pt=T('платишь ты.'),
 kt=T('карту, телефон'),nd=T('не давай никому,'),hp=T('Хочешь помочь —'),ds=T('дай сумму,'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:zt,out:'whipR',f(t,u){forest(t,{melt:1,bg:'#c8e4f4'});show(HR.happy,1.4,0,-1.2);show(FX.beg,2.9,0,-1.0);camPath(u,[1.6,1.3,2.6],[1.9,1.1,1.9],[2.0,.9,-1.3],[2.1,.85,-1.3],[56,50],.03);fx.draw=K.hook(['КРЕДИТ','НА ТВОЁ ИМЯ?'],-1,zt-.05,['#ffffff','#ffd23f'])}},
{id:'hero',t0:zt,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){forest(t,{melt:1,bg:'#c8e4f4'});show(HR.happy,1.4,0,-1.2);show(FX.sly,2.6,0,-1.6);const a=lerp(-.5,.4,u);cam.position.set(2+Math.sin(a)*3.4,lerp(1.0,1.3,u),-1.3+Math.cos(a)*3.4);look(2,.9,-1.4,54);fx.draw=K.big('НА МИНУТКУ',T('на минутку.'),S('s02')-.05,'#ffd23f',150,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'ice',t0:S('s03'),t1:op,in:'whipL',out:'whipR',f(t,u){const m=ss(li-.2,op-.1,t);forest(t,{melt:m,bg:m>.5?'#c8e4f4':'#a8d0f0'});show(FX[m>.6?'beg':'sly'],-3.2,0,-.9);camPath(u,[-6.5,2.6,4.6],[-4.6,1.6,3.0],[-3.2,1.0,-3],[-3.2,.8,-2.4],[58,54],.03);fx.draw=K.big('РАСТАЯЛА',li+.3,op-.05,'#ffffff',160,.13)}},
{id:'ask',t0:op,t1:iv,in:'whipR',out:'zoom',f(t,u){forest(t,{melt:1,bg:'#c8e4f4'});show(FX.beg,lerp(-1.2,1.4,ss(op,kz+.3,t)),0,-1.2);show(HR.happy,2.6,0,-1.1);const x=lerp(-.4,1.6,u);cam.position.set(x,1.2,2.6);look(x+.4,.9,-1.4,56);fx.tags=[{txt:'ПОГРЕТЬСЯ',t:kz,xy:[.5,.12]}]}},
{id:'kick',t0:iv,t1:S('s04'),in:'zoom',out:'whipUp',f(t,u){inside(t,lerp(.1,.7,u));const k=ss(iv+.2,iv+1.0,t);show(FX.angry,-.6,0,-2.2);show(HR[k>.1?'shock':'happy'],lerp(.5,1.15,k),Math.sin(k*PI)*.7,lerp(-1.8,-.2,k));camPath(u,[.6,1.4,3.6],[.5,1.3,3.2],[.4,1.0,-1.6],[.5,1.0,-1.4],[60,58],.03);shake(t,iv+.25,.12,.4);fx.draw=K.big('ВЫГНАЛА!',iv+.25,S('s04')-.05,'#ff5a4a',170,.13)}},
{id:'card',t0:S('s04'),t1:ti,in:'whipUp',out:'whipL',f(t,u){table(tD,[0,0,t>im?1:0],'#ffd23f','#f0e0c8');const a=lerp(-.3,.3,u);cam.position.set(Math.sin(a)*.3,lerp(9.6,7.4,ease(u)),-.6+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(0,0,-.9);cam.up.set(0,1,0);cam.fov=60;cam.updateProjectionMatrix();fx.tags=[{txt:'КАРТА',t:tk,xy:[.25,.12]},{txt:'ТЕЛЕФОН',t:tf,xy:[.72,.12]},{txt:'ИМЯ',t:im,xy:[.5,.17]}]}},
{id:'same',t0:ti,t1:dl,in:'whipL',out:'whipR',f(t,u){forest(t,{melt:1,bg:'#c8e4f4'});show(FX.sly,2.2,.0,-1.5);camPath(u,[6,3.5,6],[4.2,2.2,3.4],[2.2,1.4,-3],[2.2,1.3,-3],[56,52],.02);fx.draw=K.big('ТА ЖЕ ИЗБУШКА',ti+.05,dl-.05,'#ffffff',130,.13)}},
{id:'debt',t0:dl,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){table(tD,[1,0,1],'#ff8a7a','#f4d0c8');topv(u,.3,-.2,8.6,6.2,0,0,0,60);fx.draw=K.big('ДОЛГ НА ТЕБЕ',T('остаётся на тебе.'),S('s05')-.05,'#ff5a4a',140,.1)}},
{id:'k1000',t0:S('s05'),t1:o13,in:'whipUp',out:'whipL',f(t,u){towers(t,{a:Math.round(clamp(ss(k1-.2,k1+.6,t))*10),b:0});camPath(u,[-4,1.4,10],[-1,3.2,10.5],[-1.2,3,-2],[0,3.4,-2],[58,56],.02);fx.tags=[{txt:'30% ГОДОВЫХ',t:p30,xy:[.5,.12]},{txt:'2 ГОДА',t:y2,xy:[.5,.17]}]}},
{id:'k1340',t0:o13,t1:dp,in:'whipL',out:'zoom',f(t,u){const g=ss(o13-.1,o13+.8,t);towers(t,{b:Math.round(g*10),bs:1.34,sb:ss(o13+.4,o13+.7,t)});const a=lerp(.5,-.1,u);cam.position.set(Math.sin(a)*12,lerp(2,6,ease(u)),-2+Math.cos(a)*12);look(0,4,-2,62);fx.draw=K.big('≈1340',o13+.1,dp-.05,'#ff3a2a',260,.13)}},
{id:'pay',t0:dp,t1:S('s06'),in:'zoom',out:'whipUp',f(t,u){const b=pt+.1;const hit=t>b;towers(t,{b:10,bs:1.34,sb:1,boom:b,bg:hit?'#f4c0b8':'#a8d8f0'});payer.pose(-.3,5.2,{expr:hit?'shock':'neutral',col:'#3a6aa8',aL:hit?[2.4,.3]:[0,0],aR:hit?[2.4,.3]:[0,0],blink:blink(t)});camPath(u,[.6,.75,8.6],[.4,.85,7.8],[.2,3.0,-1],[.2,3.1,-1],[62,60],.02);shake(t,b,.25,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.6,.02,-1],a:clamp(h*3),seed:93}}fx.draw=K.big('ПЛАТИШЬ ТЫ',b,S('s06')-.05,'#ff3a2a',170,.12)}},
{id:'rule',t0:S('s06'),t1:hp,in:'whipUp',out:'whipL',f(t,u){table(tR,[t>kt-.1?1:0,t>nd-.1?1:0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60);fx.draw=K.big('НИКОМУ',T('даже на минутку.'),hp-.05,'#ffffff',170,.1)}},
{id:'help',t0:hp,t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table(tR,[1,1,t>ds-.1?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.4,3.6,u),.6+Math.cos(a)*6);look(0,0,.4,56);shake(t,ds,.05,.3)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){forest(t,{melt:1,bg:'#f0c8a0'});show(HR.sad,.2,0,-.6);camPath(u,[-.6,1.0,2.8],[-.2,.9,2.0],[.4,.8,-1.2],[.4,.8,-1.4],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});payer.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
