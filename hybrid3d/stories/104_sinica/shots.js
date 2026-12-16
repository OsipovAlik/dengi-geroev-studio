import {kit} from '/lib_ru.js';
// 104 «Синица» (И. А. Крылов): синица раструбила, что зажжёт море; звери сбежались с ложками на уху, а море не загорелось.
// Деньги: курс за 200 обещает, что 1000 станет 2000. Худший случай: −1000 −200 = −1200 при обещанных +1000. Риск больше обещания.
// Правило: прежде чем платить, спроси, сколько потеряешь, если обещание не сбудется; не готов потерять — не плати.
// Цветовая идея: обещание горит оранжевым (море «загорается» в воображении) → холодное синее море → красный риск → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffb020';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,y,dx,r,mood)=>{for(const s of[-1,1]){const ex=w*(.5+s*dx),ey=h*y;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*r*(mood==='shock'?.35:.5),0,7);c.fill();c.lineWidth=8;c.beginPath();
 if(mood==='proud'){c.moveTo(ex-w*r,ey-h*.05);c.quadraticCurveTo(ex,ey-h*.075,ex+w*r,ey-h*.05)}else if(mood==='shock'){c.moveTo(ex-s*w*r,ey-h*.075);c.lineTo(ex+s*w*r,ey-h*.055)}else{c.moveTo(ex-w*r,ey-h*.055);c.lineTo(ex+w*r,ey-h*.055)}c.stroke()}};
// синица: жёлтое брюшко, чёрная шапочка и галстук, белые щёки, зелёно-серая спинка; mood proud | shock | happy
const tit=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#5a7a9a';c.beginPath();c.moveTo(w*.22,h*.66);c.lineTo(w*.02,h*.84);c.lineTo(w*.12,h*.9);c.lineTo(w*.3,h*.76);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd23f';c.beginPath();c.ellipse(w*.5,h*.62,w*.3,h*.27,0,0,7);c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.moveTo(w*.5,h*.38);c.quadraticCurveTo(w*.56,h*.6,w*.5,h*.84);c.quadraticCurveTo(w*.44,h*.6,w*.5,h*.38);c.fill();
 c.fillStyle='#7a9a6a';c.beginPath();c.ellipse(w*(mood==='proud'?.24:.3),h*(mood==='proud'?.5:.6),w*.15,h*.11,mood==='proud'?-1.1:-.3,0,7);c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.arc(w*.5,h*.3,w*.25,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.12),h*.33,w*.1,h*.08,0,0,7);c.fill()}
 c.fillStyle=INK;c.beginPath();c.moveTo(w*.46,h*.4);c.lineTo(w*.5,h*.47);c.lineTo(w*.54,h*.4);c.closePath();c.fill();
 c.strokeStyle=INK;c.lineWidth=7;for(const x of[.43,.57]){c.beginPath();c.moveTo(w*x,h*.86);c.lineTo(w*x,h*.98);c.stroke()}c.lineWidth=9;
 eyes(c,w,h,.31,.12,.06,mood)};
// звери с ложками: медведь и заяц
const beast=(kind)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const col=kind==='bear'?'#9a6236':'#b8b8c0';
 if(kind==='hare'){c.fillStyle=col;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.09),h*.13,w*.06,h*.12,s*.15,0,7);c.fill();c.stroke()}}
 c.fillStyle=col;c.beginPath();c.roundRect(w*.24,h*.46,w*.52,h*.46,w*.2);c.fill();c.stroke();
 if(kind==='bear'){for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.2),h*.15,w*.08,0,7);c.fill();c.stroke()}}
 c.beginPath();c.arc(w*.5,h*.32,w*.24,0,7);c.fill();c.stroke();
 c.fillStyle=kind==='bear'?'#d8a870':'#fff';c.beginPath();c.ellipse(w*.5,h*.4,w*.11,h*.06,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*.5,h*.37,w*.03,0,7);c.fill();
 eyes(c,w,h,.28,.09,.045,'n');c.lineWidth=7;c.beginPath();c.arc(w*.5,h*.4,w*.05,PI*.15,PI*.85);c.stroke();
 // ложка в лапе
 c.fillStyle='#d0d0d8';c.lineWidth=8;c.beginPath();c.moveTo(w*.8,h*.72);c.lineTo(w*.9,h*.36);c.stroke();c.beginPath();c.ellipse(w*.9,h*.32,w*.06,h*.05,.3,0,7);c.fill();c.stroke();
 c.fillStyle=col;c.beginPath();c.arc(w*.78,h*.72,w*.06,0,7);c.fill();c.stroke()};
