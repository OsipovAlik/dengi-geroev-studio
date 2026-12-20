import {kit} from '/lib_ru.js';
// 113 «Петушок и бобовое зёрнышко» (русская народная сказка): петушок клевал наперегонки, курочка просила не торопиться,
// он не послушал и подавился бобовым зёрнышком. Деньги: вещь за 1000 со скидкой 30% — «сэкономил» 300, но если она не нужна, потрачено 700 (1000 × 0,7 = 700).
// Правило: незапланированная покупка дороже дневного дохода — только через сутки.
// Цветовая идея: тёплый двор → кричащий магазин-красный (спешка) → спокойный зелёный план.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',GRAIN='#f0c840';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- рисунки: петушок (жадный / подавился / довольный) и курочка
const roosterD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;
 // хвост
 [['#2a8a5a',-.5],['#3a5ac8',-.2],['#e8402a',.1]].forEach(([col,a])=>{c.fillStyle=col;c.save();c.translate(w*.3,h*.55);c.rotate(a-.6);c.beginPath();c.ellipse(-w*.12,-h*.12,w*.07,h*.18,0,0,7);c.fill();c.stroke();c.restore()});
 c.fillStyle=mood==='choke'?'#e86a3a':'#f08a2a';c.beginPath();c.ellipse(w*.5,h*.62,w*.24,h*.17,0,0,7);c.fill();c.stroke();
 c.fillStyle='#d86a1a';c.beginPath();c.ellipse(w*.45,h*.64,w*.12,h*.08,-.3,0,7);c.fill();c.stroke();
 c.lineWidth=10;c.strokeStyle='#e8a020';[.44,.56].forEach(a=>{c.beginPath();c.moveTo(w*a,h*.78);c.lineTo(w*a,h*.97);c.lineTo(w*(a+.05),h*.98);c.stroke()});c.strokeStyle=INK;c.lineWidth=11;
 // голова
 const hx=w*.62,hy=h*.3;c.fillStyle=RED;[0,1,2].forEach(i=>{c.beginPath();c.arc(hx-w*.06+i*w*.06,hy-h*.15,w*.05,0,7);c.fill();c.stroke()});
 c.fillStyle=mood==='choke'?'#ff8a6a':'#f8a040';c.beginPath();c.arc(hx,hy,w*.15,0,7);c.fill();c.stroke();
 c.fillStyle=RED;c.beginPath();c.ellipse(hx+w*.07,hy+h*.12,w*.035,h*.05,0,0,7);c.fill();c.stroke();
 c.fillStyle=GRAIN;c.beginPath();c.moveTo(hx+w*.12,hy-h*.01);c.lineTo(hx+w*.27,hy+h*.03);c.lineTo(hx+w*.12,hy+h*.07);c.closePath();c.fill();c.stroke();
 const ey=hy-h*.03;if(mood==='choke'){c.lineWidth=9;[-1,1].forEach(s=>{const x=hx+s*w*.055;c.beginPath();c.moveTo(x-12,ey-12);c.lineTo(x+12,ey+12);c.moveTo(x+12,ey-12);c.lineTo(x-12,ey+12);c.stroke()});
  c.fillStyle='#7a4a2a';c.beginPath();c.ellipse(hx+w*.24,hy+h*.04,w*.05,h*.03,.3,0,7);c.fill();c.stroke();c.fillStyle='#8ad0ff';c.beginPath();c.ellipse(hx-w*.16,hy-h*.08,w*.025,h*.035,0,0,7);c.fill();c.stroke();return}
 c.fillStyle='#fff';c.lineWidth=8;[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.055,ey,w*.045,0,7);c.fill();c.stroke()});c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.055+5,ey+(mood==='greedy'?8:2),w*.02,0,7);c.fill()});
 if(mood==='greedy'){c.lineWidth=8;[-1,1].forEach(s=>{c.beginPath();c.moveTo(hx+s*w*.1,ey-h*.05);c.lineTo(hx+s*w*.02,ey-h*.035);c.stroke()})}};
