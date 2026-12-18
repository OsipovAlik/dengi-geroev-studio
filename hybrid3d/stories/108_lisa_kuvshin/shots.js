import {kit} from '/lib_ru.js';
// 108 «Лиса и кувшин» (русская народная сказка): лиса сунула голову в кувшин с молоком, вытащить не смогла,
// пошла топить кувшин в реке — кувшин набрал воды и утянул её на дно.
// Деньги: минус 100 + ещё 200 «чтобы отыграться» = 300 под риском (100 + 200 = 300).
// Правило: заранее назначь предел потери; дошёл до него — отпусти кувшин и остановись.
// Цветовая идея: тёплое золотое поле (жадность) → холодная синяя река (убыток тянет) → красная тревога в комнате → спокойный зелёный план.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',BLUE='#3a7ac8',ORANGE='#f07a22';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- рисунки: лиса (свободная и с кувшином на голове), кувшин
const jugPath=(c,x,y,w,h)=>{c.beginPath();c.moveTo(x+w*.32,y);c.lineTo(x+w*.68,y);c.lineTo(x+w*.62,y+h*.18);c.quadraticCurveTo(x+w*1.05,y+h*.42,x+w*.8,y+h*.92);c.lineTo(x+w*.2,y+h*.92);c.quadraticCurveTo(x-w*.05,y+h*.42,x+w*.38,y+h*.18);c.closePath()};
const jugDraw=(c,x,y,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#b8643a';jugPath(c,x,y,w,h);c.fill();c.stroke();
 c.fillStyle='#d88a52';c.beginPath();c.ellipse(x+w*.4,y+h*.5,w*.08,h*.18,0,0,7);c.fill();
 c.strokeStyle=INK;c.lineWidth=10;c.beginPath();c.moveTo(x+w*.78,y+h*.25);c.quadraticCurveTo(x+w*1.02,y+h*.3,x+w*.86,y+h*.55);c.stroke();
 c.fillStyle='#f6f2e6';c.beginPath();c.ellipse(x+w*.5,y+h*.03,w*.18,h*.04,0,0,7);c.fill();c.stroke();
 c.strokeStyle='#7a3a1a';c.lineWidth=7;c.beginPath();c.moveTo(x+w*.22,y+h*.66);c.lineTo(x+w*.78,y+h*.66);c.stroke()};
const foxBody=(c,w,h,stuck)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;
 // хвост
 c.fillStyle=ORANGE;c.beginPath();c.moveTo(w*.62,h*.78);c.quadraticCurveTo(w*.98,h*.72,w*.94,h*.42);c.quadraticCurveTo(w*.86,h*.62,w*.6,h*.66);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.94,h*.42);c.quadraticCurveTo(w*.97,h*.5,w*.9,h*.56);c.quadraticCurveTo(w*.88,h*.48,w*.94,h*.42);c.fill();c.stroke();
 // тело и лапы
 c.fillStyle=ORANGE;c.beginPath();c.ellipse(w*.48,h*.72,w*.2,h*.16,0,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.ellipse(w*.46,h*.74,w*.09,h*.1,0,0,7);c.fill();
 c.fillStyle=INK;[[.36,.86],[.44,.88],[.54,.88],[.62,.86]].forEach(([a,b])=>{c.fillRect(w*a-w*.025,h*b,w*.05,h*.11)});
 if(stuck){jugDraw(c,w*.18,h*.04,w*.6,h*.56);
  // лапы тянут кувшин
  c.strokeStyle=INK;c.lineWidth=16;c.beginPath();c.moveTo(w*.34,h*.64);c.lineTo(w*.22,h*.48);c.moveTo(w*.6,h*.64);c.lineTo(w*.74,h*.48);c.stroke();return}
 // голова: большая, с ушами и белой мордой
 c.strokeStyle=INK;c.lineWidth=12;c.fillStyle=ORANGE;
 [[.3,-1],[.66,1]].forEach(([x,s])=>{c.beginPath();c.moveTo(w*(x-.09),h*.2);c.lineTo(w*(x+.02*s),h*.04);c.lineTo(w*(x+.1),h*.2);c.closePath();c.fill();c.stroke()});
 c.beginPath();c.arc(w*.48,h*.33,w*.25,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.28,h*.36);c.quadraticCurveTo(w*.48,h*.6,w*.68,h*.36);c.quadraticCurveTo(w*.48,h*.44,w*.28,h*.36);c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.arc(w*.48,h*.46,w*.035,0,7);c.fill();
 c.beginPath();c.arc(w*.39,h*.31,w*.03,0,7);c.fill();c.beginPath();c.arc(w*.57,h*.31,w*.03,0,7);c.fill()};
