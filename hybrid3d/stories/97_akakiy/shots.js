import {kit} from '/lib_ru.js';
// 97 Акакий Акакиевич (Гоголь, «Шинель»): месяцами не пил вечером чай и не зажигал свечей, чтобы сшить шинель; в первый же вечер грабители сняли её на пустой площади; запаса не было.
// Деньги: по 10 в месяц — 10 месяцев экономии (10 × 10 = 100) пропали за минуту, на новую денег нет.
// Правило: копи на покупку отдельно от подушки на 3 месяца расходов; дорогую вещь — страхуй.
// Цветовая идея: холодный серо-синий Петербург → тёплая новая шинель → ночная красная тревога → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// Акакий Акакиевич (своя рисовка): худой, лысоватый, рыжеватые остатки волос; coat: old | new | none; mood: sad | happy | shock
const aka=(coat,mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 const cc=coat==='new'?'#3a6a4a':coat==='old'?'#8a8a7a':'#f4f0e4';
 c.fillStyle=INK;for(const s of[-1,1]){c.fillRect(w*(.5+s*.08)-w*.03,h*.82,w*.06,h*.13);c.beginPath();c.ellipse(w*(.5+s*.1),h*.965,w*.08,h*.02,0,0,7);c.fill()}
 c.fillStyle=cc;c.beginPath();c.moveTo(w*(coat==='none'?.36:.28),h*(coat==='none'?.82:.9));c.lineTo(w*.36,h*.5);c.lineTo(w*.64,h*.5);c.lineTo(w*(coat==='none'?.64:.72),h*(coat==='none'?.82:.9));c.closePath();c.fill();c.stroke();
 if(coat==='old'){c.fillStyle='#b8b0a0';c.fillRect(w*.38,h*.7,w*.1,h*.06);c.strokeRect(w*.38,h*.7,w*.1,h*.06);c.fillStyle='#5a5a50';c.fillRect(w*.56,h*.6,w*.08,h*.05);c.strokeRect(w*.56,h*.6,w*.08,h*.05)}
 if(coat==='new'){c.fillStyle='#a07a50';c.beginPath();c.ellipse(w*.5,h*.52,w*.2,h*.04,0,0,7);c.fill();c.stroke();c.fillStyle=GOLD;for(let i=0;i<3;i++){c.beginPath();c.arc(w*.5,h*(.6+i*.08),w*.015,0,7);c.fill();c.lineWidth=4;c.stroke();c.lineWidth=9}}
 if(coat==='none'){c.beginPath();c.moveTo(w*.5,h*.52);c.lineTo(w*.5,h*.8);c.stroke()}
 // руки
 c.lineWidth=13;c.strokeStyle=cc;const up=mood==='shock'||mood==='happy';c.beginPath();c.moveTo(w*.38,h*.54);c.lineTo(up?w*.2:(coat==='none'?w*.44:w*.3),up?h*.4:(coat==='none'?h*.64:h*.76));c.stroke();c.beginPath();c.moveTo(w*.62,h*.54);c.lineTo(up?w*.8:(coat==='none'?w*.56:w*.7),up?h*.4:(coat==='none'?h*.64:h*.76));c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#f0c8a0';for(const[x,y]of up?[[.2,.39],[.8,.39]]:coat==='none'?[[.45,.65],[.55,.65]]:[[.3,.77],[.7,.77]]){c.beginPath();c.arc(w*x,h*y,w*.035,0,7);c.fill();c.stroke()}
 // голова
 c.fillStyle='#f0c8a0';c.beginPath();c.arc(w*.5,h*.3,w*.21,0,7);c.fill();c.stroke();
 c.fillStyle='#c8803a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.19),h*.26,w*.04,h*.05,0,0,7);c.fill()}
 c.fillStyle='#f0c8a0';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.215),h*.31,w*.03,h*.035,0,0,7);c.fill();c.stroke()}
 for(const s of[-1,1]){const ex=w*(.5+s*.085),ey=h*.29;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*(mood==='shock'?.05:.042),0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*.018,0,7);c.fill();c.lineWidth=7;c.beginPath();
  if(mood==='sad'){c.moveTo(ex-s*w*.05,ey-h*.03);c.lineTo(ex+s*w*.04,ey-h*.045)}else if(mood==='shock'){c.moveTo(ex-w*.05,ey-h*.06);c.lineTo(ex+w*.05,ey-h*.06)}else{c.moveTo(ex-w*.05,ey-h*.045);c.quadraticCurveTo(ex,ey-h*.06,ex+w*.05,ey-h*.045)}c.stroke();c.lineWidth=9}
 c.fillStyle='#e0a888';c.beginPath();c.ellipse(w*.5,h*.34,w*.025,h*.018,0,0,7);c.fill();c.lineWidth=5;c.stroke();
 c.lineWidth=6;c.beginPath();if(mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*.41,w*.04,h*.03,0,0,7);c.fill();c.stroke()}else if(mood==='happy'){c.moveTo(w*.42,h*.39);c.quadraticCurveTo(w*.5,h*.44,w*.58,h*.39);c.stroke()}else{c.moveTo(w*.43,h*.42);c.quadraticCurveTo(w*.5,h*.39,w*.57,h*.42);c.stroke()}c.lineWidth=9};
