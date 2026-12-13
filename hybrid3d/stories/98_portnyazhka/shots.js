import {kit} from '/lib_ru.js';
// 98 Храбрый портняжка (братья Гримм): вышил на поясе «Семерых одним махом», все решили — врагов, а это были семь мух на хлебе с вареньем.
// Деньги: рассрочка «0%», мелким шрифтом комиссия 2% в месяц: 2% × 12 = 24% за год — почти как обычный кредит.
// Правило: читай мелкий шрифт и считай сам, сколько отдашь в сумме.
// Цветовая идея: тёплая мастерская и яркие вывески → красное варенье и удар → холодный синий договор → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// портняжка (своя рисовка): маленький, вихор, зелёная жилетка, жёлтый сантиметр на шее, красный пояс с «7»; mood: proud | sly | shock; arm: up | down
const tailor=(mood,arm)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle=INK;for(const s of[-1,1]){c.fillRect(w*(.5+s*.08)-w*.03,h*.8,w*.06,h*.15);c.beginPath();c.ellipse(w*(.5+s*.11),h*.965,w*.08,h*.02,0,0,7);c.fill()}
 c.fillStyle='#f4f0e4';c.beginPath();c.moveTo(w*.33,h*.84);c.lineTo(w*.36,h*.5);c.lineTo(w*.64,h*.5);c.lineTo(w*.67,h*.84);c.closePath();c.fill();c.stroke();
 c.fillStyle='#3a8a5a';c.beginPath();c.moveTo(w*.35,h*.8);c.lineTo(w*.37,h*.5);c.lineTo(w*.46,h*.5);c.lineTo(w*.48,h*.8);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(w*.65,h*.8);c.lineTo(w*.63,h*.5);c.lineTo(w*.54,h*.5);c.lineTo(w*.52,h*.8);c.closePath();c.fill();c.stroke();
 c.fillStyle='#c8302a';c.fillRect(w*.33,h*.7,w*.34,h*.07);c.strokeRect(w*.33,h*.7,w*.34,h*.07);c.fillStyle=GOLD;c.font=`800 ${Math.round(h*.065)}px Pop`;c.textAlign='center';c.textBaseline='middle';c.fillText('7',w*.5,h*.737);
 // сантиметр
 c.strokeStyle=GOLD;c.lineWidth=12;c.beginPath();c.moveTo(w*.42,h*.5);c.lineTo(w*.4,h*.68);c.moveTo(w*.58,h*.5);c.lineTo(w*.6,h*.66);c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.lineWidth=14;c.strokeStyle='#f4f0e4';const up=arm==='up';c.beginPath();c.moveTo(w*.38,h*.54);c.lineTo(w*.24,h*.72);c.stroke();c.beginPath();c.moveTo(w*.62,h*.54);c.lineTo(up?w*.82:w*.76,up?h*.36:h*.72);c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#f0c8a0';for(const[x,y]of[[.24,.73],up?[.82,.35]:[.76,.73]]){c.beginPath();c.arc(w*x,h*y,w*.035,0,7);c.fill();c.stroke()}
 if(up){c.fillStyle='#c84a3a';c.beginPath();c.moveTo(w*.82,h*.33);c.lineTo(w*.96,h*.2);c.lineTo(w*.99,h*.26);c.lineTo(w*.86,h*.36);c.closePath();c.fill();c.stroke()}
 // голова
 c.fillStyle='#f0c8a0';c.beginPath();c.arc(w*.5,h*.3,w*.22,0,7);c.fill();c.stroke();
 c.fillStyle='#8a4a1a';c.beginPath();c.moveTo(w*.3,h*.22);c.quadraticCurveTo(w*.5,h*.06,w*.7,h*.22);c.quadraticCurveTo(w*.6,h*.16,w*.52,h*.2);c.lineTo(w*.56,h*.08);c.lineTo(w*.46,h*.18);c.quadraticCurveTo(w*.38,h*.17,w*.3,h*.22);c.fill();c.stroke();
 for(const s of[-1,1]){const ex=w*(.5+s*.085),ey=h*.29;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*(mood==='shock'?.05:.042),0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?w*.012:0),ey+2,w*.018,0,7);c.fill();c.lineWidth=7;c.beginPath();
  if(mood==='sly'){c.moveTo(ex-w*.05,ey-h*.035);c.lineTo(ex+w*.05,ey-h*.035+s*h*.012)}else if(mood==='shock'){c.moveTo(ex-w*.05,ey-h*.06);c.lineTo(ex+w*.05,ey-h*.06)}else{c.moveTo(ex-w*.05,ey-h*.045);c.quadraticCurveTo(ex,ey-h*.065,ex+w*.05,ey-h*.045)}c.stroke();c.lineWidth=9}
 c.fillStyle='#e8a888';c.beginPath();c.ellipse(w*.5,h*.34,w*.03,h*.02,0,0,7);c.fill();c.lineWidth=5;c.stroke();
 c.lineWidth=6;c.beginPath();if(mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*.41,w*.04,h*.03,0,0,7);c.fill();c.stroke()}else if(mood==='sly'){c.moveTo(w*.42,h*.4);c.quadraticCurveTo(w*.52,h*.43,w*.6,h*.385);c.stroke()}else{c.fillStyle='#7a1a1a';c.moveTo(w*.41,h*.39);c.quadraticCurveTo(w*.5,h*.46,w*.59,h*.39);c.closePath();c.fill();c.stroke()}c.lineWidth=9};
