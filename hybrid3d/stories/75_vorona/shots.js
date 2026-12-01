import {kit} from '/lib_ru.js';
// 75 Ворона и кувшин (Эзоп): камешек за камешком вода поднялась; долг 1000 под 24% годовых: по 30 в месяц — 56 месяцев (почти 5 лет), переплата ≈664; по 50 — 26 месяцев, переплата ≈290 (меньше почти на 400); правило: к каждому платежу немного сверху, без пропусков
// Цветовая идея: сухой жаркий оранжевый (долг не тает) → прохладная синяя вода, которая поднимается → спокойный зелёный правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink,talk}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- ворона (своя рисовка): чёрная, жёлтый клюв, синий отлив, хохолок
const crow=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const B='#2a2a3a';
 for(const s of[-1,1]){c.strokeStyle='#e8a020';c.lineWidth=12;c.beginPath();c.moveTo(w*(.45+s*.08),h*.78);c.lineTo(w*(.45+s*.08),h*.96);c.lineTo(w*(.45+s*.08+.07),h*.97);c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle=B;c.beginPath();c.moveTo(w*.2,h*.62);c.lineTo(w*.04,h*.86);c.lineTo(w*.2,h*.8);c.closePath();c.fill();c.stroke();
 c.beginPath();c.ellipse(w*.45,h*.62,w*.27,h*.19,-.2,0,7);c.fill();c.stroke();
 c.fillStyle='#3a4a8a';c.beginPath();c.ellipse(w*.38,h*.62,w*.17,h*.11,-.4,0,7);c.fill();c.stroke();
 if(mood==='happy'){c.fillStyle=B;c.beginPath();c.moveTo(w*.62,h*.55);c.lineTo(w*.92,h*.36);c.lineTo(w*.7,h*.66);c.closePath();c.fill();c.stroke()}
 c.fillStyle=B;c.beginPath();c.arc(w*.58,h*.32,w*.2,0,7);c.fill();c.stroke();
 c.beginPath();c.moveTo(w*.5,h*.16);c.lineTo(w*.56,h*.05);c.lineTo(w*.6,h*.15);c.lineTo(w*.66,h*.07);c.lineTo(w*.67,h*.17);c.fill();c.stroke();
 c.fillStyle='#ffc21a';c.beginPath();c.moveTo(w*.74,h*.28);c.lineTo(w*.98,h*(mood==='happy'?.3:.36));c.lineTo(w*.74,h*.4);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.lineWidth=8;c.beginPath();c.arc(w*.63,h*.28,w*.07,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*.65,h*.285,w*.033,0,7);c.fill();
 if(mood==='think'){c.lineWidth=8;c.beginPath();c.moveTo(w*.54,h*.19);c.lineTo(w*.71,h*.21);c.stroke()}};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const CR=mk(crow,['think','happy'],1.3,1.3);
