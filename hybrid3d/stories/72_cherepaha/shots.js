import {kit} from '/lib_ru.js';
// 72 Черепаха и заяц (Эзоп): регулярные маленькие взносы обгоняют редкие рывки; заяц ждёт премию — за год один раз 50; черепаха по 10 каждый месяц — 120, больше чем вдвое; правило: автоперевод 10% в день зарплаты
// Цветовая идея: холодный серо-синий «жду премию» → зелёный луг гонки → золото накоплений черепахи
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);if(m.userData.full){m.quaternion.copy(cam.quaternion)}else m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,hx,hy,mood,sp=.08)=>{c.lineWidth=9;c.strokeStyle=INK;
 if(mood==='sleep'){for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*(hy-.01),w*.04,PI*.1,PI*.9);c.stroke()}return}
 c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*(hy-.01),w*(mood==='shock'?.055:.045),0,7);c.fill();c.stroke()}
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*(hy-.005),w*.022,0,7);c.fill()}};
// ---------- Заяц (своя рисовка): серо-бурый, длинные уши с розовым, белое брюшко
const hare=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.36;const F='#b8a690';
 for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.08),h*.82);c.lineTo(w*(.5+s*(mood==='run'?.2:.1)),h*.97);c.stroke();c.strokeStyle=F;c.lineWidth=11;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle=F;c.beginPath();c.ellipse(w*.5,h*.7,w*.19,h*.15,0,0,7);c.fill();c.stroke();c.fillStyle='#fffaf0';c.beginPath();c.ellipse(w*.5,h*.72,w*.1,h*.1,0,0,7);c.fill();
 const up=mood==='happy'||mood==='run';for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.moveTo(w*(.5+s*.15),h*.62);c.lineTo(w*(.5+s*.28),h*(up?.5:.76));c.stroke();c.strokeStyle=F;c.lineWidth=10;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 for(const s of[-1,1]){const tilt=mood==='sleep'?s*.35:s*.08;c.save();c.translate(w*(hx+s*.08),h*(hy-.12));c.rotate(tilt);c.fillStyle=F;c.beginPath();c.ellipse(0,-h*.12,w*.065,h*.14,0,0,7);c.fill();c.stroke();c.fillStyle='#f4a6b8';c.beginPath();c.ellipse(0,-h*.12,w*.03,h*.1,0,0,7);c.fill();c.restore()}
 c.fillStyle=F;c.beginPath();c.arc(w*hx,h*hy,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle='#fffaf0';c.beginPath();c.ellipse(w*hx,h*(hy+.06),w*.1,h*.05,0,0,7);c.fill();c.fillStyle='#e86a8a';c.beginPath();c.arc(w*hx,h*(hy+.03),w*.025,0,7);c.fill();
 eyes(c,w,h,hx,hy-.025,mood,.075);c.lineWidth=8;
 if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.04,h*.03,0,0,7);c.fill();c.stroke()}else{c.beginPath();c.arc(w*hx,h*(hy+.07),w*.05,PI*.2,PI*.8);c.stroke()}
 c.fillStyle='#fff';c.fillRect(w*(hx-.025),h*(hy+.085),w*.05,h*.025);c.strokeRect(w*(hx-.025),h*(hy+.085),w*.05,h*.025)};
// ---------- Черепаха (своя рисовка): зелёный панцирь с узором, голова спереди
const turtle=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.34;
 c.fillStyle='#9ac85a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.3),h*.9,w*.08,h*.07,0,0,7);c.fill();c.stroke()}
 c.fillStyle='#3a8a4a';c.beginPath();c.ellipse(w*.5,h*.68,w*.42,h*.26,0,PI,0);c.lineTo(w*.92,h*.8);c.lineTo(w*.08,h*.8);c.closePath();c.fill();c.stroke();
 c.fillStyle='#e8c85a';c.fillRect(w*.08,h*.76,w*.84,h*.06);c.strokeRect(w*.08,h*.76,w*.84,h*.06);
 c.strokeStyle='#1f5a2a';c.lineWidth=7;for(const [x,y] of [[.5,.58],[.3,.66],[.7,.66]]){c.beginPath();for(let i=0;i<6;i++){const a=i/6*PI*2;c.lineTo(w*(x+Math.cos(a)*.09),h*(y+Math.sin(a)*.07))}c.closePath();c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#9ac85a';c.beginPath();c.moveTo(w*.44,h*.62);c.lineTo(w*.44,h*.45);c.lineTo(w*.56,h*.45);c.lineTo(w*.56,h*.62);c.fill();c.stroke();
 c.beginPath();c.ellipse(w*hx,h*hy,w*.17,h*.15,0,0,7);c.fill();c.stroke();
 eyes(c,w,h,hx,hy-.02,mood,.07);c.lineWidth=8;
 if(mood==='talk'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.07),w*.045,h*.025,0,0,7);c.fill();c.stroke()}else{c.beginPath();c.arc(w*hx,h*(hy+.04),w*.06,PI*.2,PI*.8);c.stroke()}};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const CH={hr:mk(hare,['happy','run','sleep','shock'],1.3,2.0),tt:mk(turtle,['happy','talk'],1.5,1.1)};
