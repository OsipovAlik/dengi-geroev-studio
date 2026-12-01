import {kit} from '/lib_ru.js';
// 50 Собака и её тень (Эзоп): обещание «удвоить» — отражение в воде; 100 → обещают 200 = 100% в месяц; отдали 100 — в руках 0; спроси, откуда прибыль
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*220),Math.round(h*220),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.position.set(x,y,z);m.castShadow=true;return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- собака (своя рисовка): рыжая дворняга с пятном на глазу, кусок мяса в зубах
const meat=(c,x,y,s)=>{c.fillStyle='#d8344a';c.beginPath();c.ellipse(x,y,s*1.0,s*.62,-.15,0,7);c.fill();c.stroke();c.fillStyle='#f6a0a8';c.beginPath();c.ellipse(x-s*.15,y-s*.08,s*.55,s*.3,-.15,0,7);c.fill();
 c.fillStyle='#fff6e6';c.beginPath();c.roundRect(x+s*.7,y-s*.14,s*.75,s*.28,s*.12);c.fill();c.stroke();c.beginPath();c.arc(x+s*1.5,y-s*.16,s*.16,0,7);c.arc(x+s*1.5,y+s*.16,s*.16,0,7);c.fill();c.stroke()};
const dog=(mood,hasMeat,meatK=1,tint=null)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const col=tint||'#d98a3a',lt=tint?'#cfe6ff':'#f6e2c0';
 // хвост, тело, лапы
 c.fillStyle=col;c.beginPath();c.moveTo(w*.7,h*.66);c.quadraticCurveTo(w*.92,h*.5,w*.86,h*.42);c.lineWidth=26;c.stroke();c.strokeStyle=col;c.lineWidth=12;c.stroke();c.strokeStyle=INK;c.lineWidth=11;
 c.beginPath();c.ellipse(w*.5,h*.72,w*.25,h*.17,0,0,7);c.fill();c.stroke();c.fillStyle=lt;c.beginPath();c.ellipse(w*.5,h*.76,w*.12,h*.11,0,0,7);c.fill();
 c.fillStyle=col;for(const s of[-1,1]){c.beginPath();c.roundRect(w*(.5+s*.15)-w*.05,h*.8,w*.1,h*.17,w*.04);c.fill();c.stroke()}
 // уши
 const hy=.36,hr=.24;for(const s of[-1,1]){c.fillStyle='#7a4a22';c.beginPath();c.ellipse(w*(.5+s*.22),h*(hy-.02),w*.08,h*.13,s*.35,0,7);c.fill();c.stroke()}
 c.fillStyle=col;c.beginPath();c.arc(w*.5,h*hy,w*hr,0,7);c.fill();c.stroke();
 c.fillStyle='#7a4a22';c.beginPath();c.ellipse(w*.4,h*(hy-.03),w*.075,h*.06,0,0,7);c.fill();
 c.fillStyle=lt;c.beginPath();c.ellipse(w*.5,h*(hy+.085),w*.13,h*.08,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*(hy+.05),w*.05,h*.03,0,0,7);c.fill();
 // глаза
 const ey=hy-.04,er=mood==='greedy'?.055:.045;for(const s of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(w*(.5+s*.1),h*ey,w*er,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(.5+s*.1),h*(ey+(mood==='sad'?.01:0)),w*(mood==='shock'?.015:.022),0,7);c.fill()}
 if(mood==='sad'){c.beginPath();for(const s of[-1,1]){c.moveTo(w*(.5+s*.16),h*(ey-.04));c.lineTo(w*(.5+s*.05),h*(ey-.065))}c.stroke()}
 if(mood==='greedy'){c.fillStyle='#ffd23f';for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.1),h*ey,w*.014,0,7);c.fill()}}
 // рот / мясо
 c.lineWidth=9;if(hasMeat){meat(c,w*.5,h*(hy+.16),w*.12*meatK)}else if(mood==='shock'){c.fillStyle='#7a1a1a';c.beginPath();c.ellipse(w*.5,h*(hy+.15),w*.05,h*.035,0,0,7);c.fill();c.stroke()}
 else{c.beginPath();if(mood==='sad')c.arc(w*.5,h*(hy+.19),w*.06,PI*1.15,PI*1.85);else c.arc(w*.5,h*(hy+.11),w*.07,PI*.15,PI*.85);c.stroke()}};
