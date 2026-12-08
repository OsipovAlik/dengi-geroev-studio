import {kit} from '/lib_ru.js';
// 88 Скупой рыцарь (Пушкин): барон сыплет золото в шестой сундук («в сундук ещё неполный»), сын Альберт живёт в долгах у ростовщика,
// барон умирает со словами «Ключи, ключи мои!»; деньги: копить без цели = сундук.
// Расчёт: подушка на 3 месяца расходов; если откладывать 20% зарплаты, расходы = 80%, подушка = 3 × 80% = 240% зарплаты, 240/20 = 12 месяцев ≈ год.
// Цветовая идея: холодный сине-серый подвал → золото сундуков → красный долг → спокойный зелёный «цели с именем».
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GRN='#4ab86a',BLUE='#4a6a9a';
// сундук: корпус, обручи, крышка на петле; open 0..1
const chest=(col='#7a4a22')=>{const g=new THREE.Group();const body=box(1.2,.7,.8,col,0,.35,0);body.castShadow=true;body.receiveShadow=true;g.add(body);
 g.add(box(1.24,.1,.84,'#d8a83a',0,.12,0),box(1.24,.1,.84,'#d8a83a',0,.58,0));const gold=box(1.1,.06,.7,GOLD,0,.66,0);g.add(gold);
 const piv=new THREE.Group();piv.position.set(0,.7,-.4);const lid=box(1.2,.22,.8,col,0,.11,.4);lid.castShadow=true;piv.add(lid);piv.add(box(1.24,.06,.84,'#d8a83a',0,.2,.4));g.add(piv);
 const lock=box(.18,.22,.04,'#d8a83a',0,.55,.42);g.add(lock);return{g,piv,gold,set(o){piv.rotation.x=-o*1.9;gold.visible=o>.05}}};
const coinGeo=new THREE.CylinderGeometry(.09,.09,.025,16);const coinMat=lam(GOLD);
const coins=(g,n,seed)=>{const a=[];for(let i=0;i<n;i++){const R=rng(seed+i);const m=new THREE.Mesh(coinGeo,coinMat);m.castShadow=true;m.userData={v:[(R()-.5)*4,2+R()*4,(R()-.5)*4],r:R()*12,d:R()*.6};m.visible=false;g.add(m);a.push(m)}return a};
// ---------- 1. сундуки сверху (камень, свеча)
const gT=new THREE.Group();
const stoneT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#4a5468';c.fillRect(0,0,w,h);c.strokeStyle='rgba(20,20,30,.6)';c.lineWidth=4;for(let y=0;y<8;y++)for(let x=0;x<4;x++){c.strokeRect(x*128+(y%2)*64,y*64,128,64)}},{wrap:true});stoneT.repeat.set(10,10);
gT.add(Object.assign(plane(40,40,lam('#fff',{map:stoneT}),0,0,0,-PI/2),{receiveShadow:true}));
const CH=[];for(let i=0;i<6;i++){const c=chest();c.g.position.set((i%3-1)*1.7,0,Math.floor(i/3)*1.4-.7);gT.add(c.g);
 const n=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:label(128,128,'#f6f2e6',[{t:String(i+1),s:96,y:.55}],{border:INK,bw:8})}));n.rotation.x=-PI/2;n.position.set(0,.235,.4);c.piv.children[0].add(n);n.position.set(0,.15,0);CH.push(c)}
