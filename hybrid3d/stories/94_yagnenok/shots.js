import {kit} from '/lib_ru.js';
// 94 Волк и Ягнёнок (Крылов): волк хочет съесть ягнёнка и придумывает вину — «мутишь мне питьё», «прошлым летом мне грубил»;
// ягнёнок оправдывается, но вина лишь предлог: «ты виноват уж тем, что хочется мне кушать».
// Деньги: мошенник тоже придумывает вину (долг, штраф, подозрительная операция). Три сигнала: срочно, ты виноват, переведи.
// Правило: не оправдывайся, ничего не переводи, положи трубку и перезвони в банк сам по номеру с обратной стороны карты.
// Цветовая идея: зелёный берег → ночная синяя комната звонка → красный удар → зелёный правила.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a',GREY='#7a7f8c';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// волк (своя рисовка): серый, стоит на задних лапах, крупная голова, длинная морда
const wolf=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle=GREY;c.beginPath();c.moveTo(w*.66,h*.8);c.quadraticCurveTo(w*.98,h*.82,w*.92,h*.56);c.quadraticCurveTo(w*.84,h*.72,w*.64,h*.7);c.closePath();c.fill();c.stroke();
 c.beginPath();c.ellipse(w*.5,h*.72,w*.2,h*.22,0,0,7);c.fill();c.stroke();c.fillStyle='#c8ccd4';c.beginPath();c.ellipse(w*.5,h*.72,w*.1,h*.15,0,0,7);c.fill();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.965,w*.07,h*.022,0,0,7);c.fill()}
 c.fillStyle=GREY;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.08),h*.2);c.lineTo(w*(.5+s*.2),h*.03);c.lineTo(w*(.5+s*.27),h*.24);c.closePath();c.fill();c.stroke()}
 c.beginPath();c.arc(w*.5,h*.3,w*.25,0,7);c.fill();c.stroke();
 // морда
 c.fillStyle='#c8ccd4';c.beginPath();c.ellipse(w*.5,h*.39,w*.14,h*.07,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.35,w*.05,h*.022,0,0,7);c.fill();
 for(const s of[-1,1]){const ex=w*(.5+s*.11),ey=h*.26;c.fillStyle=mood==='angry'?'#ffe066':'#fff';c.beginPath();c.arc(ex,ey,w*.055,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?w*.02:0),ey+2,w*.024,0,7);c.fill();
  c.lineWidth=8;c.beginPath();c.moveTo(ex-s*w*.08,ey-h*(mood==='sly'?.035:.06));c.lineTo(ex+s*w*.05,ey-h*(mood==='angry'?.02:.045));c.stroke();c.lineWidth=9}
 c.lineWidth=6;if(mood==='roar'||mood==='angry'){c.fillStyle='#7a1a1a';c.beginPath();c.ellipse(w*.5,h*.42,w*.1,h*(mood==='roar'?.045:.025),0,0,7);c.fill();c.stroke();c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.07),h*.4);c.lineTo(w*(.5+s*.05),h*.44);c.lineTo(w*(.5+s*.03),h*.4);c.fill()}}
 else{c.beginPath();c.moveTo(w*.42,h*.42);c.quadraticCurveTo(w*.5,h*.45,w*.6,h*.41);c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(w*.56,h*.42);c.lineTo(w*.58,h*.45);c.lineTo(w*.6,h*.415);c.fill()}};