const FOX=drawn(1.1,1.25,(c,w,h)=>foxBody(c,w,h,false)),FOXJ=drawn(1.1,1.25,(c,w,h)=>foxBody(c,w,h,true));
const BB=[FOX,FOXJ];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// 3D-кувшин для вида сверху и для финала
const mkJug=()=>{const g=new THREE.Group();const pts=[[0,0],[.22,.02],[.3,.2],[.28,.42],[.16,.6],[.13,.7],[.17,.78]].map(([x,y])=>new THREE.Vector2(x,y));
 const body=new THREE.Mesh(new THREE.LatheGeometry(pts,40),lam('#b8643a',{side:THREE.DoubleSide}));body.castShadow=true;body.receiveShadow=true;g.add(body);
 const milk=cyl(.14,.02,'#fbf8ee',0,.7,0);g.add(milk);const ring=new THREE.Mesh(new THREE.TorusGeometry(.17,.025,8,40),lam('#5a2a12'));ring.rotation.x=PI/2;ring.position.y=.78;g.add(ring);
 const h=new THREE.Mesh(new THREE.TorusGeometry(.13,.03,8,30,PI),lam('#8a4422'));h.position.set(.27,.5,0);h.rotation.z=-PI/2;g.add(h);g.milk=milk;return g};
// ---------- 1. поле
const gF=new THREE.Group();const grass=plane(200,200,lam('#b8c84a'),0,0,0,-PI/2);grass.receiveShadow=true;gF.add(grass);
{const R=rng(81);for(let i=0;i<9;i++){const x=-14+i*3.6+R()*1.5,z=-9-R()*6;const s=cyl(.9,1.6,'#e8c04a',x,.8,z);gF.add(s);const top=new THREE.Mesh(new THREE.ConeGeometry(.95,.9,32),lam('#d8b03a'));top.position.set(x,2.05,z);top.castShadow=true;gF.add(top)}
 for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.8+R()*.4,20,14),lam('#4a8a3a'));b.position.set(-4+i*2.2+R(),.6,-4-R()*2);b.castShadow=true;b.receiveShadow=true;gF.add(b)}}
const jugF=mkJug();jugF.position.set(.55,0,-.2);gF.add(jugF);
gF.add(new THREE.HemisphereLight('#fff','#b8a870',3.0));sunRig(gF,[-8,16,10],[0,0,-1],'#fff0c8',2.6,14);addSet('field108',gF);
const field=(bg='#f2d88a',jug=1)=>{gF.visible=true;scene.background=new THREE.Color(bg);jugF.visible=!!jug;jugF.rotation.set(0,0,0);jugF.position.set(.55,0,-.2)};
// ---------- 2. река
const gR=new THREE.Group();const waterM=lam('#2a6ab0');const water=plane(80,80,waterM,0,0,0,-PI/2);water.receiveShadow=true;gR.add(water);
const bank=box(80,.5,30,'#8ab84a',0,.25,-19.5,{edge:false});gR.add(bank);
{const R=rng(18);for(let i=0;i<14;i++){const tr=cyl(.15,1.4,'#6a4a2a',-16+i*2.5,1.2,-7-R()*4);gR.add(tr);const cr=new THREE.Mesh(new THREE.ConeGeometry(.9,2.2,10),lam('#2a6a3a'));cr.position.set(tr.position.x,2.8,tr.position.z);cr.castShadow=true;gR.add(cr)}
 for(let i=0;i<12;i++){const r=new THREE.Mesh(new THREE.PlaneGeometry(1.2+R()*2,.06),new THREE.MeshBasicMaterial({color:'#8ac0f0'}));r.rotation.x=-PI/2;r.position.set(-8+R()*16,.01,-3+R()*8);gR.add(r)}}
