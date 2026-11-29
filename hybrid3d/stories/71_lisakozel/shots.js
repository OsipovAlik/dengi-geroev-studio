import {kit} from '/lib_ru.js';
// 71 Лиса и козёл (Эзоп): до входа узнай цену выхода; годовой абонемент 10 в месяц = 120, бросили через 2 месяца — досрочно не расторгнуть, ещё 100 за то, чем не пользуетесь; правило: до подписи найдите пункт о расторжении
// Цветовая идея: тёплый песочный двор → тёмно-синий колодец → красная ловушка абонемента → спокойный зелёный правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);if(m.userData.full){m.quaternion.copy(cam.quaternion)}else m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,hx,hy,mood,sp=.08)=>{c.lineWidth=9;c.strokeStyle=INK;c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*(hy-.01),w*(mood==='shock'?.055:.045),0,7);c.fill();c.stroke()}
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp+(mood==='sly'?.015:0)),h*(hy-.005),w*.022,0,7);c.fill()}
 if(mood==='sly'){for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*(sp+.05)),h*(hy-.055));c.lineTo(w*(hx+s*(sp-.04)),h*(hy-.04));c.stroke()}}};
// ---------- Лиса (своя рисовка): рыжая, белая грудка, острые уши, пушистый хвост
const fox=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.27;
 c.fillStyle='#e8762a';c.beginPath();c.moveTo(w*.6,h*.82);c.quadraticCurveTo(w*1.0,h*.75,w*.92,h*.45);c.quadraticCurveTo(w*.8,h*.7,w*.58,h*.7);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.arc(w*.9,h*.47,w*.05,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.08),h*.78);c.lineTo(w*(.5+s*.1),h*.97);c.stroke();c.strokeStyle='#3a2a2a';c.lineWidth=11;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#e8762a';c.beginPath();c.ellipse(w*.5,h*.64,w*.2,h*.17,0,0,7);c.fill();c.stroke();c.fillStyle='#fff6e8';c.beginPath();c.ellipse(w*.5,h*.66,w*.1,h*.12,0,0,7);c.fill();
 const up=mood==='talk'||mood==='happy';for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.moveTo(w*(.5+s*.16),h*.55);c.lineTo(w*(.5+s*.27),h*(up&&s<0?.36:.7));c.stroke();c.strokeStyle='#e8762a';c.lineWidth=10;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#e8762a';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.08),h*(hy-.12));c.lineTo(w*(hx+s*.2),h*(hy-.24));c.lineTo(w*(hx+s*.21),h*(hy-.06));c.closePath();c.fill();c.stroke()}
 c.beginPath();c.arc(w*hx,h*hy,w*.22,0,7);c.fill();c.stroke();
 c.fillStyle='#fff6e8';c.beginPath();c.ellipse(w*hx,h*(hy+.07),w*.13,h*.07,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*hx,h*(hy+.04),w*.03,0,7);c.fill();
 eyes(c,w,h,hx,hy-.02,mood);c.lineWidth=9;if(mood==='talk'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.05,h*.025,0,0,7);c.fill();c.stroke()}else{c.beginPath();c.arc(w*hx,h*(hy+.07),w*.06,PI*.2,PI*.8);c.stroke()}};