const henD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#f4ead8';c.beginPath();c.ellipse(w*.5,h*.64,w*.27,h*.2,0,0,7);c.fill();c.stroke();c.fillStyle='#d8c8a8';c.beginPath();c.ellipse(w*.42,h*.66,w*.13,h*.09,-.3,0,7);c.fill();c.stroke();
 c.lineWidth=10;c.strokeStyle='#e8a020';[.44,.56].forEach(a=>{c.beginPath();c.moveTo(w*a,h*.83);c.lineTo(w*a,h*.98);c.stroke()});c.strokeStyle=INK;c.lineWidth=11;
 const hx=w*.42,hy=h*.32;c.fillStyle=RED;c.beginPath();c.arc(hx,hy-h*.14,w*.045,0,7);c.fill();c.stroke();c.fillStyle='#f4ead8';c.beginPath();c.arc(hx,hy,w*.15,0,7);c.fill();c.stroke();
 c.fillStyle=GRAIN;c.beginPath();c.moveTo(hx-w*.12,hy);c.lineTo(hx-w*.25,hy+h*.04);c.lineTo(hx-w*.12,hy+h*.08);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.lineWidth=8;const ey=hy-h*.03;[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.055,ey,w*.045,0,7);c.fill();c.stroke()});c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.055-4,ey+3,w*.02,0,7);c.fill()});
 if(mood==='worry'){c.lineWidth=8;[-1,1].forEach(s=>{c.beginPath();c.moveTo(hx+s*w*.1,ey-h*.05);c.lineTo(hx+s*w*.02,ey-h*.07);c.stroke()})}};
