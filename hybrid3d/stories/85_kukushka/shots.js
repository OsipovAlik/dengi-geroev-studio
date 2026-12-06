import {kit} from '/lib_ru.js';
// 85 Кукушка и петух (Крылов): кукушка хвалит петуха, петух хвалит кукушку, а поют оба плохо — хвалят за то, что хвалят в ответ;
// деньги: восторженные отзывы о «выгодных» вложениях пишут те, кто получает процент с каждого новичка; 20% в месяц = 1,2^12 ≈ 8,9 — почти в 9 раз за год;
// правило: смотри не на похвалу, а на того, кто хвалит; платят за новичков — уходи
// Цветовая идея: сладкий розовый «похвалы» → тревожный красный пирамиды и цифры → трезвый голубой правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',PINK='#ff9ac8';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,hx,hy,mood,r=.055)=>{c.lineWidth=7;for(const s of[-1,1]){const ex=w*(hx+s*.085),ey=h*(hy-.02);
 if(mood==='sing'||mood==='proud'){c.lineWidth=9;c.beginPath();c.arc(ex,ey+h*.01,w*.045,PI+.3,-.3);c.stroke();c.lineWidth=7}
 else{c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?s*0:0),ey+h*.003,w*(mood==='shock'?.016:.026),0,7);c.fill();
  if(mood==='sly'){c.lineWidth=10;c.beginPath();c.moveTo(ex-w*.06,ey-h*.012);c.lineTo(ex+w*.06,ey-h*.012);c.stroke();c.lineWidth=7}}}};
// кукушка (своя рисовка): серо-голубая, полосатая грудка, большая круглая голова, хвост вниз
const cuckoo=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.5,hy=.34;
 c.fillStyle='#5a6a8a';c.beginPath();c.moveTo(w*.42,h*.8);c.lineTo(w*.36,h*.98);c.lineTo(w*.64,h*.98);c.lineTo(w*.58,h*.8);c.closePath();c.fill();c.stroke();
 c.fillStyle='#7a8aaa';c.beginPath();c.ellipse(w*.5,h*.66,w*.24,h*.18,0,0,7);c.fill();c.stroke();
 c.fillStyle='#f4f0e6';c.beginPath();c.ellipse(w*.5,h*.69,w*.14,h*.13,0,0,7);c.fill();c.strokeStyle='#5a6a8a';c.lineWidth=5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(w*.4,h*(.6+i*.035));c.lineTo(w*.6,h*(.6+i*.035));c.stroke()}c.strokeStyle=INK;c.lineWidth=10;
 const wa=mood==='sing'?-.6:.2;for(const s of[-1,1]){c.save();c.translate(w*(.5+s*.2),h*.6);c.rotate(s*wa);c.fillStyle='#5a6a8a';c.beginPath();c.ellipse(s*w*.06,h*.05,w*.07,h*.1,s*.3,0,7);c.fill();c.stroke();c.restore()}
 c.fillStyle='#e8a020';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.06),h*.83);c.lineTo(w*(.5+s*.06),h*.86);c.stroke()}
 c.fillStyle='#7a8aaa';c.beginPath();c.arc(w*hx,h*hy,w*.22,0,7);c.fill();c.stroke();
 eyes(c,w,h,hx,hy,mood);
 c.fillStyle='#ffc21a';c.beginPath();if(mood==='sing'){c.moveTo(w*(hx-.06),h*(hy+.05));c.lineTo(w*(hx+.2),h*(hy+.02));c.lineTo(w*(hx-.02),h*(hy+.08));c.lineTo(w*(hx+.18),h*(hy+.14));c.lineTo(w*(hx-.06),h*(hy+.11))}else{c.moveTo(w*(hx-.06),h*(hy+.05));c.lineTo(w*(hx+.18),h*(hy+.08));c.lineTo(w*(hx-.06),h*(hy+.11))}c.closePath();c.fill();c.stroke();
 c.fillStyle='#ff9aa8';for(const s of[-1,1]){c.globalAlpha=.6;c.beginPath();c.arc(w*(hx+s*.14),h*(hy+.05),w*.035,0,7);c.fill()}c.globalAlpha=1};