const DM={};['happy','greedy','shock','sad'].forEach(md=>{DM[md+'1']=dog(md,true);DM[md+'0']=dog(md,false)});
// ---------- река с мостком
const gR=new THREE.Group();
gR.add(Object.assign(plane(200,200,lam('#8ccc5a'),0,0,0,-PI/2),{receiveShadow:true}));
const waterTex=canvasTex(1024,1024,(c,w,h)=>{c.fillStyle='#3a8ad0';c.fillRect(0,0,w,h);const R=rng(31);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=6;c.lineCap='round';for(let i=0;i<60;i++){const x=R()*w,y=R()*h,l=30+R()*70;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l/2,y-10,x+l,y);c.stroke()}},{wrap:true});waterTex.repeat.set(12,2);
const water=plane(200,7,lam('#fff',{map:waterTex}),0,.03,0,-PI/2);water.receiveShadow=true;gR.add(water);
for(const s of[-1,1])gR.add(box(200,.25,.4,'#6a8a3a',0,.1,s*3.6));
const bridge=new THREE.Group();gR.add(bridge);for(let i=0;i<9;i++)bridge.add(box(1.4,.14,.9,i%2?'#a8693a':'#b8783f',0,.42,-4+i*1.0));
for(const s of[-1,1])for(const z of[-3,0,3])bridge.add(cyl(.09,.9,'#6a4428',s*.72,.35,z));
for(let i=0;i<26;i++){const R=rng(700+i);const x=-22+i*1.8+R()*.8,z=(i%2?-1:1)*(6+R()*6);const tr=new THREE.Group();tr.add(cyl(.3,2,'#6a4428',0,1,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(1.5+R(),4.2,7),lam(i%3?'#2f8a4a':'#47a84a'));cr.position.y=3.6;cr.castShadow=true;tr.add(cr);tr.position.set(x,0,z);gR.add(tr)}
const signR=K.stand(2.3,.75,'#fff6d0',[{t:'ВЕРНОЕ В РУКЕ',s:80,y:.55,c:'#15131a'}],-.4,2.5,1.4);gR.add(signR);const signP=cyl(.06,2.1,'#6a4428',-.4,1.05,1.38);gR.add(signP);
const Dg={};Object.entries(DM).forEach(([k,d])=>{const m=drawn(1.3,1.3,d,0,0,0);gR.add(m);Dg[k]=m});
// отражение: та же собака снизу вверх, голубая, кусок мяса вдвое больше
const refl=drawn(2.4,2.4,dog('greedy',true,1.9,'#2f6fb0'),0,.06,0);refl.castShadow=false;refl.material.opacity=.8;refl.rotation.set(-PI/2,0,0);gR.add(refl);
const N=30;const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(.09,8,6),lam('#cfe9ff'),N);drops.frustumCulled=false;gR.add(drops);
const meatFall=drawn(.5,.35,(c,w,h)=>{c.strokeStyle=INK;c.lineWidth=8;meat(c,w*.38,h*.5,w*.25)},0,0,0);meatFall.castShadow=true;gR.add(meatFall);
gR.add(new THREE.HemisphereLight('#ffffff','#9a8a6a',3.1));sunRig(gR,[-8,20,10],[0,0,0],'#fff1d9',2.6,12);addSet('river',gR);
const dm=new THREE.Matrix4();
const river=(t,o={})=>{gR.visible=true;scene.background=SKY;Object.values(Dg).forEach(m=>m.visible=false);refl.visible=!!o.refl;signR.visible=signP.visible=!!o.sign;drops.visible=false;meatFall.visible=false;
 waterTex.offset.x=t*.05;if(o.refl){refl.position.set(o.rx||0,.06,o.rz||1.2);refl.material.opacity=o.ra??.8;refl.rotation.z=Math.sin(t*2)*.04}
 if(o.dog){const m=Dg[o.dog];m.visible=true;m.position.set(o.x||0,(o.y||.49)+.65+Math.abs(Math.sin(t*(o.walk?9:4)))*.04,o.z||0);face(m)}
 if(o.splash!=null&&o.splash>0){const k=o.splash;drops.visible=true;const R=rng(5);for(let i=0;i<N;i++){const a=R()*6.28,v=.6+R()*1.6;dm.makeTranslation((o.sx||0)+Math.cos(a)*v*k,.05+Math.max(0,(2.4+R()*1.5)*k-5*k*k),(o.sz||1.2)+Math.sin(a)*v*k);drops.setMatrixAt(i,dm)}drops.instanceMatrix.needsUpdate=true}
 if(o.fall!=null){meatFall.visible=o.fall<1;meatFall.position.set(o.sx||0,lerp(1.25,.05,o.fall*o.fall),lerp(.15,o.sz||1.2,o.fall));face(meatFall)}};