const BB=[...Object.values(CH.hr),...Object.values(CH.tt)];
const put=(who,md,x,z,t,y=0,bob=1,full=false)=>{const m=CH[who][md];m.visible=true;m.userData.full=full;m.position.set(x,y+Math.abs(Math.sin(t*(who==='hr'?6:2.4)))*.04*bob,z)};
// ---------- 1. кабинет: заяц ждёт премию, плакат «ПРЕМИЯ?», календарь
const rO=K.room('rO','#7a8aa8');
rO.g.add(box(2.2,.08,1.0,'#b58a5e',.6,.9,-2.7));rO.g.add(box(.08,.9,.08,'#6a4a2a',-.4,.45,-2.3),box(.08,.9,.08,'#6a4a2a',1.6,.45,-2.3));
const piggy=new THREE.Group();const pb=new THREE.Mesh(new THREE.SphereGeometry(.28,16,12),lam('#ff9ab8'));pb.scale.set(1.2,1,1);piggy.add(pb);piggy.add(cyl(.06,.1,'#ff9ab8',.32,0,0).rotateZ(PI/2));piggy.position.set(1.3,1.22,-2.7);piggy.traverse(o=>{if(o.isMesh)o.castShadow=true});rO.g.add(piggy);
const posterP=K.stand(1.5,1.0,'#ffd23f',[{t:'ПРЕМИЯ',s:62,y:.38,c:'#15131a'},{t:'???',s:80,y:.76,c:'#15131a'}],-1.9,2.4,-3.95);rO.g.add(posterP);
const calT=canvasTex(512,420,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c8402a';c.fillRect(0,0,w,90);c.fillStyle='#fff';c.font='800 60px Pop';c.textAlign='center';c.textBaseline='middle';c.fillText('ГОД',w/2,48);c.strokeStyle=INK;c.lineWidth=4;for(let i=0;i<12;i++){const x=20+(i%4)*120,y=110+Math.floor(i/4)*100;c.strokeRect(x,y,110,90);c.fillStyle=INK;c.font='800 44px Pop';c.fillText(String(i+1),x+55,y+47)}c.lineWidth=10;c.strokeRect(0,0,w,h)});
const calendar=plane(1.3,1.07,new THREE.MeshBasicMaterial({map:calT}),1.95,2.3,-3.95);rO.g.add(calendar);
const office=(t,u=0,to='#3a4a6a')=>{resetRoom(rO);rO.col(u,to)};
// ---------- 2. луг с беговой дорожкой: старт z=8, куст z=-11, финиш z=-30
const gT=new THREE.Group();
const grassT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#7ac85a';c.fillRect(0,0,w,h);const R=rng(72);for(let i=0;i<300;i++){c.strokeStyle=`rgba(40,${110+R()*50},40,.5)`;c.lineWidth=3;const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(R()-.5)*8,y-10-R()*10);c.stroke()}},{wrap:true});grassT.repeat.set(30,30);
gT.add(Object.assign(plane(300,300,lam('#fff',{map:grassT}),0,0,0,-PI/2),{receiveShadow:true}));
for(const x of[-1,1]){const lane=plane(1.6,48,lam(x<0?'#d8a868':'#e8c088'),x,.01,-11,-PI/2);lane.receiveShadow=true;gT.add(lane)}
for(const x of[-1.8,0,1.8])gT.add(plane(.08,48,lam('#ffffff'),x,.02,-11,-PI/2));
gT.add(plane(3.6,.3,lam('#ffffff'),0,.025,8.6,-PI/2));
const fin=new THREE.Group();fin.position.set(0,0,-30);fin.add(box(.18,3.4,.18,'#e8e8f0',-2.2,1.7,0),box(.18,3.4,.18,'#e8e8f0',2.2,1.7,0));
const finB=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.9),new THREE.MeshBasicMaterial({map:label(920,180,'#ffffff',[{t:'ФИНИШ',s:120,y:.55,c:'#15131a'}],{border:INK,bw:14}),side:THREE.DoubleSide}));finB.position.y=3.1;fin.add(finB);
const chk=canvasTex(256,32,(c,w,h)=>{for(let i=0;i<16;i++){c.fillStyle=i%2?'#15131a':'#fff';c.fillRect(i*16,0,16,16);c.fillStyle=i%2?'#fff':'#15131a';c.fillRect(i*16,16,16,16)}});
fin.add(plane(3.6,.6,lam('#fff',{map:chk}),0,.03,0,-PI/2));fin.traverse(o=>{if(o.isMesh)o.castShadow=true});gT.add(fin);
const bush=new THREE.Group();bush.position.set(-3.1,0,-11.9);for(let i=0;i<5;i++){const R=rng(300+i);const s=new THREE.Mesh(new THREE.SphereGeometry(.6+R()*.3,10,8),lam(i%2?'#3a8a3a':'#4a9a42',{flatShading:true}));s.position.set((R()-.5)*1.4,.5+R()*.4,(R()-.5)*.8);s.castShadow=true;bush.add(s)}gT.add(bush);
for(let i=0;i<26;i++){const R=rng(700+i);const s=i%2?1:-1;const tr=new THREE.Group();tr.add(cyl(.18,1.6,'#7a4a2a',0,.8,0));const cr=new THREE.Mesh(new THREE.SphereGeometry(1.0+R()*.6,10,8),lam(i%3?'#4a9a3a':'#5aa83a',{flatShading:true}));cr.position.y=2.2;tr.add(cr);tr.position.set(s*(5+R()*12),0,10-R()*48);tr.traverse(o=>{if(o.isMesh)o.castShadow=true});gT.add(tr)}
const flags=[];for(let i=0;i<8;i++){const f=K.stand(.7,.45,i%2?'#ff5a3a':'#ffd23f',[{t:'',s:10,y:.5}],(i%2?1:-1)*2.6,1.6,4-i*4.5);gT.add(f);gT.add(box(.06,1.6,.06,'#ddd',(i%2?1:-1)*2.6,.8,4-i*4.5-.02));flags.push(f)}
const zzz=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:label(128,128,'rgba(0,0,0,0)',[{t:'Z',s:110,y:.55,c:'#ffffff'}],{border:'rgba(0,0,0,0)',bw:0}),transparent:true,depthWrite:false}));gT.add(m);return m});
gT.add(new THREE.HemisphereLight('#fffaf0','#5a8a3a',3.2));sunRig(gT,[-10,20,6],[0,0,-10],'#fff1d0',2.6,30);addSet('track',gT);
const track=(t,{sleepZ=0,bg='#a9dcfb'}={})=>{gT.visible=true;scene.background=new THREE.Color(bg);flags.forEach((f,i)=>f.rotation.y=Math.sin(t*3+i)*.25);
 zzz.forEach((m,i)=>{m.visible=sleepZ>0;const k=((t*.6+i/3)%1);m.position.set(-1.0+k*.6,1.6+k*1.2,-11.2);m.scale.setScalar(.6+k);m.material.opacity=1-k;m.material.transparent=true;m.quaternion.copy(cam.quaternion)})};
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const zm=T('Заяц мчался'),iu=T('и уснул'),pk=T('под кустом.'),csh=T('Черепаха шла'),nbo=T('но без остановок,'),ipp=T('и пришла первой.');
const hareZ=(t)=>lerp(8,-11,ss(zm,iu+.2,t));const turtZ=(t)=>lerp(8,-30.6,clamp((t-zm)/(ipp+.7-zm)));
// ---------- 3. 12 месяцев: кубики
const gM=new THREE.Group();gM.add(Object.assign(plane(200,200,lam('#26324e'),0,0,0,-PI/2),{receiveShadow:true}));
const MO=[];for(let i=0;i<12;i++){const tx=new THREE.MeshLambertMaterial({map:label(200,200,'#ffffff',[{t:String(i+1),s:110,y:.55,c:'#15131a'}],{border:INK,bw:10})});const sd=lam('#ffffff');const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.8,.8),[sd,sd,tx,sd,tx,sd]);b.castShadow=true;b.position.set(-2.5+(i%6)*1.0,.4,-1-Math.floor(i/6)*1.1);gM.add(b);MO.push(b)}
const coins=MO.map((b,i)=>{const c=cyl(.3,.12,'#ffd23f',b.position.x,.9,b.position.z);c.visible=false;gM.add(c);return c});
gM.add(new THREE.HemisphereLight('#e6f0ff','#2a2a4a',3.2));sunRig(gM,[-6,18,8],[0,0,-1],'#fff1d9',2.4,12);addSet('months',gM);
const months=(t,{hare:hk=-1,turt=0,bg='#2a3a6a'}={})=>{gM.visible=true;scene.background=new THREE.Color(bg);MO.forEach((b,i)=>{let k=0,col='#ffffff';if(i===hk){k=1;col='#ffd23f'}const tk=clamp(turt*12-i);if(tk>0){k=tk;col='#7dff9a'}b.position.y=.4+k*.25;b.material.forEach(m=>m.color.set(k>0?col:(hk>=0?'#5a6a8a':'#ffffff')));coins[i].visible=tk>0;coins[i].position.y=.9+k*.25+(1-tk)*1.5;coins[i].rotation.z=t*2+i})};
// ---------- 4. две башни: заяц 50, черепаха 120
const gW=new THREE.Group();gW.add(Object.assign(plane(200,200,lam('#3a2e4a'),0,0,0,-PI/2),{receiveShadow:true}));
gW.add(box(12,6,.3,'#4a3a5a',0,3,-3));
const twH=K.tower('#c8b8a0',-1.3,-1.2),twT=K.tower('#ffd23f',1.3,-1.2);const tw12=[];for(let i=10;i<12;i++){const b=box(1.1,.28,.7,'#ffd23f',0,.16+i*.3,0);b.visible=false;twT.g.add(b);tw12.push(b)}
gW.add(twH.g,twT.g);
const sH=K.stand(1.6,.8,'#ffffff',[{t:'ЗАЯЦ',s:54,y:.32,c:'#15131a'},{t:'50',s:84,y:.72,c:'#15131a'}],-1.3,4.3,-2.8),sT=K.stand(1.6,.8,'#7dff9a',[{t:'ЧЕРЕПАХА',s:44,y:.32,c:'#15131a'},{t:'120',s:84,y:.72,c:'#15131a'}],1.3,4.3,-2.8);gW.add(sH,sT);
const deb=[];for(let i=0;i<16;i++){const m=box(.14,.14,.14,'#ffd23f',0,0,0);m.visible=false;gW.add(m);deb.push(m)}
gW.add(new THREE.HemisphereLight('#fff','#4a3a5a',3.3));sunRig(gW,[-5,14,8],[0,1.5,-1],'#fff1d9',2.6,10);addSet('towers',gW);
const towers=(t,{h=0,tt=0,lab=0,boom=-1}={})=>{gW.visible=true;scene.background=new THREE.Color('#2a2238');twH.set(Math.round(h*5));const n=Math.round(tt*12);twT.set(Math.min(n,10));tw12.forEach((b,i)=>b.visible=n>10+i);sH.visible=sT.visible=lab>0;
 deb.forEach((m,i)=>{const R=rng(900+i);const k=boom>=0?t-boom:-1;m.visible=k>0&&k<1.4;if(m.visible){m.position.set(1.3+(R()-.5)*1.5*k*3,3.8+k*(2+R()*3)-6*k*k,-1.2+(R()-.3)*k*3);m.rotation.set(k*9*R(),k*7,0)}})};