// петух (своя рисовка): красный гребень, рыжая грудь, зелёно-чёрный хвост
const rooster=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.48,hy=.3;
 for(let i=0;i<4;i++){c.fillStyle=i%2?'#1a6a4a':'#2a2a3a';c.beginPath();c.ellipse(w*(.72+i*.04),h*(.52-i*.04),w*.07,h*.16,.5+i*.15,0,7);c.fill();c.stroke()}
 c.strokeStyle=INK;c.lineWidth=8;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.07),h*.8);c.lineTo(w*(.5+s*.07),h*.95);c.lineTo(w*(.5+s*.12),h*.97);c.stroke()}c.lineWidth=10;
 c.fillStyle='#e87a2a';c.beginPath();c.ellipse(w*.5,h*.64,w*.23,h*.17,0,0,7);c.fill();c.stroke();
 c.fillStyle='#c8402a';c.beginPath();c.ellipse(w*.42,h*.66,w*.1,h*.08,-.3,0,7);c.fill();c.stroke();
 c.fillStyle='#e84a2a';c.beginPath();c.ellipse(w*.5,h*.5,w*.1,h*.08,0,0,7);c.fill();
 c.fillStyle='#ff3a3a';for(let i=0;i<3;i++){c.beginPath();c.arc(w*(hx-.08+i*.08),h*(hy-.2),w*.06,0,7);c.fill();c.stroke()}
 c.fillStyle='#f0a050';c.beginPath();c.arc(w*hx,h*hy,w*.21,0,7);c.fill();c.stroke();
 eyes(c,w,h,hx,hy,mood);
 c.fillStyle='#ffc21a';c.beginPath();if(mood==='sing'){c.moveTo(w*(hx-.05),h*(hy+.04));c.lineTo(w*(hx+.2),h*(hy+.0));c.lineTo(w*(hx-.01),h*(hy+.07));c.lineTo(w*(hx+.18),h*(hy+.12));c.lineTo(w*(hx-.05),h*(hy+.1))}else{c.moveTo(w*(hx-.05),h*(hy+.04));c.lineTo(w*(hx+.17),h*(hy+.07));c.lineTo(w*(hx-.05),h*(hy+.1))}c.closePath();c.fill();c.stroke();
 c.fillStyle='#ff3a3a';c.beginPath();c.ellipse(w*(hx+.02),h*(hy+.15),w*.035,h*.035,0,0,7);c.fill();c.stroke()};
