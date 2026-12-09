import {kit} from '/lib_ru.js';
// 90 Скупой и его клад (Эзоп): скупой закопал золото в саду и каждый день ходил смотреть; работник заметил и выкопал клад;
// сосед: «положи в яму камень — пользы будет столько же».
// Деньги: дома деньги не растут, а цены растут. Расчёт: 1/1,08^5 = 0,68 → на те же деньги купишь примерно на треть меньше.
// Правило: держи накопления в надёжном банке, где вклады застрахованы, на счёте с процентом.
// Цветовая идея: тёплое золото в ночном сером саду → серый камень → спокойный зелёно-бирюзовый банк.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',TEAL='#2ab0a0';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// скупой (своя рисовка): лысая круглая голова, белая борода клином, тёмно-лиловый халат, слиток в руках
const miser=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const hx=.5,hy=.27;
 c.fillStyle='#5a2a6a';c.beginPath();c.moveTo(w*.3,h*.97);c.lineTo(w*.36,h*.46);c.quadraticCurveTo(w*.5,h*.4,w*.64,h*.46);c.lineTo(w*.7,h*.97);c.closePath();c.fill();c.stroke();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.975,w*.07,h*.018,0,0,7);c.fill()}
 const arm=mood==='hold'?[[.38,.52,.42,.64],[.62,.52,.58,.64]]:mood==='shock'?[[.37,.5,.18,.34],[.63,.5,.82,.34]]:mood==='sad'?[[.37,.52,.36,.76],[.63,.52,.64,.76]]:[[.37,.52,.3,.72],[.63,.52,.7,.72]];
 arm.forEach(a=>{c.beginPath();c.moveTo(w*a[0],h*a[1]);c.lineTo(w*a[2],h*a[3]);c.stroke();c.fillStyle='#f2c8a0';c.beginPath();c.arc(w*a[2],h*a[3],w*.035,0,7);c.fill();c.lineWidth=5;c.stroke();c.lineWidth=9});
 if(mood==='hold'){c.fillStyle=GOLD;c.beginPath();c.moveTo(w*.38,h*.66);c.lineTo(w*.62,h*.66);c.lineTo(w*.58,h*.6);c.lineTo(w*.42,h*.6);c.closePath();c.fill();c.stroke();c.fillStyle='#fff6c0';c.fillRect(w*.45,h*.615,w*.06,h*.012)}
 if(mood==='stone'){c.fillStyle='#8a8a90';c.beginPath();c.ellipse(w*.7,h*.74,w*.07,h*.04,0,0,7);c.fill();c.stroke()}
 c.fillStyle='#f2c8a0';c.beginPath();c.arc(w*hx,h*hy,w*.23,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*(hx-.17),h*(hy+.05));c.quadraticCurveTo(w*(hx-.12),h*(hy+.28),w*hx,h*(hy+.32));c.quadraticCurveTo(w*(hx+.12),h*(hy+.28),w*(hx+.17),h*(hy+.05));c.quadraticCurveTo(w*hx,h*(hy+.12),w*(hx-.17),h*(hy+.05));c.fill();c.stroke();
 c.fillStyle='#ddd';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(hx+s*.22),h*(hy-.01),w*.04,h*.04,0,0,7);c.fill();c.lineWidth=5;c.stroke();c.lineWidth=9}
 for(const s of[-1,1]){const ex=w*(hx+s*.085),ey=h*(hy-.03);c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.045,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='hold'?0:0),ey+(mood==='hold'||mood==='sad'?6:2),w*(mood==='shock'?.013:.022),0,7);c.fill();c.lineWidth=9}
 c.lineWidth=7;for(const s of[-1,1]){c.beginPath();if(mood==='sad'){c.moveTo(w*(hx+s*.04),h*(hy-.1));c.lineTo(w*(hx+s*.13),h*(hy-.08))}else if(mood==='shock'){c.moveTo(w*(hx+s*.04),h*(hy-.12));c.lineTo(w*(hx+s*.13),h*(hy-.13))}else{c.moveTo(w*(hx+s*.04),h*(hy-.08));c.lineTo(w*(hx+s*.13),h*(hy-.11))}c.stroke()}
 c.fillStyle='#e8a080';c.beginPath();c.ellipse(w*hx,h*(hy+.03),w*.035,h*.025,0,0,7);c.fill();c.lineWidth=5;c.stroke();
 c.lineWidth=7;c.beginPath();if(mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*hx,h*(hy+.11),w*.035,h*.03,0,0,7);c.fill();c.stroke()}else if(mood==='sad'){c.moveTo(w*(hx-.05),h*(hy+.12));c.quadraticCurveTo(w*hx,h*(hy+.08),w*(hx+.05),h*(hy+.12));c.stroke()}else{c.moveTo(w*(hx-.06),h*(hy+.09));c.quadraticCurveTo(w*hx,h*(hy+.13),w*(hx+.06),h*(hy+.09));c.stroke()}};