// грабитель (своя рисовка): тёмный тулуп, шапка, усы
const rob=(arm)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.12),h*.965,w*.09,h*.02,0,0,7);c.fill()}
 c.fillStyle='#3a3040';c.beginPath();c.moveTo(w*.24,h*.95);c.lineTo(w*.32,h*.5);c.lineTo(w*.68,h*.5);c.lineTo(w*.76,h*.95);c.closePath();c.fill();c.stroke();
 c.lineWidth=16;c.strokeStyle='#3a3040';c.beginPath();c.moveTo(w*.34,h*.55);c.lineTo(arm?w*.08:w*.24,arm?h*.42:h*.76);c.stroke();c.beginPath();c.moveTo(w*.66,h*.55);c.lineTo(w*.78,h*.74);c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#d8a078';c.beginPath();c.arc(arm?w*.08:w*.24,arm?h*.41:h*.77,w*.045,0,7);c.fill();c.stroke();c.beginPath();c.arc(w*.78,h*.75,w*.045,0,7);c.fill();c.stroke();
 c.fillStyle='#d8a078';c.beginPath();c.arc(w*.5,h*.31,w*.21,0,7);c.fill();c.stroke();
 c.fillStyle='#5a3a2a';c.beginPath();c.moveTo(w*.28,h*.24);c.quadraticCurveTo(w*.5,h*.0,w*.72,h*.24);c.closePath();c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.moveTo(w*.34,h*.4);c.quadraticCurveTo(w*.5,h*.33,w*.66,h*.4);c.quadraticCurveTo(w*.5,h*.37,w*.34,h*.4);c.fill();c.stroke();
 for(const s of[-1,1]){const ex=w*(.5+s*.09),ey=h*.29;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.04,0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*.018,0,7);c.fill();c.lineWidth=8;c.beginPath();c.moveTo(ex-s*w*.07,ey-h*.06);c.lineTo(ex+s*w*.03,ey-h*.035);c.stroke();c.lineWidth=9}};