// ---------- комната: стопка 100 и «призрак» 200
const rM=K.room('rM','#2a4a5a');
const coin=(g,n,col='#ffc93a',op=1)=>{for(let j=0;j<n;j++){const c_=cyl(.42,.14,col,0,.08+j*.15,0);if(op<1){c_.material=c_.material.clone();c_.material.transparent=true;c_.material.opacity=op;c_.castShadow=false}g.add(c_)}};
const st100=new THREE.Group();coin(st100,8);st100.add(K.stand(1.2,.6,'#fff',[{t:'100',s:120,y:.55,c:'#15131a'}],0,1.75,0));rM.g.add(st100);
const st200=new THREE.Group();coin(st200,16,'#7ec8ff',.45);st200.add(K.stand(1.2,.6,'#cfe9ff',[{t:'200?',s:110,y:.55,c:'#1a4a8a'}],0,2.95,0));rM.g.add(st200);
const offer=K.stand(2.6,1.4,'#15131a',[{t:'ВЛОЖИ 100',s:80,y:.32,c:'#ffffff'},{t:'ПОЛУЧИ 200',s:80,y:.68,c:'#7dff9a'}],0,2.9,-3.9,0,'#7dff9a');rM.g.add(offer);
const zero=K.stand(1.2,.7,'#fff',[{t:'0',s:150,y:.55,c:'#d02a1a'}],0,.6,0);rM.g.add(zero);
const NC=36;const coinsF=new THREE.InstancedMesh(new THREE.CylinderGeometry(.42,.42,.14,16),lam('#ffc93a'),NC);coinsF.castShadow=true;coinsF.frustumCulled=false;rM.g.add(coinsF);
const Dr={};Object.entries(DM).forEach(([k,d])=>{const m=drawn(1.2,1.2,d,0,0,0);rM.g.add(m);Dr[k]=m});
const room=(t,o={})=>{resetRoom(rM);rM.col(o.u||0,o.col||'#2a4a5a');Object.values(Dr).forEach(m=>m.visible=false);st200.visible=!!o.ghost;offer.visible=!!o.offer;zero.visible=!!o.zero;coinsF.visible=false;
 st100.visible=(o.gone||0)<.05;st100.position.set(-.9,0,-1.6);st200.position.set(.9,0,-1.6);if(o.ghost)st200.scale.y=ss(0,1,o.ghost)+.001;
 if(o.gone>0){const R=rng(8),k=o.gone;coinsF.visible=true;for(let i=0;i<NC;i++){const a=R()*6.28,v=1+R()*3.5;dm.makeRotationFromEuler(new THREE.Euler(k*R()*9,R()*6,k*R()*7));dm.setPosition(-.9+Math.cos(a)*v*k,Math.max(.07,(.1+R()*1.2)+(3+R()*2)*k-6*k*k),-1.6+Math.sin(a)*v*k);coinsF.setMatrixAt(i,dm)}coinsF.instanceMatrix.needsUpdate=true}
 if(o.zero)zero.position.set(-.9,.5,-1.6);
 if(o.dog){const m=Dr[o.dog];m.visible=true;m.position.set(o.dx??1.9,.62,o.dz??-.2);face(m)}};
