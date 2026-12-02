import {kit} from '/lib_ru.js';
// 76 Царевна-лягушка: Иван сжёг кожу за 3 дня до срока — Василиса исчезла; вклад 1000 под 10% на год = +100, закрыли за неделю до срока — проценты пересчитали почти до нуля; правило: на вклад — только то, что дождётся срока, срочные деньги отдельно
// Цветовая идея: тёплый зелёно-золотой терем → красный огонь → серая пустота; зелёные монеты процентов → взрыв → спокойный зелёный правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink,talk}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,x,y,mood,r)=>{for(const s of[-1,1]){c.fillStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(w*(x+s*.09),h*y,w*r,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(x+s*.09),h*(y+.004),w*r*(mood==='shock'?.35:.5),0,7);c.fill();
 if(mood==='sad'){c.lineWidth=7;c.beginPath();c.moveTo(w*(x+s*.04),h*(y-.035));c.lineTo(w*(x+s*.15),h*(y-.05));c.stroke()}}};
// ---------- Иван-царевич (своя рисовка): малиновый кафтан, золотой пояс, маленькая корона
const ivan=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.24;
 for(const s of[-1,1]){c.lineWidth=26;c.beginPath();c.moveTo(w*(.5+s*.08),h*.7);c.lineTo(w*(.5+s*.1),h*.95);c.stroke();c.strokeStyle='#e8d8a0';c.lineWidth=14;c.stroke();c.strokeStyle=INK;c.fillStyle='#b8282a';c.lineWidth=8;c.beginPath();c.roundRect(w*(.5+s*.1)-w*.07,h*.92,w*.14,h*.06,8);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#c8304a';c.beginPath();c.moveTo(w*.3,h*.41);c.lineTo(w*.7,h*.41);c.lineTo(w*.76,h*.76);c.lineTo(w*.24,h*.76);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd23f';c.fillRect(w*.27,h*.58,w*.46,h*.035);c.strokeRect(w*.27,h*.58,w*.46,h*.035);c.fillRect(w*.47,h*.42,w*.06,h*.33);c.strokeRect(w*.47,h*.42,w*.06,h*.33);
 for(const s of[-1,1]){let yy=.7,xx=.3;if(mood==='throw'&&s>0){yy=.12;xx=.32}if(mood==='shock'){yy=.33;xx=.36}if(mood==='sad'&&s<0){yy=.72;xx=.22}
  c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.18),h*.45);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle='#c8304a';c.lineWidth=11;c.stroke();c.fillStyle='#f2c8a0';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.045,0,7);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#f2c8a0';c.beginPath();c.arc(w*hx,h*hy,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle='#7a4a22';c.beginPath();c.arc(w*hx,h*(hy-.01),w*.21,PI*1.05,PI*1.95);c.lineTo(w*(hx+.2),h*(hy-.0));c.lineTo(w*(hx-.2),h*(hy-.0));c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w*(hx-.15),h*(hy-.1));c.lineTo(w*(hx-.15),h*(hy-.17));c.lineTo(w*(hx-.08),h*(hy-.13));c.lineTo(w*hx,h*(hy-.19));c.lineTo(w*(hx+.08),h*(hy-.13));c.lineTo(w*(hx+.15),h*(hy-.17));c.lineTo(w*(hx+.15),h*(hy-.1));c.closePath();c.fill();c.stroke();
 c.fillStyle='#f08a7a';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.13),h*(hy+.06),w*.03,0,7);c.fill()}
 eyes(c,w,h,hx,hy+.02,mood,.06);c.lineWidth=8;
 if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.045,h*.03,0,0,7);c.fill();c.stroke()}
 else if(mood==='sad'){c.beginPath();c.arc(w*hx,h*(hy+.13),w*.06,PI*1.2,PI*1.8);c.stroke()}
 else{c.beginPath();c.arc(w*hx,h*(hy+.06),w*.07,PI*.15,PI*.85);c.stroke()}};