const TI={};for(const md of['proud','shock','happy'])TI[md]=drawn(.9,.9,tit(md));
const BE=drawn(1.6,1.8,beast('bear')),HA=drawn(1.1,1.5,beast('hare')),BE2=drawn(1.4,1.6,beast('bear')),HA2=drawn(1.0,1.4,beast('hare'));
const BB=[...Object.values(TI),BE,HA,BE2,HA2];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. берег моря
const gS=new THREE.Group();const sand=plane(300,300,lam('#f0d8a0'),0,0,40,-PI/2);sand.receiveShadow=true;gS.add(sand);
const seaM=lam('#2a7ad0');const sea=plane(400,200,seaM,0,.05,-104,-PI/2);sea.receiveShadow=true;gS.add(sea);
const waves=[];for(let i=0;i<60;i++){const R=rng(500+i);const m=box(1.5+R()*2.5,.03,.08,'#fff',(R()-.5)*80,.08,-5-R()*60);gS.add(m);waves.push(m)}
const rock=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1,0),lam('#8a8a92',{flatShading:true}));rock.scale.set(1.2,.9,1);rock.position.set(0,.6,-2.6);rock.castShadow=true;rock.receiveShadow=true;gS.add(rock);
const match=new THREE.Group();match.position.set(.55,1.55,-2.4);gS.add(match);match.add(cyl(.04,.7,'#e8c890',0,.35,0));const flame=new THREE.Mesh(new THREE.ConeGeometry(.12,.32,8),new THREE.MeshBasicMaterial({color:'#ff7a1a'}));flame.position.y=.82;match.add(flame);
const pot=new THREE.Group();pot.position.set(-3,0,1.2);gS.add(pot);const potB=cyl(.8,.9,'#2a2a30',0,.65,0);potB.castShadow=true;pot.add(potB);for(const s of[-1,1]){const l=cyl(.06,.6,'#2a2a30',s*.5,.25,0);pot.add(l)}
const potSign=K.stand(1.5,.55,'#fff',[{t:'УХА?',s:110,y:.55,c:INK}],0,1.7,0);pot.add(potSign);
for(let i=0;i<25;i++){const R=rng(900+i);const a=R()*PI,r=14+R()*30;const x=Math.cos(a)*r*(R()<.5?-1:1),z=6+Math.sin(a)*r;const h=3+R()*4;const cone=new THREE.Mesh(new THREE.ConeGeometry(1+R()*.8,h,7),lam(['#2a7a3a','#3a8a4a'][i%2],{flatShading:true}));cone.position.set(x,h/2,z);cone.castShadow=true;gS.add(cone)}
const seaSign=K.stand(3.2,1,'#fff',[{t:'МОРЕ',s:140,y:.55,c:'#2a7ad0'}],-3.5,2.6,-7);gS.add(seaSign);
gS.add(new THREE.HemisphereLight('#f0f8ff','#d8c090',3.0));sunRig(gS,[-12,26,16],[0,0,-2],'#fff0d0',2.5,30);addSet('shore104',gS);
const shore=(t,{fire=0,bg='#9ad4f4',beasts=0,match_=true}={})=>{gS.visible=true;scene.background=new THREE.Color(bg);seaM.color.set('#2a7ad0').lerp(new THREE.Color('#ff6a1a'),fire);
 waves.forEach((m,i)=>{m.position.x+=Math.sin(t*1.3+i)*.004;m.material.color?.set(fire>.5?'#ffe08a':'#ffffff')});match.visible=match_;flame.scale.setScalar(1+Math.sin(t*23)*.15);seaSign.lookAt(cam.position.x,seaSign.position.y,cam.position.z);potSign.lookAt(cam.position.x,1.7,cam.position.z);
 if(beasts>0){const k=clamp(beasts);show(BE,lerp(-9,-4.4,k),0,lerp(3,1.9,k));show(HA,lerp(-8,-1.6,k),0,lerp(4,2.1,k));show(BE2,lerp(8,-3.8,k),0,lerp(4,.0,k),.9);show(HA2,lerp(7,-2,k),0,lerp(5,0,k))}};