// ---------- стол сверху: проверка перед вложением
const tA=K.makeTable('tA','ПРОВЕРКА ДО ПЕРЕВОДА',[['ОТКУДА ПРИБЫЛЬ?','спросите до того, как отдать'],['ОБЪЯСНИЛИ ПРОСТО?','товар, работа, аренда'],['НЕ МОГУТ ОБЪЯСНИТЬ?','это отражение в воде']]);
const lens=new THREE.Group();lens.add(new THREE.Mesh(new THREE.TorusGeometry(.7,.09,10,40),lam('#2a2a2a')));lens.add(cyl(.08,1.4,'#6a4428',0,0,-1.3));lens.children[1].rotation.x=PI/2;lens.rotation.x=-PI/2;tA.g.add(lens);
const coinsT=new THREE.Group();coinsT.position.set(-3.2,0,-2.0);coin(coinsT,6);tA.g.add(coinsT);
const top=(u,a0,a1,h0,h1,cx=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,0,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
const table=(t,hl,col,lx,lz)=>{tA.g.visible=true;scene.background=new THREE.Color('#e9c58c');tA.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(hl[i]===2?'#ff6a5a':(col||'#ffd23f'))});lens.position.set(lx??2.6,.25,lz??1.6)};
// ---------- город
K.billboard(city.g,'ПРОВЕРКА,','КОТОРАЯ СОХРАНИТ ДЕНЬГИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ЗАВТРА','ТРИШКИН КАФТАН',0,9,24,16,9,'#7dff9a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const vs=T('Вспомните собаку'),uv=T('и увидела в воде'),bros=T('Бросилась за ним —'),nisch=T('ни с чем.'),eto=T('Это было'),o200=T('обещают 200'),p100=T('Это 100%'),chb=T('честный бизнес'),otd=T('Отдали 100 —'),nol=T('ноль.'),kak=T('Как у собаки.'),otk=T('откуда прибыль.'),nm=T('Не могут'),ver=T('верное в руке');
const shots=[
{id:'hook',t0:0,t1:vs,out:'whipR',f(t,u){river(t,{dog:'happy1',x:0,z:-1.6});camPath(u,[-1.4,.8,4.4],[-.3,1.1,2.4],[0,1.2,-1.6],[0,1.2,-1.6],[60,54],.03);
 fx.draw=K.hook(['ОБЕЩАЮТ ×2','ЗА МЕСЯЦ?'],0,S('s02')-.05)}},
{id:'dog',t0:vs,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){river(t,{dog:'happy1',x:0,z:-1.6});const a=lerp(.7,-.2,u);cam.position.set(Math.sin(a)*3.2,lerp(1.0,1.4,u),-1.6+Math.cos(a)*3.2);cam.lookAt(0,1.2,-1.6);cam.fov=58;cam.updateProjectionMatrix();
 fx.draw=K.hook(['ОБЕЩАЮТ ×2','ЗА МЕСЯЦ?'],0,S('s02')-.05)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'cross',t0:S('s03'),t1:uv,in:'whipL',out:'zoom',f(t,u){const z=lerp(-3.4,-.2,u);river(t,{dog:'happy1',x:0,z,walk:1});const a=lerp(-1.0,-.3,u);
 cam.position.set(Math.sin(a)*8,lerp(5.5,3.2,ease(u)),z+Math.cos(a)*8);cam.lookAt(0,.8,z);cam.fov=56;cam.updateProjectionMatrix();fx.tags=[{txt:'ЧЕРЕЗ РЕЧКУ',t:T('через речку'),xy:[.5,.15]}]}},
{id:'see',t0:uv,t1:bros,in:'zoom',out:'whipR',f(t,u){river(t,{dog:'greedy1',x:.45,z:.2,refl:1,rx:1.7,rz:.6});camPath(u,[-.6,2.6,2.6],[-.2,2.2,1.6],[1.0,.3,.4],[1.3,.15,.5],[62,56],.04);
 fx.draw=K.big('×2',T('кусок вдвое больше.'),bros-.05,'#7ec8ff',260,.14)}},
{id:'jump',t0:bros,t1:eto,in:'whipR',out:'whipUp',f(t,u){const k=ss(bros,bros+.5,t),h=t-(bros+.5);river(t,{dog:h>0?'shock0':'greedy1',x:lerp(.45,.9,k),z:.2,y:.49+Math.sin(k*PI)*.4,refl:1,rx:1.7,rz:.6,ra:h>0?Math.max(0,.8-h*.8):.8,fall:h>0?clamp(h/.5):null,splash:h>.4?clamp((h-.4)/.9):0,sx:1.5,sz:.6});
 camPath(u,[3.4,1.3,4.4],[2.4,1.1,3.6],[.9,1.0,.4],[1.1,.8,.5],[60,56],-.03);const sk=h>.4?Math.max(0,1-(h-.4)/.5):0;cam.position.x+=Math.sin(t*53)*.12*sk;cam.position.y+=Math.sin(t*41)*.05*sk;
 if(h>.4)fx.flash=Math.max(0,.4-(h-.4)/.4);fx.tags=t>nisch?[{txt:'НИ С ЧЕМ',t:nisch,xy:[.5,.15]}]:[]}},
{id:'refl',t0:eto,t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){river(t,{dog:'sad0',x:.45,z:.2,refl:1,rx:1.7,rz:.6,ra:lerp(.6,.15,u)});top(u,.3,-.4,4.0,5.6,2.0,.9,62);fx.tags=[{txt:'ЭТО ОТРАЖЕНИЕ',t:T('её отражение.'),xy:[.5,.15]}]}},
{id:'r100',t0:S('s05'),t1:o200,in:'zoom',out:'whipL',f(t,u){room(t,{dog:'happy1',dx:1.4,dz:-.4});camPath(u,[-1.8,1.0,3.4],[-.6,1.4,2.6],[-.9,.9,-1.6],[-.9,1.0,-1.6],[66,60],.03);
 fx.tags=[{txt:'С ДЕНЬГАМИ ТАК ЖЕ',t:S('s05')+.05,xy:[.5,.15]}]}},
{id:'r200',t0:o200,t1:p100,in:'whipL',out:'whipR',f(t,u){room(t,{ghost:ss(o200,o200+.8,t),offer:1,dog:'greedy1',dx:1.9,dz:.2,col:'#2a4a7a',u:ss(0,.7,u)});camPath(u,[1.8,1.6,3.6],[.4,2.0,2.8],[.2,1.6,-2.4],[0,2.2,-2.8],[68,64],-.03);
 fx.draw=K.big('200 ЧЕРЕЗ МЕСЯЦ?',o200+.2,p100-.05,'#7ec8ff',120,.13)}},
{id:'pct',t0:p100,t1:otd,in:'whipR',out:'whipUp',f(t,u){room(t,{ghost:1,offer:1,dog:'greedy1',dx:1.9,dz:.2,col:'#2a4a7a',u:1});const x=lerp(-2.2,1.6,u);cam.position.set(x,lerp(2.4,1.6,u),2.4);cam.lookAt(x*.4,1.3,-1.6);cam.fov=66;cam.updateProjectionMatrix();
 fx.draw=t<chb?K.big('+100% В МЕСЯЦ',p100+.1,chb,'#ff8a5a',130,.13):K.big('ТАК НЕ РАСТЁТ',chb,otd-.05,'#ff5a5a',130,.13)}},
{id:'zero',t0:otd,t1:kak,in:'whipUp',out:'whipL',f(t,u){const h=t-nol,g=ss(otd+.2,otd+1.2,t);room(t,{ghost:1-ss(otd,nol,t),offer:t<nol,gone:g,zero:h>0,dog:h>0?'shock0':'greedy1',dx:1.9,dz:.2,col:h>0?'#8a2a2a':'#2a4a7a',u:h>0?ss(0,.4,h):1});
 camPath(u,[-1.4,2.4,3.4],[-1.0,1.4,2.2],[-.9,.6,-1.6],[-.9,.5,-1.6],[68,62],.03);const k=h>0?Math.max(0,1-h/.5):0;cam.position.x+=Math.sin(t*53)*.2*k;cam.position.y+=Math.sin(t*41)*.07*k;
 if(h>0){fx.crack={p:[-.9,.05,-1.6],a:clamp(h*3),seed:4};fx.flash=Math.max(0,1-h/.25)}fx.draw=h>0?K.big('0',nol,kak-.05,'#ff5a5a',320,.14):null}},
{id:'sad',t0:kak,t1:S('s07'),in:'whipL',out:'whipUp',f(t,u){river(t,{dog:'sad0',x:0,z:.4});camPath(u,[0,4.5,6],[0,2.0,3.2],[0,1.0,.4],[0,1.1,.4],[56,58],.04*(1-u))}},
{id:'rule',t0:S('s07'),t1:otk,in:'whipUp',out:'whipL',f(t,u){table(t,[0,0,0],null,lerp(3.4,2.6,u),lerp(2.6,1.6,u));top(u,-.6,.2,11.5,9.5,0,0,58);fx.draw=K.big('ПРАВИЛО',S('s07')+.05,otk-.05,'#ffffff',150,.13)}},
{id:'q1',t0:otk,t1:nm,in:'whipL',out:'whipR',f(t,u){table(t,[1,0,0],'#7dff9a',lerp(2.2,-.4,ease(u)),lerp(1.2,-.6,ease(u)));top(u,.3,-.3,7.5,6.4,-.2,-.6,58);fx.tags=[{txt:'ОТКУДА ПРИБЫЛЬ?',t:otk,xy:[.5,.12]}]}},
{id:'q3',t0:nm,t1:S('s08'),in:'whipR',out:'whipUp',f(t,u){table(t,[1,1,2],'#7dff9a',-.4,2.4);top(u,-.2,.4,7.0,6.0,0,1.7,58);fx.tags=[{txt:'НЕ МОГУТ — ОТРАЖЕНИЕ',t:nm+.05,xy:[.5,.12]}]}},
{id:'sum',t0:S('s08'),t1:S('s09'),in:'whipUp',out:'whipR',f(t,u){river(t,{dog:'happy1',x:0,z:lerp(1.6,3.0,u),walk:1,sign:1});const a=lerp(-.5,.4,u);cam.position.set(Math.sin(a)*5,lerp(1.3,1.9,u),2.6+Math.cos(a)*5);cam.lookAt(-.4,1.3,2.8);cam.fov=60;cam.updateProjectionMatrix();
 fx.draw=K.big('ВЕРНОЕ ≠ «×2»',ver,S('s09')-.05,'#7dff9a',140,.13)}},
{id:'next',t0:S('s09'),t1:dur,in:'whipR',out:null,f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
];
return shots};
