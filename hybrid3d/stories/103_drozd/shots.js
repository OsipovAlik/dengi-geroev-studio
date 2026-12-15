import {kit} from '/lib_ru.js';
// 103 «Лиса и дрозд» (русская народная сказка): лиса стучит хвостом по дереву — «подсеку, тебя и деток съем»;
// дрозд накормил её, а она вернулась: напои, рассмеши, напугай.
// Деньги: мошенники после первого платежа просят ещё: 10 «за разблокировку» + 20 «налог» + 40 «комиссия» = 70, вернули 0.
// Правило: первый платёж за возврат своих денег — сигнал; второй не делай никогда.
// Цветовая идея: солнечный лес → тревожный рыжий лисий цвет нарастает → красный экран мошенника → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',FOX='#f07a1a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,y,dx,r,mood)=>{for(const s of[-1,1]){const ex=w*(.5+s*dx),ey=h*y;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?w*r*.4:0),ey+2,w*r*(mood==='shock'?.35:.5),0,7);c.fill();c.lineWidth=8;c.beginPath();
 if(mood==='angry'||mood==='sly'){c.moveTo(ex+s*w*r*1.6,ey-h*.05);c.lineTo(ex-s*w*r*.4,ey-h*.028)}else if(mood==='shock'){c.moveTo(ex-w*r,ey-h*.06);c.lineTo(ex+w*r,ey-h*.065)}else{c.moveTo(ex-w*r,ey-h*.045);c.lineTo(ex+w*r,ey-h*.045)}c.stroke()}};
// лиса: рыжая, белая грудка, пушистый хвост с белым кончиком; mood sly | angry | happy
const fox=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;
 c.fillStyle=FOX;c.beginPath();c.moveTo(w*.62,h*.85);c.quadraticCurveTo(w*1.0,h*.75,w*.92,h*.42);c.quadraticCurveTo(w*.84,h*.62,w*.6,h*.72);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.92,h*.42);c.quadraticCurveTo(w*.96,h*.5,w*.95,h*.55);c.quadraticCurveTo(w*.88,h*.5,w*.86,h*.48);c.closePath();c.fill();c.stroke();
 c.fillStyle=FOX;c.beginPath();c.roundRect(w*.25,h*.48,w*.46,h*.44,w*.16);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(w*.48,h*.66,w*.12,h*.13,0,0,7);c.fill();c.stroke();
 c.fillStyle=INK;for(const x of[.32,.58]){c.beginPath();c.ellipse(w*(x+.05),h*.94,w*.07,h*.025,0,0,7);c.fill()}
 c.fillStyle=FOX;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.48+s*.1),h*.16);c.lineTo(w*(.48+s*.22),h*.02);c.lineTo(w*(.48+s*.24),h*.22);c.closePath();c.fill();c.stroke()}
 c.beginPath();c.moveTo(w*.22,h*.26);c.quadraticCurveTo(w*.48,h*.06,w*.74,h*.26);c.quadraticCurveTo(w*.7,h*.42,w*.48,h*.46);c.quadraticCurveTo(w*.26,h*.42,w*.22,h*.26);c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.3,h*.34);c.quadraticCurveTo(w*.48,h*.5,w*.66,h*.34);c.quadraticCurveTo(w*.48,h*.4,w*.3,h*.34);c.fill();
 c.fillStyle=INK;c.beginPath();c.arc(w*.48,h*.37,w*.03,0,7);c.fill();eyes(c,w,h,.27,.1,.045,mood);
 c.lineWidth=7;c.beginPath();if(mood==='angry'){c.fillStyle='#7a1a1a';c.ellipse(w*.48,h*.42,w*.05,h*.02,0,0,7);c.fill();c.stroke()}else{c.arc(w*.5,h*.39,w*.05,PI*.15,PI*(mood==='sly'?.7:.85));c.stroke()}};