const TL={proud:drawn(1.05,1.6,tailor('proud','down')),sly:drawn(1.05,1.6,tailor('sly','down')),hit:drawn(1.05,1.6,tailor('proud','up'))};
const BB=Object.values(TL);BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. мастерская портного
const rW=K.room('rW98','#8a6aa8');
const wtab=new THREE.Group();wtab.position.set(1.3,0,-1.9);rW.g.add(wtab);
wtab.add(box(2.2,.08,1.1,'#8a5a2a',0,.8,0));[[-1,-.45],[1,-.45],[-1,.45],[1,.45]].forEach(([x,z])=>wtab.add(box(.08,.8,.08,'#5a3a1a',x,.4,z)));
['#e85a8a','#4a8ae8','#f0c040'].forEach((c,i)=>{const r=cyl(.16,1.0,c,-.6+i*.4,.99,-.2);r.rotation.z=PI/2;wtab.add(r)});
wtab.add(cyl(.09,.16,'#ffffff',.7,.92,.2));wtab.add(cyl(.11,.02,'#c8302a',.7,.85,.2));
const mann=new THREE.Group();mann.position.set(-2.0,0,-2.8);rW.g.add(mann);mann.add(cyl(.04,1.1,'#3a2a1a',0,.55,0));mann.add(cyl(.32,.8,'#e8d8b8',0,1.45,0));mann.add(cyl(.12,.15,'#3a2a1a',0,1.92,0));
const signW=K.stand(1.6,.5,'#fff7e0',[{t:'ПОРТНОЙ',s:80,y:.56,c:INK}],0,3.2,-3.95);rW.g.add(signW);
const shop=(u,to='#c88a4a')=>{resetRoom(rW);rW.col(u,to)};
// ---------- 2. площадь городка днём + афиша «РАССРОЧКА 0%»
const gS=new THREE.Group();
const cob=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#d8c8a8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,40,20,.55)';c.lineWidth=4;for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.strokeRect(x*64+(y%2)*32,y*64,64,64)}},{wrap:true});cob.repeat.set(60,60);
const gr=plane(300,300,lam('#fff',{map:cob}),0,0,0,-PI/2);gr.receiveShadow=true;gS.add(gr);
for(let i=0;i<16;i++){const R=rng(40+i);const a=i/16*PI*2+.2;const r=15+R()*2;const h=5+R()*4;const b=box(6,h,4,['#e8a878','#8ac0d8','#f0d888','#c8a8e0'][i%4],Math.cos(a)*r,h/2,Math.sin(a)*r);b.rotation.y=-a;b.castShadow=true;b.receiveShadow=true;gS.add(b);
 const roof=box(6.4,.6,4.4,'#b8483a',Math.cos(a)*r,h+.3,Math.sin(a)*r);roof.rotation.y=-a;gS.add(roof)}