const CU={},RO={};for(const md of['sing','proud','sly','shock'])for(const n of[0,1]){const a=drawn(1.0,1.3,cuckoo(md));const b=drawn(1.1,1.5,rooster(md));scene.add(a,b);a.visible=b.visible=false;CU[md+n]=a;RO[md+n]=b}
const BB=[...Object.values(CU),...Object.values(RO)];
const bob=(t,k)=>Math.abs(Math.sin(t*k))*.03;
const putCu=(md,x,y,z,t,n=0)=>{const m=CU[md+n];m.visible=true;m.position.set(x,y+bob(t,md==='sing'?8:2.4),z)};
const putRo=(md,x,y,z,t,n=0)=>{const m=RO[md+n];m.visible=true;m.position.set(x,y+bob(t,md==='sing'?8:2.2),z)};
// ---------- 1. опушка: забор (петух), большое дерево с веткой (кукушка), ноты-сердечки
const gW=new THREE.Group();
gW.add(Object.assign(plane(200,200,lam('#7ac060'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<40;i++){const R=rng(500+i);const a=R()*PI*2,r=10+R()*40;const tr=new THREE.Group();tr.add(cyl(.2,1.4,'#6a4a2a',0,.7,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(1.2+R()*.7,2.8+R(),8),lam(R()<.5?'#2a7a4a':'#4aa060'));cr.position.y=2.6;tr.add(cr);tr.position.set(Math.cos(a)*r,0,Math.sin(a)*r-6);tr.traverse(m=>{if(m.isMesh)m.castShadow=true});gW.add(tr)}
const oak=new THREE.Group();oak.add(cyl(.45,3.4,'#7a5030',0,1.7,0));const br=cyl(.13,3.2,'#7a5030',-1.5,2.4,0);br.rotation.z=PI/2;oak.add(br);
for(const [x,y,z,r] of[[0,5.0,0,1.8],[1.3,4.6,.3,1.3],[-.9,4.9,-.2,1.1]]){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),lam('#3a9a4a',{flatShading:true}));s.position.set(x,y,z);oak.add(s)}
oak.position.set(3.2,0,-2.6);oak.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gW.add(oak);
const fence=new THREE.Group();for(let i=0;i<9;i++)fence.add(box(.12,1.1,.12,'#c8a070',-4+i*.5,.55,0));fence.add(box(4.4,.1,.1,'#c8a070',-2,.85,0));fence.add(box(4.4,.1,.1,'#c8a070',-2,.45,0));fence.position.set(0,0,-1.6);fence.traverse(m=>{if(m.isMesh)m.castShadow=true});gW.add(fence);
const hearts=[];const hT=canvasTex(128,128,(c,w,h)=>{c.fillStyle=PINK;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.moveTo(64,110);c.bezierCurveTo(-10,60,30,0,64,36);c.bezierCurveTo(98,0,138,60,64,110);c.fill();c.stroke()},{transparent:true});
for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.35,.35),new THREE.MeshBasicMaterial({map:hT,transparent:true,depthWrite:false}));m.visible=false;gW.add(m);hearts.push(m)}
const tag5=K.stand(3.0,.7,'#fff8e8',[{t:'★★★★★',s:80,y:.55,c:'#e8a020'}],0,3.9,-1.6);gW.add(tag5);
gW.add(new THREE.HemisphereLight('#fff','#7a9a5a',3.0));sunRig(gW,[-8,16,10],[0,0,0],'#ffe0c0',2.5,14);addSet('woods',gW);
const CX=1.1,CY=2.5,CZ=-2.6,RX=-2.2,RY=1.0,RZ=-1.55;
const woods=(t,{pink=0,red=0,hz=0,stars=0}={})=>{gW.visible=true;scene.background=new THREE.Color('#bfe8ff').lerp(new THREE.Color('#ffc8e0'),pink).lerp(new THREE.Color('#ff9a8a'),red);
 hearts.forEach((m,i)=>{const R=rng(70+i);const ph=(t*.6+R())%1;m.visible=hz>0;const fromC=i%2===0;m.position.set(lerp(fromC?CX:RX,fromC?RX:CX,ph)+Math.sin(t*3+i)*.2,lerp(fromC?CY+1.1:RY+1.3,fromC?RY+1.3:CY+1.1,ph)+Math.sin(ph*PI)*1.2,lerp(CZ,RZ,ph)+.3);m.scale.setScalar(Math.sin(ph*PI)*1.2+.01);m.lookAt(cam.position)});
 tag5.visible=stars>0;tag5.scale.setScalar(Math.max(.01,stars))};
// ---------- 2. отзывы: тёмная комната, огромный телефон на столе (вид сверху)
const gP=new THREE.Group();
gP.add(Object.assign(plane(40,40,lam('#4a3a5a'),0,0,0,-PI/2),{receiveShadow:true}));
const REV=[['Лучшая схема! ★★★★★','+20% в месяц, всем советую'],['Мой куратор — гений!','уже вернул вложенное'],['Не верьте завистникам','заходите по моей ссылке'],['Проверено! ★★★★★','приводите друзей — бонус']];
const phTex=canvasTex(700,1400,(c,w,h)=>{c.fillStyle='#1a1a24';c.beginPath();c.roundRect(0,0,w,h,70);c.fill();c.fillStyle='#fff4fa';c.beginPath();c.roundRect(30,90,w-60,h-180,30);c.fill();
 c.fillStyle=INK;c.font='800 56px Pop';c.textAlign='center';c.textBaseline='middle';c.fillText('ОТЗЫВЫ · 100+',w/2,160);
 REV.forEach(([a,b],i)=>{const y=260+i*265;c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.roundRect(55,y,w-110,225,24);c.fill();c.stroke();c.fillStyle=PINK;c.beginPath();c.arc(115,y+60,36,0,7);c.fill();c.stroke();
  c.fillStyle=INK;c.textAlign='left';c.font='800 36px Pop';c.fillText(a,170,y+60,w-240);c.fillStyle='#5a5a6a';c.font='700 32px Pop';c.fillText(b,85,y+150,w-150)})});
