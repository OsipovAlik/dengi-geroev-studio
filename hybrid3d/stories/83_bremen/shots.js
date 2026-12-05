import {kit} from '/lib_ru.js';
// 83 Бременские музыканты (братья Гримм): осёл много лет таскал мешки на мельницу, состарился — хозяин решил от него избавиться, осёл сбежал в Бремен;
// деньги: работодатель не обещает кормить вечно; 10 в месяц с 25 до 65 лет = 4800 даже без процентов, с 45 — 2400, вдвое меньше;
// правило: с первой зарплаты — небольшой взнос на старость, автоматически, каждый месяц
// Цветовая идея: тёплая мучная мельница → холодный серо-синий, когда осёл стар и не нужен → золотой закат дороги и растущих стопок
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- осёл (своя рисовка): большая круглая голова, длинные уши, серый, красный шарф; вариант с мешками и «старый»
const donkey=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.5,hy=.34;const old=mood==='old';const fur=old?'#9a9aa2':'#8a8aa0',belly='#d8d8e0';
 for(const s of[-1,1])for(const k of[-1,1]){c.fillStyle=fur;c.beginPath();c.roundRect(w*(.5+s*.13+k*.04)-w*.035,h*.72,w*.07,h*.22,10);c.fill();c.stroke();c.fillStyle=INK;c.fillRect(w*(.5+s*.13+k*.04)-w*.035,h*.92,w*.07,h*.03)}
 c.fillStyle=fur;c.beginPath();c.ellipse(w*.5,h*.68,w*.25,h*.12,0,0,7);c.fill();c.stroke();
 c.fillStyle=belly;c.beginPath();c.ellipse(w*.5,h*.72,w*.14,h*.06,0,0,7);c.fill();
 if(mood==='sacks'){c.fillStyle='#e8d8b0';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.17),h*.58,w*.13,h*.1,s*.2,0,7);c.fill();c.stroke();c.fillStyle='#c8302a';c.font=`800 ${w*.07}px Pop`;c.textAlign='center';c.fillText('МУКА',w*(.5+s*.17),h*.595);c.fillStyle='#e8d8b0'}}
 c.fillStyle='#c8302a';c.beginPath();c.roundRect(w*.36,h*.5,w*.28,h*.06,12);c.fill();c.stroke();
 const ea=mood==='sad'||old?.9:mood==='shock'?.05:.3;
 for(const s of[-1,1]){c.save();c.translate(w*(hx+s*.1),h*(hy-.12));c.rotate(s*ea);c.fillStyle=fur;c.beginPath();c.ellipse(0,-h*.09,w*.06,h*.1,0,0,7);c.fill();c.stroke();c.fillStyle='#ffb0c0';c.beginPath();c.ellipse(0,-h*.09,w*.03,h*.07,0,0,7);c.fill();c.restore()}
 c.fillStyle=fur;c.beginPath();c.arc(w*hx,h*hy,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.moveTo(w*(hx-.06),h*(hy-.13));c.quadraticCurveTo(w*hx,h*(hy-.2),w*(hx+.06),h*(hy-.13));c.fill();
 c.fillStyle=belly;c.beginPath();c.ellipse(w*hx,h*(hy+.07),w*.15,h*.065,0,0,7);c.fill();c.stroke();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(hx+s*.06),h*(hy+.055),w*.018,h*.012,0,0,7);c.fill()}
 c.lineWidth=7;for(const s of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(w*(hx+s*.08),h*(hy-.03),w*.055,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+s*.08),h*(hy-.027),w*(mood==='shock'?.016:.027),0,7);c.fill();
  if(mood==='sad'||old){c.lineWidth=9;c.beginPath();c.moveTo(w*(hx+s*.03),h*(hy-.075));c.lineTo(w*(hx+s*.13),h*(hy-.06));c.stroke();c.lineWidth=7}}
 if(old){c.fillStyle='#fff';c.beginPath();c.ellipse(w*hx,h*(hy-.17),w*.06,h*.02,0,0,7);c.fill()}
 if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.04,h*.02,0,0,7);c.fill();c.stroke()}
 else if(mood==='sad'||old){c.beginPath();c.arc(w*hx,h*(hy+.125),w*.04,PI+.3,-.3);c.stroke()}
 else{c.beginPath();c.arc(w*hx,h*(hy+.085),w*.05,.3,PI-.3);c.stroke()}
 if(mood==='happy'){c.fillStyle='#ffd23f';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.ellipse(w*.8,h*.5,w*.06,h*.03,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(w*.86,h*.5);c.lineTo(w*.95,h*.42);c.stroke()}};