// работник (своя рисовка): кепка, рыжие вихры, зелёная рубаха, лопата
const worker=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const hx=.46,hy=.28;
 c.fillStyle='#6a4a2a';c.fillRect(w*.86,h*.2,w*.035,h*.62);c.strokeRect(w*.86,h*.2,w*.035,h*.62);c.fillStyle='#9aa0a8';c.beginPath();c.moveTo(w*.82,h*.82);c.lineTo(w*.94,h*.82);c.lineTo(w*.92,h*.97);c.lineTo(w*.84,h*.97);c.closePath();c.fill();c.stroke();
 c.fillStyle='#3a3a4a';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.06),h*.72);c.lineTo(w*(hx+s*.1),h*.96);c.stroke()}
 c.fillStyle='#3a8a3a';c.beginPath();c.roundRect(w*.32,h*.48,w*.28,h*.26,18);c.fill();c.stroke();
 c.beginPath();c.moveTo(w*.6,h*.54);c.lineTo(w*.86,h*(mood==='dig'?.6:.46));c.stroke();c.beginPath();c.moveTo(w*.33,h*.54);c.lineTo(w*(mood==='sly'?.2:.26),h*(mood==='sly'?.42:.72));c.stroke();
 c.fillStyle='#f2c8a0';c.beginPath();c.arc(w*hx,h*hy,w*.22,0,7);c.fill();c.stroke();
 c.fillStyle='#d86a2a';c.beginPath();c.arc(w*(hx-.17),h*(hy+.02),w*.06,0,7);c.fill();c.stroke();c.beginPath();c.arc(w*(hx+.17),h*(hy+.02),w*.06,0,7);c.fill();c.stroke();
 c.fillStyle='#3a5a8a';c.beginPath();c.ellipse(w*hx,h*(hy-.12),w*.23,h*.08,0,PI,0);c.fill();c.stroke();c.beginPath();c.ellipse(w*(hx+.12),h*(hy-.12),w*.14,h*.025,0,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){const ex=w*(hx+s*.08),ey=h*(hy+0);c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.045,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?-8:0),ey+2,w*.022,0,7);c.fill();c.lineWidth=9}
 c.lineWidth=7;c.beginPath();if(mood==='sly'){c.moveTo(w*(hx-.08),h*(hy+.09));c.quadraticCurveTo(w*(hx+.02),h*(hy+.13),w*(hx+.1),h*(hy+.06))}else{c.moveTo(w*(hx-.06),h*(hy+.1));c.quadraticCurveTo(w*hx,h*(hy+.14),w*(hx+.06),h*(hy+.1))}c.stroke()};