// ---------- 2. комната с монитором
const rP=K.room('rP104','#5a6a9a');
const scr=(lines,bg,btn='КУПИТЬ КУРС')=>canvasTex(960,600,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.15)';c.fillRect(0,0,w,60);c.textAlign='center';lines.forEach(([t,s,y,col])=>{c.font=`800 ${s}px Pop`;c.fillStyle=col||'#fff';c.fillText(t,w/2,y,w-60)});c.fillStyle='#fff';c.beginPath();c.roundRect(240,480,w-480,90,26);c.fill();c.fillStyle=RED;c.font='800 50px Pop';c.fillText(btn,w/2,542)});
const SCR=[scr([['УДВОЙ ДЕНЬГИ',90,170],['ЗА МЕСЯЦ!',90,280,'#ffd23f'],['×2',140,420,'#ffd23f']],'#d8602a'),
 scr([['КУРС «БОГАТСТВО»',72,170],['ВСЕГО',64,270],['200',170,430,'#ffd23f']],'#c8402a'),
 scr([['1000 → 2000',150,250,'#ffd23f'],['ГАРАНТИЯ!',80,390]],'#b0302a')];
const mon=new THREE.Group();mon.position.set(.3,0,-2.6);rP.g.add(mon);const mb=box(3.4,2.2,.18,'#1e2028',0,2.2,0);mb.castShadow=true;mon.add(mb);mon.add(box(.25,1.1,.2,'#1e2028',0,.55,0));
const scrM=new THREE.MeshBasicMaterial({map:SCR[0]});mon.add(plane(3.15,1.95,scrM,0,2.2,.1));const stool=box(.7,1.5,.7,'#e8b040',-1.0,.75,-.9);stool.castShadow=true;rP.g.add(stool);
const room=(t,u,to,k)=>{resetRoom(rP);rP.col(u,to);scrM.map=SCR[k]};
// ---------- 3. площадь: обещание и риск
const gP=new THREE.Group();gP.add(Object.assign(plane(200,200,lam('#e0dccc'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<12;i++){const R=rng(60+i);const h=6+R()*9;const b=box(4,h,4,['#c8d0e0','#d0c8c0','#c0d0c8'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gP.add(b)}
const twG=K.tower(GREEN,-1.6,-2),twR=K.tower(RED,1.6,-2);gP.add(twG.g,twR.g);twG.g.scale.setScalar(1.7);twR.g.scale.setScalar(1.7);
const sG=K.stand(2.4,.9,'#fff',[{t:'ОБЕЩАЛИ',s:70,y:.3,c:INK},{t:'+1000',s:120,y:.7,c:GREEN}],-1.6,0,-2),sR=K.stand(2.4,.9,'#fff',[{t:'РИСК',s:70,y:.3,c:INK},{t:'−1200',s:120,y:.7,c:RED}],1.6,0,-2);gP.add(sG,sR);
const deb=[];{const geo=new THREE.BoxGeometry(.5,.2,.32);for(let i=0;i<30;i++){const R=rng(300+i);const m=new THREE.Mesh(geo,lam(i%3?RED:'#ffb0a0'));m.castShadow=true;m.userData={v:[(R()-.5)*9,2+R()*5,(R()-.5)*5+1.5],r:R()*12};m.visible=false;gP.add(m);deb.push(m)}}
gP.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gP,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('plaza104',gP);
const plaza=(t,{g=0,r=0,boom=-1,bg='#e8e0d0',labels=[0,0]}={})=>{gP.visible=true;scene.background=new THREE.Color(bg);twG.set(g);twR.set(r);
 sG.visible=!!labels[0];sR.visible=!!labels[1];sG.position.y=(.3+g*.3)*1.7+.7;sR.position.y=(.3+r*.3)*1.7+.7;[sG,sR].forEach(s=>s.lookAt(cam.position.x,s.position.y,cam.position.z));
 deb.forEach(m=>{const h=t-boom;m.visible=boom>0&&h>0&&h<2;if(!m.visible)return;const v=m.userData.v;m.position.set(1.6+v[0]*h*.5,Math.max(.1,1+v[1]*h-4.9*h*h),-2+v[2]*h*.5);m.rotation.set(h*m.userData.r,h*5,0)})};
// ---------- 4. правило на столе
const tR=K.makeTable('tR104','ПРАВИЛО',[['СКОЛЬКО ПОТЕРЯЮ,','если не сбудется?'],['НЕ ГОТОВ ПОТЕРЯТЬ','не плати'],['ВЕРЬ РАСЧЁТУ','а не обещанию']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ОДИН ВОПРОС',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','КОТ КИПЛИНГА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const sin=T('Синица Крылова'),zm=T('зажгу море!'),zs=T('с ложками'),ux=T('на уху.'),am=T('А море'),ng=T('не загорелось.'),k200=T('заплати 200 —'),ob=T('и твоя 1000'),
 hs=T('Худший случай:'),m1000=T('минус 1000'),m200=T('и минус 200'),p1000=T('плюс 1000,'),risk=T('а риск —'),m1200=T('минус 1200.'),
 pr=T('перед оплатой'),sk=T('сколько я потеряю,'),ngp=T('Не готов потерять —'),np=T('не плати.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:sin,out:'zoom',f(t,u){room(t,0,'#5a6a9a',0);show(TI.proud,-1.0,1.5,-.9,1.0);camPath(u,[-.5,2.3,3.4],[-.4,2.25,2.6],[-.5,2.0,-2.6],[-.5,2.0,-2.6],[66,62],.02);fx.draw=K.hook(['УДВОИТЬ ДЕНЬГИ','ЗА МЕСЯЦ?'],-1,sin-.05,['#ffffff','#ffd23f'])}},
{id:'tit',t0:sin,t1:S('s02'),in:'zoom',out:'whipUp',f(t,u){shore(t,{fire:ss(zm,zm+.6,t)});show(TI.proud,0,1.32,-2.6,1.1);camPath(u,[1.4,.7,3.2],[.6,1.2,1.8],[0,1.6,-2.6],[0,1.9,-2.6],[60,54],.02);fx.tags=[{txt:'И. А. КРЫЛОВ · «СИНИЦА»',t:sin+.1,xy:[.5,.1]}];fx.draw=K.big('ЗАЖГУ МОРЕ!',zm,S('s02')-.05,'#ff7a1a',170,.16)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:zs,in:'whipL',out:'whipR',f(t,u){shore(t,{fire:.25,beasts:ss(S('s03'),ux,t)});show(TI.proud,0,1.32,-2.6,1.1);const a=lerp(-.8,-.2,u);cam.position.set(Math.sin(a)*20,lerp(14,7,ease(u)),-2.6+Math.cos(a)*20);look(0,1,-3,56)}},
{id:'beasts',t0:zs,t1:am,in:'whipR',out:'whipUp',f(t,u){shore(t,{fire:.1,beasts:ss(S('s03'),ux,t)});show(TI.proud,0,1.32,-2.6,1.1);linPath(u,[-8,1.8,8],[-4.5,2.0,7],[-3,1.2,0],[-2.2,1.2,0],[58,56],.02);fx.draw=K.big('УХА!',ux,am-.05,GOLD,190,.14)}},
{id:'topsea',t0:am,t1:S('s04'),in:'whipUp',out:'zoom',f(t,u){shore(t,{fire:0,beasts:1,bg:'#a8c0d8'});show(TI.shock,0,1.32,-2.6,1.1);topv(u,-.2,.35,14,10,-1,0,-2.4,60);fx.draw=K.big('НЕ ЗАГОРЕЛОСЬ',ng,S('s04')-.05,'#ffffff',140,.14)}},
{id:'course',t0:S('s04'),t1:ob,in:'zoom',out:'whipR',f(t,u){room(t,u,'#c86a4a',t>k200-.05?1:0);camPath(u,[2.2,1.7,2.6],[1.2,2.0,1.6],[.3,2.2,-2.6],[.3,2.2,-2.6],[58,54],.03);fx.tags=[{txt:'КУРСЫ И СХЕМЫ',t:S('s04')+.1,xy:[.5,.12]}]}},
{id:'x2',t0:ob,t1:S('s05'),in:'whipR',out:'zoom',f(t,u){room(t,u,'#c84a3a',2);camPath(u,[-1.6,1.6,2.4],[-.2,2.2,.9],[.3,2.2,-2.6],[.3,2.2,-2.6],[58,56],-.03)}},
{id:'worst',t0:S('s05'),t1:m1000,in:'zoom',out:'whipL',f(t,u){plaza(t,{g:4,labels:[0,0],bg:'#d8dce8'});linPath(u,[-6,2.4,7],[-3.5,2.8,6.2],[-1.6,1.6,-2],[-1,1.6,-2],[58,58],.02);fx.draw=K.big('ХУДШИЙ СЛУЧАЙ',hs,m1000-.05,'#ffffff',130,.13)}},
{id:'minus',t0:m1000,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){const g=Math.round(lerp(4,0,ss(m1000,m1000+.5,t)));plaza(t,{g,r:t>m200?Math.round(lerp(4,5,ss(m200,m200+.3,t))):Math.round(lerp(0,4,ss(m1000,m1000+.5,t))),bg:'#e8d0c8'});const a=lerp(.5,.1,u);cam.position.set(Math.sin(a)*9,lerp(3,3.8,u),-2+Math.cos(a)*9);look(0,1.6,-2,58);fx.draw=K.big(t>m200?'−1200':'−1000',m1000,S('s06')-.05,RED,250,.14)}},
{id:'compare',t0:S('s06'),t1:m1200,in:'whipUp',out:'whipR',f(t,u){plaza(t,{g:4,r:t>risk?5:0,labels:[1,t>risk?1:0]});camPath(u,[0,4.6,8.5],[0,3.4,7.2],[0,2.2,-2],[0,2.4,-2],[56,56],0)}},
{id:'boom',t0:m1200,t1:S('s07'),in:'whipR',out:'whipL',f(t,u){const b=m1200+.05;plaza(t,{g:4,r:5,boom:b,labels:[1,1],bg:t>b?'#f4b0a8':'#e8e0d0'});const a=lerp(.35,-.1,u);cam.position.set(Math.sin(a)*12,lerp(3,4.4,ease(u)),-2+Math.cos(a)*12);look(0,2.4,-2,60);shake(t,b,.35,.8);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.6,.02,-.6],a:clamp(h*3),seed:104}}fx.draw=K.big('РИСК БОЛЬШЕ!',m1200+.4,S('s07')-.05,'#ff3a2a',105,.12)}},
{id:'rule',t0:S('s07'),t1:sk,in:'whipL',out:'whipR',f(t,u){table(tR,[0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,0,0,.6,60);fx.draw=K.big('СПРОСИ СЕБЯ',pr,sk-.05,'#ffffff',150,.12)}},
{id:'ask',t0:sk,t1:ngp,in:'whipR',out:'whipUp',f(t,u){table(tR,[1,0,0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56)}},
{id:'nopay',t0:ngp,t1:S('s08'),in:'whipUp',out:'whipL',f(t,u){table(tR,[1,t>np-.1?1:0,t>np+.4?1:0],'#9ae08a','#e8f4d8');camPath(u,[-1.2,5.2,3.4],[-.5,4.8,3.0],[0,0,0],[0,0,.2],[56,54],.02);fx.draw=K.big('НЕ ПЛАТИ',np,S('s08')-.05,GREEN,220,.13)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){shore(t,{fire:0,bg:'#b8e0f8',match_:false});show(TI.happy,0,1.32,-2.6,1.1);camPath(u,[1.0,2.3,1.4],[.6,2.4,.9],[0,1.9,-2.6],[0,2.0,-2.6],[58,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)});[sG,sR,seaSign,potSign].forEach(m=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.lookAt(cam.position.x,p.y,cam.position.z)})}});
return shots};