const fallC=coins(gT,30,500);
gT.add(new THREE.HemisphereLight('#fff','#4a5468',2.8));sunRig(gT,[-5,24,6],[.5,0,0],'#ffe8c0',2.3,10);addSet('tbl88',gT);
const tbl=(t,{open6=1,pour=-1,bg='#1a2234'}={})=>{gT.visible=true;scene.background=new THREE.Color(bg);CH.forEach((c,i)=>c.set(i===5?open6:0));
 const p=CH[5].g.position;fallC.forEach((m,i)=>{if(pour<0){m.visible=false;return}const k=((t-pour)*.9+m.userData.d)%1;m.visible=t>pour;m.position.set(p.x+Math.sin(i*2.1)*.25,.7+(1-k)*2.2,p.z+Math.cos(i*1.7)*.2);m.rotation.set(t*4+i,i,0)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 2. подвал барона
const rC=K.room('rC88',BLUE);
const CC=[];for(let i=0;i<5;i++){const c=chest(['#7a4a22','#6a3a1a'][i%2]);c.g.position.set(-2.2+i*1.1,0,-2.9+(i%2)*.35);c.g.scale.setScalar(.8);rC.g.add(c.g);CC.push(c)}
const candle=new THREE.Group();candle.add(cyl(.08,.5,'#f6f2e6',0,.25,0),cyl(.18,.05,'#d8a83a',0,.02,0));const flame=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:'#ffd23f'}));flame.position.y=.58;flame.scale.y=1.6;candle.add(flame);candle.position.set(2.2,.75,-1.6);rC.g.add(candle);
rC.g.add(box(.7,.75,.7,'#5a3a22',2.2,.375,-1.6));
const kdeb=coins(rC.g,26,800);
const baron=new Puppet('big',1.75);scene.add(baron.m);baron.hide();
const cellar=(t,{gold=0,red=0,fall=-1,open=1,boom=-1}={})=>{resetRoom(rC);rC.col(gold,'#d8a83a');if(red>0)rC.col(red,RED);flame.scale.set(1+Math.sin(t*17)*.15,1.6+Math.sin(t*23)*.3,1);
 CC.forEach((c,i)=>c.set(open*(.6+.4*Math.sin(i))));
 const h=fall<0?-1:t-fall;baron.pose(-.3,-1.2,{expr:h>0?'shock':(gold>.5?'smile':'sly'),col:'#5a2a6a',hair:'#d8d8d8',tie:GOLD,lean:h>0?Math.min(1,h*2)*.5:0,aR:h>0?[2.4,.2]:[1.3,.8],propR:'key',aL:h>0?[2.0,.3]:[.4,.3],blink:blink(t)});
 kdeb.forEach((m,i)=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(-.3+v[0]*k*.5,Math.max(.02,1.2+v[1]*k-4.9*k*k),-1.6+v[2]*k*.4);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 3. комната сына: долги на стене
const rD=K.room('rD88','#8a6a5a');
const notes=[];[['ДОЛГ',-2.0,2.9],['ДОЛГ',1.9,2.6],['ДОЛГ',-1.6,1.7],['ДОЛГ',2.1,1.5],['ЗАЙМ',-2.4,2.3],['ЗАЙМ',1.5,3.4]].forEach(([s,x,y],i)=>{const m=K.stand(.9,.6,'#fff8e8',[{t:s,s:70,y:.55,c:RED}],x,y,-3.93);m.rotation.z=(rng(70+i)()-.5)*.3;m.visible=false;rD.g.add(m);notes.push(m)});
const son=new Puppet('man',1.7);scene.add(son.m);son.hide();
const sonRoom=(t,k)=>{resetRoom(rD);rD.col(clamp(k),RED);notes.forEach((m,i)=>{const on=clamp(k*7-i);m.visible=on>0;m.scale.setScalar(Math.max(.01,1+(1-on)*.8))});
 son.pose(0,-1.4,{expr:k>.5?'shock':'neutral',col:'#8a8a7a',tie:false,hair:'#c88a3a',aL:[.3,.2],aR:[2.2,1.6],blink:blink(t,.4)})};
// ---------- 4. банки с именами + месяцы
const gJ=new THREE.Group();
gJ.add(Object.assign(plane(140,140,lam('#d8f0d8'),0,0,0,-PI/2),{receiveShadow:true}));
const jar=(x,col,txt)=>{const g=new THREE.Group();const glass=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,2.4,28,1,true),new THREE.MeshLambertMaterial({color:'#cfeaff',transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));glass.position.y=1.2;g.add(glass);
 const fill=cyl(.74,1,col,0,0,0);fill.castShadow=true;g.add(fill);g.add(cyl(.86,.16,'#e8e8e8',0,2.45,0));const l=K.stand(2.0,.6,'#fff8e8',[{t:txt,s:70,y:.55}],0,1.7,.95);g.add(l);g.position.x=x;gJ.add(g);return{g,fill,set(k){const h=Math.max(.02,k*2.2);fill.scale.y=h;fill.position.y=h/2}}};
const J1=jar(-1.4,GOLD,'ПОДУШКА'),J2=jar(1.4,GRN,'ЦЕЛЬ');
const datT=K.stand(1.6,.9,RED,[{t:'ДАТА',s:44,y:.3,c:'#fff'},{t:'1 ИЮНЯ',s:60,y:.72,c:'#fff'}],1.4,3.2,0);gJ.add(datT);
const M3=K.stand(2.6,1.3,GOLD,[{t:'3 МЕСЯЦА',s:120,y:.38},{t:'РАСХОДОВ',s:80,y:.78}],-1.4,3.9,0);gJ.add(M3);
gJ.add(new THREE.HemisphereLight('#fff','#9ab89a',3.0));sunRig(gJ,[-8,18,10],[0,0,0],'#fff0d0',2.4,12);addSet('jars88',gJ);
const jars=(t,{a=0,b=0,dat=0,m3=0,bg='#bfe8c8'}={})=>{gJ.visible=true;scene.background=new THREE.Color(bg);J1.set(a);J2.set(b);datT.visible=dat>0;datT.scale.setScalar(Math.max(.01,dat));M3.visible=m3>0;M3.scale.setScalar(Math.max(.01,m3))};
// ---------- 5. правило
const tR=K.makeTable('tR88','ПРАВИЛО',[['НАЗОВИ ЦЕЛЬ','подушка, ремонт, мечта'],['ПОСТАВЬ ДАТУ','дошёл — потрать']],'#b58a5e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','КАК КОПИТЬ И ТРАТИТЬ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','МАЛЬЧИК-С-ПАЛЬЧИК',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const sr=T('Скупой рыцарь'),kt=T('копил так'),bs=T('Барон сыплет золото'),sh=T('в шестой сундук,'),rs=T('а родной сын'),dl=T('живёт в долгах.'),ub=T('Умер барон'),kl=T('«Ключи мои!»'),
 ds=T('это сундук:'),pn=T('пока не станут'),ch=T('чужими.'),im=T('имя.'),pp=T('Первое — подушка'),ot=T('откладывая 20%'),sb=T('соберёшь её'),vt=T('Второе —'),cd=T('цель с датой.'),
 nc=T('Назови цель,'),pd=T('поставь дату'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const shots=[
{id:'hook',t0:0,t1:sr,out:'whipR',f(t,u){tbl(t,{open6:ss(.3,1.2,t),pour:.6});topv(u,-.35,.2,8.4,7.0,0,0,0,60);fx.draw=K.hook(['КОПИШЬ, НО','СТРАШНО ТРАТИТЬ?'],-1,sr-.05,['#ffffff','#ffd23f'])}},
{id:'knight',t0:sr,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){cellar(t,{gold:ss(kt,kt+.6,t)*.6});camPath(u,[-1.6,.7,3.6],[-.6,1.4,2.4],[-.3,1.2,-1.4],[-.3,1.4,-1.6],[62,56],.03);fx.draw=K.big('СКУПОЙ РЫЦАРЬ',sr+.05,kt-.05,'#ffd23f',130,.13);if(t>=kt)fx.tags=[{txt:'ВСЮ ЖИЗНЬ',t:kt,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'zoom',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'pour',t0:S('s03'),t1:rs,in:'zoom',out:'whipL',f(t,u){tbl(t,{open6:1,pour:bs-.2,bg:'#2a2a1a'});const p=CH[5].g.position;topv(u,.4,-.3,6.8,5.2,p.x,0,p.z,58);fx.draw=K.big('СУНДУК №6',sh-.1,rs-.05,'#ffd23f',150,.13)}},
{id:'son',t0:rs,t1:ub,in:'whipL',out:'whipR',f(t,u){sonRoom(t,ss(rs+.2,ub-.3,t));const a=lerp(-.5,.4,u);cam.position.set(Math.sin(a)*3.4,lerp(1.2,1.7,ease(u)),-1.4+Math.cos(a)*3.4);cam.lookAt(0,1.35,-1.6);cam.fov=58;cam.updateProjectionMatrix();fx.draw=K.big('СЫН В ДОЛГАХ',dl-.05,ub-.05,'#ff5a3a',140,.13)}},
{id:'keys',t0:ub,t1:S('s04'),in:'whipR',out:'zoom',f(t,u){cellar(t,{gold:.6,fall:kl-.1,boom:kl});camPath(u,[.3,1.1,2.8],[-.2,1.3,1.9],[-.3,1.3,-1.2],[-.3,1.35,-1.2],[60,56],-.02);shake(t,kl,.2,.7);const h=t-kl;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[-.3,.02,-.4],a:clamp(h*3),seed:88}}fx.draw=K.big('«КЛЮЧИ!»',kl,S('s04')-.05,'#ffffff',240,.15)}},
{id:'chests',t0:S('s04'),t1:pn,in:'zoom',out:'whipUp',f(t,u){cellar(t,{gold:.3,open:.3});baron.hide();const a=lerp(.7,-.5,u);cam.position.set(Math.sin(a)*3.2,lerp(2.6,1.4,ease(u)),-2.8+Math.cos(a)*3.2);cam.lookAt(0,.5,-2.8);cam.fov=58;cam.updateProjectionMatrix();fx.draw=K.hook(['ДЕНЬГИ БЕЗ ЦЕЛИ','= СУНДУК'],S('s04')+.05,pn-.05,['#ffffff','#ffd23f'])}},
{id:'alien',t0:pn,t1:S('s05'),in:'whipUp',out:'whipL',f(t,u){cellar(t,{gold:.3,red:ss(ch-.1,ch+.4,t)*.8,open:1});baron.hide();camPath(u,[0,.6,1.2],[0,3.6,1.6],[0,.5,-2.8],[0,.3,-2.8],[60,64],0);shake(t,ch,.08,.4);fx.draw=K.big('ЧУЖИМИ',ch,S('s05')-.05,'#ff5a3a',220,.15)}},
{id:'names',t0:S('s05'),t1:ot,in:'whipL',out:'whipR',f(t,u){jars(t,{a:.1,b:.1});linPath(u,[-5.5,2.4,12.5],[3.5,2.8,11.5],[0,2.0,0],[0,2.1,0],[52,52],.03);fx.draw=K.hook(['ДАЙ КАЖДОЙ','СУММЕ ИМЯ'],im-.4,ot-.05,['#ffffff','#7ae08a'])}},
{id:'pillow',t0:ot,t1:vt,in:'whipR',out:'whipUp',f(t,u){const k=ss(ot,vt-.3,t);jars(t,{a:.1+k*.9,b:.1,m3:ss(pp,pp+.3,t)});camPath(u,[-1.4,2.0,10.5],[-1.4,2.6,9.0],[-1.4,2.4,0],[-1.4,2.7,0],[56,56],0);fx.watch={v:Math.min(12,k*12),max:12,x:.8,y:.56,lab:'МЕС'};fx.draw=K.big(t<sb?'20% ЗАРПЛАТЫ':'≈ ЗА ГОД',ot+.05,vt-.05,'#ffffff',120,.08)}},
{id:'goal',t0:vt,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){jars(t,{a:1,b:.1+ss(vt,S('s06'),t)*.6,dat:ss(cd-.1,cd+.25,t),m3:0});camPath(u,[4.2,2.4,9.5],[2.2,2.8,8.5],[1.4,2.2,0],[1.4,2.4,0],[54,54],-.03);fx.draw=K.hook(['ЦЕЛЬ','С ДАТОЙ'],vt+.05,S('s06')-.05,['#ffffff','#7ae08a'])}},
{id:'rule',t0:S('s06'),t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table([t>nc-.1?1:0,t>pd-.1?1:0],'#7ae08a','#cfeedd');topv(u,-.3,.25,10.6,9.0,.6,0,-.2,60);shake(t,pd,.05,.3);fx.draw=K.hook(['КОПИЛКА БЕЗ ИМЕНИ','— СУНДУК'],S('s06')+.3,nc-.05,['#ffffff','#ffd23f'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){tbl(t,{open6:1,bg:'#2a3a2a'});topv(u,.1,-.2,6.5,5.2,0,0,0,58)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){[baron,son].forEach(p=>p.hide());f.call(this,t,u)}});
return shots};