const phone=plane(3.5,7,lam('#fff',{map:phTex,transparent:true}),0,.04,0,-PI/2);phone.receiveShadow=true;gP.add(phone);
const revZ=i=>(260+i*265+112-700)/200;
const revTags=REV.map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.5),new THREE.MeshBasicMaterial({map:label(560,128,RED,[{t:'ПЛАТЯТ ЗА ЭТО',s:64,y:.55,c:'#ffffff'}],{border:INK,bw:10}),transparent:true}));m.rotation.set(-PI/2,0,-.12);m.position.set(.35,.08,revZ(i)+.3);m.visible=false;gP.add(m);return m});
const lampP=new THREE.PointLight('#ffd8f0',30,12);lampP.position.set(0,4,1);gP.add(lampP);
gP.add(new THREE.HemisphereLight('#fff','#6a5a7a',2.6));sunRig(gP,[-5,24,6],[.5,0,0],'#ffe8f4',2.0,10);addSet('phone',gP);
const revs=(t,tg=0,bg='#3a2a4a')=>{gP.visible=true;scene.background=new THREE.Color(bg);revTags.forEach((m,i)=>m.visible=i<tg)};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 3. пирамида: ступени, наверху «хвалящий», внизу новички; монеты летят вверх
const gY=new THREE.Group();
gY.add(Object.assign(plane(120,120,lam('#f0d0c0'),0,0,0,-PI/2),{receiveShadow:true}));
gY.add(box(2.4,2.0,1.6,'#c84a3a',0,1.0,-2.6));gY.add(box(5.2,1.0,1.6,'#e87a4a',0,.5,-2.6+1.6));
const pSign=K.stand(3.4,.8,'#fff8e8',[{t:'ПРОЦЕНТ С НОВИЧКА',s:72,y:.55}],0,4.1,-3.4);gY.add(pSign);
const flyC=[];for(let i=0;i<12;i++){const c=cyl(.16,.05,GOLD,0,0,0);c.rotation.x=PI/2;c.castShadow=true;c.visible=false;gY.add(c);flyC.push(c)}
gY.add(new THREE.HemisphereLight('#fff','#9a7a6a',3.0));sunRig(gY,[-6,18,10],[0,0,-1],'#ffe0c0',2.4,14);addSet('pyr',gY);
const top=new Puppet('big',1.8);const mids=[new Puppet('man',1.75),new Puppet('woman',1.7)];const news=[new Puppet('man',1.7),new Puppet('woman',1.65),new Puppet('man',1.75),new Puppet('woman',1.7)];
[top,...mids,...news].forEach(p=>{scene.add(p.m);p.hide()});
const pyr=(t,{n=4,flow=0,bg='#ffd0c0'}={})=>{gY.visible=true;scene.background=new THREE.Color(bg);
 top.pose(0,-2.6,{expr:'sly',tag:'ХВАЛИТ',col:'#c8302a',aL:[1.4,1.0],aR:[2.2,.3],propR:'cash',blink:blink(t)},2.0);
 mids.forEach((p,i)=>p.pose(-1.3+i*2.6,-1.0,{expr:'sly',col:['#6a4fa3','#3a7ac8'][i],aR:[1.2+Math.sin(t*4+i)*.3,.6],blink:blink(t,i*.3)},1.0));
 news.forEach((p,i)=>{if(i>=n)return;p.pose(-2.4+i*1.6,.9,{expr:flow>.5?'shock':'neutral',tag:'НОВИЧОК',col:['#3aa860','#e8a020','#2aa0b0','#a83a8a'][i],aL:[.6,.3],aR:[.6,.3],blink:blink(t,i*.2)})});
 flyC.forEach((c,i)=>{const ph=(t*.9+i/12)%1;const k=i%4;c.visible=flow>0;const x0=-2.4+k*1.6,mx=k<2?-1.3:1.3;const a=ph<.5?ph*2:(ph-.5)*2;c.position.set(ph<.5?lerp(x0,mx,a):lerp(mx,0,a),ph<.5?lerp(1.2,2.4,a)+Math.sin(a*PI)*.6:lerp(2.4,3.5,a)+Math.sin(a*PI)*.6,ph<.5?lerp(.9,-1,a):lerp(-1,-2.6,a));c.rotation.y=t*6})};