// ягнёнок (своя рисовка): белое кудрявое облачко, тёмная мордочка
const lamb=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=8;
 c.fillStyle=INK;for(const x of[.32,.44,.58,.7]){c.fillRect(w*x-6,h*.74,14,h*.22)}
 c.fillStyle='#fff';const bumps=[[.3,.62],[.42,.56],[.56,.56],[.7,.62],[.74,.72],[.6,.8],[.44,.8],[.28,.74]];for(const[x,y]of bumps){c.beginPath();c.arc(w*x,h*y,w*.12,0,7);c.fill();c.stroke()}c.beginPath();c.ellipse(w*.5,h*.68,w*.24,h*.12,0,0,7);c.fill();
 c.fillStyle='#3a3440';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.2),h*.36,w*.1,h*.04,s*.5,0,7);c.fill();c.stroke()}
 c.fillStyle='#4a4250';c.beginPath();c.ellipse(w*.5,h*.4,w*.17,h*.17,0,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';for(const[x,y]of[[.4,.24],[.5,.21],[.6,.24]]){c.beginPath();c.arc(w*x,h*y,w*.07,0,7);c.fill();c.stroke()}
 for(const s of[-1,1]){const ex=w*(.5+s*.07),ey=h*.38;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.045,0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*(mood==='scared'?.014:.02),0,7);c.fill();
  if(mood==='scared'||mood==='talk'){c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(ex-s*w*.05,ey-h*.055);c.lineTo(ex+s*w*.03,ey-h*.045);c.stroke();c.strokeStyle=INK}c.lineWidth=8}
 c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();if(mood==='scared'||mood==='talk'){c.fillStyle='#c84a5a';c.ellipse(w*.5,h*.5,w*.04,h*(mood==='talk'?.02:.03),0,0,7);c.fill()}else{c.moveTo(w*.45,h*.49);c.quadraticCurveTo(w*.5,h*.52,w*.55,h*.49);c.stroke()}c.strokeStyle=INK};