// ---------- лягушка с короной (своя рисовка)
const frog=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;const G='#4cae3a';
 c.fillStyle=G;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.3),h*.92,w*.17,h*.06,0,0,7);c.fill();c.stroke()}
 c.beginPath();c.ellipse(w*.5,h*.68,w*.36,h*.26,0,0,7);c.fill();c.stroke();
 c.fillStyle='#e0f2a8';c.beginPath();c.ellipse(w*.5,h*.73,w*.2,h*.16,0,0,7);c.fill();c.stroke();
 c.fillStyle=G;c.beginPath();c.ellipse(w*.5,h*.42,w*.38,h*.18,0,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){c.fillStyle=G;c.beginPath();c.arc(w*(.5+s*.2),h*.28,w*.13,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(w*(.5+s*.2),h*.28,w*.09,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(.5+s*.2),h*.29,w*.045,0,7);c.fill()}
 c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w*.38,h*.17);c.lineTo(w*.38,h*.05);c.lineTo(w*.44,h*.11);c.lineTo(w*.5,h*.02);c.lineTo(w*.56,h*.11);c.lineTo(w*.62,h*.05);c.lineTo(w*.62,h*.17);c.closePath();c.fill();c.stroke();
 c.lineWidth=10;c.beginPath();c.moveTo(w*.3,h*.45);c.quadraticCurveTo(w*.5,h*.54,w*.7,h*.45);c.stroke()};
// ---------- пустая лягушачья кожа и огонь
const skinDraw=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=10;c.fillStyle='#7ac85a';c.beginPath();c.moveTo(w*.5,h*.1);c.quadraticCurveTo(w*.9,h*.15,w*.85,h*.5);c.lineTo(w*.98,h*.85);c.lineTo(w*.7,h*.75);c.quadraticCurveTo(w*.5,h*.95,w*.3,h*.75);c.lineTo(w*.02,h*.85);c.lineTo(w*.15,h*.5);c.quadraticCurveTo(w*.1,h*.15,w*.5,h*.1);c.fill();c.stroke();
 c.fillStyle='#4cae3a';for(const[x,y]of[[.4,.35],[.62,.42],[.5,.6],[.35,.6]]){c.beginPath();c.arc(w*x,h*y,w*.05,0,7);c.fill()}};