const BB=[...Object.values(CR)];
const putC=(md,x,z,t,y=0,s=1.35)=>{const m=CR[md];m.visible=true;m.scale.setScalar(s);m.position.set(x,y+Math.abs(Math.sin(t*3.6))*.04,z)};
// ---------- кувшин: настоящий 3D, вода внутри поднимается
const prof=[[.001,0],[.42,0],[.6,.35],[.64,.7],[.5,1.1],[.3,1.35],[.27,1.5],[.34,1.6]];
const jugR=(y)=>{for(let i=1;i<prof.length;i++){if(y<=prof[i][1]){const k=(y-prof[i-1][1])/(prof[i][1]-prof[i-1][1]);return lerp(prof[i-1][0],prof[i][0],k)}}return .34};
const jugT=canvasTex(512,256,(c,w,h)=>{c.fillStyle='#d8743a';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.moveTo(0,h*.42);c.lineTo(w,h*.42);c.stroke();c.fillStyle='#f0c070';for(let i=0;i<16;i++){c.beginPath();c.moveTo(i*w/16,h*.5);c.lineTo(i*w/16+16,h*.62);c.lineTo(i*w/16+32,h*.5);c.fill()}c.beginPath();c.moveTo(0,h*.66);c.lineTo(w,h*.66);c.stroke()},{wrap:true});
const jug=new THREE.Group();const jm=new THREE.Mesh(new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(p[0],p[1])),40),lam('#fff',{map:jugT,side:THREE.DoubleSide}));jm.castShadow=true;jug.add(jm);
const inner=new THREE.Mesh(new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(Math.max(.001,p[0]-.02),p[1])),40),lam('#5a2a1a',{side:THREE.BackSide}));jug.add(inner);
const rim=new THREE.Mesh(new THREE.TorusGeometry(.34,.035,8,40),lam(INK));rim.rotation.x=PI/2;rim.position.y=1.6;jug.add(rim);
const waterT=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#2a8ae8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=6;for(const r of[.2,.32,.44]){c.beginPath();c.arc(w/2,h/2,w*r,0,7);c.stroke()}});
const water=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({map:waterT}));water.rotation.x=-PI/2;jug.add(water);
const PEB=[];for(let i=0;i<8;i++){const R=rng(900+i);const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.1+R()*.04),lam(i%2?'#9a948a':'#c8c0b0',{flatShading:true}));m.castShadow=true;m.visible=false;scene.add(m);PEB.push(m)}
const setWater=(lv)=>{const y=lerp(.25,1.5,lv);water.position.y=y;const r=jugR(y)-.03;water.scale.set(r,r,1)};
// ---------- 1. жаркий двор
const gY=new THREE.Group();
const sandT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#e8b860';c.fillRect(0,0,w,h);const R=rng(75);for(let i=0;i<260;i++){c.fillStyle=`rgba(${150+R()*40},${90+R()*30},40,.45)`;c.beginPath();c.arc(R()*w,R()*h,2+R()*4,0,7);c.fill()}c.strokeStyle='rgba(120,70,30,.5)';c.lineWidth=3;for(let i=0;i<20;i++){const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+20+R()*30,y+(R()-.5)*20);c.lineTo(x+40,y+(R()-.5)*30);c.stroke()}},{wrap:true});sandT.repeat.set(30,30);
gY.add(Object.assign(plane(300,300,lam('#fff',{map:sandT}),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<8;i++){const R=rng(50+i);const hl=new THREE.Mesh(new THREE.SphereGeometry(7+R()*6,16,10),lam(i%2?'#d89a50':'#c88a48',{flatShading:true}));hl.scale.y=.3;hl.position.set((R()-.5)*80,-.5,-28-R()*30);gY.add(hl)}
const sunD=new THREE.Mesh(new THREE.CircleGeometry(5,32),new THREE.MeshBasicMaterial({color:'#fff6b0'}));sunD.position.set(14,26,-60);gY.add(sunD);
const stone=box(3.2,.5,1.4,'#b0a090',-.6,.25,0);stone.castShadow=true;stone.receiveShadow=true;gY.add(stone);jug.position.set(0,.5,0);gY.add(jug);
for(let i=0;i<14;i++){const R=rng(200+i);const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.1+R()*.06),lam(i%2?'#9a948a':'#c8c0b0',{flatShading:true}));m.position.set(-1.9+(R()-.5)*.8,.08,1.3+(R()-.5)*.4);m.castShadow=true;gY.add(m)}
for(let i=0;i<6;i++){const R=rng(400+i);const s=i%2?1:-1;const tr=new THREE.Group();tr.add(cyl(.12,1.6,'#6a4a2a',0,.8,0));for(let k=0;k<3;k++)tr.add(box(.9-k*.2,.08,.08,'#6a4a2a',0,1.0+k*.3,0));tr.position.set(s*(5+R()*8),0,-5-R()*10);tr.traverse(o=>{if(o.isMesh)o.castShadow=true});gY.add(tr)}
gY.add(new THREE.HemisphereLight('#fff','#a87a4a',3.2));sunRig(gY,[6,14,8],[0,0,0],'#fff0c0',2.6,10);addSet('yard',gY);
const yard=(t,{lv=0,cool=0}={})=>{gY.visible=true;setWater(lv);scene.background=new THREE.Color().lerpColors(new THREE.Color('#ffc878'),new THREE.Color('#8ad0ff'),cool)};
// камешки летят из клюва в кувшин
const toss=(t,t0,n,gap=.45,fromX=-1.15)=>{PEB.forEach((m,i)=>{if(i>=n){return}const k=(t-(t0+i*gap))/.42;if(k<0||k>1.15){return}m.visible=true;const kk=Math.min(1,k);m.position.set(lerp(fromX,0,kk),lerp(1.35,1.55,kk)+Math.sin(kk*PI)*.7-(k>1?(k-1)*4:0),lerp(.15,0,kk)+.0);m.position.y+=.5*(kk);m.rotation.set(t*5,t*3,0)})};
// ---------- 2. комната долга
const rL=K.room('rL','#e8c070');
const contract=K.stand(1.9,1.3,'#fff6e8',[{t:'ДОЛГ 1000',s:58,y:.3,c:'#15131a'},{t:'24% ГОДОВЫХ',s:46,y:.72,c:'#c8302a'}],-2.0,2.4,-3.95);rL.g.add(contract);
const calendar=K.stand(1.5,1.3,'#ffffff',[{t:'ПЛАТЁЖ',s:40,y:.25,c:'#15131a'},{t:'30',s:120,y:.65,c:'#c8302a'}],-2.95,2.3,-1.4,PI/2);rL.g.add(calendar);
const pay=new Puppet('man',1.85);const PAY={col:'#2a6ac8',hair:'#3a2a1a'};scene.add(pay.m);pay.hide();
const lroom=(t,u=0)=>{resetRoom(rL);rL.col(u,'#d0473a')};
// ---------- 3. сравнение сроков: две башни месяцев
const gC=new THREE.Group();
const flT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#f0e0c0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,40,20,.35)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.stroke();c.beginPath();c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}},{wrap:true});flT.repeat.set(20,20);
gC.add(Object.assign(plane(80,80,lam('#fff',{map:flT}),0,0,0,-PI/2),{receiveShadow:true}));
const TL=K.tower('#d0473a',-1.1,0),TRr=K.tower('#3aa85a',1.1,0);TL.g.traverse(o=>{if(o.isMesh)o.castShadow=true});TRr.g.traverse(o=>{if(o.isMesh)o.castShadow=true});gC.add(TL.g,TRr.g);
const labL=K.stand(1.8,.9,'#fff6e8',[{t:'ПО 30',s:56,y:.32,c:'#15131a'},{t:'56 МЕС.',s:56,y:.74,c:'#c8302a'}],-1.1,3.6,0);const labR=K.stand(1.8,.9,'#fff6e8',[{t:'ПО 50',s:56,y:.32,c:'#15131a'},{t:'26 МЕС.',s:56,y:.74,c:'#2a8a3a'}],1.1,3.6,0);gC.add(labL,labR);
const cdeb=[];for(let i=0;i<18;i++){const m=box(.3,.2,.25,'#d0473a',0,0,0);m.visible=false;gC.add(m);cdeb.push(m)}
gC.add(new THREE.HemisphereLight('#fff','#8a7a6a',3.0));sunRig(gC,[-6,16,8],[0,1,0],'#fff1d9',2.4,10);addSet('cmp',gC);
const cmp=(t,{l=0,r=0,boom=-1,bg='#ffcf9a',showR=0}={})=>{gC.visible=true;scene.background=new THREE.Color(bg);const exploded=boom>=0&&t>boom;TL.set(exploded?0:Math.round(l));TRr.set(Math.round(r));labR.visible=showR>0;
 cdeb.forEach((m,i)=>{const R=rng(950+i);const k=exploded?t-boom:-1;m.visible=k>0&&k<1.5;if(m.visible){m.position.set(-1.1+(R()-.5)*k*6,.2+(i%10)*.3+k*(1+R()*3)-6*k*k,(R()-.5)*k*5);m.rotation.set(k*8*R(),k*6,0)}})};