const WF={};for(const md of['sly','angry','roar'])WF[md]=drawn(1.3,1.9,wolf(md));
const LB={};for(const md of['calm','talk','scared'])LB[md]=drawn(.95,1.0,lamb(md));
const BB=[...Object.values(WF),...Object.values(LB)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. ручей: волк выше по течению (слева), ягнёнок ниже (справа)
const gS=new THREE.Group();
const grass=plane(300,300,lam('#78b84e'),0,0,0,-PI/2);grass.receiveShadow=true;gS.add(grass);
const river=plane(300,2.6,lam('#4aa8e0'),0,.03,-2.4,-PI/2);river.receiveShadow=true;gS.add(river);
const ripT=canvasTex(1024,64,(c,w,h)=>{c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=5;for(let i=0;i<14;i++){const x=i*w/14;c.beginPath();c.moveTo(x,h*(.3+(i%3)*.2));c.lineTo(x+40,h*(.3+(i%3)*.2));c.stroke()}},{wrap:true});ripT.repeat.set(30,1);
const ripples=plane(300,2.4,new THREE.MeshBasicMaterial({map:ripT,transparent:true,depthWrite:false}),0,.05,-2.4,-PI/2);gS.add(ripples);
for(let i=0;i<14;i++){const R=rng(40+i);const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.25+R()*.3),lam('#9a9aa2',{flatShading:true}));s.position.set(-12+R()*24,.1,-4.0-R()*.6);s.castShadow=true;s.receiveShadow=true;gS.add(s)}
for(let i=0;i<70;i++){const R=rng(300+i);const x=-34+R()*68,z=-6-R()*22;const tr=new THREE.Group();tr.add(cyl(.18,1.4,'#5a3a1a',0,.7,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(1+R()*.4,2.6+R(),7),lam(['#2a7a32','#3a8a3a','#226a2a'][i%3],{flatShading:true}));cr.position.y=2.5;tr.add(cr);tr.position.set(x,0,z);tr.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gS.add(tr)}
const flow=K.stand(1.8,.6,'#ffffff',[{t:'ТЕЧЕНИЕ →',s:90,y:.55,c:'#2a6ab0'}],0,.04,-2.4);flow.rotation.x=-PI/2;gS.add(flow);
gS.add(new THREE.HemisphereLight('#fff','#7a9a6a',3.0));sunRig(gS,[-10,26,14],[0,0,-2],'#fff4dc',2.4,22);addSet('stream94',gS);
const stream=(t,bg='#a8dcf4')=>{gS.visible=true;scene.background=new THREE.Color(bg);ripT.offset.x=t*.12};
// ---------- 2. комната: ночной звонок
const rW=K.room('rW94','#4a5a8a');
const tab=box(1.6,.08,1.0,'#8a5a3a',1.5,.8,-1.2);rW.g.add(tab);[[-.7,-.4],[.7,-.4],[-.7,.4],[.7,.4]].forEach(([x,z])=>rW.g.add(box(.08,.8,.08,'#5a3a1a',1.5+x,.4,-1.2+z)));
const man=new Puppet('man',1.8);scene.add(man.m);man.hide();
const scrT=(lines,bg)=>canvasTex(256,512,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.textAlign='center';c.fillStyle='#fff';lines.forEach((l,i)=>{c.font=`800 ${l[1]}px Pop`;c.fillText(l[0],w/2,l[2])})});
const deb=[];{const geo=new THREE.BoxGeometry(.5,.06,.26);for(let i=0;i<28;i++){const R=rng(900+i);const m=new THREE.Mesh(geo,lam(i%3?'#5ab86a':GOLD));m.castShadow=true;m.userData={v:[(R()-.5)*6,1.5+R()*3.5,1+R()*3],r:R()*12};m.visible=false;rW.g.add(m);deb.push(m)}}
const room=(t,{red=0,green=0,boom=-1}={})=>{resetRoom(rW);if(green>0)rW.col(green,'#5ac87a');else rW.col(red,'#e0402a');
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2.2;if(!m.visible)return;const v=m.userData.v;m.position.set(.4+v[0]*k*.5,Math.max(.05,1.6+v[1]*k-4.9*k*k),-1.6+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*4,k*2)})};
// ---------- 3. стол сверху: «звонок из банка» и три сигнала
const tC=K.makeTable('tC94','ЗВОНОК «ИЗ БАНКА»',[['СРОЧНО!','«у вас 10 минут»'],['ТЫ ВИНОВАТ','«долг», «штраф»'],['ПЕРЕВЕДИ','«на безопасный счёт»']],'#a87a4a');
const ph=new THREE.Group();ph.add(box(1.0,.08,1.9,'#20222a',0,0,0));ph.add(plane(.9,1.76,new THREE.MeshBasicMaterial({map:scrT([['ВХОДЯЩИЙ',34,90],['«БАНК»',58,170],['ДОЛГ!',64,300],['СРОЧНО',44,380]],'#c8302a')}),0,.045,0,-PI/2));ph.position.set(3.4,.05,-.6);ph.rotation.y=-.25;ph.traverse(m=>{if(m.isMesh)m.castShadow=true});tC.g.add(ph);
const big3=K.stand(1.7,1.7,'#ffd23f',[{t:'3',s:330,y:.56,c:INK}],-2.9,.06,-1.8);big3.rotation.x=-PI/2;tC.g.add(big3);
// карта, обратная сторона, на том же столе справа
const cardT=canvasTex(860,540,(c,w,h)=>{c.fillStyle='#2a5ad0';c.fillRect(0,0,w,h);c.fillStyle='#15131a';c.fillRect(0,60,w,110);c.fillStyle='#fff';c.fillRect(60,220,480,80);c.fillStyle='#ffd23f';c.fillRect(40,340,w-80,170);c.strokeStyle=INK;c.lineWidth=8;c.strokeRect(40,340,w-80,170);c.fillStyle=INK;c.textAlign='center';c.font='800 50px Pop';c.fillText('ТЕЛЕФОН БАНКА',w/2,405);c.font='800 64px Pop';c.fillText('☎ 000 000 00 00',w/2,480)});
const cardB=plane(3.44,2.16,lam('#fff',{map:cardT}),9,.05,0,-PI/2);cardB.receiveShadow=true;tC.g.add(cardB);
const cardE=box(3.5,.04,2.22,'#15131a',9,.02,0);tC.g.add(cardE);
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 4. правило
const tR=K.makeTable('tR94','ПРАВИЛО',[['НЕ ОПРАВДЫВАЙСЯ','спорить бесполезно'],['НЕ ПЕРЕВОДИ','ни копейки'],['ПЕРЕЗВОНИ САМ','номер с карты']],'#c58a4e');
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПРОТИВ ЗВОНКА',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ХОДЖА НАСРЕДДИН',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const vb=T('Волк из басни'),vz=T('Волк захотел'),pv=T('и придумал вину:'),mv=T('мутишь мне воду,'),pl=T('а летом'),
 yo=T('честно оправдывался —'),bt=T('без толку.'),vn=T('Вина была'),
 mo=T('Мошенник тоже'),dsh=T('долг, штраф,'),po=T('подозрительная операция.'),ts=T('Три сигнала:'),sr=T('срочно,'),tv=T('ты виноват,'),pr=T('переведи.'),sb=T('А нужны ему'),en=sb,td=T('твои деньги.'),
 no=T('не оправдывайся'),np=T('и ничего не переводи.'),pt=T('Положи трубку'),pn=T('по номеру'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:vb,out:'whipR',f(t,u){stream(t);show(WF.angry,-1.0,0,-.7);show(LB.scared,1.1,0,-.5);camPath(u,[0,1.1,4.4],[0,1.0,3.6],[0,1.0,-.8],[0,.95,-.8],[58,52],.02);fx.draw=K.hook(['ЗВОНЯТ:','«ТЫ ДОЛЖЕН»?'],-1,vb-.05,['#ffffff','#ffd23f'])}},
{id:'wolf',t0:vb,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){stream(t);show(WF.sly,-1.3,0,-.7);show(LB.scared,1.4,0,-.5);const a=lerp(-.7,.2,u);cam.position.set(-1.3+Math.sin(a)*3.2,lerp(.9,1.3,u),-.7+Math.cos(a)*3.2);look(-1.3,1.2,-.7,52);fx.draw=K.big('ТАК ЖЕ',T('делал так же.'),S('s02')-.05,'#ffd23f',140,.12)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:pv,in:'whipL',out:'whipR',f(t,u){stream(t);show(WF.sly,-1.3,0,-.6);show(LB.calm,1.3,0,-.5);camPath(u,[-3,9,8],[0,3.4,6.2],[0,.2,-2.4],[0,.8,-.8],[60,58],.04);fx.tags=[{txt:'ВОЛК — ВЫШЕ',t:vz,xy:[.3,.12]},{txt:'ЯГНЁНОК — НИЖЕ',t:vz+.4,xy:[.7,.17]}]}},
{id:'blame',t0:pv,t1:yo,in:'whipR',out:'whipL',f(t,u){stream(t);show(t>pl?WF.roar:WF.angry,-1.0,0,-.7);show(LB.scared,1.2,0,-.5);const x=lerp(-1.6,.6,u);cam.position.set(x,1.0,3.4);look(x*.5,1.0,-.7,58);shake(t,pl+.1,.06,.35);fx.tags=[{txt:'«МУТИШЬ ВОДУ!»',t:mv,xy:[.5,.12]},{txt:'«ГРУБИЛ ЛЕТОМ!»',t:pl+.1,xy:[.5,.18]}]}},
{id:'excuse',t0:yo,t1:vn,in:'whipL',out:'whipUp',f(t,u){stream(t);show(LB.talk,1.2,0,-.5);show(WF.sly,-1.0,0,-.9);const a=lerp(.6,.1,u);cam.position.set(1.2+Math.sin(a)*2.0,lerp(.6,.75,u),-.5+Math.cos(a)*2.0);look(1.2,.6,-.5,54);fx.tags=[{txt:'«Я ЖЕ НИЖЕ ПО ТЕЧЕНИЮ!»',t:yo+.1,xy:[.5,.12]},{txt:'«МЕНЯ ЛЕТОМ НЕ БЫЛО!»',t:yo+.6,xy:[.5,.17]}];fx.draw=K.big('БЕЗ ТОЛКУ',bt,vn-.05,'#ff5a4a',150,.26)}},
{id:'pretext',t0:vn,t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){stream(t,'#f0c8a0');show(WF.roar,-1.0,0,-.7,1.1);show(LB.scared,1.2,0,-.5);camPath(u,[-1.0,4.2,4.5],[-1.0,1.6,2.6],[-1.0,1.0,-.7],[-1.0,1.4,-.7],[56,54],.02);fx.draw=K.big('ПРЕДЛОГ',T('только предлогом.'),S('s05')-.05,'#ff5a4a',190,.13)}},
{id:'call',t0:S('s05'),t1:ts,in:'zoom',out:'whipUp',f(t,u){room(t,{red:lerp(0,.25,u)});man.pose(.2,-.6,{expr:t>dsh?'shock':'neutral',col:'#3a6aa8',aR:[2.0,1.9],propR:'phone',blink:blink(t)});camPath(u,[-1.8,1.5,3.4],[-.6,1.6,2.2],[.2,1.4,-.6],[.2,1.5,-.6],[58,52],.02);fx.tags=[{txt:'ДОЛГ',t:dsh,xy:[.25,.12]},{txt:'ШТРАФ',t:dsh+.35,xy:[.72,.12]},{txt:'ПОДОЗРИТЕЛЬНАЯ ОПЕРАЦИЯ',t:po,xy:[.5,.18]}]}},
{id:'three',t0:ts,t1:sb,in:'whipUp',out:'whipL',f(t,u){table(tC,[t>sr-.05?1:0,t>tv-.05?1:0,t>pr-.05?1:0],'#ff8a7a','#f0e0c8');topv(u,-.35,.25,11.4,9.6,-.3,0,-.2,62);fx.draw=K.big('3 СИГНАЛА',ts,sr+.3,'#ffd23f',150,.1)}},
{id:'boom',t0:sb,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){const b=td;const hit=t>b;room(t,{red:hit?.85:.3,boom:b});man.pose(1.0,-.2,{expr:hit?'shock':'angry',col:'#3a6aa8',aR:[2.0,1.9],propR:'phone',aL:hit?[2.4,.3]:[.5,.6],blink:blink(t)});const k=ss(en-.1,en+.35,t);if(k>0)show(WF.roar,-.9,0,-2.6,lerp(.3,1.25,k));camPath(u,[1.6,1.1,3.8],[1.0,1.2,3.2],[-.1,1.3,-1.6],[-.2,1.3,-1.8],[60,58],.02);shake(t,b,.25,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[-.9,1.6,-3.9],a:clamp(h*3),seed:94}}fx.draw=K.big('ТВОИ ДЕНЬГИ',b,S('s06')-.05,'#ff3a2a',160,.12)}},
{id:'rule',t0:S('s06'),t1:pt,in:'whipUp',out:'whipR',f(t,u){table(tR,[t>no-.1?1:0,t>np-.1?1:0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'hangup',t0:pt,t1:pn,in:'whipR',out:'whipL',f(t,u){const k=ss(pt,pt+.6,t);room(t,{green:lerp(.2,.8,k)});man.pose(.6,-.8,{expr:'smile',col:'#3a6aa8',aR:k>.5?[.4,.6]:[2.0,1.9],propR:k>.5?null:'phone',blink:blink(t)});const a=lerp(-.5,.3,u);cam.position.set(.6+Math.sin(a)*3.6,lerp(1.4,1.8,u),-.8+Math.cos(a)*3.6);look(.8,1.2,-.9,56);fx.draw=K.big('ПОЛОЖИ ТРУБКУ',pt+.05,pn-.05,'#ffffff',130,.12)}},
{id:'card',t0:pn,t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table(tC,[0,0,0],'#ffd23f','#e8f4d8');topv(u,.25,-.15,7.2,5.2,9,0,0,58);shake(t,T('с обратной стороны карты.'),.04,.3);fx.draw=K.big('ЗВОНИ САМ',T('с обратной стороны карты.'),S('s07')-.05,'#ffd23f',150,.12)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){stream(t,'#f0d8a8');show(LB.calm,.6,0,-.5);camPath(u,[-.4,.9,3.0],[.0,.8,2.2],[.6,.6,-.6],[.6,.6,-.7],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});man.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