const AK={};for(const[k,cv,md]of[['old','old','sad'],['oldh','old','happy'],['new','new','happy'],['none','none','shock'],['nonesad','none','sad']])AK[k]=drawn(1.1,1.75,aka(cv,md));
const RB=[drawn(1.3,1.85,rob(true)),drawn(1.3,1.85,rob(false))];
const BB=[...Object.values(AK),...RB];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. каморка чиновника
const rA=K.room('rA97','#6a7a9a');
const desk=new THREE.Group();desk.position.set(1.2,0,-1.8);rA.g.add(desk);
desk.add(box(2.0,.08,1.0,'#7a4a2a',0,.78,0));[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]].forEach(([x,z])=>desk.add(box(.08,.78,.08,'#5a3a1a',x,.39,z)));
const jar=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.45,24),lam('#cfe8f0',{transparent:true,opacity:.6}));jar.position.set(-.4,1.05,0);desk.add(jar);
const jarCoins=[];for(let i=0;i<10;i++){const m=cyl(.16,.035,GOLD,-.4,.85+i*.035,0);desk.add(m);jarCoins.push(m)}
const jarL=K.stand(.7,.24,'#fff7e0',[{t:'НА ШИНЕЛЬ',s:40,y:.56,c:INK}],-.4,1.08,.23);desk.add(jarL);
const candle=cyl(.05,.3,'#f4f0e0',.4,.97,0);desk.add(candle);desk.add(cyl(.12,.03,'#a8a8a8',.4,.83,0));
const cup=cyl(.09,.14,'#ffffff',.0,.89,.2);desk.add(cup);
const noL=K.stand(.9,.24,'#ff5a4a',[{t:'НЕ ЗАЖИГАТЬ',s:34,y:.56,c:'#fff'}],.6,1.3,.05);desk.add(noL);
const hook=new THREE.Group();hook.position.set(-2.2,0,-3.3);rA.g.add(hook);
const room=(u,to='#3a4a6a')=>{resetRoom(rA);rA.col(u,to)};
// ---------- 2. ночная площадь, снег, фонарь
const gS=new THREE.Group();
const snowT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#e8eef8';c.fillRect(0,0,w,h);const R=rng(3);for(let i=0;i<500;i++){c.fillStyle=R()>.5?'#d0dcec':'#ffffff';c.fillRect(R()*w,R()*h,4,4)}},{wrap:true});snowT.repeat.set(40,40);
const snow=plane(300,300,lam('#fff',{map:snowT}),0,0,0,-PI/2);snow.receiveShadow=true;gS.add(snow);
for(let i=0;i<18;i++){const R=rng(90+i);const a=i/18*PI*2;const r=16+R()*3;const h=5+R()*4;const b=box(6,h,4,['#c8b088','#a8b8c8','#d8c8a8'][i%3],Math.cos(a)*r,h/2,Math.sin(a)*r);b.rotation.y=-a;b.castShadow=true;b.receiveShadow=true;gS.add(b);
 for(let k=0;k<3;k++){const wnd=plane(.8,1,new THREE.MeshBasicMaterial({color:R()>.4?'#ffd88a':'#3a4a6a'}),0,0,0);wnd.position.set(Math.cos(a)*(r-2.02)+Math.sin(a)*(k-1)*1.8,h*.55,Math.sin(a)*(r-2.02)-Math.cos(a)*(k-1)*1.8);wnd.lookAt(0,h*.55,0);gS.add(wnd)}}