// ---------- Козёл (своя рисовка): светло-серый, загнутые рога, бородка
const goat=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.3;
 for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=24;c.beginPath();c.moveTo(w*(.5+s*.09),h*.78);c.lineTo(w*(.5+s*.1),h*.95);c.stroke();c.strokeStyle='#d8d4cc';c.lineWidth=12;c.stroke();c.fillStyle=INK;c.fillRect(w*(.5+s*.1)-w*.04,h*.94,w*.08,h*.04)}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#e8e4dc';c.beginPath();c.ellipse(w*.5,h*.65,w*.22,h*.16,0,0,7);c.fill();c.stroke();
 const up=mood==='shock';for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.18),h*.56);c.lineTo(w*(.5+s*.29),h*(up?.38:.72));c.stroke();c.strokeStyle='#e8e4dc';c.lineWidth=11;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#8a6a4a';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.08),h*(hy-.13));c.quadraticCurveTo(w*(hx+s*.32),h*(hy-.32),w*(hx+s*.3),h*(hy-.08));c.quadraticCurveTo(w*(hx+s*.24),h*(hy-.2),w*(hx+s*.14),h*(hy-.11));c.closePath();c.fill();c.stroke()}
 c.fillStyle='#e8e4dc';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(hx+s*.24),h*(hy-.01),w*.09,h*.03,s*.4,0,7);c.fill();c.stroke()}
 c.beginPath();c.arc(w*hx,h*hy,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle='#c8c0b4';c.beginPath();c.moveTo(w*(hx-.06),h*(hy+.14));c.lineTo(w*hx,h*(hy+.26));c.lineTo(w*(hx+.06),h*(hy+.14));c.closePath();c.fill();c.stroke();
 eyes(c,w,h,hx,hy-.02,mood,.075);c.lineWidth=9;if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.09),w*.04,h*.03,0,0,7);c.fill();c.stroke()}else{c.beginPath();c.arc(w*hx,h*(hy+.06),w*.06,PI*.2,PI*.8);c.stroke()}};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const CH={fx:mk(fox,['sly','talk','happy'],1.4,1.9),gt:mk(goat,['happy','shock','sly'],1.5,1.9)};