const poster=K.stand(7,9,'#ffd23f',[{t:'РАССРОЧКА',s:120,y:.22,c:INK},{t:'0%',s:420,y:.55,c:RED},{t:'*условия на стр. 7',s:34,y:.9,c:'#7a6a3a'}],0,5.4,-9.2);gS.add(poster);gS.add(box(.4,1,.4,'#444',-3,.5,-9.6),box(.4,1,.4,'#444',3,.5,-9.6),box(7.4,.3,.4,'#444',0,.85,-9.6));
const well=new THREE.Group();well.position.set(4.5,0,-4);gS.add(well);well.add(cyl(1.0,.9,'#9a9aa8',0,.45,0));well.add(box(.15,2.2,.15,'#5a3a1a',-.9,1.1,0),box(.15,2.2,.15,'#5a3a1a',.9,1.1,0),box(2.3,.5,1.4,'#b8483a',0,2.4,0));
gS.add(new THREE.HemisphereLight('#fff4e0','#b0a090',2.6));sunRig(gS,[8,22,10],[0,0,-1],'#fff1d0',2.2,16);addSet('square98',gS);
const folk=[new Puppet('man',1.8),new Puppet('woman',1.65),new Puppet('big',1.9),new Puppet('officer',1.8)];folk.forEach(p=>{scene.add(p.m);p.hide()});
const square=(bg='#8ad0ff')=>{gS.visible=true;scene.background=new THREE.Color(bg)};
const crowd=(t,expr)=>{[[-2.4,.2],[2.3,.4],[-1.5,-1.9],[1.7,-1.8]].forEach(([x,z],i)=>folk[i].pose(x,z,{expr,blink:((t*.37+i*.3)%1)<.035,aL:expr==='shock'?[1.6+i*.1,.6]:[.1,0],aR:expr==='shock'?[1.7,.5]:[.1,0],col:['#4a7ac8','#e86a8a','#8a6a3a','#3a5a8a'][i]}))};
// ---------- 3. стол: хлеб с вареньем и семь мух (вид сверху)
const gB=new THREE.Group();
const cloth=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='rgba(220,60,60,.85)';for(let i=0;i<8;i++){c.fillRect(i*64,0,32,h);c.fillRect(0,i*64,w,32)}},{wrap:true});cloth.repeat.set(10,10);
gB.add(Object.assign(plane(40,40,lam('#fff',{map:cloth}),0,0,0,-PI/2),{receiveShadow:true}));
const bread=box(3.4,.35,4.6,'#e8b878',0,.18,0);bread.castShadow=true;gB.add(bread);gB.add(box(3.6,.37,.2,'#9a5a2a',0,.185,-2.35),box(3.6,.37,.2,'#9a5a2a',0,.185,2.35),box(.2,.37,4.8,'#9a5a2a',-1.75,.185,0),box(.2,.37,4.8,'#9a5a2a',1.75,.185,0));
const jamT=canvasTex(512,640,(c,w,h)=>{c.fillStyle='#c81e3a';c.beginPath();const R=rng(5);for(let i=0;i<=24;i++){const a=i/24*PI*2;const r=.38+R()*.08;const x=w/2+Math.cos(a)*w*r,y=h/2+Math.sin(a)*h*r;i?c.lineTo(x,y):c.moveTo(x,y)}c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(w*.38,h*.35,w*.08,h*.03,-.5,0,7);c.fill()});
gB.add(plane(3.0,4.1,new THREE.MeshBasicMaterial({map:jamT,transparent:true}),0,.37,0,-PI/2));
const flies=[];for(let i=0;i<7;i++){const f=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),lam('#1a1a22'));b.scale.set(1.7,1.2,2.4);b.castShadow=true;f.add(b);
 for(const s of[-1,1]){const wg=plane(.6,.36,new THREE.MeshBasicMaterial({color:'#e8f4ff',transparent:true,opacity:.8,side:THREE.DoubleSide}),s*.34,.2,-.05,-PI/2);wg.rotation.z=s*.4;f.add(wg)}
 gB.add(f);const R=rng(300+i);flies.push({f,x:(R()-.5)*2.0,z:(R()-.5)*3.0,ph:R()*6})}