// дрозд: серо-коричневая птица с пёстрой грудкой; mood shock | happy | angry
const bird=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#8a6a4a';c.beginPath();c.moveTo(w*.2,h*.7);c.lineTo(w*.04,h*.9);c.lineTo(w*.24,h*.82);c.closePath();c.fill();c.stroke();
 c.beginPath();c.ellipse(w*.5,h*.6,w*.32,h*.28,0,0,7);c.fill();c.stroke();c.fillStyle='#f4e0b0';c.beginPath();c.ellipse(w*.56,h*.66,w*.2,h*.2,0,0,7);c.fill();c.stroke();
 c.fillStyle='#6a4a2a';const R=rng(4);for(let i=0;i<14;i++){c.beginPath();c.arc(w*(.44+R()*.24),h*(.54+R()*.26),w*.018,0,7);c.fill()}
 c.fillStyle='#7a5a3a';c.beginPath();c.ellipse(w*.36,h*.6,w*.16,h*.12,mood==='shock'?-.9:-.3,0,7);c.fill();c.stroke();
 c.fillStyle='#8a6a4a';c.beginPath();c.arc(w*.58,h*.3,w*.22,0,7);c.fill();c.stroke();
 c.fillStyle='#ffb020';c.beginPath();c.moveTo(w*.78,h*.28);c.lineTo(w*.95,h*.32);c.lineTo(w*.78,h*.36);c.closePath();c.fill();c.stroke();
 c.fillStyle='#e89a2a';c.lineWidth=7;for(const x of[.45,.58]){c.beginPath();c.moveTo(w*x,h*.86);c.lineTo(w*x,h*.97);c.stroke()}c.lineWidth=9;
 eyes(c,w,h,.27,.08,.055,mood)};
const chick=(c,w,h)=>{c.strokeStyle=INK;c.lineWidth=7;c.fillStyle='#ffd23f';c.beginPath();c.arc(w*.5,h*.6,w*.36,0,7);c.fill();c.stroke();c.fillStyle='#ff8a1a';c.beginPath();c.moveTo(w*.4,h*.28);c.lineTo(w*.5,h*.06);c.lineTo(w*.6,h*.28);c.closePath();c.fill();c.stroke();c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.13),h*.48,w*.05,0,7);c.fill()}};
const FX={};for(const md of['sly','angry','happy'])FX[md]=drawn(1.5,1.6,fox(md));
const BI={};for(const md of['shock','happy','angry'])BI[md]=drawn(.75,.75,bird(md));
const CH=[0,1,2].map(()=>drawn(.32,.36,chick));
const BB=[...Object.values(FX),...Object.values(BI),...CH];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. лес: дерево с гнездом
const gF=new THREE.Group();const gr=plane(400,400,lam('#7fbf5a'),0,0,0,-PI/2);gr.receiveShadow=true;gF.add(gr);
const road=plane(3,90,lam('#d8c08a'),-5,.02,0,-PI/2);road.receiveShadow=true;gF.add(road);
for(let i=0;i<90;i++){const R=rng(700+i);const a=R()*PI*2,r=6+R()*45;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x+5)<3||Math.hypot(x,z)<6)continue;const h=3+R()*5;const tr=new THREE.Group();tr.position.set(x,0,z);const cone=new THREE.Mesh(new THREE.ConeGeometry(1.2+R()*.9,h,7),lam(['#2a7a3a','#3a8a4a','#1e6a36'][i%3],{flatShading:true}));cone.position.y=h/2+.8;cone.castShadow=true;tr.add(cone);tr.add(cyl(.2,.9,'#6a4a2a',0,.45,0));gF.add(tr)}
const tree=new THREE.Group();tree.position.set(0,0,-1);gF.add(tree);const trunk=cyl(.42,5.5,'#7a4a2a',0,2.75,0);trunk.castShadow=true;tree.add(trunk);
const br=box(2.2,.22,.32,'#7a4a2a',1.0,3.4,.1);br.rotation.z=-.15;br.castShadow=true;tree.add(br);
for(let i=0;i<6;i++){const R=rng(40+i);const s=new THREE.Mesh(new THREE.IcosahedronGeometry(1.4+R()*.6,0),lam(['#2f8a3a','#3a9a48'][i%2],{flatShading:true}));s.position.set((R()-.5)*2.6,5.2+R()*1.3,(R()-.5)*2-.6);s.castShadow=true;tree.add(s)}
const nest=new THREE.Mesh(new THREE.TorusGeometry(.38,.16,8,18),lam('#a8783a',{flatShading:true}));nest.rotation.x=PI/2;nest.position.set(1.6,3.62,.1);nest.castShadow=true;tree.add(nest);tree.add(cyl(.34,.12,'#8a5a2a',1.6,3.55,.1));
const NEST=new THREE.Vector3(1.6,3.62,-.9);
const demands=['НАКОРМИ','НАПОИ','РАССМЕШИ','НАПУГАЙ'].map((t,i)=>{const m=K.stand(2.2,.7,i<1?'#ffd23f':'#ff8a3a',[{t,s:100,y:.55,c:INK}],-2.4,2.2+i*.8,.4);gF.add(m);return m});
const cuts=[];for(let i=0;i<3;i++){const m=box(.06,.5,.05,'#fff',-.42,.6+i*.18,.0);m.rotation.z=.7;tree.add(m);cuts.push(m)}
gF.add(new THREE.HemisphereLight('#f0f8ff','#8ab070',3.0));sunRig(gF,[-14,26,16],[0,0,-2],'#fff0d0',2.5,30);addSet('forest103',gF);
const forest=(t,{bg='#9ad4f4',dem=0,chicks=true,cut=0}={})=>{gF.visible=true;scene.background=new THREE.Color(bg);demands.forEach((m,i)=>{m.visible=dem>i;m.lookAt(cam.position.x,m.position.y,cam.position.z)});cuts.forEach((m,i)=>m.visible=cut>i);
 if(chicks)CH.forEach((m,i)=>show(m,1.6+(i-1)*.22,3.68+Math.abs(Math.sin(t*7+i))*.04,-.9))};