const DK={};for(const md of['calm','sacks','old','sad','shock','happy'])for(const n of[0,1]){const m=drawn(1.3,1.9,donkey(md));scene.add(m);m.visible=false;DK[md+n]=m}
// мельник (своя рисовка): белый колпак, усы, фартук в муке
const miller=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.5,hy=.27;
 c.fillStyle='#3a2a2a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.965,w*.09,h*.025,0,0,7);c.fill();c.stroke()}
 c.fillStyle='#5a6a3a';c.beginPath();c.moveTo(w*.34,h*.47);c.lineTo(w*.66,h*.47);c.lineTo(w*.7,h*.95);c.lineTo(w*.3,h*.95);c.closePath();c.fill();c.stroke();
 c.fillStyle='#f4f0e6';c.beginPath();c.roundRect(w*.38,h*.55,w*.24,h*.36,10);c.fill();c.stroke();
 for(const s of[-1,1]){let xx=.27,yy=.72;if(mood==='angry'){xx=s>0?.44:.27;yy=s>0?.3:.72}
  c.strokeStyle=INK;c.lineWidth=26;c.beginPath();c.moveTo(w*(.5+s*.15),h*.52);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle='#5a6a3a';c.lineWidth=15;c.stroke();
  c.fillStyle='#ffd0a8';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.05,0,7);c.fill();c.stroke()}
 c.lineWidth=10;c.fillStyle='#ffd0a8';c.beginPath();c.arc(w*hx,h*hy,w*.24,0,7);c.fill();c.stroke();
 c.fillStyle='#f4f0e6';c.beginPath();c.moveTo(w*(hx-.22),h*(hy-.1));c.quadraticCurveTo(w*(hx-.26),h*(hy-.28),w*hx,h*(hy-.27));c.quadraticCurveTo(w*(hx+.26),h*(hy-.28),w*(hx+.22),h*(hy-.1));c.closePath();c.fill();c.stroke();
 c.lineWidth=7;for(const s of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(w*(hx+s*.085),h*(hy-.02),w*.05,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+s*.085),h*(hy-.017),w*.024,0,7);c.fill();
  c.lineWidth=10;c.beginPath();if(mood==='angry'){c.moveTo(w*(hx+s*.03),h*(hy-.055));c.lineTo(w*(hx+s*.14),h*(hy-.08))}else{c.moveTo(w*(hx+s*.04),h*(hy-.07));c.lineTo(w*(hx+s*.14),h*(hy-.07))}c.stroke();c.lineWidth=7}
 c.fillStyle='#ff9a7a';c.beginPath();c.arc(w*hx,h*(hy+.03),w*.04,0,7);c.fill();c.stroke();
 c.fillStyle='#5a3a1a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(hx+s*.07),h*(hy+.065),w*.07,h*.017,s*.3,0,7);c.fill()}
 c.lineWidth=8;c.beginPath();if(mood==='angry'){c.arc(w*hx,h*(hy+.13),w*.05,PI+.3,-.3)}else{c.arc(w*hx,h*(hy+.09),w*.05,.3,PI-.3)}c.stroke()};