const R_={greedy:drawn(1.2,1.3,roosterD('greedy')),choke:drawn(1.2,1.3,roosterD('choke')),happy:drawn(1.2,1.3,roosterD('happy'))},H_={worry:drawn(1.0,1.0,henD('worry')),calm:drawn(1.0,1.0,henD('calm'))};
const ALL=[...Object.values(R_),...Object.values(H_)];ALL.forEach(m=>{scene.add(m);m.visible=false});
const put=(o,mood,x,y,z,t,bob=0,sp=5)=>{Object.entries(o).forEach(([k,m])=>{m.visible=k===mood;if(k===mood){m.position.set(x,y+Math.abs(Math.sin(t*sp))*bob,z);face(m);m.rotation.z=bob>0?Math.sin(t*sp*2)*bob*.8:0}})};
// ---------- люди
const man=new Puppet('man',1.75);const PP=[man];PP.forEach(p=>{scene.add(p.m);p.hide()});
const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const manM=(t,x,z,o={})=>man.pose(x,z,{expr:'neutral',col:'#2d8a6a',hair:'#2a1a1a',blink:bl(t),...o});
// ---------- 1. двор-курятник с зёрнами и бобом
const rC=K.room('coop113','#c8b890');const cg=new THREE.Group();rC.g.add(cg);
const grains=[];{const R=rng(113);for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),lam(GRAIN));m.scale.set(1,.6,1.3);m.position.set(-.6+R()*2.4,.03,-2.4+R()*1.6);m.userData.d=R();cg.add(m);grains.push(m)}}
const bean=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10),lam('#7a4a2a'));bean.scale.set(1.5,.7,1);bean.position.set(.6,.08,-1.7);bean.castShadow=true;cg.add(bean);
cg.add(box(1.6,.9,1.0,'#a86a3a',-2.0,.45,-3.2));cg.add(box(1.7,.1,1.1,'#7a4a2a',-2.0,.95,-3.2));{const R=rng(5);for(let i=0;i<14;i++){const s=box(.4,.02,.03,'#d8b040',-2.6+R()*1.2,.98,-3.6+R()*.8);s.rotation.y=R()*PI;cg.add(s)}}
const coop=(u,to,eaten=0)=>{resetRoom(rC);rC.col(u,to);grains.forEach(m=>m.visible=m.userData.d>eaten);bean.visible=true};
// ---------- 2. магазин: вывеска «только сегодня», полка с коробкой
const rS=K.room('shop113','#e8e0d8');const sg=new THREE.Group();rS.g.add(sg);
const sign=K.stand(3.4,1.1,'#ffd23f',[{t:'ТОЛЬКО СЕГОДНЯ',s:70,y:.36,c:INK},{t:'−30%',s:110,y:.76,c:RED}],0,3.45,-3.6,0,INK);sg.add(sign);
const counter=box(2.6,1.0,.9,'#c83a3a',.4,.5,-2.6);sg.add(counter);const item=box(.8,.6,.6,'#3a7ac8',.6,1.3,-2.6);sg.add(item);
const tag=K.stand(.7,.4,'#fff',[{t:'700',s:90,y:.55,c:RED}],1.15,1.5,-2.25);sg.add(tag);
const shop=(u,to)=>{resetRoom(rS);rS.col(u,to)};
// ---------- 3. кошелёк сверху
const gW=new THREE.Group();const wfl=plane(30,30,lam('#c8c0b4'),0,0,0,-PI/2);wfl.receiveShadow=true;gW.add(wfl);
gW.add(box(2.6,.3,1.6,'#5a3a2a',0,.15,0));gW.add(plane(2.3,1.3,lam('#2a1a10'),0,.31,0,-PI/2));gW.add(box(2.6,.05,.8,'#6a4a3a',0,.3,-1.15));
const wc=[];{const R=rng(31);for(let i=0;i<24;i++){const m=cyl(.16,.04,GOLD,0,0,0);m.userData={x:-.9+R()*1.8,z:-.45+R()*.9,d:R(),a:R()*PI*2};gW.add(m);wc.push(m)}}
gW.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gW,[-5,20,6],[0,0,0],'#fff1d9',2.4,8);addSet('wal113',gW);
const wallet=(bg,k)=>{gW.visible=true;scene.background=new THREE.Color(bg);wc.forEach(m=>{const q=clamp((k-m.userData.d*.6)*2.5);m.visible=q<1;m.position.set(m.userData.x+Math.cos(m.userData.a)*q*3,.36+q*2.2,m.userData.z+Math.sin(m.userData.a)*q*3)})};
// ---------- 4. ценник сверху
const gT=new THREE.Group();gT.add(plane(30,30,lam('#d8c8c0'),0,0,0,-PI/2));
const tags=[['1000','#ffffff',INK],['−30%','#ffd23f',RED],['700','#ffe0d8',RED]].map(([p,bg,c])=>{const s=K.stand(2.0,1.2,bg,[{t:'ЦЕНА',s:60,y:.22,c:'#666'},{t:p,s:150,y:.64,c}],0,.06,0);s.rotation.x=-PI/2;gT.add(s);return s});
gT.add(cyl(.12,.05,'#888',-.75,.08,-.4));gT.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gT,[-5,20,6],[0,0,0],'#fff1d9',2.4,8);addSet('tag113',gT);
const tagSet=(bg,k)=>{gT.visible=true;scene.background=new THREE.Color(bg);tags.forEach((s,i)=>s.visible=i===k)};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 5. башни 300 / 700
const rM=K.room('rM113','#c8c0d0');const twA=K.tower('#3aa85a',-.9,-1.9),twB=K.tower('#e8402a',.9,-1.9);rM.g.add(twA.g,twB.g);
const lA=K.stand(1.4,.55,'#fff',[{t:'СКИДКА 300',s:52,y:.55,c:GREEN}],-.9,0,-1.45),lB=K.stand(1.4,.55,'#fff',[{t:'ПОТРАТИЛ 700',s:48,y:.55,c:RED}],.9,0,-1.45);rM.g.add(lA,lB);
const roomM=(u,to,nA,nB)=>{resetRoom(rM);rM.col(u,to);twA.set(nA);twB.set(nB);lA.position.y=Math.max(nA,1)*.3+.45;lB.position.y=Math.max(nB,1)*.3+.45;lA.visible=nA>0;lB.visible=nB>0};
// ---------- 6. правило
const tR=K.makeTable('tR113','ПАУЗА 24 ЧАСА',[['НЕ ПО ПЛАНУ?','и дороже дневного дохода'],['ПОДОЖДИ СУТКИ','уйди, не плати сразу'],['НУЖНА ЗАВТРА?','тогда и купи']],'#c58a4e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПРОТИВ СПЕШКИ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','ЛЕВ И МЫШЬ',0,9,24,16,9,'#ffb07a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const td=T('Так деньги'),ut=T('и утекают.'),pp=T('А пока — петушок'),rs=T('из русской сказки.'),kz=T('клевал зёрна'),nap=T('наперегонки.'),kp=T('Курочка просила:'),nt=T('не торопись!'),
 ip=T('и подавился'),bz=T('бобовым'),v1000=T('Вещь за 1000'),sk30=T('со скидкой 30%.'),kaz=T('Кажется,'),s300=T('сэкономил 300.'),nev=T('Но если вещь'),nn=T('не нужна,'),t700=T('ты потратил 700.'),
 pr=T('Правило:'),dd=T('дороже дневного'),cs=T('через сутки.'),nz=T('Нужна завтра —'),kz2=T('купишь завтра.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:td,out:'whipR',f(t,u){camPath(u,[-.4,1.2,3.4],[0,1.4,2.4],[0,1.9,-3.0],[0,2.1,-3.2],[64,56],.02);shop(.5,'#f07050');
 manM(t,lerp(-1.4,-.9,ss(.3,2.9,t)),-1.9,{expr:'shock',walk:t*4,aR:[1.6,.4],propR:'card'});put(R_,'greedy',.2,1.0,-2.3,t,.08,8);
 fx.draw=K.hook(['«ТОЛЬКО СЕГОДНЯ»','БЕРЁШЬ СРАЗУ?'],-1,td-.05,[GOLD,'#ffffff'])}},
{id:'leak',t0:td,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){topv(u,-.3,.3,5.4,4.6,0,0,0,56);wallet('#c8c0b4',ss(td,S('s02')-.2,t));fx.draw=K.big('УТЕКАЮТ',ut,S('s02')-.05,RED,220,.12)}},
{id:'promise',t0:S('s02'),t1:pp,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'tale',t0:pp,t1:S('s03'),in:'whipL',out:'whipR',f(t,u){const a=lerp(.8,-.2,u);cam.position.set(.2+Math.sin(a)*3.0,lerp(1.0,1.3,u),-1.8+Math.cos(a)*3.0);look(.2,.7,-1.8,56);coop(0,'#e8c870');put(R_,'happy',.2,0,-1.8,t);put(H_,'calm',-1.0,0,-2.2,t);
 fx.tags=[{txt:'РУССКАЯ НАРОДНАЯ СКАЗКА',t:rs,xy:[.5,.1]}];fx.draw=K.big('ПЕТУШОК',pp,S('s03')-.05,GOLD,200,.2)}},
{id:'peck',t0:S('s03'),t1:kp,in:'whipR',out:'whipL',f(t,u){linPath(u,[-1.6,.6,1.6],[-.4,.6,1.4],[.2,.5,-1.8],[.4,.5,-1.8],[56,52],.03);const e=ss(S('s03'),kp,t);coop(.2,'#f0b050',e*.8);
 put(R_,'greedy',lerp(-.6,.4,e),0,-1.9,t,.12,9);fx.draw=K.big('НАПЕРЕГОНКИ',nap,kp-.05,'#ffffff',150,.14)}},
{id:'hen',t0:kp,t1:S('s04'),in:'whipL',out:'whipUp',f(t,u){camPath(u,[-2.0,2.4,1.4],[-1.4,1.2,.8],[-.6,.5,-2.0],[-.5,.6,-2.0],[58,54],-.02);coop(.25,'#f0b050',.8);
 put(H_,'worry',-1.0,0,-2.2,t,.05,6);put(R_,'greedy',.4,0,-1.9,t,.12,9);fx.draw=K.big('НЕ ТОРОПИСЬ!',nt,S('s04')-.05,GOLD,160,.14)}},
{id:'bean',t0:S('s04'),t1:ip,in:'whipUp',out:'whipR',f(t,u){topv(u,-.6,.4,2.6,1.6,.6,0,-1.7,54);coop(.3,'#f0b050',.85);bean.scale.set(1.5,.7,1);fx.draw=K.big('НЕ ПОСЛУШАЛ',S('s04')+.05,ip-.05,'#ffffff',150,.12)}},
{id:'choke',t0:ip,t1:S('s05'),in:'whipR',out:'zoom',f(t,u){camPath(u,[1.4,.9,1.6],[.8,.9,.6],[.4,.7,-1.9],[.4,.75,-1.9],[54,46],0);coop(ss(ip,S('s05'),t)*.8,'#d84a3a',.9);bean.visible=false;
 put(R_,'choke',.4,0,-1.9,t,.03,14);put(H_,'worry',-1.0,0,-2.2,t,.08,8);shake(t,ip+.1,.12,.6);if(t>ip+.1)fx.flash=Math.max(0,.6-(t-ip-.1)*3);
 fx.draw=K.big('ПОДАВИЛСЯ!',ip+.1,S('s05')-.05,RED,190,.14)}},
{id:'shop',t0:S('s05'),t1:v1000,in:'zoom',out:'whipUp',f(t,u){const a=lerp(.5,-.3,u);cam.position.set(Math.sin(a)*4.0,lerp(1.6,1.8,u),-1.4+Math.cos(a)*4.0);look(0,2.0,-3.0,60);shop(.6,'#f07050');
 manM(t,-.8,-1.9,{expr:'smile',aR:[2.0,.6],propR:'card'});fx.draw=K.big('СО СКИДКАМИ ТАК ЖЕ',S('s05')+.05,v1000-.05,'#ffffff',120,.12)}},
{id:'tag',t0:v1000,t1:kaz,in:'whipUp',out:'whipL',f(t,u){topv(u,.3,-.3,3.8,4.6,0,0,0,56);tagSet('#d8c8c0',t<sk30?0:t<sk30+.9?1:2);
 fx.draw=t<sk30?K.big('1000',v1000,sk30,'#ffffff',240,.12):K.big('−30%',sk30,kaz-.05,RED,240,.12)}},
{id:'saved',t0:kaz,t1:nev,in:'whipL',out:'whipR',f(t,u){camPath(u,[.4,1.0,2.6],[.1,1.0,1.9],[0,1.0,-2.4],[0,1.05,-2.4],[60,56],.02);shop(.3,'#f0d060');
 manM(t,-.4,-1.9,{expr:'smile',aR:[2.2,.4],aL:[2.2,.4],talk:1});fx.draw=K.big('СЭКОНОМИЛ 300?',s300,nev-.05,GOLD,150,.36)}},
{id:'towers',t0:nev,t1:S('s06'),in:'whipR',out:'whipUp',f(t,u){camPath(u,[-.4,1.4,3.2],[0,1.6,2.9],[0,1.4,-1.9],[0,1.5,-1.9],[70,66],-.02);const k=ss(nev,t700+.4,t);roomM(ss(nev,S('s06'),t)*.6,'#e87060',Math.round(k*3),Math.round(clamp(k*1.4-.4)*7));
 fx.draw=t<t700?K.big('НЕ НУЖНА',nn,t700,'#ffffff',190,.12):K.big('−700',t700,S('s06')-.05,RED,260,.12)}},
{id:'impact',t0:S('s06'),t1:pr,in:'whipUp',out:'whipL',f(t,u){const hit=S('s06')+.15;const a=lerp(.4,-.2,u);cam.position.set(Math.sin(a)*4.2,lerp(1.6,1.5,u),-1.6+Math.cos(a)*4.2);look(0,1.5,-2.4,64);shop(1,'#c83a3a');rS.hemi.intensity=2.8;
 manM(t,-.6,-1.9,{expr:'shock',aR:[2.4,1.4],aL:[2.4,1.4]});shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,2.4,-3.95],a:clamp(h*3),seed:113};rS.debris.visible=true}
 fx.draw=K.big('СПЕШКА СЪЕЛА',hit,pr-.05,RED,160,.12)}},
{id:'rule',t0:pr,t1:nz,in:'whipL',out:'whipR',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table([t>pr+.3?1:0,t>cs?1:0,0],'#9ae08a','#e8f4d8');fx.draw=t<cs?K.big('ПРАВИЛО',pr,cs,GREEN,200,.1):K.big('24 ЧАСА',cs,nz-.05,GREEN,240,.1)}},
{id:'tomorrow',t0:nz,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table([1,1,1],'#9ae08a','#e8f4d8');
 fx.draw=K.big('КУПИШЬ ЗАВТРА',kz2,S('s08')-.05,GREEN,140,.12)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[.6,1.0,2.6],[.3,1.05,2.0],[-.2,.7,-1.9],[-.2,.72,-1.9],[56,52],-.02);coop(1,'#b8e090',.3);put(R_,'happy',.3,0,-1.9,t,.02,3);put(H_,'calm',-.8,0,-2.1,t)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){ALL.forEach(m=>{m.visible=false;m.rotation.z=0});PP.forEach(p=>p.hide());f.call(this,t,u)}});
return shots};