const tap=(t)=>Math.sin(t*14)*.18;
// ---------- 2. комната с огромным телефоном
const rP=K.room('rP103','#5a6a9a');
const scr=(lines,bg)=>canvasTex(540,960,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.15)';c.fillRect(0,0,w,90);c.fillStyle='#fff';c.textAlign='center';lines.forEach(([t,s,y,col])=>{c.font=`800 ${s}px Pop`;c.fillStyle=col||'#fff';c.fillText(t,w/2,y,w-40)});c.fillStyle='#fff';c.beginPath();c.roundRect(70,760,w-140,110,30);c.fill();c.fillStyle=RED;c.font='800 54px Pop';c.fillText('ОПЛАТИТЬ',w/2,835)});
const SCR=[scr([['ВАШИ ДЕНЬГИ',58,260],['ЗАБЛОКИРОВАНЫ',58,330],['РАЗБЛОКИРОВКА',52,470,'#ffd23f'],['10',170,640,'#ffd23f']],'#c8302a'),
 scr([['ОСТАЛСЯ ШАГ!',58,260],['НАЛОГ',64,400,'#ffd23f'],['20',170,600,'#ffd23f']],'#b02a5a'),
 scr([['ПОСЛЕДНИЙ СБОР',54,260],['КОМИССИЯ',60,400,'#ffd23f'],['40',170,600,'#ffd23f']],'#8a1a2a')];