const MI={};for(const md of['calm','hold','shock','sad','stone'])MI[md]=drawn(.9,1.25,miser(md));
const WK={};for(const md of['sly','dig'])WK[md]=drawn(.95,1.2,worker(md));
const BB=[...Object.values(MI),...Object.values(WK)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z)=>{m.visible=true;m.position.set(x,y,z)};
// ---------- 1. сад: дерево, яма, золото, камень
const gS=new THREE.Group();
gS.add(Object.assign(plane(300,300,lam('#4a7a3a'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<60;i++){const R=rng(300+i);const x0=(R()-.5)*60,z0=-7-R()*25;const tr=new THREE.Group();tr.add(cyl(.2,1.5,'#5a3a1a',0,.75,0));const cr=new THREE.Mesh(new THREE.SphereGeometry(1+R()*.5,8,6),lam(['#2a6a2a','#357a32','#1f5a24'][i%3],{flatShading:true}));cr.position.y=2.2;tr.add(cr);tr.position.set(x0,0,z0);tr.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gS.add(tr)}
const bigTree=new THREE.Group();bigTree.add(cyl(.35,2.6,'#5a3a1a',0,1.3,0));const bc=new THREE.Mesh(new THREE.SphereGeometry(1.9,9,7),lam('#2f7a30',{flatShading:true}));bc.position.y=3.4;bigTree.add(bc);for(let i=0;i<9;i++){const R=rng(40+i);const ap=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),lam(RED));ap.position.set((R()-.5)*3,2.6+R()*1.8,(R()-.2)*1.6);bigTree.add(ap)}bigTree.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});bigTree.position.set(-3.2,0,-3.6);gS.add(bigTree);
const fence=new THREE.Group();for(let i=0;i<24;i++)fence.add(box(.12,1.1,.12,'#c89a5a',-8+i*.7,.55,-5));fence.add(box(17,.1,.08,'#c89a5a',0,.8,-5));fence.add(box(17,.1,.08,'#c89a5a',0,.35,-5));fence.traverse(m=>{if(m.isMesh)m.castShadow=true});gS.add(fence);
const hut=new THREE.Group();hut.add(box(3,2,2.4,'#e8d0a0',0,1,0));const hr=new THREE.Mesh(new THREE.ConeGeometry(2.4,1.4,4),lam('#8a3a2a'));hr.rotation.y=PI/4;hr.position.y=2.7;hut.add(hr);hut.add(plane(.7,.6,new THREE.MeshBasicMaterial({color:'#ffd860'}),.7,1.2,1.21));hut.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});hut.position.set(5.5,0,-3.4);gS.add(hut);
const hole=new THREE.Mesh(new THREE.CircleGeometry(.62,24),new THREE.MeshBasicMaterial({color:'#2a1a0e'}));hole.rotation.x=-PI/2;hole.position.set(0,.015,0);gS.add(hole);
const mound=new THREE.Mesh(new THREE.SphereGeometry(.6,10,6),lam('#7a5230',{flatShading:true}));mound.scale.set(1.2,.4,.9);mound.position.set(1.1,0,.2);mound.castShadow=true;mound.receiveShadow=true;gS.add(mound);
const dirtTop=new THREE.Mesh(new THREE.CircleGeometry(.62,24),lam('#6a4528'));dirtTop.rotation.x=-PI/2;dirtTop.position.set(0,.02,0);gS.add(dirtTop);
const gold=new THREE.Group();for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.42,.16,.22),new THREE.MeshLambertMaterial({color:GOLD,emissive:'#ffb000',emissiveIntensity:.35}));b.position.set((i-1)*.2,.08+(i===1?.16:0),(i%2)*.1);b.castShadow=true;gold.add(b)}gold.position.set(0,0,0);gS.add(gold);
const goldGlow=new THREE.PointLight('#ffcc40',0,4);goldGlow.position.set(0,.6,0);gS.add(goldGlow);
const stone=new THREE.Mesh(new THREE.DodecahedronGeometry(.3,0),lam('#9a9aa0',{flatShading:true}));stone.scale.y=.7;stone.position.set(0,.15,0);stone.castShadow=true;gS.add(stone);
const stLab=K.stand(1.6,.5,'#fff8e8',[{t:'КАМЕНЬ',s:80,y:.55}],0,.9,.6);gS.add(stLab);
const gdeb=[];{const geo=new THREE.DodecahedronGeometry(.08,0);for(let i=0;i<26;i++){const R=rng(900+i);const m=new THREE.Mesh(geo,lam(i%4?'#6a4528':GOLD));m.castShadow=true;m.userData={v:[(R()-.5)*4,2.5+R()*3,(R()-.5)*4],r:R()*12};m.visible=false;gS.add(m);gdeb.push(m)}}
const hemiS=new THREE.HemisphereLight('#fff','#4a6a3a',2.9);gS.add(hemiS);const sunS=sunRig(gS,[-10,30,12],[0,0,0],'#fff0d0',2.5,30);addSet('garden90',gS);
// state: 'buried' (земля), 'open' (видно золото), 'empty' (пустая яма), 'stone'
const garden=(t,{st='open',night=0,boom=-1,lab=0}={})=>{gS.visible=true;scene.background=new THREE.Color('#9ac8e8').lerp(new THREE.Color('#141c34'),night);hemiS.intensity=lerp(2.9,1.2,night);sunS.intensity=lerp(2.5,.8,night);sunS.color.set(night>.5?'#8aa0ff':'#fff0d0');
 dirtTop.visible=st==='buried';hole.visible=st!=='buried';gold.visible=st==='open';goldGlow.intensity=st==='open'?lerp(.6,2.5,night):0;stone.visible=st==='stone';stLab.visible=st==='stone'&&lab>0;stLab.scale.setScalar(Math.max(.01,lab));mound.visible=st!=='buried';
 gdeb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(v[0]*k*.5,Math.max(.03,.1+v[1]*k-4.9*k*k),v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 2. комната: кровать, матрас, наличные под ним
const rM=K.room('rM90','#7a6a8a');
const bed=new THREE.Group();bed.add(box(2.4,.5,1.4,'#8a5a3a',0,.25,0));const mat=box(2.3,.25,1.3,'#e8e0f0',0,.62,0);bed.add(mat);bed.add(box(.15,1.2,1.4,'#8a5a3a',-1.2,.6,0));
const cashUnder=[];for(let i=0;i<4;i++){const c=box(.36,.12,.2,'#5aa85a',-.6+i*.38,.56,.62);bed.add(c);cashUnder.push(c)}
bed.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});bed.position.set(.6,0,-2.2);rM.g.add(bed);
const matSign=K.stand(2.2,.7,'#fff8e8',[{t:'ПОД МАТРАСОМ',s:70,y:.55,c:RED}],.6,2.9,-3.93);matSign.visible=false;
const mroom=(t,red=0)=>{resetRoom(rM);rM.col(red,'#4a4a6a')};
// ---------- 3. цены растут: столбики, деньги стоят на месте, корзина
const gC=new THREE.Group();
gC.add(Object.assign(plane(140,140,lam('#f0e6d6'),0,0,0,-PI/2),{receiveShadow:true}));
const pc=[];for(let i=0;i<6;i++){const b=box(.6,1,.6,RED,-1.2+i*.85,.5,0);b.castShadow=true;gC.add(b);pc.push(b)}
const yl=[];for(let i=0;i<6;i++){const s=K.stand(.75,.4,'#fff8e8',[{t:i?`${i} ГОД`:'СЕЙЧАС',s:i?62:52,y:.55}],-1.2+i*.85,.25,.55);gC.add(s);yl.push(s)}
const cash=box(.9,1.6,.6,'#5aa85a',-3.0,.8,0);cash.castShadow=true;gC.add(cash);gC.add(K.stand(1.4,.45,'#fff8e8',[{t:'ДЕНЬГИ ДОМА',s:56,y:.55}],-3.0,.25,.6));
const ctit=K.stand(5.6,1.2,'#fff8e8',[{t:'ЦЕНЫ +8% В ГОД',s:120,y:.55,c:RED}],.9,4.0,-.4);gC.add(ctit);
const basket=new THREE.Group();basket.add(box(2.2,.4,1.2,'#c89a5a',0,.2,0));const goods=[];[['#e8402a',-.6],['#2ab0a0',0],['#ffc21a',.6]].forEach(([c,x])=>{const g=box(.5,.6,.5,c,x,.7,0);basket.add(g);goods.push(g)});basket.traverse(m=>{if(m.isMesh)m.castShadow=true});basket.position.set(6.2,0,0);gC.add(basket);
const third=K.stand(2.4,1.0,'#ffffff',[{t:'−1/3',s:170,y:.55,c:RED}],6.2,2.4,-.3);gC.add(third);
const cdeb=[];{const geo=new THREE.BoxGeometry(.12,.12,.12);for(let i=0;i<20;i++){const R=rng(700+i);const m=new THREE.Mesh(geo,lam(i%2?'#ffc21a':'#c89a5a'));m.castShadow=true;m.userData={v:[(R()-.5)*4,2+R()*3,(R()-.5)*3],r:R()*12};m.visible=false;gC.add(m);cdeb.push(m)}}
gC.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gC,[-8,18,10],[0,0,0],'#fff0d0',2.4,14);addSet('chart90',gC);
const chart=(t,k,{tt=0,loss=0,boom=-1,bg='#f6e8d6'}={})=>{gC.visible=true;scene.background=new THREE.Color(bg);pc.forEach((b,i)=>{const on=clamp(k*6-i);const h=(1.2*Math.pow(1.08,i)*3-2.4)*on+.01;b.scale.y=h;b.position.y=h/2;yl[i].visible=on>.5});ctit.visible=tt>0;ctit.scale.setScalar(Math.max(.01,tt));
 goods[2].visible=loss<.5;third.visible=loss>0;third.scale.setScalar(Math.max(.01,loss));
 cdeb.forEach(m=>{const kk=t-boom;m.visible=boom>0&&kk>0&&kk<2;if(!m.visible)return;const v=m.userData.v;m.position.set(6.8+v[0]*kk*.4,Math.max(.06,.8+v[1]*kk-4.9*kk*kk),v[2]*kk*.4);m.rotation.set(kk*m.userData.r,kk*5,0)})};