// ---------- 5. правило
const tR=K.makeTable('tR','ПРАВИЛО',[['10% В ДЕНЬ ЗАРПЛАТЫ','автоперевод'],['ОТДЕЛЬНЫЙ СЧЁТ','без пропусков']],'#b58a5e');
const tc=new THREE.Group();tc.add(cyl(.35,.12,'#ffd23f',0,0,0));tc.position.set(1.6,.1,1.8);tR.g.add(tc);
const rule=(t,hl)=>{tR.g.visible=true;scene.background=new THREE.Color('#9ae0b8');tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set('#7dffb8')})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО',0,9,-26,16,9,'#7dffb8');K.billboard(city.g,'ДАЛЬШЕ','КОНЁК-ГОРБУНОК',0,9,24,16,9,'#ffd23f');
const za=T('Заяц'),sd=S('s04'),zp=T('Заяц ждёт премию,'),s50=T('сразу 50.'),zg=T('За год'),ord=T('один раз:'),f50=T('50.'),p10=T('по 10'),m12=T('12 месяцев —'),v120=T('120.'),bol=T('Больше'),avt=T('автоперевод 10%'),mal=T('Маленький шаг,'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const shots=[
{id:'hook',t0:0,t1:za,out:'whipR',f(t,u){office(t,.1);put('hr','happy',-.1,-1.9,t);camPath(u,[.9,1.3,3.4],[.4,1.25,2.5],[-.2,1.3,-2.6],[-.2,1.3,-2.6],[60,56],-.03);fx.draw=K.hook(['ЖДЁТЕ ПРЕМИЮ,','ЧТОБЫ КОПИТЬ?'],-1,za-.05)}},
{id:'name',t0:za,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){track(t);put('hr','happy',-1,8.2,t);put('tt','happy',1,8.2,t,0,.5);const a=lerp(-.7,-.15,u);cam.position.set(Math.sin(a)*9,lerp(7,2.6,ease(u)),8.2+Math.cos(a)*9);cam.lookAt(0,1.0,8.2);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('БАСНЯ ЭЗОПА',za+.05,S('s02')-.05,'#ffd23f',150,.13)}},
{id:'promise',t0:S('s02'),t1:zm,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'run',t0:zm,t1:iu,in:'whipL',out:'whipUp',f(t,u){track(t);const z=hareZ(t);put('hr','run',-1,z,t,Math.abs(Math.sin(t*9))*.35,0);camPath(u,[4.2,1.2,z+3.5],[4.2,1.3,z+3.2],[-1,1.0,z],[-1,1.0,z-1],[58,56],0);cam.position.z=z+3.4;cam.lookAt(-1,1,z-.5);fx.draw=K.big('РЫВКАМИ',T('рывками'),iu-.05,'#ffffff',170,.13)}},
{id:'sleep',t0:iu,t1:csh,in:'whipUp',out:'whipR',f(t,u){track(t,{sleepZ:1});put('hr','sleep',-1.1,-11.4,t,0,0,true);topv(u,-.4,.35,6.5,4.8,-1.4,0,-11.4,60);fx.draw=K.big('УСНУЛ',iu+.1,csh-.05,'#ffffff',190,.13)}},
{id:'walk',t0:csh,t1:ipp,in:'whipR',out:'whipL',f(t,u){track(t,{sleepZ:1});const z=turtZ(t);put('tt','happy',1,z,t,0,1);put('hr','sleep',-1.1,-11.4,t,0,0);camPath(u,[2.6,.7,z+2.6],[2.0,.8,z+2.4],[1,.6,z],[1,.6,z],[60,56],.02);cam.position.z=z+lerp(2.6,2.2,u);cam.lookAt(1,.6,z-.3);fx.draw=K.big('БЕЗ ОСТАНОВОК',nbo,ipp-.05,'#7dff9a',130,.13)}},
{id:'finish',t0:ipp,t1:sd,in:'whipL',out:'zoom',f(t,u){track(t);const z=turtZ(t);put('tt','talk',1,z,t,0,1);camPath(u,[-1.8,1.3,-25.2],[-1.0,1.5,-26.2],[.6,.7,-30],[.6,.9,-30],[58,52],-.02);const h=t-(ipp+.7);if(h>0)fx.flash=Math.max(0,.7-h/.3);fx.draw=K.big('ПЕРВОЙ!',ipp+.6,sd-.05,'#ffd23f',200,.13)}},
{id:'money',t0:sd,t1:zp,in:'zoom',out:'whipR',f(t,u){office(t,ss(sd,zp,t)*.8);put('hr','happy',-.1,-1.9,t);linPath(u,[-1.6,1.6,3.2],[.8,1.5,2.8],[-.4,1.3,-2.6],[.4,1.4,-2.6],[60,56],.02);fx.draw=K.big('С ДЕНЬГАМИ ТАК ЖЕ',sd+.05,zp-.05,'#ffffff',112,.13)}},
{id:'wait',t0:zp,t1:zg,in:'whipR',out:'whipUp',f(t,u){office(t,.8);camPath(u,[-.6,1.4,2.6],[.3,1.9,1.4],[-1.5,2.2,-3.9],[-1.9,2.4,-3.9],[58,50],-.02);fx.draw=K.big(t<s50?'ЖДУ ПРЕМИЮ':'СРАЗУ 50',zp+.05,zg-.05,'#ffd23f',150,.13)}},
{id:'year',t0:zg,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){months(t,{hare:t>ord?6:-1,bg:'#2a3048'});const a=lerp(-.5,.3,u);cam.position.set(Math.sin(a)*1.5,lerp(8.8,9.8,ease(u)),lerp(5.2,5.8,u));cam.lookAt(0,0,-1.6);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big(t<f50?'ЗА ГОД — 1 РАЗ':'= 50',zg+.1,S('s06')-.05,t<f50?'#ffffff':'#ffd23f',t<f50?130:220,.13)}},
{id:'turtle',t0:S('s06'),t1:m12,in:'whipL',out:'whipUp',f(t,u){months(t,{turt:ss(p10,m12+.1,t),bg:'#1f4a3a'});put('tt','talk',-3.4,-1.0,t,0,.5);camPath(u,[-4.6,1.6,3.4],[1.6,2.2,3.8],[-1.0,.6,-1.5],[.4,.6,-1.5],[56,54],.02);fx.draw=K.big('ПО 10',p10,m12-.05,'#7dff9a',220,.13)}},
{id:'sum',t0:m12,t1:bol,in:'whipUp',out:'whipR',f(t,u){towers(t,{h:1,tt:ss(m12,v120+.2,t),lab:t>v120});camPath(u,[0,.8,7.2],[0,2.8,7.6],[0,1.4,-1.2],[0,2.6,-1.2],[60,58],0);fx.draw=K.big(t<v120?'10 × 12':'= 120',m12+.05,bol-.05,'#ffd23f',210,.13)}},
{id:'boom',t0:bol,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){const h=t-(bol+.1);towers(t,{h:1,tt:1,lab:1,boom:bol+.1});put('tt','talk',2.9,.2,t,0,.5);put('hr','shock',-2.9,.2,t,0,0);camPath(u,[.4,2.6,6.4],[0,2.5,5.6],[0,2.2,-1.2],[0,2.3,-1.2],[62,58],-.02);shake(t,bol+.1,.3,.7);if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.3,3.4,-2.84],a:clamp(h*3),seed:72}}fx.draw=K.big('× 2',bol+.05,S('s07')-.05,'#ffd23f',300,.13)}},
{id:'rule',t0:S('s07'),t1:mal,in:'whipUp',out:'whipL',f(t,u){rule(t,[t>avt-.1,t>T('на отдельный счёт.')-.1]);tc.position.set(lerp(-2.6,1.6,ss(avt-.2,avt+.6,t)),.1,1.8);topv(u,-.4,.25,10.6,9.0,.6,0,0,60);fx.draw=K.big('10% СРАЗУ',avt,mal-.05,'#ffffff',150,.13)}},
{id:'steps',t0:mal,t1:S('s08'),in:'whipL',out:'whipUp',f(t,u){track(t);const z=lerp(-14,-16,u);put('tt','happy',1,z,t,0,1);camPath(u,[1.6,.35,z+2.0],[1.3,.45,z+1.6],[1,.5,z],[1,.6,z],[62,58],0);cam.position.z=z+lerp(2.0,1.7,u);cam.lookAt(1,.55,z);fx.draw=K.hook(['МАЛЕНЬКИЙ ШАГ,','БЕЗ ПРОПУСКОВ'],mal+.05,S('s08')-.05)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){track(t);put('hr','happy',-1,-27.5,t,0,1);put('tt','happy',.9,-27.6,t,0,.5);camPath(u,[.6,1.2,-21.5],[.1,1.2,-22.6],[0,1.0,-27.6],[0,1.0,-27.6],[56,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>m.visible=false);f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