const lampP=new THREE.Group();lampP.position.set(-.1,0,-2.8);gS.add(lampP);lampP.add(cyl(.07,3.4,'#2a2a30',0,1.7,0));lampP.add(box(.4,.5,.4,'#ffe8a0',0,3.5,0));
const pl=new THREE.PointLight('#ffd890',18,9,1.6);pl.position.set(0,3.4,0);lampP.add(pl);
const glow=new THREE.Mesh(new THREE.CircleGeometry(2.4,32),new THREE.MeshBasicMaterial({color:'#ffe8a0',transparent:true,opacity:.35,depthWrite:false}));glow.rotation.x=-PI/2;glow.position.set(0,.03,0);lampP.add(glow);
const booth=new THREE.Group();booth.position.set(8,0,-9);gS.add(booth);booth.add(box(1.2,2.4,1.2,'#e8e0c8',0,1.2,0));booth.add(box(.2,2.4,1.25,RED,0,1.2,0));
const flakes=[];for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.035,6,4),new THREE.MeshBasicMaterial({color:'#ffffff'}));gS.add(m);flakes.push(m)}
const deb=[];{const geo=new THREE.BoxGeometry(.18,.18,.18);for(let i=0;i<30;i++){const R=rng(700+i);const m=new THREE.Mesh(geo,lam(i%3?'#ffffff':'#3a6a4a'));m.castShadow=true;m.userData={v:[(R()-.5)*6,2+R()*4,(R()-.5)*4+1],r:R()*12};m.visible=false;gS.add(m);deb.push(m)}}
gS.add(new THREE.HemisphereLight('#a8b8e8','#5a6a8a',2.0));sunRig(gS,[6,20,8],[0,0,-1],'#b8c8ff',1.2,16);addSet('square97',gS);
const square=(t,{bg='#2a3a6a',boom=-1,at=[0,1,0]}={})=>{gS.visible=true;scene.background=new THREE.Color(bg);
 flakes.forEach((m,i)=>{const R=rng(i+5);const x=(R()-.5)*14,z=(R()-.5)*12,sp=.4+R()*.5;m.position.set(x+Math.sin(t+i)*.3,8-((t*sp+R()*8)%8),z)});
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(at[0]+v[0]*k*.5,Math.max(.1,at[1]+v[1]*k-4.9*k*k),at[2]+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 3. стол-календарь: 10 листков по 10
const gM=new THREE.Group();
const wood=canvasTex(1024,1024,(c,w,h)=>{const R=rng(11);for(let i=0;i<8;i++){const x=i*w/8,v=R()*26;c.fillStyle=`rgb(${150+v},${110+v*.7},${80+v*.4})`;c.fillRect(x,0,w/8,h);c.strokeStyle='rgba(50,25,10,.75)';c.lineWidth=4;c.strokeRect(x,-5,w/8,h+10)}},{wrap:true});wood.repeat.set(6,6);
gM.add(Object.assign(plane(40,40,lam('#fff',{map:wood}),0,0,0,-PI/2),{receiveShadow:true}));
const sheets=[];for(let i=0;i<10;i++){const s=new THREE.Group();const x=-3.2+(i%5)*1.6,z=-1.3+Math.floor(i/5)*2.4;s.position.set(x,.02,z);
 const p=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.7),new THREE.MeshBasicMaterial({map:label(260,340,'#fffaf0',[{t:'МЕСЯЦ',s:40,y:.22,c:'#777'},{t:String(i+1),s:130,y:.55,c:INK},{t:'+10',s:56,y:.86,c:GREEN}],{border:INK,bw:8}),side:THREE.DoubleSide}));p.rotation.x=-PI/2;s.add(p);
 const coin=cyl(.22,.05,GOLD,.45,.04,.6);s.add(coin);gM.add(s);sheets.push({s,x,z,R:rng(900+i)})}
const sumS=K.stand(4.4,1.1,'#ffffff',[{t:'10 × 10 = 100',s:120,y:.56,c:INK}],0,.04,-3.4);sumS.rotation.x=-PI/2;gM.add(sumS);
gM.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gM,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('months97',gM);
const months=(t,{n=10,blow=-1,sum=0,bg='#e8dcc8'}={})=>{gM.visible=true;scene.background=new THREE.Color(bg);sumS.visible=sum>0;
 sheets.forEach((o,i)=>{o.s.visible=i<n;o.s.position.set(o.x,.02+i*.001,o.z);o.s.rotation.set(0,0,0);if(blow>0&&t>blow){const k=Math.max(0,t-blow-i*.04);o.s.position.set(o.x+k*k*(3+o.R()*0+i*.3),.02+k*2.5+Math.sin(k*4+i)*.4,o.z-k*1.5);o.s.rotation.set(k*2,k*(1+i*.2),k*1.5)}})};
