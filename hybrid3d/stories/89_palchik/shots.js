import {kit} from '/lib_ru.js';
// 89 Мальчик-с-пальчик (Перро): в первый раз бросал по дороге белые камешки и вернулся домой; во второй раз — хлебные крошки, их склевали птицы.
// Деньги: копить «что останется» = крошки (кофе, доставка, подписки склюют); камешки = автоперевод в день зарплаты.
// Расчёт: 10% × 12 месяцев = 120% месячной зарплаты > 1 зарплаты за год. Правило: сначала отложи, потом трать.
// Цветовая идея: тёмно-зелёный лес → белые светящиеся камешки → серо-красные «крошки» → спокойный бирюзовый копилки.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',TEAL='#2ab0a0';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// мальчик (своя рисовка): огромная круглая голова, вихор, красная рубашка, синие штанишки
const boy=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const hx=.5,hy=.3;
 c.fillStyle='#2a4a9a';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.07),h*.72);c.lineTo(w*(.5+s*.12),h*.95);c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(w*(.5+s*.14),h*.96,w*.06,h*.02,0,0,7);c.fill()}
 c.fillStyle='#d8302a';c.beginPath();c.roundRect(w*.36,h*.5,w*.28,h*.24,20);c.fill();c.stroke();
 const arm=mood==='throw'?[[.3,.6,.16,.44],[.64,.56,.8,.66]]:mood==='shock'?[[.36,.56,.2,.4],[.64,.56,.8,.4]]:[[.36,.56,.28,.74],[.64,.56,.72,.74]];
 arm.forEach(a=>{c.beginPath();c.moveTo(w*a[0],h*a[1]);c.lineTo(w*a[2],h*a[3]);c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*a[2],h*a[3],8,0,7);c.fill()});
 if(mood==='throw'){c.fillStyle='#ffffff';c.beginPath();c.arc(w*.83,h*.66,w*.035,0,7);c.fill();c.lineWidth=5;c.stroke();c.lineWidth=9}
 c.fillStyle='#ffd8b0';c.beginPath();c.arc(w*hx,h*hy,w*.24,0,7);c.fill();c.stroke();
 c.fillStyle='#b8742a';c.beginPath();c.moveTo(w*(hx-.24),h*hy);c.quadraticCurveTo(w*(hx-.2),h*(hy-.2),w*hx,h*(hy-.19));c.quadraticCurveTo(w*(hx+.22),h*(hy-.2),w*(hx+.24),h*hy);c.quadraticCurveTo(w*(hx+.1),h*(hy-.1),w*hx,h*(hy-.11));c.quadraticCurveTo(w*(hx-.12),h*(hy-.1),w*(hx-.24),h*hy);c.fill();c.stroke();
 c.beginPath();c.moveTo(w*hx,h*(hy-.19));c.quadraticCurveTo(w*(hx+.06),h*(hy-.27),w*(hx+.1),h*(hy-.24));c.stroke();
 for(const s of[-1,1]){const ex=w*(hx+s*.09),ey=h*(hy-.01);c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.05,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*(mood==='shock'?.015:.025),0,7);c.fill();c.lineWidth=9}
 c.fillStyle='#ff9a8a';c.globalAlpha=.6;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.15),h*(hy+.06),w*.035,0,7);c.fill()}c.globalAlpha=1;
 if(mood==='shock'){c.fillStyle='#7a1a1a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.05,h*.035,0,0,7);c.fill();c.stroke()}
 else{c.beginPath();c.moveTo(w*(hx-.08),h*(hy+.08));c.quadraticCurveTo(w*hx,h*(hy+.14),w*(hx+.08),h*(hy+.08));c.stroke()}};
// птица (своя рисовка): тёмная, клюёт; down=клюв вниз
const bird=(down)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=8;c.fillStyle='#3a3a4a';
 c.beginPath();c.ellipse(w*.45,h*.62,w*.28,h*.2,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(w*.2,h*.6);c.lineTo(w*.04,h*.5);c.lineTo(w*.1,h*.7);c.closePath();c.fill();c.stroke();
 const hx=down?.74:.72,hy=down?.62:.38;c.beginPath();c.arc(w*hx,h*hy,w*.14,0,7);c.fill();c.stroke();
 c.fillStyle='#f0a020';c.beginPath();if(down){c.moveTo(w*(hx+.06),h*(hy+.1));c.lineTo(w*(hx+.12),h*(hy+.3));c.lineTo(w*(hx+.14),h*(hy+.06))}else{c.moveTo(w*(hx+.12),h*(hy-.03));c.lineTo(w*(hx+.27),h*(hy+.03));c.lineTo(w*(hx+.12),h*(hy+.08))}c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.arc(w*(hx+.04),h*(hy-.03),w*.04,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+.05),h*(hy-.03),w*.02,0,7);c.fill();
 c.lineWidth=6;c.beginPath();c.moveTo(w*.4,h*.8);c.lineTo(w*.38,h*.98);c.moveTo(w*.52,h*.8);c.lineTo(w*.52,h*.98);c.stroke()};