// ---------- 4. правило
const tR=K.makeTable('tR75','ПРАВИЛО',[['ПЛАТИ НЕМНОГО СВЕРХУ','к каждому платежу — камешек'],['КАЖДЫЙ МЕСЯЦ','без пропусков']],'#b58a5e');
const rule=(t,hl)=>{tR.g.visible=true;scene.background=new THREE.Color('#9ae0b8');tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set('#7dffb8')})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ДОЛГ ВДВОЕ БЫСТРЕЕ',0,9,-26,16,9,'#8ad0ff');K.billboard(city.g,'ДАЛЬШЕ','ЦАРЕВНА-ЛЯГУШКА',0,9,24,16,9,'#ffd23f');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const vb=T('Ворона из басни'),kn=T('клювом'),vbr=T('Ворона бросала'),vp=T('и вода поднялась.'),p24=T('под 24%'),pl=T('Платите'),g5=T('гасить'),p5=T('почти 5 лет.'),
 v20=T('всего 20'),m50=T('50 в месяц —'),du=T('и долг уйдёт'),pm=T('а переплата меньше'),n400=T('почти на 400.'),km=T('Каждый месяц,'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const JY=.5;
const shots=[
{id:'hook',t0:0,t1:vb,out:'whipR',f(t,u){yard(t);putC('think',-1.15,.15,t,JY);camPath(u,[.9,1.1,5.4],[.3,1.3,4.3],[-.7,1.3,0],[-.6,1.35,0],[60,56],-.03);fx.draw=K.hook(['ДОЛГ НЕ ТАЕТ?','ПЛАТИТЕ ГОДАМИ'],-1,vb-.05)}},
{id:'crow',t0:vb,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){yard(t);putC('think',-1.15,.15,t,JY);const a=lerp(-.9,-.3,u);cam.position.set(Math.sin(a)*5+-.5,lerp(4.5,1.4,ease(u)),Math.cos(a)*5);cam.lookAt(-.6,1.2,0);cam.fov=54;cam.updateProjectionMatrix();fx.draw=K.big('ЗНАЛА',T('знала,'),S('s02')-.05,'#ffd23f',220,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'bottom',t0:S('s03'),t1:vbr,in:'whipL',out:'whipR',f(t,u){yard(t);topv(u,-.5,.4,JY+3.6,JY+2.4,0,JY+.3,0,50);fx.draw=K.big('НЕ ДОСТАТЬ',kn,vbr-.05,'#ffffff',150,.13)}},
{id:'toss',t0:vbr,t1:vp,in:'whipR',out:'whipUp',f(t,u){yard(t,{lv:.45*ss(vbr,vp,t)});putC('think',-1.15,.15,t,JY);toss(t,vbr+.1,Math.min(8,Math.floor((vp-vbr)/.45)));camPath(u,[.4,1.3,4.4],[1.2,1.6,3.4],[-.6,1.5,0],[-.4,1.6,0],[56,52],.03);fx.tags=[{txt:'КАМЕШЕК',t:vbr+.3,xy:[.3,.22]},{txt:'ЕЩЁ',t:vbr+.9,xy:[.68,.26]},{txt:'И ЕЩЁ',t:vbr+1.5,xy:[.42,.32]}]}},
{id:'rise',t0:vp,t1:S('s04'),in:'whipUp',out:'zoom',f(t,u){yard(t,{lv:lerp(.45,1,ss(vp,S('s04')-.2,t)),cool:ss(vp,S('s04'),t)});putC('happy',-1.15,.15,t,JY);topv(u,.3,-.4,JY+3.0,JY+1.35,0,JY+1.3,0,54);fx.draw=K.big('ВОДА ПОДНЯЛАСЬ',vp+.05,S('s04')-.05,'#ffffff',120,.13)}},
{id:'loan',t0:S('s04'),t1:pl,in:'zoom',out:'whipL',f(t,u){lroom(t,ss(S('s04'),pl,t)*.5);calendar.visible=false;camPath(u,[0,3.0,3.6],[-.6,2.2,1.0],[-1.8,2.2,-3.6],[-2.0,2.35,-3.95],[60,50],0);fx.draw=K.big(t<p24?'1000':'24%',S('s04')+.05,pl-.05,'#ff5a3a',t<p24?280:300,.13)}},
{id:'pay30',t0:pl,t1:g5,in:'whipL',out:'whipUp',f(t,u){lroom(t,.5);calendar.visible=true;pay.pose(-.6,-1.6,{...PAY,expr:'neutral',aR:[1.5,.4],aL:[.3,.2],propR:'cash',blink:blink(t),look:-1});linPath(u,[1.6,1.6,2.6],[.8,1.9,1.0],[-2.95,2.0,-1.4],[-2.95,2.3,-1.4],[58,52],-.02);fx.draw=K.big('30 В МЕСЯЦ',T('по 30 в месяц —'),g5-.05,'#ffffff',150,.13)}},
{id:'years',t0:g5,t1:S('s05'),in:'whipUp',out:'whipR',f(t,u){cmp(t,{l:10*ss(g5,p5+.2,t)});const a=lerp(-.7,-.2,u);cam.position.set(Math.sin(a)*7.5,lerp(6,3.2,ease(u)),Math.cos(a)*7.5);cam.lookAt(0,1.6,0);cam.fov=56;cam.updateProjectionMatrix();shake(t,p5,.06,.4);fx.draw=K.big('ПОЧТИ 5 ЛЕТ',p5-.05,S('s05')-.05,'#ff5a3a',150,.13)}},
{id:'pebble',t0:S('s05'),t1:m50,in:'whipR',out:'whipUp',f(t,u){yard(t,{lv:.55,cool:.5});const k=ss(v20,v20+.5,t);PEB[0].visible=true;PEB[0].scale.setScalar(1.6);PEB[0].position.set(0,JY+lerp(3.0,1.2,k),0);PEB[0].rotation.set(t*4,t*2,0);topv(u,-.4,.3,JY+4.0,JY+3.2,0,JY+1.2,0,52);fx.draw=K.big('+20',v20,m50-.05,'#7dffb8',300,.13)}},
{id:'cmp2',t0:m50,t1:pm,in:'whipUp',out:'whipL',f(t,u){const b=du+.25;cmp(t,{l:10,r:5*ss(m50,du,t),showR:1,boom:b,bg:t>b?'#bfe8ff':'#ffcf9a'});const a=lerp(.2,.7,u);cam.position.set(Math.sin(a)*8,lerp(3.0,4.2,ease(u)),Math.cos(a)*8);cam.lookAt(0,1.4,0);cam.fov=58;cam.updateProjectionMatrix();shake(t,b,.35,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[-1.1,1.6,0],a:clamp(h*3),seed:75}}fx.draw=K.big(t<b?'50 В МЕСЯЦ':'2 ГОДА',m50+.05,pm-.05,t<b?'#ffffff':'#7dffb8',t<b?150:220,.13)}},
{id:'save',t0:pm,t1:S('s06'),in:'whipL',out:'zoom',f(t,u){yard(t,{lv:1,cool:1});putC('happy',-1.15,.15,t,JY);camPath(u,[1.4,2.6,4.4],[.6,1.8,3.4],[-.7,1.4,0],[-.6,1.5,0],[58,54],-.02);fx.draw=K.big('−400',n400,S('s06')-.05,'#7dffb8',280,.13)}},
{id:'rule1',t0:S('s06'),t1:km,in:'zoom',out:'whipR',f(t,u){rule(t,[t>T('к каждому платежу')-.1,0]);topv(u,-.4,.25,10.6,9.0,.6,0,0,60);fx.draw=K.big('НЕМНОГО СВЕРХУ',T('немного сверху.'),km-.05,'#ffffff',120,.13)}},
{id:'rule2',t0:km,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){rule(t,[0,1]);topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['КАЖДЫЙ МЕСЯЦ','БЕЗ ПРОПУСКОВ'],km+.05,S('s07')-.05,['#ffffff','#7dffb8'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){yard(t,{lv:1,cool:1});putC('happy',-1.15,.15,t,JY);camPath(u,[.6,1.2,5.6],[0,1.3,4.6],[-.7,1.2,0],[-.6,1.25,0],[56,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>m.visible=false);PEB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});pay.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