const rings=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),new THREE.MeshBasicMaterial({color:'#e8f4ff',transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=.02;gR.add(m);return m});
const jugR=mkJug();gR.add(jugR);
const rHemi=new THREE.HemisphereLight('#fff','#6a8aa0',3.0);gR.add(rHemi);sunRig(gR,[-8,16,8],[0,0,-1],'#e8f0ff',2.4,14);addSet('river108',gR);
const river=(t,bg,rx=0,rz=-.6,rOn=0,jugY=-9)=>{gR.visible=true;scene.background=new THREE.Color(bg);rings.forEach((m,i)=>{const k=((t*.7+i/3)%1);m.position.x=rx;m.position.z=rz;m.scale.setScalar(.3+k*2.2);m.material.opacity=rOn*(1-k)*.9});jugR.position.set(rx,jugY,rz);jugR.rotation.set(.5,0,.3)};
// ---------- 3. комната: «отыграться»
const rM=K.room('rM108','#c8a04a');const tbl=box(2.4,.85,1.1,'#7a4a2a',.7,.425,-1.8);rM.g.add(tbl);
const tA=K.tower(RED,.2,-1.8),tB=K.tower(GOLD,1.4,-1.8);[tA,tB].forEach(o=>{o.g.position.y=.85;rM.g.add(o.g)});
const sA=K.stand(1.2,.5,'#fff',[{t:'−100',s:110,y:.55,c:RED}],.2,2.35,-1.75),sB=K.stand(1.2,.5,'#fff',[{t:'+200',s:110,y:.55,c:'#c88a00'}],1.4,2.35,-1.75);rM.g.add(sA,sB);
const man=new Puppet('man',1.7);scene.add(man.m);const PP=[man];
const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const guy=(t,x,z,o={})=>man.pose(x,z,{expr:'sly',col:'#3a6a9a',hair:'#3a2a1a',blink:bl(t),...o});
const roomM=(t,u,to,a=1,b=0)=>{resetRoom(rM);rM.col(u,to);tA.set(a);tB.set(b);sA.visible=a>0;sB.visible=b>0};
// ---------- 4. правило на столе
const tR=K.makeTable('tR108','ПРЕДЕЛ ПОТЕРИ',[['НАЗНАЧЬ ПРЕДЕЛ','заранее, до первой ставки'],['ДОШЁЛ ДО НЕГО','стоп, без «отыграться»'],['ОТПУСТИ КУВШИН','убыток не догоняют']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','КАК ВОВРЕМЯ ОСТАНОВИТЬСЯ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','СТАРИК И ЯБЛОНИ',0,9,24,16,9,'#9ae08a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const ls=T('Лиса из сказки'),tu=T('так и утонула.'),ss3=T('Лиса сунула голову'),av=T('а вытащить'),ns=T('не смогла.'),pt=T('Пошла топить его'),kv=T('Кувшин набрал воды —'),dno=T('на дно.'),
 m100=T('Минус 100 —'),otg=T('отыграться:'),st2=T('ставишь ещё 200.'),pr=T('Теперь под риском'),u300=T('уже 300.'),
 kr=T('Чем крепче'),gl=T('тем глубже'),pv=T('Правило:'),zn=T('заранее назначь'),dn=T('Дошёл до него —'),ok=T('отпусти кувшин'),io=T('и остановись.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:ls,out:'whipR',f(t,u){camPath(u,[.5,.55,3.6],[.3,.7,2.8],[0,.95,-.4],[0,.95,-.4],[58,54],.02);field('#f2d88a',0);show(FOXJ,0,0,-.3,1.05);FOXJ.position.x=Math.sin(t*9)*.06;
 fx.draw=K.hook(['ПОТЕРЯЛ 100?','ДОБАВИШЬ 200?'],-1,ls-.05,['#ffffff',GOLD])}},
{id:'tale',t0:ls,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){const a=lerp(.4,-.1,u);cam.position.set(Math.sin(a)*6,lerp(1.4,.9,u),-1.4+Math.cos(a)*6);look(0,.35,-1.4,50);river(t,'#9ac8e8',0,-.8,ss(tu,tu+.3,t),-9);
 show(FOXJ,0,lerp(.0,-.7,ss(tu-.1,S('s02'),t)),-.8,1);fx.tags=[{txt:'РУССКАЯ НАРОДНАЯ СКАЗКА',t:ls+.1,xy:[.5,.1]}];fx.draw=K.big('УТОНУЛА',tu,S('s02')-.05,'#ffffff',170,.2)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'zoom',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'milk',t0:S('s03'),t1:av,in:'zoom',out:'whipL',f(t,u){topv(u,-.6,.4,3.2,1.6,.55,.7,-.2,54);field('#f2d88a',1);show(FOX,-.55,.02,-.2,1);FOX.rotation.set(-PI/2,0,-PI/2+.1);
 fx.draw=K.big('МОЛОКО!',ss3+.2,av-.05,'#ffffff',170,.16)}},
{id:'stuck',t0:av,t1:S('s04'),in:'whipL',out:'whipR',f(t,u){const a=lerp(-.7,.5,u);cam.position.set(Math.sin(a)*3.0,lerp(.5,.8,u),-.3+Math.cos(a)*3.0);look(0,.85,-.3,56);field('#f2c87a',0);show(FOXJ,Math.sin(t*11)*.05,Math.abs(Math.sin(t*7))*.08,-.3,1.05);shake(t,ns,.08,.5);
 fx.draw=K.big('НЕ СНЯТЬ',ns,S('s04')-.05,RED,170,.16)}},
{id:'walk',t0:S('s04'),t1:kv,in:'whipR',out:'whipL',f(t,u){linPath(u,[-4,1.2,4.0],[-1.2,1.1,3.4],[-2.6,.6,-1.5],[0,.5,-1.2],[56,54],.02);river(t,'#9ac8e8',0,-.6,0,-9);
 const x=lerp(-3,0,ease(u));show(FOXJ,x,Math.abs(Math.sin(t*8))*.06+(x>-1.2?lerp(0,-.25,clamp((x+1.2)/1.2)):0),lerp(-2.4,-.6,ease(u)),1)}},
{id:'sink',t0:kv,t1:dno,in:'whipL',out:'whipUp',f(t,u){camPath(u,[1.8,.7,2.6],[1.0,.5,2.0],[0,.25,-.6],[0,.1,-.6],[56,52],-.03);river(t,'#6a9ac8',0,-.6,1,-9);rHemi.intensity=lerp(3,2.2,u);
 show(FOXJ,0,lerp(-.3,-.8,u),-.6,1)}},
{id:'down',t0:dno,t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){topv(u,.3,1.1,7.5,5.5,0,0,-.6,58);river(t,'#3a5a8a',0,-.6,1,-9);rHemi.intensity=1.8;const h=t-dno;if(h>0)fx.flash=Math.max(0,.8-h/.3);shake(t,dno,.2,.6);
 fx.draw=K.big('НА ДНО',dno,S('s05')-.05,'#bfe0ff',190,.16)}},
{id:'loss',t0:S('s05'),t1:otg,in:'zoom',out:'whipR',f(t,u){camPath(u,[-2.2,1.1,3.4],[-1.4,1.3,2.8],[.2,1.2,-1.6],[.3,1.25,-1.6],[58,56],.02);roomM(t,0,'#c8a04a',1,0);guy(t,-1.3,-1.4,{expr:t>m100?'shock':'neutral'});
 fx.draw=K.big('−100',m100,otg-.05,RED,260,.16)}},
{id:'bet',t0:otg,t1:pr,in:'whipR',out:'whipUp',f(t,u){const a=lerp(.35,-.15,u);cam.position.set(.3+Math.sin(a)*4.6,lerp(1.7,1.4,u),-1.6+Math.cos(a)*4.6);look(.3,1.25,-1.6,68);roomM(t,ss(otg,pr,t)*.4,'#e86a3a',1,Math.round(clamp((t-st2)/.5)*2));
 guy(t,-1.1,-1.3,{expr:'sly',aR:[1.2,.3],propR:'cash'});fx.draw=K.big('ОТЫГРАЮСЬ!',otg,st2+.2,GOLD,150,.16)}},
{id:'risk',t0:pr,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){const hit=u300+.1;camPath(u,[.8,2.6,3.2],[.6,1.5,2.4],[.8,1.0,-1.8],[.8,1.3,-1.8],[60,56],0);roomM(t,1,'#c82a2a',1,2);rM.hemi.intensity=2.6;
 guy(t,-1.2,-1.3,{expr:t>hit?'shock':'neutral',aL:t>hit?[2.2,.6]:[.2,.2],aR:t>hit?[2.2,.6]:[.2,.2],blink:0});shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[.8,2.2,-3.9],a:clamp(h*3),seed:108};rM.debris.visible=true}
 fx.draw=K.big('300 ПОД РИСКОМ',hit,S('s06')-.05,'#ffffff',130,.16)}},
{id:'pull',t0:S('s06'),t1:gl,in:'whipL',out:'whipR',f(t,u){topv(u,-.8,.6,9,6.5,0,0,-.6,58);river(t,'#2a4a7a',0,-.6,1,lerp(-.1,-.5,u));rHemi.intensity=2}},
{id:'deep',t0:gl,t1:S('s07'),in:'whipR',out:'zoom',f(t,u){const a=lerp(-1.2,-.3,u);cam.position.set(Math.sin(a)*12,lerp(5,8,u),-.6+Math.cos(a)*12);look(0,0,-.6,52);river(t,'#1a3a6a',0,-.6,1,-9);rHemi.intensity=1.8;
 fx.draw=K.big('УБЫТОК ТЯНЕТ',gl+.1,S('s07')-.05,'#bfe0ff',140,.16)}},
{id:'rule',t0:S('s07'),t1:dn,in:'zoom',out:'whipL',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table(tR,[t>zn?1:0,0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('ПРЕДЕЛ',zn+.3,dn-.05,GREEN,200,.1)}},
{id:'stop',t0:dn,t1:ok,in:'whipL',out:'whipR',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table(tR,[1,1,0],'#9ae08a','#e8f4d8');
 fx.draw=K.big('СТОП',dn+.1,ok-.05,RED,260,.12)}},
{id:'letgo',t0:ok,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){camPath(u,[1.4,.35,2.6],[.9,.45,2.0],[.4,.3,-.2],[.4,.3,-.2],[54,50],.02);field('#cfe8a8',1);const k=ss(ok,ok+.6,t);jugF.rotation.set(0,0,lerp(0,PI/2,k));jugF.position.set(lerp(.55,.75,k),lerp(0,.3,k),-.2);
 fx.draw=K.big('ОТПУСТИ',ok+.1,S('s08')-.05,'#ffffff',190,.18)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[-3,1.6,5],[-1.5,1.0,3.6],[0,.6,-1],[.3,.5,-.4],[56,52],-.02);field('#f8e0a0',1);jugF.rotation.set(0,0,PI/2);jugF.position.set(.75,.3,-.2)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1);m.rotation.set(0,0,0)});PP.forEach(p=>p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible&&m.rotation.x===0)face(m)})}});
return shots};