const phone=new THREE.Group();phone.position.set(.3,0,-2.2);rP.g.add(phone);const body=box(1.7,3.1,.22,'#1e2028',0,1.75,0);body.castShadow=true;phone.add(body);
const scrM=new THREE.MeshBasicMaterial({map:SCR[0]});phone.add(plane(1.5,2.8,scrM,0,1.75,.115));
const room=(t,u,to='#5a6a9a',k=0)=>{resetRoom(rP);rP.col(u,to);scrM.map=SCR[k]};
// ---------- 3. площадь: стопки платежей
const gP=new THREE.Group();gP.add(Object.assign(plane(200,200,lam('#e8d8c0'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<12;i++){const R=rng(60+i);const h=6+R()*9;const b=box(4,h,4,['#d8c0a0','#c8b0b0','#c8b8d8'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gP.add(b)}
const stacks=[[1,'10'],[2,'20'],[4,'40']].map(([n,txt],i)=>{const tw=K.tower(i==2?RED:'#ff8a3a',-3+i*3,-2);gP.add(tw.g);const s=K.stand(1.6,.6,'#fff',[{t:txt,s:90,y:.55,c:RED}],0,.3+n*.3+.6,0);tw.g.add(s);return{tw,s,n}});
const back=K.stand(2.4,.9,'#fff',[{t:'ВЕРНУЛИ: 0',s:96,y:.55,c:INK}],0,5.6,-2);gP.add(back);
const deb=[];{const geo=new THREE.BoxGeometry(.5,.2,.32);for(let i=0;i<30;i++){const R=rng(300+i);const m=new THREE.Mesh(geo,lam(i%3?RED:'#ffb0a0'));m.castShadow=true;m.userData={v:[(R()-.5)*9,2+R()*5,(R()-.5)*5+1.5],r:R()*12};m.visible=false;gP.add(m);deb.push(m)}}
gP.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gP,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('plaza103',gP);
const plaza=(t,{k=3,boom=-1,zero=false,bg='#f0d8c8'}={})=>{gP.visible=true;scene.background=new THREE.Color(bg);stacks.forEach((s,i)=>{s.tw.set(i<k?s.n:0);s.tw.g.scale.setScalar(1.7);s.s.visible=i<k});back.visible=zero;
 deb.forEach(m=>{const h=t-boom;m.visible=boom>0&&h>0&&h<2;if(!m.visible)return;const v=m.userData.v;m.position.set(v[0]*h*.5,Math.max(.1,1+v[1]*h-4.9*h*h),-2+v[2]*h*.5);m.rotation.set(h*m.userData.r,h*5,0)})};
// ---------- 4. правило
const tR=K.makeTable('tR103','ПРАВИЛО',[['ПРОСЯТ ЗАПЛАТИТЬ ЗА ВОЗВРАТ?','это сигнал мошенника'],['ВТОРОЙ ПЛАТЁЖ','не делай никогда'],['ПОЗВОНИ В БАНК САМ','по номеру с карты']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','КОГДА ОСТАНОВИТЬСЯ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','СИНИЦА И МОРЕ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const stop=T('Стоп.'),vl=T('Вспомни лису'),hv=T('хвостом по дереву:'),ps=T('подсеку,'),ate=T('а тебя и деток съем.'),di=T('Дрозд испугался'),nk=T('и накормил её.'),
 np=T('напои.'),pr=T('Потом рассмеши.'),pn=T('Потом напугай.'),s10=T('Сначала 10'),p20=T('потом 20 налог,'),p40=T('потом 40 комиссия.'),u70=T('Уже 70,'),nol=T('ноль.'),ps2=T('И просят снова.'),
 fp=T('первый платёж'),sig=T('это сигнал.'),vt=T('Второй не делай'),nev=T('никогда.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:stop,out:'zoom',f(t,u){room(t,0,'#5a6a9a',1);show(FX.sly,-1.25,0,-1.0,1.05);camPath(u,[.1,1.9,3.0],[.1,1.85,1.8],[-.1,1.35,-2.2],[-.1,1.3,-2.2],[62,56],.02);fx.draw=K.hook(['ЗАПЛАТИЛ,','А ПРОСЯТ ЕЩЁ?'],-1,stop-.05,['#ffffff','#ffd23f'])}},
{id:'stop',t0:stop,t1:S('s02'),in:'zoom',out:'whipUp',f(t,u){forest(t);show(FX.sly,-.9,0,.3,1.3);FX.sly.position.x+=tap(t)*.3;show(BI.shock,1.2,3.7,-.7);linPath(u,[-1.5,1.3,7],[-.6,1.6,6],[0,2.1,-.5],[.2,2.3,-.5],[60,58],.02);fx.draw=K.big('СТОП',stop,vl-.05,'#ff3a2a',260,.14);fx.tags=[{txt:'РУССКАЯ НАРОДНАЯ СКАЗКА',t:vl,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:ps,in:'whipL',out:'whipR',f(t,u){forest(t);show(FX.sly,-.9,0,.3,1.3);FX.sly.position.x+=tap(t)*.3;show(BI.shock,1.6,3.75,-.9,.8);const a=lerp(-.9,-.3,u);cam.position.set(Math.sin(a)*22,lerp(16,8,ease(u)),-1+Math.cos(a)*22);look(0,2,-1,56)}},
{id:'tail',t0:ps,t1:ate,in:'whipR',out:'whipUp',f(t,u){forest(t,{cut:Math.floor(ss(ps,ate,t)*3.5)});show(FX.angry,-1.05+tap(t)*.25,0,-.3,1.3);camPath(u,[-2.8,.5,2.6],[-2.4,.6,2.2],[-.4,.9,-1],[-.4,1.0,-1],[62,58],.03);shake(t,ps+.15,.06,.3);shake(t,ps+.5,.06,.3)}},
{id:'nest',t0:ate,t1:di,in:'whipUp',out:'whipL',f(t,u){forest(t,{bg:'#f8d8b8'});show(BI.shock,1.95,3.62,-.9,.8);const a=lerp(.9,.3,u);cam.position.set(1.6+Math.sin(a)*3.2,lerp(4.6,4.2,u),-.9+Math.cos(a)*3.2);look(1.6,3.65,-.9,lerp(50,44,u));fx.draw=K.big('ДЕТОК СЪЕМ!',ate,di-.05,'#ff5a2a',150,.12)}},
{id:'feed',t0:di,t1:S('s04'),in:'whipL',out:'whipR',f(t,u){forest(t,{dem:t>nk?1:0});show(FX.happy,-.9,0,.3,1.3);show(BI.happy,.3,lerp(3.6,1.6,ss(di,nk,t)),.2,.8);camPath(u,[-3.5,1.6,6.5],[-2.5,2.0,6],[-1,1.8,0],[-1,2.0,0],[58,56],.02)}},
{id:'again',t0:S('s04'),t1:pr,in:'whipR',out:'whipUp',f(t,u){forest(t,{bg:'#f4c8a0',dem:t>np?2:1});show(FX.sly,-4.2,0,1.0,1.3);show(BI.shock,1.6,3.75,-.9,.8);linPath(u,[-6,2.5,7],[-4.5,3.2,6],[-2.2,2.8,.2],[-2.2,3.1,.2],[56,56],.02)}},
{id:'more',t0:pr,t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){forest(t,{bg:'#f0a878',dem:t>pn?4:3});const a=lerp(.5,-.35,u);cam.position.set(-2.4+Math.sin(a)*7,lerp(2.6,3.6,u),.4+Math.cos(a)*7);look(-2.4,3.4,.4,58)}},
{id:'phone10',t0:S('s05'),t1:p20,in:'zoom',out:'whipR',f(t,u){room(t,u,'#c86a5a',0);camPath(u,[1.8,1.6,2.2],[.9,1.8,.9],[.3,1.75,-2.2],[.3,1.75,-2.2],[58,56],.03);fx.tags=[{txt:'МОШЕННИКИ',t:S('s05')+.1,xy:[.5,.12]}]}},
{id:'phone20',t0:p20,t1:p40,in:'whipR',out:'whipL',f(t,u){room(t,u,'#c84a5a',1);camPath(u,[-1.4,1.3,1.6],[-.6,2.4,1.2],[.3,1.75,-2.2],[.3,1.75,-2.2],[58,56],-.03)}},
{id:'phone40',t0:p40,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){room(t,u,'#a82a3a',2);camPath(u,[.3,3.4,1.0],[.3,2.6,.6],[.3,1.75,-2.2],[.3,1.75,-2.2],[58,60],.04*u)}},
{id:'sum',t0:S('s06'),t1:nol,in:'whipUp',out:'whipR',f(t,u){plaza(t);linPath(u,[-6,2.6,6.5],[-2.5,3.0,6],[-1,1.4,-2],[0,1.5,-2],[58,58],.02);fx.draw=K.big('70',u70,nol-.05,'#ff3a2a',280,.13)}},
{id:'zero',t0:nol,t1:S('s07'),in:'whipR',out:'whipL',f(t,u){const b=nol+.05;plaza(t,{boom:b,zero:true,bg:t>b?'#f4b0a8':'#f0d8c8'});const a=lerp(.35,-.1,u);cam.position.set(Math.sin(a)*13,lerp(3,4.6,ease(u)),-2+Math.cos(a)*13);look(0,3.2,-2,60);shake(t,b,.35,.8);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.02,-.6],a:clamp(h*3),seed:103}}fx.draw=K.big(t>ps2-.1?'И ЕЩЁ…':'0',nol,S('s07')-.05,'#ff3a2a',t>ps2-.1?200:300,.13)}},
{id:'rule',t0:S('s07'),t1:vt,in:'whipL',out:'whipR',f(t,u){table(tR,[t>fp-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,0,0,.6,60);fx.draw=K.big('СИГНАЛ!',sig,vt-.05,'#ff3a2a',200,.12)}},
{id:'never',t0:vt,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){table(tR,[1,1,t>nev+.3?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('2-Й — НИКОГДА',vt,S('s08')-.05,'#ffffff',140,.1)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){forest(t,{bg:'#b8e0f8'});show(BI.happy,1.95,3.62,-.9,.8);camPath(u,[1.0,3.0,2.6],[1.3,3.4,2.0],[1.6,3.6,-.9],[1.6,3.7,-.9],[58,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