// ---------- 4. правило: договор сверху
const tR=K.makeTable('tR90','ПРАВИЛО',[['НАДЁЖНЫЙ БАНК','вклады застрахованы'],['СЧЁТ С ПРОЦЕНТОМ','деньги не стоят на месте']],'#5a9a8a');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ГДЕ ДЕНЬГАМ БЕЗОПАСНЕЕ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','КОЛОБОК И ЛИСА',0,9,24,16,9,'#8ad0ff');
const nb=new Puppet('man',1.75);scene.add(nb.m);nb.hide();
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const sk=T('Скупой из басни Эзопа'),dt=T('делал так же —'),zg=T('Он закопал золото'),kd=T('и каждый день'),rb=T('Работник'),in_=T('и ночью'),vk=T('выкопал клад.'),
 ss1=T('Сосед сказал:'),pk=T('положи в яму камень —'),ctr=T('а цены растут.'),pc8=T('на 8% в год,'),c5=T('через 5 лет'),ktm=T('купишь на треть меньше.'),
 nb_=T('в надёжном банке,'),sp=T('на счёте с процентом.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:sk,out:'whipR',f(t,u){mroom(t,.2);show(MI.calm,-.5,0,-1.4);camPath(u,[-.2,1.3,3.4],[.1,1.1,2.4],[.1,.8,-2.0],[.2,.7,-2.0],[60,54],.03);fx.draw=K.hook(['НАЛИЧНЫЕ','ПОД МАТРАСОМ?'],-1,sk-.05,['#ffffff','#ffd23f'])}},
{id:'hero',t0:sk,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){garden(t,{st:'buried'});show(MI.calm,.9,0,-.4);camPath(u,[3.2,.6,3.6],[2.2,.8,3.0],[.9,.9,-.4],[.9,.95,-.4],[56,50],-.03);fx.draw=K.big('СКУПОЙ (ЭЗОП)',sk+.05,S('s02')-.05,'#ffd23f',130,.13)}},
{id:'promise',t0:S('s02'),t1:zg,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'bury',t0:zg,t1:kd,in:'whipL',out:'zoom',f(t,u){garden(t,{st:'open',night:.15});topv(u,-.4,.4,7.5,5.2,0,0,0,58);fx.tags=[{txt:'ЗОЛОТО В ЯМЕ',t:zg+.2,xy:[.5,.12]}]}},
{id:'daily',t0:kd,t1:rb,in:'zoom',out:'whipR',f(t,u){const n=ss(kd,rb,t);garden(t,{st:'buried',night:.5+.5*Math.sin(n*PI*6)});show(MI.calm,.9,0,.4);const a=lerp(-.8,.8,u);cam.position.set(Math.sin(a)*4.2,lerp(1.4,1.1,u),Math.cos(a)*4.2);look(.3,.7,0,56);fx.watch={v:Math.min(30,n*30),max:30,x:.2,y:.43,lab:'ДНЕЙ'}}},
{id:'worker',t0:rb,t1:in_,in:'whipR',out:'whipL',f(t,u){garden(t,{st:'buried',night:.3});show(WK.sly,-2.2,0,-1.7);show(MI.calm,1.0,0,.4);camPath(u,[-4.6,1.0,1.4],[-4.0,1.1,.4],[-2.2,1.0,-1.7],[-2.0,1.0,-1.6],[54,50],.03);fx.draw=K.big('ЗАМЕТИЛ!',rb+.15,in_-.05,'#ffffff',170,.15)}},
{id:'dig',t0:in_,t1:S('s04'),in:'whipL',out:'whipUp',f(t,u){const b=vk+.15;garden(t,{st:t<b?'buried':'empty',night:.9,boom:b});show(WK.dig,-1.1,0,-.3);camPath(u,[2.6,.9,3.6],[1.8,1.6,3.0],[-.2,.5,0],[0,.3,0],[58,54],-.02);shake(t,b,.22,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.02,0],a:clamp(h*3),seed:90}}fx.draw=K.big('ПУСТО',b,S('s04')-.05,'#ff5a3a',220,.15)}},
{id:'neighbor',t0:S('s04'),t1:pk,in:'whipUp',out:'zoom',f(t,u){garden(t,{st:'empty',night:.1});show(MI.shock,.7,0,.4);nb.pose(-.8,.2,{expr:'sly',col:'#3a6aa8',aR:[1.4,.4],blink:blink(t)});camPath(u,[-.1,1.1,5.6],[0,1.1,5.0],[-.05,.95,0],[-.05,1.0,0],[56,54],.02)}},
{id:'stone',t0:pk,t1:S('s05'),in:'zoom',out:'whipR',f(t,u){garden(t,{st:'stone',night:.1,lab:0});topv(u,.5,-.3,3.6,2.6,0,0,0,56);fx.draw=K.hook(['КАМЕНЬ = ЗОЛОТО','ПОД МАТРАСОМ'],pk+.4,S('s05')-.05,['#ffffff','#ffd23f'])}},
{id:'still',t0:S('s05'),t1:ctr,in:'whipR',out:'whipL',f(t,u){mroom(t,.5);camPath(u,[1.6,1.6,1.2],[1.0,1.4,.6],[.6,.6,-1.6],[.6,.6,-1.6],[56,50],-.02);fx.draw=K.big('НЕ РАСТУТ',S('s05')+.1,ctr-.05,'#ffffff',170,.13)}},
{id:'prices',t0:ctr,t1:c5,in:'whipL',out:'whipUp',f(t,u){const k=ss(ctr,c5+.3,t);chart(t,k,{tt:ss(pc8-.1,pc8+.2,t)});linPath(u,[-2.0,3.2,9.6],[.2,3.4,9.0],[-.4,1.0,0],[.2,1.1,0],[60,58],.03);fx.watch={v:Math.min(5,k*6),max:5,x:.18,y:.43,lab:'ЛЕТ'}}},
{id:'third',t0:c5,t1:S('s06'),in:'whipUp',out:'whipR',f(t,u){const b=ktm+.2;chart(t,1,{tt:1,loss:ss(b,b+.2,t),boom:b});camPath(u,[3.8,2.4,7.2],[5.4,2.0,5.6],[5.0,1.2,0],[6.2,1.2,0],[58,52],-.02);shake(t,b,.2,.6);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[6.2,.02,.6],a:clamp(h*3),seed:91}}}},
{id:'rule',t0:S('s06'),t1:S('s07'),in:'whipR',out:'whipL',f(t,u){table([t>nb_-.1?1:0,t>sp-.1?1:0],'#7ae0d0','#cfeee8');topv(u,-.3,.25,10.6,9.0,.6,0,-.2,60);shake(t,sp,.05,.3);fx.draw=K.hook(['НЕ ПОД МАТРАС,','А В БАНК'],S('s06')+.1,S('s07')-.05,['#ffffff','#7ae0d0'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){garden(t,{st:'stone',night:.6,lab:0});show(MI.sad,-.9,0,-.2);camPath(u,[1.6,1.0,4.0],[.9,1.1,3.2],[-.4,.8,0],[-.5,.8,0],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});nb.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