const BOY={};for(const md of['walk','throw','shock'])BOY[md]=drawn(.75,1.0,boy(md));
const BI=[];for(let i=0;i<5;i++)BI.push([drawn(.7,.6,bird(0)),drawn(.7,.6,bird(1))]);
const BB=[...Object.values(BOY),...BI.flat()];BB.forEach(m=>{scene.add(m);m.visible=false});
// ---------- 1. лес: тропинка, камешки, крошки, дом
const gF=new THREE.Group();
gF.add(Object.assign(plane(300,300,lam('#3a7a3a'),0,0,0,-PI/2),{receiveShadow:true}));
const path=plane(30,1.6,lam('#c8a878'),2,.02,0,-PI/2);path.receiveShadow=true;gF.add(path);
for(let i=0;i<70;i++){const R=rng(100+i);const x=-25+R()*55,z=(R()<.5?-1:1)*(1.8+R()*12);const tr=new THREE.Group();tr.add(cyl(.18,1.4,'#5a3a1a',0,.7,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(.9+R()*.4,2.4+R(),7),lam(['#1f5a2a','#2a6a32','#174a24'][i%3],{flatShading:true}));cr.position.y=2.4;tr.add(cr);tr.position.set(x,0,z);tr.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gF.add(tr)}
const house=new THREE.Group();house.add(box(2.6,1.8,2.2,'#f0d8a0',0,.9,0));const hr=new THREE.Mesh(new THREE.ConeGeometry(2.1,1.3,4),lam('#a83a2a'));hr.rotation.y=PI/4;hr.position.y=2.45;house.add(hr);house.add(box(.6,1.0,.05,'#6a3a1a',0,.5,1.12));const win=plane(.6,.5,new THREE.MeshBasicMaterial({color:'#ffd860'}),.8,1.1,1.12);house.add(win);
house.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});house.position.set(15,0,-1.6);gF.add(house);
const PX0=-10,PXN=13;const pebX=(i)=>PX0+i*.9;const pebZ=(i)=>Math.sin(i*1.3)*.35;const NP=26;
const peb=[];for(let i=0;i<NP;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),new THREE.MeshLambertMaterial({color:'#ffffff',emissive:'#bfe8ff',emissiveIntensity:.0}));m.scale.y=.7;m.position.set(pebX(i),.09,pebZ(i));m.castShadow=true;gF.add(m);peb.push(m)}
const crm=[];for(let i=0;i<NP;i++){const m=box(.1,.07,.08,'#e8c070',pebX(i),.05,pebZ(i)+.1);gF.add(m);crm.push(m)}
const fol=[];
gF.add(new THREE.HemisphereLight('#fff','#4a6a3a',2.9));sunRig(gF,[-10,30,12],[0,0,0],'#fff0d0',2.5,30);addSet('forest',gF);
const bx=(t,t0,t1)=>lerp(PX0,PXN,clamp((t-t0)/(t1-t0)));
// mode: 'peb' — камешки ложатся за мальчиком; 'crumb' — крошки, птицы склёвывают после tEat
const forest=(t,{mode='peb',x=0,mood='walk',drop=0,tEat=1e9,glow=0,bg='#8ac8e8',night=0,showBoy=true}={})=>{gF.visible=true;scene.background=new THREE.Color(bg).lerp(new THREE.Color('#1a2a4a'),night);
 peb.forEach((m,i)=>{m.visible=mode==='peb'&&pebX(i)<=x+drop;m.material.emissiveIntensity=glow});
 crm.forEach((m,i)=>{const eaten=t>tEat+i*.06;m.visible=mode==='crumb'&&pebX(i)<=x+drop&&!eaten});
 BI.forEach((b,j)=>{b[0].visible=b[1].visible=false;if(mode!=='crumb'||t<tEat-.6)return;const k=clamp((t-tEat+.6)/.6);const tx=x-1.2-j*1.3;const pk=Math.sin(t*14+j)>0?1:0;const m=b[k<1?0:pk];m.visible=true;m.position.set(tx+.2,(1-k)*3,pebZ(j)+.5-(j%2)*.9)});
 if(showBoy){const m=BOY[mood];m.visible=true;m.position.set(x,Math.abs(Math.sin(t*9))*.05,.15)}};