// ---------- 4. правило
const tR=K.makeTable('tR97','ПРАВИЛО',[['КОПИЛКА НА ПОКУПКУ','отдельно'],['ПОДУШКА — 3 МЕСЯЦА','расходов, не трогать'],['ДОРОГАЯ ВЕЩЬ','страхуй']],'#a8c58a');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПРОТИВ ТАКОГО УДАРА',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ХРАБРЫЙ ПОРТНЯЖКА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const aa=T('Акакий Акакиевич'),mp=T('месяцами не пил'),vc=T('вечером чай'),sv=T('и не зажигал свечей,'),ch=T('чтобы сшить'),ns=T('новую шинель.'),
 gr=T('грабители сняли её'),pp=T('на пустой площади.'),zp=T('Запаса'),ot=T('Откладывал'),p10=T('по 10 в месяц —'),m10=T('10 месяцев экономии'),pm=T('пропали за минуту.'),dn=T('И денег на новую'),
 kp=T('копи на покупку'),op=T('отдельно от подушки'),m3=T('на 3 месяца расходов.'),dv=T('А дорогую вещь —'),st=T('страхуй.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:aa,out:'whipR',f(t,u){square(t);show(AK.nonesad,-1.0,0,-.6);camPath(u,[-.9,1.1,3.6],[-1.0,1.0,2.8],[-1.0,.95,-.6],[-1.0,.95,-.6],[58,52],.02);fx.draw=K.hook(['КОПИЛ ГОД —','ПОТЕРЯЛ ЗА ВЕЧЕР?'],-1,aa-.05,['#ffffff','#ffd23f'])}},
{id:'hero',t0:aa,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){square(t);show(AK.nonesad,-1.0,0,-.6);const a=lerp(-.6,.35,u);cam.position.set(-1.0+Math.sin(a)*3.0,lerp(.9,1.3,u),-.6+Math.cos(a)*3.0);look(-1.0,1.05,-.6,52);fx.tags=[{txt:'АКАКИЙ АКАКИЕВИЧ',t:aa+.05,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'garret',t0:S('s03'),t1:vc,in:'whipL',out:'whipR',f(t,u){room(.85);show(AK.old,-.6,0,-1.2);camPath(u,[0,1.5,3.6],[.2,1.4,2.4],[.2,1.1,-1.6],[.3,1.1,-1.6],[60,56],.02);fx.tags=[{txt:'ГОГОЛЬ, «ШИНЕЛЬ»',t:S('s03')+.1,xy:[.5,.12]}]}},
{id:'dark',t0:vc,t1:ch,in:'whipR',out:'whipL',f(t,u){room(1);topv(u,-.4,.4,3.0,2.5,1.2,.8,-1.8,64);fx.draw=K.big(t<sv?'БЕЗ ЧАЯ':'БЕЗ СВЕЧЕЙ',vc+.05,ch-.05,'#ffffff',150,.12)}},
{id:'newcoat',t0:ch,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){room(ss(ch,ns+.3,t),'#c8a050');show(ns-.15<t?AK.new:AK.oldh,-.2,0,-1.0);const a=lerp(.5,-.2,u);cam.position.set(-.2+Math.sin(a)*2.8,lerp(1.2,1.3,u),-1.0+Math.cos(a)*2.8);look(-.2,1.05,-1.0,54);fx.draw=K.big('НОВАЯ ШИНЕЛЬ',ns,S('s04')-.05,'#ffd23f',140,.12)}},
{id:'drone',t0:S('s04'),t1:gr,in:'zoom',out:'whipR',f(t,u){square(t);show(AK.new,0,0,0);linPath(u,[-10,14,16],[-3,5,7],[0,0,-4],[0,.8,0],[58,56],.03);fx.tags=[{txt:'ПУСТАЯ ПЛОЩАДЬ',t:S('s04')+.2,xy:[.5,.12]}]}},
{id:'robbers',t0:gr,t1:zp,in:'whipR',out:'whipL',f(t,u){const b=gr+.45;const hit=t>b;square(t,{bg:hit?'#6a2a3a':'#2a3a6a',boom:b,at:[0,1,0]});show(hit?AK.none:AK.new,0,0,0);show(RB[0],-1.0,0,-.5,1.05);show(RB[1],1.1,0,-.6);camPath(u,[.2,1.2,4.2],[.0,1.4,3.5],[0,1.1,-.3],[0,1.15,-.3],[58,56],.02);shake(t,b,.25,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.02,1],a:clamp(h*3),seed:97}}fx.draw=K.big('СНЯЛИ!',b,zp-.05,'#ff3a2a',220,.13)}},
{id:'nozapas',t0:zp,t1:ot,in:'whipL',out:'whipUp',f(t,u){square(t,{bg:'#2a3048'});show(AK.none,-1.4,0,-1.0);camPath(u,[-1.4,4.0,4.5],[-1.4,1.3,3.0],[-1.4,.8,-1.0],[-1.4,1.0,-1.0],[60,54],.02);cam.position.x+=Math.sin(t*30)*.012;fx.draw=K.big('ЗАПАС: 0',zp+.05,ot-.05,'#ff5a4a',200,.12)}},
{id:'months',t0:ot,t1:m10,in:'whipUp',out:'whipR',f(t,u){months(t,{n:Math.round(clamp(ss(ot,m10-.1,t))*10)});topv(u,-.3,.3,11.5,10.2,0,0,.4,62);fx.draw=K.big('10 В МЕСЯЦ',p10,m10-.05,'#ffffff',150,.12)}},
{id:'sum',t0:m10,t1:pm,in:'whipR',out:'whipL',f(t,u){months(t,{sum:1});const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*8,lerp(6,5,u),.8+Math.cos(a)*8);look(0,0,.6,58);fx.draw=K.big('10 МЕСЯЦЕВ',m10+.05,pm-.05,'#ffd23f',170,.12)}},
{id:'blow',t0:pm,t1:dn,in:'whipL',out:'whipUp',f(t,u){const b=pm+.2;months(t,{blow:b,sum:1,bg:t>b?'#f0c8c0':'#e8dcc8'});camPath(u,[-6,4,8],[-2,7,9],[0,.5,0],[2,1.5,-1],[58,62],.03);shake(t,b,.12,.5);fx.draw=K.big('ЗА МИНУТУ',b,dn-.05,'#ff3a2a',170,.13)}},
{id:'empty',t0:dn,t1:S('s06'),in:'whipUp',out:'whipR',f(t,u){room(1,'#2a3a5a');show(AK.nonesad,-.6,0,-1.2);jarCoins.forEach(m=>m.visible=false);camPath(u,[1.6,2.6,1.4],[1.0,1.7,.6],[.8,1.0,-1.8],[.8,1.0,-1.8],[56,54],.02);fx.draw=K.big('НА НОВУЮ: 0',dn+.05,S('s06')-.05,'#ffffff',150,.12)}},
{id:'rule',t0:S('s06'),t1:op,in:'whipR',out:'whipL',f(t,u){table(tR,[t>kp-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'pillow',t0:op,t1:dv,in:'whipL',out:'whipR',f(t,u){table(tR,[1,1,0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('3 МЕСЯЦА',m3,dv-.05,'#3aa85a',200,.12)}},
{id:'insure',t0:dv,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){room(1,'#4a8a5a');show(AK.new,-.4,0,-1.0);camPath(u,[-.4,1.3,3.4],[-.4,1.15,2.6],[-.4,1.1,-1.0],[-.4,1.15,-1.0],[56,52],.02);fx.draw=K.big('СТРАХУЙ',st-.1,S('s07')-.05,'#ffd23f',165,.12)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){room(1,'#c8a050');show(AK.new,-.4,0,-1.0);camPath(u,[.2,1.1,3.0],[-.2,1.1,2.4],[-.4,1.1,-1.0],[-.4,1.1,-1.0],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});jarCoins.forEach(m=>m.visible=true);f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