// ---------- 4. рост 20% в месяц: 12 столбиков 1 → 8,9 и знак «×9»
const gG=new THREE.Group();
gG.add(Object.assign(plane(140,140,lam('#ffe0d0'),0,0,0,-PI/2),{receiveShadow:true}));
const bars=[];for(let i=0;i<12;i++){const v=Math.pow(1.2,i+1);const b=box(.8,1,.8,i<11?GOLD:RED,-9+i*1.65,.5,0);b.userData.v=v;b.castShadow=true;gG.add(b);bars.push(b)}
const base1=K.stand(1.6,.6,'#fff8e8',[{t:'БЫЛО 1',s:90,y:.55}],-10.6,.4,1.0);gG.add(base1);
const x9=K.stand(3.6,2.0,RED,[{t:'×9',s:380,y:.55,c:'#ffffff'}],11.4,3.2,0,-PI/2);gG.add(x9);
const deb=[];for(let i=0;i<20;i++){const R=rng(800+i);const c=box(.2,.2,.2,R()<.5?RED:'#fff8e8',0,0,0);c.userData={v:[(R()-.5)*6,3+R()*5,(R()-.5)*6],r:R()*9};c.visible=false;gG.add(c);deb.push(c)}
gG.add(new THREE.HemisphereLight('#fff','#9a8a6a',3.0));sunRig(gG,[-8,18,10],[0,0,0],'#ffe0b0',2.4,18);addSet('grow',gG);
const grow=(t,{k=0,big=0,boom=-1,bg='#ffd8c8'}={})=>{gG.visible=true;scene.background=new THREE.Color(bg);bars.forEach((b,i)=>{const on=clamp(k*12-i);const hgt=Math.max(.01,b.userData.v*.62*on);b.scale.y=hgt;b.position.y=hgt/2;b.visible=on>0});
 x9.visible=big>0;x9.scale.setScalar(Math.max(.01,big));deb.forEach(c=>{const h=t-boom;c.visible=boom>0&&h>0&&h<1.6;if(!c.visible)return;const v=c.userData.v;c.position.set(11.4+v[2]*h*.3,Math.max(.1,3.2+v[1]*h-4.9*h*h),v[0]*h);c.rotation.set(h*c.userData.r,h*3,0)})};