const BB=[...Object.values(CH.fx),...Object.values(CH.gt)];
const put=(who,md,x,z,t,y=0,bob=1,full=false)=>{const m=CH[who][md];m.visible=true;m.userData.full=full;m.position.set(x,y+Math.abs(Math.sin(t*3.4+(who==='gt'?1.3:0)))*.03*bob,z)};
// ---------- 1. кабинет (хук): договор, дверь «ВЫХОД» с замком
const rO=K.room('rO','#7a9a8a');
rO.g.add(box(2.0,.08,1.0,'#b58a5e',.9,.9,-2.6));rO.g.add(box(.08,.9,.08,'#6a4a2a',.05,.45,-2.2),box(.08,.9,.08,'#6a4a2a',1.75,.45,-2.2));
const doc=plane(.7,.9,lam('#fff',{map:label(280,360,'#f6f2e6',[{t:'ДОГОВОР',s:44,y:.15,c:'#15131a'},{t:'ПОДПИСЬ',s:30,y:.85,c:'#888'}],{border:'#9a9a9a',bw:6})}),.9,.95,-2.6,-PI/2);rO.g.add(doc);
const exitS=K.stand(1.4,.5,'#ff5a3a',[{t:'ВЫХОД',s:64,y:.56,c:'#ffffff'}],-1.7,2.6,-3.95);rO.g.add(exitS);rO.g.add(box(1.2,2.2,.1,'#5a4a3a',-1.7,1.1,-3.93));const lock=box(.3,.36,.12,'#ffd23f',-1.3,1.1,-3.85);rO.g.add(lock);
const office=(t,u=0)=>{resetRoom(rO);rO.col(u,'#c8402a')};
// ---------- 2. двор с колодцем: земля с отверстием, шахта, вода
const gW=new THREE.Group();
const sandT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#d8b878';c.fillRect(0,0,w,h);const R=rng(71);for(let i=0;i<260;i++){c.fillStyle=`rgba(${140+R()*40},${110+R()*30},60,.35)`;c.beginPath();c.arc(R()*w,R()*h,2+R()*6,0,7);c.fill()}},{wrap:true});sandT.repeat.set(.2,.2);
const sh=new THREE.Shape();sh.moveTo(-100,-100);sh.lineTo(100,-100);sh.lineTo(100,100);sh.lineTo(-100,100);sh.closePath();const hole=new THREE.Path();hole.absarc(0,0,1.2,0,PI*2,true);sh.holes.push(hole);
const ground=new THREE.Mesh(new THREE.ShapeGeometry(sh,48),lam('#fff',{map:sandT,side:THREE.DoubleSide}));ground.rotation.x=-PI/2;ground.receiveShadow=true;gW.add(ground);
const stoneT=canvasTex(512,256,(c,w,h)=>{c.fillStyle='#8a8a92';c.fillRect(0,0,w,h);c.strokeStyle='#4a4a52';c.lineWidth=5;for(let r=0;r<4;r++){c.beginPath();c.moveTo(0,r*h/4);c.lineTo(w,r*h/4);c.stroke();for(let i=0;i<8;i++){const x=(i+(r%2)*.5)*w/8;c.beginPath();c.moveTo(x,r*h/4);c.lineTo(x,(r+1)*h/4);c.stroke()}}},{wrap:true});stoneT.repeat.set(3,1);
const shaft=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,4,40,1,true),lam('#8090a8',{map:stoneT,side:THREE.DoubleSide}));shaft.position.y=-2;shaft.receiveShadow=true;gW.add(shaft);
const water=new THREE.Mesh(new THREE.CircleGeometry(1.2,40),new THREE.MeshPhongMaterial({color:'#2a6ac8',emissive:'#0a2a5a',shininess:80}));water.rotation.x=-PI/2;water.position.y=-3.9;gW.add(water);
const rimO=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,.8,40,1,true),lam('#a8a8b0',{map:stoneT,side:THREE.DoubleSide}));rimO.position.y=.4;rimO.castShadow=true;gW.add(rimO);
const rimI=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.8,40,1,true),lam('#8a8a92',{map:stoneT,side:THREE.DoubleSide}));rimI.position.y=.4;gW.add(rimI);
const rimT=new THREE.Mesh(new THREE.RingGeometry(1.2,1.5,40),lam('#c8c8d0',{side:THREE.DoubleSide}));rimT.rotation.x=-PI/2;rimT.position.y=.8;gW.add(rimT);
const roof=new THREE.Group();roof.add(box(.15,2.4,.15,'#6a4a2a',-1.45,1.2,0),box(.15,2.4,.15,'#6a4a2a',1.45,1.2,0));const rc=new THREE.Mesh(new THREE.ConeGeometry(2.1,1.1,4),lam('#a83a2a'));rc.rotation.y=PI/4;rc.position.y=2.9;rc.castShadow=true;roof.add(rc);const axle=cyl(.12,3,'#8a5a2a',0,1.9,0);axle.rotation.z=PI/2;roof.add(axle);
const bucket=new THREE.Mesh(new THREE.CylinderGeometry(.22,.17,.35,16),lam('#8a5a2a'));bucket.position.set(.4,1.2,0);roof.add(bucket);roof.traverse(o=>{if(o.isMesh)o.castShadow=true});gW.add(roof);
const water2=box(.03,.7,.03,'#4a3a2a',.4,1.55,0);roof.add(water2);
const fence=[];for(let i=0;i<22;i++){gW.add(box(.16,1.2,.12,'#c89a5a',-10+i*.95,.6,-7))}gW.add(box(21,.1,.1,'#a87a3a',0,.85,-6.92));
const hut=new THREE.Group();hut.position.set(5.5,0,-10);hut.add(box(4,2.6,3,'#e8d8b8',0,1.3,0));const hr=new THREE.Mesh(new THREE.ConeGeometry(3.2,1.6,4),lam('#c8642a'));hr.rotation.y=PI/4;hr.position.y=3.4;hut.add(hr);hut.add(box(1,1.8,.08,'#6a4a2a',0,.9,1.52));hut.traverse(o=>{if(o.isMesh)o.castShadow=true});gW.add(hut);
for(let i=0;i<12;i++){const R=rng(800+i);const s=i%2?1:-1;const tr=new THREE.Group();tr.add(cyl(.18,1.6,'#7a4a2a',0,.8,0));const cr=new THREE.Mesh(new THREE.SphereGeometry(1.1+R()*.5,10,8),lam(i%3?'#6a9a3a':'#5a8a32',{flatShading:true}));cr.position.y=2.2;tr.add(cr);tr.position.set(s*(7+R()*10),0,-9-R()*14);tr.traverse(o=>{if(o.isMesh)o.castShadow=true});gW.add(tr)}
gW.add(new THREE.HemisphereLight('#fff6e8','#7a6a4a',3.2));const wellLight=new THREE.PointLight('#cfe0ff',6,7,1.2);wellLight.position.set(0,-2.6,0);gW.add(wellLight);sunRig(gW,[-9,18,10],[0,0,-1],'#fff1d0',2.6,16);addSet('well',gW);
const well=(t,{bg='#a8d8ff',roof:rf=1,grey=0}={})=>{gW.visible=true;scene.background=new THREE.Color(bg).lerp(new THREE.Color('#6a7088'),grey);roof.visible=rf>0;axle.rotation.x=t*.5};
const BOT=-3.9;
// ---------- 3. две двери: ВХОД открыт, ВЫХОД под замком
const gD=new THREE.Group();gD.add(Object.assign(plane(200,200,lam('#3a3a52'),0,0,0,-PI/2),{receiveShadow:true}));
gD.add(box(14,4.2,.3,'#e8d8c8',0,2.1,-3));
const mkDoor=(x,col)=>{const p=new THREE.Group();p.position.set(x-.7,0,-2.82);const d=box(1.4,2.6,.1,col,.7,1.3,0);p.add(d);p.add(cyl(.06,.1,'#ffd23f',1.2,1.3,.08).rotateX(PI/2));gD.add(p);gD.add(box(1.6,2.7,.05,'#15131a',x,1.35,-2.86));return p};
const dIn=mkDoor(-2.6,'#5ac87a'),dOut=mkDoor(2.6,'#c8402a');
gD.add(K.stand(2.2,.7,'#7dff9a',[{t:'ВХОД: 0',s:72,y:.56,c:'#15131a'}],-2.6,3.3,-2.8));gD.add(K.stand(2.2,.7,'#ff5a3a',[{t:'ВЫХОД: ?',s:72,y:.56,c:'#ffffff'}],2.6,3.3,-2.8));
const pad=new THREE.Group();pad.add(box(.5,.45,.2,'#ffd23f',0,0,0));const sh2=new THREE.Mesh(new THREE.TorusGeometry(.17,.05,8,16,PI),lam('#9a9aa8'));sh2.position.y=.22;pad.add(sh2);pad.position.set(3.1,1.3,-2.6);pad.traverse(o=>{if(o.isMesh)o.castShadow=true});gD.add(pad);
gD.add(new THREE.HemisphereLight('#fff','#5a5a7a',3.2));sunRig(gD,[-4,10,8],[0,1,-3],'#fff1d9',2.6,10);addSet('doors',gD);
const doors=(t,{open=0}={})=>{gD.visible=true;scene.background=new THREE.Color('#2a2a42');dIn.rotation.y=-open*1.4;pad.rotation.z=Math.sin(t*9)*.08};
// ---------- 4. договор абонемента (сверху)
const tA=K.makeTable('tA','АБОНЕМЕНТ НА ГОД',[['10 В МЕСЯЦ','12 месяцев = 120'],['ДОСРОЧНО — НЕЛЬЗЯ','оплата всего срока']],'#8a9aa8');
const pen=new THREE.Group();pen.add(cyl(.08,1.8,'#15131a',0,0,0));pen.rotation.z=PI/2;pen.rotation.y=.6;pen.position.set(3.0,.12,1.6);tA.g.add(pen);
const contract=(t,hl=[0,0],red=0)=>{tA.g.visible=true;scene.background=new THREE.Color('#d8e8f0');tA.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(i===1&&red?'#ff6a5a':'#ffd23f')})};
// ---------- 5. 12 месяцев: 2 использованы (зелёные), 10 оплачены впустую (красные)
const gM=new THREE.Group();gM.add(Object.assign(plane(200,200,lam('#24304a'),0,0,0,-PI/2),{receiveShadow:true}));
const MO=[];for(let i=0;i<12;i++){const tx=new THREE.MeshLambertMaterial({map:label(200,200,'#ffffff',[{t:String(i+1),s:110,y:.55,c:'#15131a'}],{border:INK,bw:10})});const sd=lam('#ffffff');const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.8,.8),[sd,sd,tx,sd,tx,sd]);b.castShadow=true;b.position.set(-2.5+(i%6)*1.0,.4,-1-Math.floor(i/6)*1.1);gM.add(b);MO.push(b)}
gM.add(new THREE.HemisphereLight('#e6f0ff','#2a2a4a',3.2));sunRig(gM,[-6,18,8],[0,0,-1],'#fff1d9',2.4,12);addSet('months',gM);
const months=(t,{n=0,red=0}={})=>{gM.visible=true;scene.background=new THREE.Color('#2a3a6a');MO.forEach((b,i)=>{const used=i<2;const k=used?clamp(n*2-i):clamp(red*10-(i-2));b.position.y=.4+k*.2;b.material.forEach(m=>m.color.set(k>0?(used?'#7dff9a':'#ff6a5a'):'#ffffff'))})};
// ---------- 6. спортзал: тренажёры, ценник «ЕЩЁ 100»
const rG=K.room('rG','#5a8ac8');
const tread=new THREE.Group();tread.position.set(1.2,0,-2.4);tread.add(box(1.0,.25,2.0,'#2a2a3a',0,.13,0));tread.add(box(.08,1.2,.08,'#5a5a6a',-.45,.7,-.9),box(.08,1.2,.08,'#5a5a6a',.45,.7,-.9));tread.add(box(1.0,.12,.3,'#3a3a4a',0,1.3,-.9));rG.g.add(tread);
const bell=new THREE.Group();bell.position.set(-1.3,0,-2.7);bell.add(box(1.6,.06,.06,'#9a9aa8',0,1.0,0));for(const s of[-1,1])bell.add(cyl(.28,.12,'#15131a',s*.7,1.0,0).rotateZ(PI/2));bell.add(box(.08,1.0,.08,'#5a5a6a',-.6,.5,0),box(.08,1.0,.08,'#5a5a6a',.6,.5,0));rG.g.add(bell);
const dust=[];for(let i=0;i<14;i++){const R=rng(60+i);const m=box(.5,.02,.5,'#c8c0b0',(R()-.5)*4,.02,-1.5+(R()-.5)*2.5);m.visible=false;rG.g.add(m);dust.push(m)}
const gTag=K.stand(1.6,.85,'#ff5a3a',[{t:'ЕЩЁ',s:50,y:.3,c:'#ffffff'},{t:'100',s:96,y:.72,c:'#ffffff'}],0,2.4,-3.9);rG.g.add(gTag);
const gym=(t,{u=0,red=0,dusty=0}={})=>{resetRoom(rG);rG.col(u,'#c8302a');gTag.visible=!!red;dust.forEach(d=>d.visible=dusty>0)};
// ---------- 7. правило
const tR=K.makeTable('tR','ПРАВИЛО',[['НАЙДИ «РАСТОРЖЕНИЕ»','до подписи'],['СКОЛЬКО СТОИТ ВЫЙТИ?','спроси и запиши']],'#b58a5e');
const mag=new THREE.Group();mag.add(new THREE.Mesh(new THREE.TorusGeometry(.6,.1,10,28),lam('#15131a')));mag.add(cyl(.09,1.1,'#6a4a2a',0,-1.1,0));mag.rotation.x=-PI/2;mag.position.set(1.2,.2,.5);mag.traverse(o=>{if(o.isMesh)o.castShadow=true});tR.g.add(mag);
const rule=(t,hl)=>{tR.g.visible=true;scene.background=new THREE.Color('#9ae0b8');tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set('#7dffb8')})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ВОПРОС ДО ПОДПИСИ',0,9,-26,16,9,'#7dffb8');K.billboard(city.g,'ДАЛЬШЕ','ЧЕРЕПАХА И ЗАЯЦ',0,9,24,16,9,'#ffd23f');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const kz=T('Козёл'),lu=T('Лиса упала'),vk=T('в колодец'),ik=T('и крикнула козлу:'),pg=T('прыгай!'),kp=T('Козёл прыгнул.'),lv=T('Лиса выбралась'),pr=T('по его рогам,'),ao=T('а он остался'),vn=T('внизу.'),vl=T('Войти легко.'),db=T('Дорого бывает'),vy=T('выйти.'),m10=T('10 в месяц,'),v120=T('всего 120.'),br=T('Бросили'),dos=T('досрочно'),e100=T('ещё 100'),pz=T('платите за то,'),np=T('найдите пункт'),sk=T('Сколько стоит'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const shots=[
{id:'hook',t0:0,t1:kz,out:'whipR',f(t,u){office(t,.15);put('gt','shock',.4,-1.7,t);camPath(u,[.6,1.2,3.4],[.2,1.15,2.6],[-.5,1.2,-2.4],[-.5,1.2,-2.4],[62,58],-.03);fx.draw=K.hook(['ДОГОВОР:','ВЫЙТИ — ШТРАФ?'],-1,kz-.05)}},
{id:'name',t0:kz,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){well(t);put('gt','happy',-1.9,.4,t);const a=lerp(-.8,-.2,u);cam.position.set(Math.sin(a)*9,lerp(7,3.2,ease(u)),Math.cos(a)*9);cam.lookAt(-.6,1.2,0);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('БАСНЯ ЭЗОПА',kz+.05,S('s02')-.05,'#ffd23f',150,.13)}},
{id:'promise',t0:S('s02'),t1:lu,in:'whipUp',out:'zoom',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'fall',t0:lu,t1:ik,in:'zoom',out:'whipUp',f(t,u){well(t,{roof:0});const k=ss(lu,vk+.3,t);put('fx','sly',0,.85,t,lerp(.9,BOT,k*k),0,true);topv(u,-.5,.4,8,6.2,0,-.5,0,60);fx.draw=K.big('В КОЛОДЕЦ',vk,ik-.05,'#ffffff',170,.13)}},
{id:'call',t0:ik,t1:kp,in:'whipUp',out:'whipL',f(t,u){well(t);put('fx','talk',.1,.85,t,BOT,1,true);camPath(u,[0,1.0,1.05],[0,.7,.95],[0,-3.0,-.4],[0,-2.9,-.35],[64,58],0);fx.draw=K.big(t<pg?'ВОДА ЧУДЕСНАЯ':'ПРЫГАЙ!',ik+.2,kp-.05,t<pg?'#7ad8ff':'#ffd23f',t<pg?140:200,.13)}},
{id:'jump',t0:kp,t1:lv,in:'whipL',out:'whipUp',f(t,u){well(t);const k=ss(kp,kp+.8,t);put('fx','sly',-.5,-.3,t,BOT,1,true);put('gt','shock',.35,lerp(-1.75,.1,k),t,lerp(.6,BOT,k*k),0,true);camPath(u,[-.2,-3.3,.8],[0,-3.4,.7],[0,.6,-.8],[0,-1.4,-.4],[72,66],0);shake(t,kp+.8,.15,.4)}},
{id:'climb',t0:lv,t1:ao,in:'whipUp',out:'whipR',f(t,u){well(t);const k=ss(lv,pr+.6,t);put('gt','shock',.35,.1,t,BOT,0,true);put('fx','happy',lerp(.35,0,k),lerp(.1,-1.75,k),t,lerp(BOT+1.2,.05,k),0,true);camPath(u,[0,-3.2,.85],[0,-2.9,.8],[0,-1.5,-.3],[0,1.0,-1.2],[72,66],0);fx.draw=K.big('ПО РОГАМ',pr,ao-.05,'#ffd23f',170,.13)}},
{id:'down',t0:ao,t1:S('s05'),in:'whipR',out:'zoom',f(t,u){well(t,{roof:0,grey:ss(ao,vn,t)*.5});put('gt','shock',0,.85,t,BOT,0,true);put('fx','sly',1.9,-.9,t);topv(u,.5,-.6,8.5,6.5,0,-.5,0,58);fx.draw=K.big('А ОН ВНИЗУ',vn-.1,S('s05')-.05,'#ffffff',160,.13)}},
{id:'enter',t0:S('s05'),t1:db,in:'zoom',out:'whipR',f(t,u){doors(t,{open:ss(vl-.1,vl+.5,t)});camPath(u,[-4.4,1.4,3.6],[-3.2,1.6,2.4],[-2.6,1.6,-3],[-2.6,1.7,-3],[58,54],.02);fx.draw=K.big('ВОЙТИ ЛЕГКО',vl,db-.05,'#7dff9a',150,.13)}},
{id:'exit',t0:db,t1:S('s06'),in:'whipR',out:'whipUp',f(t,u){doors(t,{open:1});linPath(u,[-.6,1.8,3.2],[2.2,1.6,2.4],[1.0,1.8,-3],[2.6,1.8,-3],[56,52],.02);fx.draw=K.big('ДОРОГО ВЫЙТИ',vy-.1,S('s06')-.05,'#ff5a3a',150,.13)}},
{id:'contract',t0:S('s06'),t1:br,in:'whipUp',out:'whipL',f(t,u){contract(t,[t>m10-.1,0]);topv(u,-.4,.3,11.5,9.8,.6,0,0,60);fx.draw=K.big(t<v120?'10 × 12':'= 120',m10,br-.05,'#ffffff',190,.13)}},
{id:'months',t0:br,t1:dos,in:'whipL',out:'whipUp',f(t,u){months(t,{n:ss(br,br+.6,t),red:0});const a=lerp(-.5,.3,u);cam.position.set(Math.sin(a)*1.5,lerp(8.6,9.6,ease(u)),lerp(5.2,5.8,u));cam.lookAt(0,0,-1.6);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('2 МЕСЯЦА',br+.3,dos-.05,'#7dff9a',170,.13)}},
{id:'nope',t0:dos,t1:e100,in:'whipUp',out:'whipR',f(t,u){contract(t,[0,1],1);topv(u,.3,-.3,10.5,9.4,.2,0,.9,58);fx.draw=K.big('РАСТОРГНУТЬ НЕЛЬЗЯ',dos+.1,e100-.05,'#ff5a3a',110,.13)}},
{id:'boom',t0:e100,t1:pz,in:'whipR',out:'whipL',f(t,u){const h=t-(e100+.1);gym(t,{u:ss(e100,e100+.4,t),red:t>e100+.05});put('gt','shock',-1.0,-1.4,t,0,0);camPath(u,[1.0,1.3,3.4],[.4,1.4,2.6],[0,1.6,-2.4],[0,1.7,-2.6],[60,56],-.02);shake(t,e100+.1,.35,.8);if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[.2,2.4,-3.8],a:clamp(h*3),seed:71}}fx.draw=K.big('−100',e100+.05,pz-.05,'#ff5a3a',260,.13)}},
{id:'waste',t0:pz,t1:S('s07'),in:'whipL',out:'whipUp',f(t,u){months(t,{n:1,red:ss(pz-.1,pz+.9,t)});const a=lerp(.4,-.3,u);cam.position.set(Math.sin(a)*1.6,lerp(9.6,8.8,ease(u)),lerp(5.6,5.2,u));cam.lookAt(.3,0,-1.6);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('10 МЕС. ВПУСТУЮ',pz+.1,S('s07')-.05,'#ff6a5a',120,.13)}},
{id:'rule',t0:S('s07'),t1:sk,in:'whipUp',out:'zoom',f(t,u){rule(t,[t>np-.1,0]);mag.position.set(lerp(-1.6,0,ss(np-.2,np+.6,t)),.25,-.8);topv(u,-.4,.25,10.6,9.0,.6,0,0,60);fx.draw=K.big('РАСТОРЖЕНИЕ',np,sk-.05,'#ffffff',112,.13)}},
{id:'ask',t0:sk,t1:S('s08'),in:'zoom',out:'whipUp',f(t,u){well(t);put('gt','sly',-1.9,.5,t);camPath(u,[-3.2,1.0,4.6],[-2.4,1.15,3.6],[-1.2,1.2,0],[-1.2,1.25,0],[58,54],-.02);fx.draw=K.hook(['СКОЛЬКО СТОИТ','ВЫЙТИ?'],sk+.05,S('s08')-.05)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){well(t);put('gt','happy',-.75,1.9,t,0,2);put('fx','sly',.85,1.8,t);camPath(u,[1.0,1.0,7.4],[.2,1.1,6.4],[0,1.2,1.2],[0,1.25,1.2],[56,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>m.visible=false);f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