const fireDraw=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=9;const L=[['#ff4a1a',.95,.5],['#ff9a1a',.7,.36],['#ffe04a',.45,.22]];for(const[col,hh,ww]of L){c.fillStyle=col;c.beginPath();c.moveTo(w*(.5-ww),h);c.quadraticCurveTo(w*(.5-ww),h*(1-hh*.5),w*(.5-ww*.4),h*(1-hh*.8));c.quadraticCurveTo(w*(.5-ww*.2),h*(1-hh*.6),w*.5,h*(1-hh));c.quadraticCurveTo(w*(.5+ww*.3),h*(1-hh*.6),w*(.5+ww*.5),h*(1-hh*.75));c.quadraticCurveTo(w*(.5+ww),h*(1-hh*.4),w*(.5+ww),h);c.closePath();c.fill();c.stroke()}};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const IV=mk(ivan,['calm','throw','shock','sad'],1.05,1.95),FR=mk(frog,['calm'],.62,.62);
const SKIN=drawn(.6,.45,skinDraw);scene.add(SKIN);SKIN.visible=false;
const BB=[...Object.values(IV),...Object.values(FR),SKIN];
const putI=(md,x,z,t,y=0)=>{const m=IV[md];m.visible=true;m.position.set(x,y+Math.abs(Math.sin(t*3.1))*.03,z)};
const putF=(x,z,t,y=0,s=1)=>{const m=FR.calm;m.visible=true;m.scale.setScalar(s);m.position.set(x,y+Math.abs(Math.sin(t*4))*.04,z)};
const vas=new Puppet('woman',1.75);const VAS={col:'#2a8a4a',hair:'#6a3a1a'};scene.add(vas.m);vas.hide();
// ---------- 1. терем: изумрудные стены, печь с огнём
const rT=K.room('rT','#6ac88a');
const stove=new THREE.Group();stove.position.set(1.9,0,-2.7);stove.add(box(1.9,1.8,1.7,'#f4efe2',0,.9,0));stove.add(box(1.3,.9,.9,'#f4efe2',0,2.25,-.2));stove.add(box(.5,1.2,.5,'#e8e0d0',.5,3.3,-.3));
const mouth=plane(1.0,.72,new THREE.MeshBasicMaterial({color:'#1a1010'}),0,.85,.86);stove.add(mouth);
const fire=drawn(.95,.7,fireDraw);fire.castShadow=false;fire.position.set(0,.5,.93);stove.add(fire);
const fglow=plane(3.2,2.6,new THREE.MeshBasicMaterial({map:canvasTex(256,256,(c)=>{const g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,150,60,1)');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}),transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}),0,.9,.9);stove.add(fglow);
rT.g.add(stove);
const cal3=K.stand(1.3,1.1,'#fff6e8',[{t:'ОСТАЛОСЬ',s:40,y:.25,c:'#15131a'},{t:'3 ДНЯ',s:96,y:.66,c:'#c8302a'}],-2.95,2.6,-1.6,PI/2);rT.g.add(cal3);
const fireLight=new THREE.PointLight('#ff7a2a',0,8,1.4);fireLight.position.set(1.9,1.2,-1.4);rT.g.add(fireLight);
const terem=(t,{grey=0,burn=0}={})=>{resetRoom(rT);rT.col(grey,'#8a8f94');rT.hemi.intensity=lerp(3.5,2.6,grey);const fl=1+Math.sin(t*23)*.08+Math.sin(t*37)*.05;fire.scale.set(1+burn*.08,fl*(1+burn*.35),1);fglow.material.opacity=(.35+burn*.6)*(1-grey*.6);fireLight.intensity=4+burn*14};
// ---------- 2. банк: кремовые стены, табличка вклада, стопка монет
const rB=K.room('rB','#f0e6c8');
const sign=K.stand(2.4,1.3,'#fff6e8',[{t:'ВКЛАД 1000',s:72,y:.32,c:'#15131a'},{t:'10% ГОДОВЫХ',s:58,y:.74,c:'#2a8a3a'}],0,2.75,-3.93);rB.g.add(sign);
const ped=box(1.4,.9,1.4,'#c8b890',0,.45,-1.4);rB.g.add(ped);
const coinG=new THREE.Group();coinG.position.set(0,.9,-1.4);rB.g.add(coinG);
const GOLD=[],GREEN=[];for(let i=0;i<8;i++){const c=cyl(.42,.11,'#ffc21a',0,.06+i*.12,0);c.add(new THREE.LineSegments(new THREE.EdgesGeometry(c.geometry,30),new THREE.LineBasicMaterial({color:INK})));coinG.add(c);GOLD.push(c)}
for(let i=0;i<10;i++){const c=cyl(.42,.11,'#3ad06a',0,.06+(8+i)*.12,0);c.add(new THREE.LineSegments(new THREE.EdgesGeometry(c.geometry,30),new THREE.LineBasicMaterial({color:INK})));coinG.add(c);GREEN.push(c)}
const gTag=K.stand(1.3,.5,'#3ad06a',[{t:'+100',s:84,y:.55,c:'#15131a'}],0,3.25,-1.4);rB.g.add(gTag);
const bank=(t,{g=0,boom=-1,red=0}={})=>{resetRoom(rB);rB.col(red,'#e0584a');const ex=boom>=0&&t>boom;const n=Math.round(g*10);GREEN.forEach((c,i)=>{c.visible=i<n;c.position.set(0,.06+(8+i)*.12,0);c.rotation.set(0,0,0);if(ex&&c.visible){const R=rng(760+i);const k=t-boom;c.position.set((R()-.5)*k*7,.06+(8+i)*.12+k*(2+R()*3)-5*k*k,(R()-.5)*k*5+k*1.5);c.rotation.set(k*9*R(),0,k*7*R());c.visible=k<1.6}});gTag.visible=false;gTag.position.y=1.0+.06+18*.12+.4};
// ---------- 3. договор вклада и правило (вид сверху)
const tD=K.makeTable('tD76','ВКЛАД',[['1000 ПОД 10%','на 12 месяцев — плюс 100'],['ЗАКРЫТЬ ДОСРОЧНО','проценты почти до нуля']],'#c58a4e');
const tR=K.makeTable('tR76','ПРАВИЛО',[['НА ВКЛАД — ТОЛЬКО ТО,','что точно дождётся срока'],['СРОЧНЫЕ ДЕНЬГИ','держите отдельно']],'#b58a5e');
const table=(tb,t,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ДЛЯ ПРОЦЕНТОВ',0,9,-26,16,9,'#7dffb8');K.billboard(city.g,'ДАЛЬШЕ','ГАНС В СЧАСТЬЕ',0,9,24,16,9,'#ffd23f');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const iv=T('Иван-царевич'),zh=T('целую жену.'),p3=T('3 дня.'),nd=T('Иван не дождался,'),sz=T('сжёг'),vs=T('и Василиса'),isch=T('исчезла.'),
 v1000=T('Вклад 1000'),p10=T('под 10%'),ng=T('на год —'),p100=T('плюс 100.'),zn=T('за неделю'),pp=T('проценты пересчитают'),pn=T('почти до нуля.'),vm=T('Вместо 100 —'),
 sd=T('Срочные деньги'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const BX=-2.45,BY=.67,BZ=.2;
const shots=[
{id:'hook',t0:0,t1:iv,out:'whipR',f(t,u){terem(t);putF(BX+.1,BZ,t,BY);putI('calm',-.9,-.4,t);camPath(u,[1.6,1.0,3.6],[.9,1.15,2.6],[-1.6,1.0,-.1],[-1.6,1.05,0],[60,56],-.03);fx.draw=K.hook(['СНЯЛИ ВКЛАД','РАНЬШЕ СРОКА?'],-1,iv-.05)}},
{id:'ivan',t0:iv,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){terem(t);putF(BX+.1,BZ,t,BY);putI(t<zh?'calm':'shock',-.9,-.4,t);const a=lerp(.5,-.1,u);cam.position.set(-1.2+Math.sin(a)*3.4,lerp(.8,1.5,ease(u)),-.2+Math.cos(a)*3.4);cam.lookAt(-1.3,1.15,-.2);cam.fov=54;cam.updateProjectionMatrix();fx.draw=K.big('ПОТЕРЯЛ ЖЕНУ',zh,S('s02')-.05,'#ff5a3a',140,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'days',t0:S('s03'),t1:nd,in:'whipL',out:'whipR',f(t,u){terem(t);putF(BX+.1,BZ,t,BY);putI('calm',-.9,-.4,t);camPath(u,[0,2.2,2.2],[-1.2,2.4,.4],[-2.9,2.5,-1.6],[-2.95,2.6,-1.6],[60,48],0);fx.draw=K.big('3 ДНЯ',p3,nd-.05,'#ffd23f',280,.13)}},
{id:'burn',t0:nd,t1:vs,in:'whipR',out:'whipL',f(t,u){const k=ss(sz,sz+.5,t);terem(t,{burn:ss(sz+.35,sz+.6,t)});putI(t<sz+.4?'throw':'calm',-.4,-1.0,t);
  if(k<1){SKIN.visible=true;SKIN.position.set(lerp(-.1,1.9,k),lerp(1.9,.7,k)+Math.sin(k*PI)*.6,lerp(-1.0,-1.85,k));SKIN.scale.setScalar(1)}
  camPath(u,[-1.6,1.3,2.8],[-.6,1.25,1.6],[.4,1.2,-1.8],[1.4,1.0,-2.0],[58,52],.03);shake(t,sz+.45,.12,.5);const h=t-(sz+.45);if(h>0)fx.flash=Math.max(0,.6-h*2);fx.draw=K.big('СЖЁГ',sz,vs-.05,'#ff7a2a',260,.13)}},
{id:'gone',t0:vs,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){const g=ss(isch-.1,isch+.6,t);terem(t,{grey:g});const sh=1-ss(isch,isch+.35,t);if(sh>0.02){vas.pose(.2,-2.4,{...VAS,expr:'neutral',blink:blink(t),look:0});vas.m.scale.set(sh,1/Math.max(.2,sh),1)}putI('sad',-.9,-.6,t);
  camPath(u,[-.4,1.3,3.2],[0,1.5,2.2],[0,1.3,-2.4],[0,1.45,-2.6],[58,54],0);fx.draw=K.big('ИСЧЕЗЛА',isch,S('s04')-.05,'#ffffff',200,.13)}},
{id:'deposit',t0:S('s04'),t1:ng,in:'zoom',out:'whipUp',f(t,u){bank(t,{g:0});camPath(u,[1.4,1.4,3.6],[.3,2.4,.6],[0,2.2,-3.4],[0,2.7,-3.9],[60,50],-.02);fx.draw=K.big(t<p10?'1000':'10%',v1000,ng-.05,t<p10?'#ffd23f':'#7dffb8',300,.13)}},
{id:'grow',t0:ng,t1:S('s05'),in:'whipUp',out:'whipR',f(t,u){bank(t,{g:ss(ng,p100,t)});const a=lerp(-.8,-.2,u);cam.position.set(Math.sin(a)*3.6,lerp(1.4,2.6,ease(u)),-1.4+Math.cos(a)*3.6);cam.lookAt(0,1.9,-1.4);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('+100',p100,S('s05')-.05,'#7dffb8',300,.13)}},
{id:'contract',t0:S('s05'),t1:pp,in:'whipR',out:'zoom',f(t,u){table(tD,t,[t<zn?1:0,t>=zn?1:0],t<zn?'#7dffb8':'#ff8a7a','#ffcf9a');topv(u,-.5,.3,10.6,8.6,.6,0,t<zn?-.6:.4,60);fx.draw=K.big('ЗА НЕДЕЛЮ',zn,pp-.05,'#ff5a3a',170,.13)}},
{id:'boom',t0:pp,t1:vm,in:'zoom',out:'whipL',f(t,u){const b=pn+.15;bank(t,{g:1,boom:b,red:ss(b,b+.5,t)});const a=lerp(.3,.6,u);cam.position.set(Math.sin(a)*4.2,lerp(2.0,2.6,ease(u)),-1.4+Math.cos(a)*4.2);cam.lookAt(0,1.8,-1.4);cam.fov=58;cam.updateProjectionMatrix();shake(t,b,.35,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,2.4,-1.4],a:clamp(h*3),seed:76}}fx.draw=K.big(t<b?'ПРОЦЕНТЫ':'≈ 0',pp+.05,vm-.05,t<b?'#7dffb8':'#ff5a3a',t<b?170:300,.13)}},
{id:'empty',t0:vm,t1:S('s06'),in:'whipL',out:'zoom',f(t,u){terem(t,{grey:1});putI('sad',-.9,-.4,t);camPath(u,[-.4,.9,3.8],[-.7,1.0,3.0],[-.9,1.35,-.4],[-.9,1.45,-.4],[56,52],-.02);fx.draw=K.hook(['ВМЕСТО 100','ПОЧТИ 0'],vm+.05,S('s06')-.05,['#ffffff','#ff5a3a'])}},
{id:'rule1',t0:S('s06'),t1:sd,in:'zoom',out:'whipR',f(t,u){table(tR,t,[t>T('на вклад кладите')-.1?1:0,0],'#7dffb8','#9ae0b8');topv(u,-.4,.25,10.6,9.0,.6,0,-.2,60);fx.draw=K.big('ДО СРОКА',T('до срока.'),sd-.05,'#ffffff',170,.13)}},
{id:'rule2',t0:sd,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){table(tR,t,[0,1],'#7dffb8','#9ae0b8');topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['СРОЧНЫЕ ДЕНЬГИ','ОТДЕЛЬНО'],sd+.05,S('s07')-.05,['#ffffff','#7dffb8'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){terem(t);putF(BX+.1,BZ,t,BY);putI('calm',-.9,-.4,t);camPath(u,[-1.2,1.2,3.75],[-1.6,1.3,3.35],[-1.65,1.0,-.2],[-1.65,1.05,-.2],[58,56],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});vas.hide();vas.m.scale.set(1,1,1);f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