const rag=box(4.4,.1,3.4,'#c84a3a',0,0,0);rag.castShadow=true;gB.add(rag);
const crumbs=[];{const geo=new THREE.BoxGeometry(.14,.14,.14);for(let i=0;i<34;i++){const R=rng(800+i);const m=new THREE.Mesh(geo,lam(i%3?'#e8b878':'#c81e3a'));m.castShadow=true;m.userData={v:[(R()-.5)*7,2+R()*4,(R()-.5)*7],r:R()*12};m.visible=false;gB.add(m);crumbs.push(m)}}
const num7=K.stand(1.6,1.6,'#ffffff',[{t:'7',s:300,y:.55,c:INK}],2.9,.03,-2.4);num7.rotation.x=-PI/2;gB.add(num7);
gB.add(new THREE.HemisphereLight('#fff','#b09a9a',3.0));sunRig(gB,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('bread98',gB);
const breadSet=(t,{hit=-1,bg='#f4e4d4'}={})=>{gB.visible=true;scene.background=new THREE.Color(bg);const k=hit>0?t-hit:-1;
 flies.forEach((o,i)=>{const dead=k>0;o.f.position.set(o.x+(dead?0:Math.sin(t*3+o.ph)*.25),dead?.4:.55+Math.abs(Math.sin(t*9+o.ph))*.3,o.z+(dead?0:Math.cos(t*2.5+o.ph)*.25));o.f.rotation.set(dead?PI:0,t*(dead?0:2)+o.ph,0);o.f.scale.set(1,dead?.35:1,1)});
 rag.visible=hit>0&&k>-.25&&k<.5;rag.position.set(0,k<0?lerp(4,.5,clamp((k+.25)/.25)):lerp(.5,3,clamp(k*3)),0);
 crumbs.forEach(m=>{const v=m.userData.v;m.visible=k>0&&k<2;if(!m.visible)return;m.position.set(v[0]*k*.5,Math.max(.1,.5+v[1]*k-4.9*k*k),v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 4. пояс на столе мастерской (вид сверху)
const gP=new THREE.Group();
const wood=canvasTex(1024,1024,(c,w,h)=>{const R=rng(11);for(let i=0;i<8;i++){const x=i*w/8,v=R()*26;c.fillStyle=`rgb(${150+v},${100+v*.7},${70+v*.4})`;c.fillRect(x,0,w/8,h);c.strokeStyle='rgba(50,25,10,.75)';c.lineWidth=4;c.strokeRect(x,-5,w/8,h+10)}},{wrap:true});wood.repeat.set(6,6);
gP.add(Object.assign(plane(40,40,lam('#fff',{map:wood}),0,0,0,-PI/2),{receiveShadow:true}));
const beltT=canvasTex(1200,520,(c,w,h)=>{c.fillStyle='#c8302a';c.fillRect(0,0,w,h);c.strokeStyle=GOLD;c.setLineDash([24,16]);c.lineWidth=8;c.strokeRect(24,24,w-48,h-48);c.setLineDash([]);c.fillStyle=GOLD;c.font='800 150px Pop';c.textAlign='center';c.textBaseline='middle';c.strokeStyle=INK;c.lineWidth=10;c.strokeText('СЕМЕРЫХ',w/2,h*.32);c.fillText('СЕМЕРЫХ',w/2,h*.32);c.font='800 120px Pop';c.strokeText('ОДНИМ МАХОМ',w/2,h*.7);c.fillText('ОДНИМ МАХОМ',w/2,h*.7)});
const belt=plane(3.4,1.5,lam('#fff',{map:beltT}),0,.03,-.4,-PI/2);belt.receiveShadow=true;gP.add(belt);
gP.add(box(.5,.06,.5,'#d8d8e0',2.1,.04,-.4));
const spool=cyl(.25,.4,GOLD,-1.2,.2,1.3);spool.castShadow=true;gP.add(spool);
const needle=box(1.0,.04,.04,'#c8c8d0',.6,.08,1.0);needle.rotation.y=.5;needle.castShadow=true;gP.add(needle);
const sc1=box(.9,.05,.12,'#6a6a7a',1.4,.06,1.9);sc1.rotation.y=.4;const sc2=box(.9,.05,.12,'#6a6a7a',1.4,.06,1.9);sc2.rotation.y=-.2;gP.add(sc1,sc2);
gP.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gP,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('belt98',gP);
// ---------- 5. договор и календарь
const tC=K.makeTable('tC98','ДОГОВОР РАССРОЧКИ',[['СТАВКА 0%','крупно, на первой странице'],['КОМИССИЯ 2% В МЕСЯЦ','мелким шрифтом, стр. 7'],['ЗА ГОД','2% × 12 = 24%']],'#7a8aa8');
const gM=new THREE.Group();gM.add(Object.assign(plane(40,40,lam('#fff',{map:wood}),0,0,0,-PI/2),{receiveShadow:true}));
const sheets=[];for(let i=0;i<12;i++){const s=new THREE.Group();const x=-1.7+(i%3)*1.7,z=-1.9+Math.floor(i/3)*1.75;s.position.set(x,.02,z);
 const p=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.55),new THREE.MeshBasicMaterial({map:label(280,310,'#fffaf0',[{t:'МЕСЯЦ '+(i+1),s:40,y:.2,c:'#777'},{t:'+2%',s:110,y:.62,c:RED}],{border:INK,bw:8}),side:THREE.DoubleSide}));p.rotation.x=-PI/2;s.add(p);gM.add(s);sheets.push(s)}
const sumS=K.stand(4.8,1.1,'#ffffff',[{t:'2% × 12 = 24%',s:110,y:.56,c:INK}],0,.04,-3.6);sumS.rotation.x=-PI/2;gM.add(sumS);
gM.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gM,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('months98',gM);
const months=(n,sum,bg='#dce4f0')=>{gM.visible=true;scene.background=new THREE.Color(bg);sumS.visible=sum;sheets.forEach((s,i)=>s.visible=i<n)};
const tR=K.makeTable('tR98','ПРАВИЛО',[['ЧИТАЙ МЕЛКИЙ ШРИФТ','комиссии, страховки, сборы'],['СЧИТАЙ САМ','сколько отдашь в сумме'],['СРАВНИ','с обычным кредитом']],'#a8c58a');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','КАК ПРОВЕРИТЬ ГРОМКОЕ ОБЕЩАНИЕ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЁЖ И ЗАЯЦ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const hp=T('Храбрый портняжка'),pv=T('портной вышил'),np=T('на поясе:'),s7=T('«Семерых'),vr=T('Все решили,'),sv=T('семерых врагов.'),sm=T('семь мух'),hv=T('на хлебе с вареньем.'),zg=T('Звучит громко —'),bd=T('но без деталей.'),
 rs=T('Рассрочка'),p0=T('под 0%,'),ms=T('а мелким шрифтом —'),km=T('комиссия'),m2=T('2% в месяц.'),zy=T('За год это'),p24=T('24%.'),pk=T('Почти как'),ok=T('обычный кредит.'),
 ch=T('читай мелкий шрифт'),sc=T('и считай сам,'),so=T('сколько отдашь'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const hit=sm+.15;
const shots=[
{id:'hook',t0:0,t1:hp,out:'whipR',f(t,u){square();show(TL.sly,-1.2,0,-6);camPath(u,[-1.2,1.2,-2.6],[-1.1,1.1,-3.4],[-1.2,1.0,-6],[-1.2,1.0,-6],[58,52],.02);fx.draw=K.hook(['КРЕДИТ ПОД 0%?','ЧИТАЙ ДАЛЬШЕ'],-1,hp-.05,['#ffffff','#ffd23f'])}},
{id:'hero',t0:hp,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){shop(.2);show(TL.proud,-.6,0,-1.2);const a=lerp(-.6,.35,u);cam.position.set(-.6+Math.sin(a)*3.0,lerp(.9,1.3,u),-1.2+Math.cos(a)*3.0);look(-.6,1.0,-1.2,52);fx.tags=[{txt:'ХРАБРЫЙ ПОРТНЯЖКА',t:hp+.05,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'sew',t0:S('s03'),t1:np,in:'whipL',out:'whipUp',f(t,u){shop(.6);show(TL.proud,-.4,0,-1.0);camPath(u,[1.6,1.6,3.2],[.8,1.4,2.4],[.4,1.0,-1.6],[0,1.05,-1.2],[60,56],.02);fx.tags=[{txt:'БРАТЬЯ ГРИММ',t:S('s03')+.1,xy:[.5,.12]}]}},
{id:'belt',t0:np,t1:vr,in:'whipUp',out:'whipR',f(t,u){gP.visible=true;scene.background=new THREE.Color('#e8d4b8');topv(u,-.35,.3,6.4,5.0,0,0,.2,62);cam.position.x+=Math.sin(t*30)*.004}},
{id:'crowd',t0:vr,t1:S('s04'),in:'whipR',out:'whipL',f(t,u){square();crowd(t,t>vr+.4?'shock':'neutral');show(TL.proud,0,0,0);const a=lerp(.7,-.3,u);cam.position.set(Math.sin(a)*6.5,lerp(4,2.2,u),Math.cos(a)*6.5);look(0,1.1,-.6,58);fx.draw=K.big('7 ВРАГОВ?!',sv-.1,S('s04')-.05,'#ffffff',190,.12)}},
{id:'flies',t0:S('s04'),t1:hv,in:'whipL',out:'whipUp',f(t,u){breadSet(t,{hit,bg:t>hit?'#f4c8c0':'#f4e4d4'});topv(u,-.2,.25,9.0,8.0,0,0,.2,60);shake(t,hit,.3,.7);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.4,0],a:clamp(h*3),seed:98}}fx.draw=K.big('ШЛЁП!',hit,hv-.05,'#ff3a2a',220,.13)}},
{id:'sevenfl',t0:hv,t1:zg,in:'whipUp',out:'whipR',f(t,u){breadSet(t,{hit});const a=lerp(.6,-.3,u);cam.position.set(Math.sin(a)*4.5,lerp(3.4,2.6,u),.3+Math.cos(a)*4.5);look(0,.3,0,56);fx.draw=K.big('7 МУХ',hv+.05,zg-.05,'#ffd23f',220,.12)}},
{id:'loud',t0:zg,t1:S('s05'),in:'whipR',out:'whipL',f(t,u){shop(1,'#e8a040');show(TL.sly,-.4,0,-1.0);camPath(u,[-.4,.7,3.6],[-.4,1.0,2.6],[-.4,1.1,-1.0],[-.4,1.15,-1.0],[56,52],.02);fx.draw=K.big('БЕЗ ДЕТАЛЕЙ',bd,S('s05')-.05,'#ffffff',150,.12)}},
{id:'adfly',t0:S('s05'),t1:p0,in:'whipL',out:'whipR',f(t,u){square('#9ad8ff');linPath(u,[-14,16,14],[-6,8,8],[0,2,-8],[0,5,-9.2],[58,56],.03)}},
{id:'poster',t0:p0,t1:ms,in:'whipR',out:'zoom',f(t,u){square('#9ad8ff');camPath(u,[0,4.5,7],[0,5.4,-2.6],[0,5.4,-9.2],[0,5.4,-9.2],[58,50],.0)}},
{id:'contract',t0:ms,t1:m2,in:'zoom',out:'whipL',f(t,u){table(tC,[t>km-.1?0:1,t>km-.1?1:0,0],'#ffd23f','#c8d4e8');topv(u,-.3,.25,10.6,9.0,.3,0,.4,60)}},
{id:'fine',t0:m2,t1:zy,in:'whipL',out:'whipUp',f(t,u){table(tC,[0,1,0],'#ff8a7a','#c8d4e8');const a=lerp(.5,-.25,u);cam.position.set(Math.sin(a)*5.6,lerp(4.6,3.6,u),.9+Math.cos(a)*5.6);look(0,0,.5,56);fx.draw=K.big('2% В МЕСЯЦ',m2+.05,zy-.05,'#ff3a2a',160,.12)}},
{id:'months',t0:zy,t1:pk,in:'whipUp',out:'whipR',f(t,u){months(Math.round(clamp(ss(zy,p24,t))*12),t>p24-.1);topv(u,-.3,.3,11.0,9.8,0,0,.4,62);shake(t,p24,.15,.5);if(t>p24){fx.flash=Math.max(0,.6-(t-p24)*3)}}},
{id:'credit',t0:pk,t1:S('s06'),in:'whipR',out:'whipL',f(t,u){months(12,true,'#f0d0c8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*8,lerp(6,5,u),.8+Math.cos(a)*8);look(0,0,.6,58);fx.draw=K.big('24% — КАК КРЕДИТ',pk+.05,S('s06')-.05,'#ffffff',120,.12)}},
{id:'rule',t0:S('s06'),t1:sc,in:'whipL',out:'whipR',f(t,u){table(tR,[t>ch-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'count',t0:sc,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){table(tR,[1,1,t>so+.4?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('СЧИТАЙ САМ',sc,S('s07')-.05,'#3aa85a',170,.12)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){shop(1,'#e8a040');show(TL.hit,-.4,0,-1.0);camPath(u,[.2,1.1,3.0],[-.2,1.1,2.4],[-.4,1.1,-1.0],[-.4,1.1,-1.0],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});folk.forEach(p=>p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