const ML={};for(const md of['calm','angry']){const m=drawn(1.3,2.3,miller(md));scene.add(m);m.visible=false;ML[md]=m}
const BB=[...Object.values(DK),...Object.values(ML)];
const putD=(md,x,z,t,walk=0,y=0,n=0)=>{const m=DK[md+n];m.visible=true;m.position.set(x,y+Math.abs(Math.sin(t*(walk?9:2.4)))*(walk?.07:.02),z)};
const putM=(md,x,z,t)=>{const m=ML[md];m.visible=true;m.position.set(x,Math.abs(Math.sin(t*2.2))*.02,z)};
// ---------- 1. мельница: мешки муки, жернов, гора мешков
const rM=K.room('rM','#c8904a');
const stone=new THREE.Group();stone.add(cyl(1.0,.35,'#9a9a9a',0,.18,0));stone.add(cyl(.95,.3,'#b0b0b0',0,.5,0));stone.add(cyl(.15,.9,'#6a4a2a',0,.6,0));
const stoneTop=plane(1.8,1.8,lam('#fff',{map:canvasTex(512,512,(c,w,h)=>{c.fillStyle='#b8b8b8';c.beginPath();c.arc(w/2,h/2,w/2-4,0,7);c.fill();c.strokeStyle='#555';c.lineWidth=8;for(let i=0;i<12;i++){c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2+Math.cos(i*PI/6)*w*.48,h/2+Math.sin(i*PI/6)*h*.48);c.stroke()}c.fillStyle='#f4f0e6';c.beginPath();c.arc(w/2,h/2,60,0,7);c.fill()},{transparent:true}),transparent:true}),0,.66,0,-PI/2);stone.add(stoneTop);
stone.position.set(1.4,0,-2.2);stone.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});rM.g.add(stone);
const pile=[];for(let i=0;i<14;i++){const r=Math.floor(i/5),k=i%5;const g=new THREE.Group();g.add(cyl(.3,.5,'#e8d8b0',0,.25,0));g.add(cyl(.14,.1,'#c8a060',0,.55,0));g.position.set(-2.3+k*.55-r*.1,r*.48,-3.2+r*.15);g.traverse(m=>{if(m.isMesh)m.castShadow=true});rM.g.add(g);pile.push(g)}
const mSign=K.stand(1.6,.5,'#fff8e8',[{t:'МЕЛЬНИЦА',s:80,y:.52}],-1.9,3.4,-3.95);rM.g.add(mSign);
const mill=(t,cold=0,n=14)=>{resetRoom(rM);rM.col(cold,'#5a7090');stone.rotation.y=t*1.2;pile.forEach((g,i)=>g.visible=i<n)};
// ---------- 2. дорога в Бремен: поле, дорога, деревья, указатель
const gD=new THREE.Group();
gD.add(Object.assign(plane(200,200,lam('#8ac860'),0,0,0,-PI/2),{receiveShadow:true}));
gD.add(Object.assign(plane(3,200,lam('#d8b878'),0,.01,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<40;i++){const R=rng(300+i);const s=R()<.5?-1:1;const x=s*(3+R()*30),z=-90+i*4.5+R()*2;const tr=new THREE.Group();tr.add(cyl(.18,1.2,'#6a4a2a',0,.6,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(1+R()*.6,2.4+R(),8),lam(R()<.5?'#3a8a4a':'#4aa060'));cr.position.y=2.2;tr.add(cr);tr.position.set(x,0,z);tr.traverse(m=>{if(m.isMesh)m.castShadow=true});gD.add(tr)}
const post=new THREE.Group();post.add(cyl(.08,2.6,'#6a4a2a',0,1.3,0));post.add(K.stand(1.9,.55,'#fff8e8',[{t:'БРЕМЕН →',s:90,y:.52}],.6,2.3,.06));post.position.set(2.0,0,-2);post.traverse(m=>{if(m.isMesh)m.castShadow=true});gD.add(post);
const town=new THREE.Group();for(let i=0;i<9;i++){const R=rng(400+i);const b=box(2+R()*2,3+R()*5,2+R()*2,['#d8a070','#c87050','#e8c090'][i%3],(i-4)*3,0,-80);b.position.y=b.geometry.parameters.height/2;town.add(b)}gD.add(town);
gD.add(new THREE.HemisphereLight('#fff','#7a9a5a',3.0));const dSun=sunRig(gD,[-8,16,10],[0,0,0],'#ffd9a0',2.6,16);addSet('road',gD);
const road=(t,warm=0)=>{gD.visible=true;scene.background=new THREE.Color('#bfe8ff').lerp(new THREE.Color('#ffc890'),warm)};
// ---------- 3. площадка лет: два ряда стопок монет (с 25 и с 45 лет)
const gY=new THREE.Group();
gY.add(Object.assign(plane(120,120,lam('#e8dcc0'),0,0,0,-PI/2),{receiveShadow:true}));
const lineT=canvasTex(2048,256,(c,w,h)=>{c.fillStyle='#fff8e8';c.fillRect(0,0,w,h);c.fillStyle=INK;c.font='800 90px Pop';c.textAlign='center';c.textBaseline='middle';for(let a=25;a<=65;a+=5){const x=40+(a-25)/40*(w-80);c.fillRect(x-3,0,6,60);c.fillText(String(a),x,150)}});
gY.add(Object.assign(plane(22,2.8,lam('#fff',{map:lineT}),0,.012,2.4,-PI/2),{receiveShadow:true}));
const stacks=[[],[]];for(let r=0;r<2;r++)for(let i=0;i<40;i++){const g=new THREE.Group();const hgt=.3+i*.03;g.add(cyl(.2,hgt,r?'#ff7a5a':GOLD,0,hgt/2,0));g.position.set(-10.5+i*21/39,0,r?-1.4:.4);g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.visible=false;gY.add(g);stacks[r].push(g)}
const l25=K.stand(2.6,.6,GOLD,[{t:'С 25 ЛЕТ',s:90,y:.52}],-12.4,.6,.4,PI/2);const l45=K.stand(2.6,.6,'#ff7a5a',[{t:'С 45 ЛЕТ',s:90,y:.52,c:'#ffffff'}],-12.4,.6,-1.4,PI/2);gY.add(l25,l45);
const chest=new THREE.Group();chest.add(box(1.6,1.0,1.0,'#8a4a20',0,.5,0));chest.add(box(1.7,.3,1.1,'#6a3a18',0,1.15,0));chest.add(K.stand(1.4,.4,'#ffd23f',[{t:'НА СТАРОСТЬ',s:62,y:.55}],0,.6,.51));chest.position.set(12.2,0,-.5);chest.traverse(m=>{if(m.isMesh)m.castShadow=true});gY.add(chest);
gY.add(new THREE.HemisphereLight('#fff','#9a8a6a',3.0));sunRig(gY,[-8,18,10],[0,0,0],'#ffe0b0',2.4,16);addSet('years',gY);
const years=(t,{a=0,b=0}={})=>{gY.visible=true;scene.background=new THREE.Color('#ffe8c8');stacks[0].forEach((g,i)=>g.visible=i<a);stacks[1].forEach((g,i)=>g.visible=i>=20&&i<20+b);l45.visible=b>0};
// ---------- 4. стол сверху: правило
const tR=K.makeTable('tR83','ПРАВИЛО',[['С ПЕРВОЙ ЗАРПЛАТЫ','небольшой взнос на старость'],['АВТОМАТИЧЕСКИ','каждый месяц, без пропусков']],'#b58a5e');
const table=(tb,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПРО СТАРОСТЬ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','КОТ И ПОВАР',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const oz=T('Осёл из сказки'),tm=T('таскал мешки'),so=T('Состарился —'),xr=T('и хозяин решил'),iz=T('избавиться.'),os=T('Осёл сбежал'),
 zs=T('Запас на старость —'),d10=T('10 в месяц'),k65=T('к 65'),sb=T('соберёшь'),n48=T('4800,'),bp=T('даже без процентов.'),n45=T('Начнёшь в 45 —'),vm=T('вдвое меньше.'),
 pz=T('с первой зарплаты —'),av=T('автоматически,'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const IMP=iz;
const grow=(t,t0,t1,n)=>Math.floor(clamp((t-t0)/(t1-t0))*n+.001);
const shots=[
{id:'hook',t0:0,t1:oz,out:'whipR',f(t,u){mill(t,.6);putD('old',-.4,-.8,t);camPath(u,[-1.4,.6,3.4],[-.9,.8,2.5],[-.2,1.0,-1.2],[-.3,1.1,-1.2],[60,56],-.03);fx.draw=K.hook(['РАБОТАЕШЬ ВСЮ ЖИЗНЬ,','А НА СТАРОСТЬ — НОЛЬ?'],-1,oz-.05,['#ffffff','#ffd23f'])}},
{id:'donkey',t0:oz,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){mill(t,0);putD('calm',-.4,-.8,t);const a=lerp(-.8,.5,u);cam.position.set(-.4+Math.sin(a)*2.8,lerp(1.8,1.2,ease(u)),-.8+Math.cos(a)*2.8);look(-.4,1.0,-.8,54);fx.draw=K.big('СКАЗКА БРАТЬЕВ ГРИММ',oz,S('s02')-.05,'#ffd23f',120,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'work',t0:S('s03'),t1:tm+.9,in:'whipL',out:'zoom',f(t,u){mill(t,0,grow(t,S('s03'),tm+.9,14));const x=lerp(2.0,-.6,u);putD('sacks',x,.4,t,1);linPath(u,[2.6,1.0,3.6],[-.4,1.1,3.6],[2.0,.9,.2],[-.6,1.0,-.4],[56,56],.02);fx.tags=[{txt:'МНОГО ЛЕТ',t:S('s03')+.2,xy:[.5,.14]}]}},
{id:'stone',t0:tm+.9,t1:so,in:'zoom',out:'whipR',f(t,u){mill(t,0);topv(u,-.6,.6,2.6,1.9,1.4,.6,-2.2,64);fx.draw=K.big('НА МЕЛЬНИЦУ',tm+1,so-.05,'#ffffff',150,.13)}},
{id:'old',t0:so,t1:xr,in:'whipR',out:'whipL',f(t,u){mill(t,ss(so,so+.6,t));putD('old',-.4,-.8,t);camPath(u,[1.6,1.6,2.4],[.6,1.2,1.6],[-.4,1.0,-.8],[-.4,1.0,-.8],[56,52],.02);fx.draw=K.big('СОСТАРИЛСЯ',so,xr-.05,'#c8d8f0',160,.13)}},
{id:'kick',t0:xr,t1:os,in:'whipL',out:'whipR',f(t,u){mill(t,1);putD(t<IMP?'sad':'shock',-1.0,-.6,t);putM('angry',.9,-1.6,t);camPath(u,[-.4,.5,3.4],[0,.7,2.4],[0,1.2,-1.2],[0,1.3,-1.4],[62,58],0);shake(t,IMP,.17,.7);const h=t-IMP;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.02,-.2],a:clamp(h*3),seed:83}}fx.draw=K.big('НЕ НУЖЕН!',IMP,os-.05,'#ff5a3a',200,.13)}},
{id:'road',t0:os,t1:S('s04'),in:'whipR',out:'whipUp',f(t,u){road(t,.3);putD('calm',0,lerp(1,-1,u),t,1);linPath(u,[-14,16,22],[-1.5,3.2,5.5],[0,0,-30],[0,1.2,-1.5],[60,56],.05*(1-u))}},
{id:'boss',t0:S('s04'),t1:zs,in:'whipUp',out:'whipL',f(t,u){mill(t,1);putM('calm',.6,-1.6,t);putD('sad',-1.0,-.6,t);const a=lerp(.5,-.3,u);cam.position.set(Math.sin(a)*3.6,lerp(1.2,1.6,ease(u)),-1+Math.cos(a)*3.6);look(0,1.3,-1.2,56);fx.draw=K.hook(['КОРМИТЬ ВЕЧНО?','НИКТО НЕ ОБЕЩАЛ'],S('s04')+.05,zs-.05,['#ffffff','#ff7a5a'])}},
{id:'care',t0:zs,t1:S('s05'),in:'whipL',out:'whipR',f(t,u){years(t,{a:0});camPath(u,[9,4,5],[10.4,1.8,3.2],[12.2,.8,-.5],[12.2,.9,-.5],[56,52],.02);fx.draw=K.big('ТВОЯ ЗАБОТА',zs+.3,S('s05')-.05,'#ffd23f',170,.13)}},
{id:'save',t0:S('s05'),t1:sb,in:'whipR',out:'whipUp',f(t,u){const n=grow(t,d10,sb,40);years(t,{a:n});const x=lerp(-10.5,10,clamp((t-d10)/(sb-d10)));linPath(u,[-11,2.2,5.2],[9,3.4,6.4],[-10,.6,0],[9.5,.8,0],[54,54],.02);fx.draw=K.big(t<k65?'10 В МЕСЯЦ':'25 → 65 ЛЕТ',d10,sb-.05,'#ffffff',170,.13)}},
{id:'sum',t0:sb,t1:n45,in:'whipUp',out:'whipL',f(t,u){years(t,{a:40});topv(u,1.35,1.75,13,10.5,0,0,.2,60);shake(t,n48,.05,.3);fx.draw=K.big('4800',n48-.05,n45-.05,GOLD,260,.13);if(t>bp)fx.tags=[{txt:'БЕЗ ПРОЦЕНТОВ',t:bp,xy:[.5,.3]}]}},
{id:'late',t0:n45,t1:S('s06'),in:'whipL',out:'whipR',f(t,u){years(t,{a:40,b:grow(t,n45,vm,20)});const a=lerp(-.5,-.15,u);cam.position.set(Math.sin(a)*15,lerp(6.5,8.5,ease(u)),2+Math.cos(a)*12);look(0,.4,-.5,54);fx.draw=K.hook(['2400 —','ВДВОЕ МЕНЬШЕ'],vm-.05,S('s06')-.05,['#ffffff','#ff7a5a']);fx.tags=[{txt:'С 45 ЛЕТ',t:n45+.1,xy:[.5,.14]}]}},
{id:'rule1',t0:S('s06'),t1:av,in:'whipR',out:'whipL',f(t,u){table(tR,[t>pz?1:0,0],'#ffd23f','#ffe0a8');topv(u,-.4,.25,10.6,9.0,.6,0,-.4,60);fx.draw=K.big('С ПЕРВОЙ ЗАРПЛАТЫ',pz,av-.05,'#ffffff',130,.13)}},
{id:'rule2',t0:av,t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table(tR,[1,1],'#ffd23f','#ffe0a8');topv(u,.25,-.2,9.4,8.2,.6,0,.4,58);fx.draw=K.hook(['АВТОМАТИЧЕСКИ,','КАЖДЫЙ МЕСЯЦ'],av,S('s07')-.05,['#ffffff','#ffd23f'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){road(t,.9);putD('happy',.2,-.4,t);camPath(u,[1.6,1.0,3.2],[1.2,1.1,2.4],[.2,1.0,-.6],[.2,1.05,-.7],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