// ---------- 5. правило на столе
const tR=K.makeTable('tR85','ПРАВИЛО',[['КТО ХВАЛИТ?','смотри на него, а не на похвалу'],['ПЛАТЯТ ЗА НОВИЧКОВ?','уходи']],'#b58a5e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','КАК НЕ ПОПАСТЬСЯ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','СЛОН И МОСЬКА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const vs=T('Вспомни'),kh=T('хвалит петуха,'),pe=T('петух'),ap=T('А поют'),ob=T('оба плохо.'),hz=T('Хвалят за то,'),
 ot=T('отзывы'),ip=T('их пишут те,'),pr=T('процент'),sn=T('с каждого новичка.'),
 pc=T('Проверь цифру:'),p20=T('20% в месяц —'),n9=T('в 9 раз'),zg=T('за год.'),ch=T('Честно так'),
 ps=T('смотри не'),ana=T('а на того,'),ep=T('Если ему платят'),uh=T('уходи.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:vs,out:'whipR',f(t,u){revs(t,0,'#3a2a4a');topv(u,-.25,.15,8.6,7.4,0,0,.6,60);fx.draw=K.hook(['100 ОТЗЫВОВ:','«+20% В МЕСЯЦ!»'],-1,vs-.05,['#ffffff','#ff9ac8'])}},
{id:'fable',t0:vs,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){woods(t,{pink:.3,hz:1});putCu('sing',CX,CY,CZ,t);putRo('sing',RX,RY,RZ,t);camPath(u,[-1.2,1.4,5.6],[-.2,1.9,4.4],[0,2.0,-2],[0,2.1,-2],[58,55],-.02);fx.draw=K.big('БАСНЯ КРЫЛОВА',vs,S('s02')-.05,'#ffd23f',130,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'cuckoo',t0:S('s03'),t1:pe,in:'whipL',out:'whipR',f(t,u){woods(t,{pink:.5,hz:1});putCu('sing',CX,CY,CZ,t);putRo('proud',RX,RY,RZ,t);const a=lerp(.5,.2,u);cam.position.set(CX+Math.sin(a)*2.6,CY+lerp(.4,.9,ease(u)),CZ+Math.cos(a)*2.6);look(CX,CY+.7,CZ,54);fx.tags=[{txt:'КАКОЙ ГОЛОС!',t:kh,xy:[.5,.12]}]}},
{id:'rooster',t0:pe,t1:ap,in:'whipR',out:'whipUp',f(t,u){woods(t,{pink:.6,hz:1});putRo('sing',RX,RY,RZ,t);putCu('proud',CX,CY,CZ,t);const a=lerp(-.5,-.15,u);cam.position.set(RX+Math.sin(a)*2.6,RY+lerp(.5,1.0,ease(u)),RZ+Math.cos(a)*2.6);look(RX,RY+.8,RZ,54);fx.tags=[{txt:'А ТЫ ЛУЧШЕ!',t:pe+.1,xy:[.5,.12]}]}},
{id:'bad',t0:ap,t1:hz,in:'whipUp',out:'whipL',f(t,u){woods(t,{pink:.6,red:ss(ob-.1,ob+.3,t)*.5,hz:1});putCu(t<ob?'sing':'shock',CX,CY,CZ,t);putRo(t<ob?'sing':'shock',RX,RY,RZ,t);linPath(u,[-5,6,8],[-1,4.0,5.6],[-.4,1.5,-2],[-.3,1.8,-2],[60,56],.03);shake(t,ob,.08,.4);fx.draw=K.big('ОБА ПОЮТ ПЛОХО',ob,hz-.05,'#ffffff',140,.13)}},
{id:'mutual',t0:hz,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){woods(t,{pink:.7,hz:1,stars:ss(hz,hz+.3,t)});putCu('sly',CX,CY,CZ,t);putRo('sly',RX,RY,RZ,t);linPath(u,[-.3,4.6,4.6],[-.2,3.8,2.2],[-.2,3.6,-1.6],[-.2,3.9,-1.6],[56,52],.02);fx.draw=K.hook(['ХВАЛЯТ ЗА ТО,','ЧТО ХВАЛЯТ В ОТВЕТ'],hz+.05,S('s04')-.05,['#ffffff','#ff9ac8'])}},
{id:'reviews',t0:S('s04'),t1:ip,in:'zoom',out:'whipR',f(t,u){revs(t,0,'#3a2a4a');topv(u,.2,-.15,7.6,6.4,0,0,lerp(.6,-.4,u),58);fx.draw=K.big('«ВЫГОДНЫЕ» ВЛОЖЕНИЯ',ot,ip-.05,'#ff9ac8',110,.13)}},
{id:'pyramid',t0:ip,t1:sn,in:'whipR',out:'whipL',f(t,u){pyr(t,{flow:ss(pr-.2,pr,t)});camPath(u,[-3,2.2,10.5],[-1.2,2.4,9.4],[0,1.1,-1],[0,1.3,-1.2],[44,42],.02);fx.tags=[{txt:'ИМ ПЛАТЯТ',t:pr,xy:[.5,.12]}]}},
{id:'newbie',t0:sn,t1:S('s05'),in:'whipL',out:'whipUp',f(t,u){pyr(t,{flow:1,bg:'#ffb0a0'});const a=lerp(.6,.2,u);cam.position.set(Math.sin(a)*11,lerp(3.0,2.5,ease(u)),-1+Math.cos(a)*11);look(0,1.1,-1.2,44);fx.draw=K.big('ЗА КАЖДОГО НОВИЧКА',sn,S('s05')-.05,'#ffffff',110,.13)}},
{id:'check',t0:S('s05'),t1:n9,in:'whipUp',out:'whipR',f(t,u){grow(t,{k:.12+ss(p20,n9,t)*.4});linPath(u,[-13,2.2,6],[-6,2.8,7],[-9,1,0],[-3,1.5,0],[56,56],.03);fx.draw=K.big(t<p20?'ПРОВЕРЬ ЦИФРУ':'+20% КАЖДЫЙ МЕСЯЦ',S('s05')+.05,n9-.05,'#ffffff',120,.13)}},
{id:'nine',t0:n9,t1:ch,in:'whipR',out:'whipL',f(t,u){const big=ss(n9-.1,n9+.15,t);grow(t,{k:.5+ss(n9,zg+.3,t)*.5,big,boom:n9+.05,bg:'#ffb8a8'});linPath(u,[-2,5,13],[4.2,3.6,6.4],[2,2,0],[11.4,3.1,0],[56,56],.03);shake(t,n9+.05,.22,.7);const h=t-n9-.05;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[10.6,.02,0],a:clamp(h*3),seed:85}}fx.draw=K.big('В 9 РАЗ ЗА ГОД',n9,ch-.05,'#ffffff',150,.12)}},
{id:'nobody',t0:ch,t1:S('s06'),in:'whipL',out:'whipR',f(t,u){grow(t,{k:1,big:1,bg:'#ff9a8a'});camPath(u,[-12,1.5,7],[-5,2.4,8],[4,2.6,0],[5,2.8,0],[60,58],.03);fx.draw=K.hook(['ЧЕСТНО ТАК НЕ','ЗАРАБАТЫВАЕТ НИКТО'],ch,S('s06')-.05,['#ffffff','#ffd23f'])}},
{id:'rule1',t0:S('s06'),t1:ana,in:'whipR',out:'zoom',f(t,u){woods(t,{pink:.2,hz:1});putCu('sing',CX,CY,CZ,t);putRo('sing',RX,RY,RZ,t);camPath(u,[0,1.8,6],[0,2.0,4.6],[-.3,1.9,-2],[-.3,2.0,-2],[58,56],0);fx.draw=K.big('НЕ НА ПОХВАЛУ',ps,ana-.05,'#ffffff',140,.13)}},
{id:'rule2',t0:ana,t1:ep,in:'zoom',out:'whipL',f(t,u){revs(t,Math.floor(ss(ana,ep-.2,t)*4.01),'#2a3a5a');topv(u,-.15,.2,7.8,6.6,0,0,-.2,58);fx.draw=K.big('А НА ТОГО, КТО ХВАЛИТ',ana,ep-.05,'#ffffff',100,.13)}},
{id:'rule3',t0:ep,t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table([1,t>uh-.1?1:0],'#8ad0ff','#cfe8ff');topv(u,-.3,.25,10.6,9.0,.6,0,-.2,60);shake(t,uh,.05,.3);fx.draw=K.hook(['ПЛАТЯТ ЗА НОВИЧКОВ?','УХОДИ'],ep,S('s07')-.05,['#ffffff','#ff5a3a'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){woods(t,{pink:0});putCu('proud',CX,CY,CZ,t);putRo('proud',RX,RY,RZ,t);camPath(u,[-.6,2.4,6.4],[-.4,2.2,5.2],[-.3,1.8,-2],[-.3,1.85,-2],[58,55],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});top.hide();mids.forEach(p=>p.hide());news.forEach(p=>p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