// ---------- 2. комната: кошелёк и «крошки»-траты
const rK=K.room('rK89','#6a8a8a');
const tw=K.tower(GOLD,1.3,-1.6);rK.g.add(tw.g);
const SP=[['КОФЕ',-2.0,3.0],['ДОСТАВКА',1.9,2.7],['ПОДПИСКИ',-1.6,1.9]].map(([s,x,y],i)=>{const m=K.stand(1.6,.6,'#fff8e8',[{t:s,s:64,y:.55,c:RED}],x,y,-3.93);m.rotation.z=(i-1)*.08;m.visible=false;rK.g.add(m);return m});
const cdeb=coins(rK.g,24,900);
function coins(g,n,seed){const a=[];const geo=new THREE.CylinderGeometry(.1,.1,.03,16);for(let i=0;i<n;i++){const R=rng(seed+i);const m=new THREE.Mesh(geo,lam(GOLD));m.castShadow=true;m.userData={v:[(R()-.5)*5,2+R()*4,(R()-.5)*4],r:R()*12};m.visible=false;g.add(m);a.push(m)}return a}
const man=new Puppet('man',1.75);scene.add(man.m);man.hide();
const room=(t,{n=10,sp=0,red=0,boom=-1}={})=>{resetRoom(rK);rK.col(red,RED);tw.set(n);SP.forEach((m,i)=>{const on=clamp(sp*3-i);m.visible=on>0;m.scale.setScalar(Math.max(.01,1+(1-on)*.8))});
 man.pose(-.5,-1.2,{expr:boom>0&&t>boom?'shock':(red>.3?'neutral':'smile'),col:'#3a8a6a',aR:[1.2,.6],propR:'cup',aL:[.4,.3],blink:blink(t)});
 cdeb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(1.3+v[0]*k*.4,Math.max(.02,1.6+v[1]*k-4.9*k*k),-1.6+v[2]*k*.4);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 3. телефон сверху: автоперевод
const gP=new THREE.Group();
gP.add(Object.assign(plane(40,40,lam('#2a6a7a'),0,0,0,-PI/2),{receiveShadow:true}));
const scr=(c,w,h,k)=>{c.fillStyle='#f4f8fa';c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.font='800 64px Pop';c.fillText('ДЕНЬ ЗАРПЛАТЫ',w/2,110,w-60);
 c.fillStyle='#e0f0ee';c.beginPath();c.roundRect(50,200,w-100,240,30);c.fill();c.strokeStyle=INK;c.lineWidth=6;c.stroke();c.fillStyle=INK;c.font='800 60px Pop';c.fillText('ЗАРПЛАТА',w/2,270);c.font='800 110px Pop';c.fillText('100%',w/2,370);
 c.fillStyle=TEAL;c.beginPath();c.moveTo(w/2-60,480);c.lineTo(w/2+60,480);c.lineTo(w/2,580);c.closePath();c.fill();
 c.fillStyle=TEAL;c.beginPath();c.roundRect(50,620,w-100,300,30);c.fill();c.stroke();c.fillStyle='#fff';c.font='800 60px Pop';c.fillText('КОПИЛКА',w/2,700);c.font='800 150px Pop';c.fillText('10%',w/2,820);
 c.fillStyle=INK;c.font='800 50px Pop';c.fillText('АВТОПЕРЕВОД',w/2,1010)};
const phT=canvasTex(700,1100,(c,w,h)=>scr(c,w,h));
const ph=box(3.0,.3,4.8,'#20222a',0,.15,0);ph.castShadow=true;gP.add(ph);gP.add(plane(2.7,4.3,lam('#fff',{map:phT}),0,.31,0,-PI/2));
gP.add(new THREE.HemisphereLight('#fff','#4a8a8a',2.8));sunRig(gP,[-5,24,6],[.5,0,0],'#fff4e0',2.2,10);addSet('phone89',gP);
const phone=(bg='#1a4a5a')=>{gP.visible=true;scene.background=new THREE.Color(bg)};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 4. 12 месяцев: столбики копилки
const gG=new THREE.Group();
gG.add(Object.assign(plane(140,140,lam('#d0f0ec'),0,0,0,-PI/2),{receiveShadow:true}));
const cols=[];for(let i=0;i<12;i++){const b=box(.5,1,.5,TEAL,-3.3+i*.6,.5,0);b.castShadow=true;gG.add(b);cols.push(b)}
const zp=box(.5,1,.5,GOLD,4.2,.5,0);zp.castShadow=true;gG.add(zp);const zl=K.stand(2.2,.6,'#fff8e8',[{t:'1 ЗАРПЛАТА',s:66,y:.55}],4.2,.35,.9);gG.add(zl);
const big=K.stand(4.2,1.4,TEAL,[{t:'10% × 12 = 120%',s:120,y:.55,c:'#ffffff'}],.45,4.7,0);gG.add(big);
gG.add(new THREE.HemisphereLight('#fff','#8ab8b0',3.0));sunRig(gG,[-8,18,10],[0,0,0],'#fff0d0',2.4,12);addSet('grow89',gG);
const grow=(t,k,bk=0,bg='#bfe8e2')=>{gG.visible=true;scene.background=new THREE.Color(bg);const H1=.3;cols.forEach((b,i)=>{const on=clamp(k*12-i);const h=H1*(i+1)*on+.01;b.scale.y=h;b.position.y=h/2});const hz=H1*10;zp.scale.y=hz;zp.position.y=hz/2;big.visible=bk>0;big.scale.setScalar(Math.max(.01,bk))};
// ---------- 5. правило
const tR=K.makeTable('tR89','ПРАВИЛО',[['СНАЧАЛА ОТЛОЖИ','в день зарплаты'],['ПОТОМ ТРАТЬ','то, что осталось']],'#b58a5e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','СПОСОБ, КОТОРЫЙ КОПИТ САМ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','СКУПОЙ И ЕГО КЛАД',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const mp=T('Мальчик-с-пальчик'),zn=T('знает,'),vp=T('В первый раз'),bk=T('белые камешки'),vd=T('и вернулся домой.'),vv=T('Во второй раз'),hk=T('хлебные крошки —'),sp=T('их склевали птицы.'),
 ck=T('это крошки:'),kd=T('кофе, доставка'),ps=T('и подписки'),sv=T('склюют всё.'),ap=T('это автоперевод'),dz=T('в день зарплаты.'),p10=T('10% сразу'),ig=T('и за год'),sb=T('соберёшь больше'),cz=T('целой зарплаты.'),
 so=T('сначала отложи,'),pt=T('потом трать,'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const X1=(t)=>bx(t,vp-.3,vv);const X2=(t)=>lerp(PX0,2,clamp((t-vv)/(S('s04')-vv)));
const shots=[
{id:'hook',t0:0,t1:mp,out:'whipR',f(t,u){forest(t,{mode:'crumb',x:0,mood:'shock',tEat:-.5,bg:'#8aa8c0'});camPath(u,[.1,1.0,4.8],[-.2,.9,4.0],[-.6,.6,0],[-.7,.55,0],[56,52],.03);fx.draw=K.hook(['СОБИРАЛСЯ ОТЛОЖИТЬ,','А ОПЯТЬ НОЛЬ?'],-1,mp-.05,['#ffffff','#ffd23f'])}},
{id:'hero',t0:mp,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){forest(t,{mode:'peb',x:-4,mood:'walk'});camPath(u,[-2.4,.5,3.2],[-3.2,.7,2.2],[-4,.5,0],[-4,.55,0],[56,50],.03);fx.draw=K.big('МАЛЬЧИК-С-ПАЛЬЧИК',mp+.05,S('s02')-.05,'#ffd23f',110,.13)}},
{id:'promise',t0:S('s02'),t1:vp,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'pebbles',t0:vp,t1:vd,in:'whipL',out:'whipUp',f(t,u){const x=X1(t);forest(t,{mode:'peb',x,mood:'throw',glow:ss(bk,bk+.4,t)*.8});linPath(u,[x-1.5,.8,3.0],[x-1.0,.9,2.8],[x,.5,0],[x,.5,0],[54,54],0);fx.tags=[{txt:'БЕЛЫЕ КАМЕШКИ',t:bk,xy:[.5,.12]}]}},
{id:'home',t0:vd,t1:vv,in:'whipUp',out:'whipR',f(t,u){const x=X1(t);forest(t,{mode:'peb',x,mood:'walk',glow:.9,night:.5,bg:'#5a7aa0'});linPath(u,[-6,13,14],[6,9,10],[2,0,0],[12,1,-1],[58,52],.04);fx.draw=K.big('ДОМА!',vd+.2,vv-.05,'#ffffff',200,.15)}},
{id:'crumbs',t0:vv,t1:sp,in:'whipR',out:'whipL',f(t,u){const x=X2(t);forest(t,{mode:'crumb',x,mood:'throw',bg:'#a8b8c8'});const a=lerp(-.6,.3,u);cam.position.set(x+Math.sin(a)*3.2,lerp(1.6,1.0,ease(u)),Math.cos(a)*3.2);look(x,.4,0,56);fx.tags=[{txt:'ХЛЕБНЫЕ КРОШКИ',t:hk,xy:[.5,.12]}]}},
{id:'birds',t0:sp,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){const x=X2(t);forest(t,{mode:'crumb',x,mood:'shock',tEat:sp+.2,bg:'#8a9aaa',night:.2});camPath(u,[x-4.2,1.3,4.6],[x-2.8,1.0,3.8],[x-3,.4,0],[x-2.6,.4,0],[56,52],-.03);fx.draw=K.big('СКЛЕВАЛИ',sp+.3,S('s04')-.05,'#ff5a3a',200,.15)}},
{id:'leftover',t0:S('s04'),t1:kd,in:'zoom',out:'whipR',f(t,u){room(t,{n:10});camPath(u,[-1.6,1.9,3.4],[-.6,1.8,2.4],[.2,1.3,-1.6],[.3,1.4,-1.7],[60,56],-.02);fx.draw=K.hook(['«ЧТО ОСТАНЕТСЯ»','= КРОШКИ'],S('s04')+.05,kd-.05,['#ffffff','#ffd23f'])}},
{id:'spend',t0:kd,t1:S('s05'),in:'whipR',out:'zoom',f(t,u){const k=ss(kd,sv,t);room(t,{n:Math.round(10*(1-k)),sp:ss(kd,ps+.4,t),red:ss(ps,sv+.3,t)*.7,boom:sv+.1});const a=lerp(.5,-.3,u);cam.position.set(Math.sin(a)*3.6,lerp(1.4,2.2,ease(u)),-1.0+Math.cos(a)*3.6);look(.4,1.5,-2.0,58);shake(t,sv+.1,.2,.7);const h=t-sv-.1;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.3,.02,-1.0],a:clamp(h*3),seed:89}}fx.draw=K.big('СКЛЮЮТ ВСЁ',sv,S('s05')-.05,'#ffffff',170,.13)}},
{id:'auto',t0:S('s05'),t1:p10,in:'zoom',out:'whipL',f(t,u){phone();topv(u,-.3,.15,10.5,8.2,0,0,0,60);fx.draw=K.hook(['КАМЕШКИ =','АВТОПЕРЕВОД'],S('s05')+.05,p10-.05,['#ffffff','#7ae0d0'])}},
{id:'ten',t0:p10,t1:ig,in:'whipL',out:'whipUp',f(t,u){phone('#0e3a44');topv(u,.2,-.15,6.4,5.0,0,0,1.0,58);shake(t,p10+.05,.05,.3)}},
{id:'year',t0:ig,t1:S('s06'),in:'whipUp',out:'whipR',f(t,u){const k=ss(ig,cz,t);grow(t,k,ss(cz-.2,cz+.15,t));linPath(u,[-2,3.0,17],[2.0,3.4,16],[.45,3.0,0],[.45,3.2,0],[58,58],.03);fx.watch={v:Math.min(12,k*12),max:12,x:.2,y:.47,lab:'МЕС'};fx.draw=K.hook(['БОЛЬШЕ ЦЕЛОЙ','ЗАРПЛАТЫ'],sb,S('s06')-.05,['#ffffff','#ffd23f'])}},
{id:'rule',t0:S('s06'),t1:S('s07'),in:'whipR',out:'whipL',f(t,u){table([t>so-.1?1:0,t>pt-.1?1:0],'#7ae0d0','#cfeee8');topv(u,-.3,.25,10.6,9.0,.6,0,-.2,60);shake(t,pt,.05,.3);fx.draw=K.hook(['СНАЧАЛА ОТЛОЖИ,','ПОТОМ ТРАТЬ'],so,S('s07')-.05,['#ffffff','#7ae0d0'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){forest(t,{mode:'peb',x:PXN,mood:'walk',glow:.9,night:.4,bg:'#6a8ab0'});camPath(u,[10.5,1.4,4.2],[11.5,1.2,3.4],[13,.8,0],[13.2,.8,-.3],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});man.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
