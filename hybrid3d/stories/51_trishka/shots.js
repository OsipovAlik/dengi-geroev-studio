import {kit} from '/lib_ru.js';
// 51 Тришкин кафтан (Крылов): новый кредит, чтобы закрыть старый; 100 → 120 → 144 при переплате 20%; стоп новым займам, список долгов, сначала самый дорогой
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*220),Math.round(h*220),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.position.set(x,y,z);m.castShadow=true;return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- кафтан: st 0 = дыры на локтях, 1 = рукава укорочены и заплаты, 2 = рукава надставлены, полы отрезаны
const ST=[{s:1,tail:1,holes:1,patch:0,ext:0},{s:.55,tail:1,holes:0,patch:1,ext:0},{s:1,tail:.42,holes:1,patch:1,ext:1}];
const CF='#2f6aa8',CF2='#244f80',PT='#c8a040',SK='#f2c9a0';
const hole=(c,x,y,r)=>{c.fillStyle='#15131a';c.beginPath();for(let i=0;i<10;i++){const a=i/10*PI*2,rr=r*(i%2?.6:1);c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.8)}c.closePath();c.fill();c.fillStyle=SK;c.beginPath();c.arc(x,y,r*.35,0,7);c.fill()};
const caftan=(c,w,h,st,y0)=>{const S=ST[st];c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;
 const bodyL=h*.36*S.tail,sl=h*.32,top=h*y0;
 for(const sd of[-1,1]){const x0=w*(.5+sd*.22),x1=w*(.5+sd*.36);const L=sl*S.s;
  c.fillStyle='#4a8ad0';c.beginPath();c.moveTo(x0-sd*w*.0,top+h*.01);c.lineTo(x0+sd*w*.1,top+h*.02);c.lineTo(x1+sd*w*.06,top+L);c.lineTo(x1-sd*w*.05,top+L);c.closePath();c.fill();c.stroke();
  if(S.ext){c.fillStyle='#7ab0e0';c.beginPath();c.moveTo(x1-sd*w*.05,top+sl*.55);c.lineTo(x1+sd*w*.06,top+sl*.55);c.lineTo(x1+sd*w*.065,top+sl);c.lineTo(x1-sd*w*.055,top+sl);c.closePath();c.fill();c.stroke();c.setLineDash([12,10]);c.beginPath();c.moveTo(x1-sd*w*.05,top+sl*.55);c.lineTo(x1+sd*w*.06,top+sl*.55);c.stroke();c.setLineDash([])}
  c.fillStyle=SK;c.beginPath();c.arc(x1+sd*w*.005,top+L+h*.025,w*.045,0,7);c.fill();c.stroke();
  const ey=top+sl*.45,ex=lerp(x0+sd*w*.05,x1,.45);
  if(S.patch){c.fillStyle=PT;c.beginPath();c.roundRect(ex-w*.045,ey-h*.03,w*.09,h*.06,8);c.fill();c.stroke();c.setLineDash([8,8]);c.beginPath();c.roundRect(ex-w*.03,ey-h*.02,w*.06,h*.04,6);c.stroke();c.setLineDash([])}
  else if(S.holes)hole(c,ex,ey,w*.06)}
 c.fillStyle=CF;c.beginPath();c.moveTo(w*.3,top);c.lineTo(w*.7,top);c.lineTo(w*(.72+.06*S.tail),top+bodyL);c.lineTo(w*(.28-.06*S.tail),top+bodyL);c.closePath();c.fill();c.stroke();
 c.strokeStyle=CF2;c.lineWidth=8;c.beginPath();c.moveTo(w*.5,top+h*.02);c.lineTo(w*.5,top+bodyL-4);c.stroke();c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#d83a2a';c.fillRect(w*.3,top+h*.12,w*.4,h*.025);c.strokeRect(w*.3,top+h*.12,w*.4,h*.025);
 c.fillStyle='#ffd23f';for(let i=0;i<3;i++){c.beginPath();c.arc(w*.5,top+h*(.05+i*.035),w*.014,0,7);c.fill()}
 if(st===2){c.setLineDash([14,10]);c.beginPath();c.moveTo(w*.22,top+bodyL+4);c.lineTo(w*.78,top+bodyL+4);c.stroke();c.setLineDash([]);hole(c,w*.4,top+bodyL*.7,w*.03);hole(c,w*.62,top+h*.06,w*.028)}
 return top+bodyL};
const trishka=(st,mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;
 // ноги и сапоги
 for(const s of[-1,1]){c.fillStyle='#e6dcc8';c.fillRect(w*(.5+s*.09)-w*.05,h*.62,w*.1,h*.28);c.strokeRect(w*(.5+s*.09)-w*.05,h*.62,w*.1,h*.28);c.fillStyle='#4a2a18';c.beginPath();c.roundRect(w*(.5+s*.09)-w*.07+s*w*.02,h*.86,w*.14,h*.11,w*.04);c.fill();c.stroke()}
 caftan(c,w,h,st,.33);
 // голова
 const hy=.19,hr=.17;c.fillStyle=SK;c.beginPath();c.arc(w*.5,h*hy,w*hr*1.25,0,7);c.fill();c.stroke();
 c.fillStyle='#b8783a';c.beginPath();c.ellipse(w*.5,h*(hy-.085),w*.2,h*.055,0,0,7);c.fill();c.stroke();
 c.beginPath();c.ellipse(w*.5,h*(hy+.115),w*.1,h*.03,0,0,7);c.fill();c.stroke();
 const ey=hy+.005;for(const s of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(w*(.5+s*.085),h*ey,w*.045,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(.5+s*.085),h*ey,w*(mood==='shock'?.014:.02),0,7);c.fill()}
 if(mood==='sad'||mood==='worry'){c.beginPath();for(const s of[-1,1]){c.moveTo(w*(.5+s*.14),h*(ey-.03));c.lineTo(w*(.5+s*.04),h*(ey-.045))}c.stroke()}
 c.fillStyle='#e89a7a';c.beginPath();c.ellipse(w*.5,h*(hy+.035),w*.035,h*.022,0,0,7);c.fill();c.stroke();
 c.lineWidth=9;if(mood==='shock'){c.fillStyle='#7a1a1a';c.beginPath();c.ellipse(w*.5,h*(hy+.085),w*.04,h*.022,0,0,7);c.fill();c.stroke()}else{c.beginPath();if(mood==='sad'||mood==='worry')c.arc(w*.5,h*(hy+.11),w*.05,PI*1.2,PI*1.8);else c.arc(w*.5,h*(hy+.06),w*.06,PI*.2,PI*.8);c.stroke()}};
const MOODS=['happy','worry','shock','sad'];
const mkT=(g,sz=1)=>{const o={};[0,1,2].forEach(st=>MOODS.forEach(md=>{const m=drawn(1.25*sz,2.0*sz,trishka(st,md),0,0,0);g.add(m);o[st+md]=m}));return o};
const putT=(o,key,x,y,z,t)=>{Object.entries(o).forEach(([k,m])=>{m.visible=k===key;if(k===key){m.position.set(x,y+Math.abs(Math.sin(t*4))*.03,z);face(m)}})};
const hideT=(o)=>Object.values(o).forEach(m=>m.visible=false);
// ---------- изба (комната) с зеркалом и долговой доской
const rI=K.room('rI','#5a3a2a');
const TI=mkT(rI.g);
const mirror=new THREE.Group();mirror.add(box(1.3,2.2,.12,'#6a4428',0,0,0));mirror.add(plane(1.1,2.0,new THREE.MeshBasicMaterial({color:'#bfe0f0'}),0,0,.07));mirror.position.set(-2.0,1.6,-3.85);rI.g.add(mirror);
const debtSign=K.stand(1.8,.7,'#fff',[{t:'ДОЛГ',s:110,y:.55,c:'#d02a1a'}],1.6,2.9,-3.9);rI.g.add(debtSign);
const scis=new THREE.Group();const bl1=box(.9,.05,.12,'#c0c8d0',.45,0,0),bl2=box(.9,.05,.12,'#c0c8d0',.45,0,0);const p1=new THREE.Group(),p2=new THREE.Group();p1.add(bl1,cyl(.14,.05,'#d83a2a',-.15,0,.12));p2.add(bl2,cyl(.14,.05,'#d83a2a',-.15,0,-.12));scis.add(p1,p2);
const izba=(t,o={})=>{resetRoom(rI);rI.col(o.u||0,o.col||'#5a3a2a');hideT(TI);debtSign.visible=!!o.sign;if(o.st!=null)putT(TI,o.st+(o.mood||'happy'),o.x||0,1.0,o.z??-1.2,t)};
// ---------- стол сверху: кафтан и ножницы
const tC=K.makeTable('tC','',[]);tC.paper.visible=false;
const flat=[0,1,2].map(st=>{const m=drawn(4.2,6.0,(c,w,h)=>caftan(c,w,h,st,.08),0,.05,0);m.rotation.set(-PI/2,0,0);m.castShadow=false;tC.g.add(m);return m});
tC.g.add(scis);const thread=new THREE.Group();thread.add(cyl(.35,.5,'#e8e0d0',0,.25,0));thread.position.set(-2.6,0,-2.2);tC.g.add(thread);
const top=(u,a0,a1,h0,h1,cx=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,0,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
const cloth=(t,st,sx,sz,open)=>{tC.g.visible=true;scene.background=new THREE.Color('#e9c58c');flat.forEach((m,i)=>m.visible=i===st);scis.position.set(sx,.12,sz);scis.rotation.y=.5;const a=open*.35;p1.rotation.y=a;p2.rotation.y=-a};
// ---------- «банк»: башни долга 100 → 120 → 144
const rB=K.room('rB','#2a3a5a');
const tw=[K.tower('#d83a2a',-1.7,-2.2),K.tower('#d83a2a',0,-2.2),K.tower('#d83a2a',1.7,-2.2)];tw.forEach(x=>rB.g.add(x.g));
const tl=['100','120','144'].map((n,i)=>{const m=K.stand(1.3,.6,'#fff',[{t:n,s:120,y:.55,c:i===2?'#d02a1a':'#15131a'}],-1.7+i*1.7,0,-2.2);rB.g.add(m);return m});
const card=K.stand(1.6,1.0,'#7dff9a',[{t:'НОВЫЙ',s:80,y:.35,c:'#15131a'},{t:'КРЕДИТ',s:80,y:.72,c:'#15131a'}],0,0,0);rB.g.add(card);
const TB=mkT(rB.g,.9);
const NB=30;const deb=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.2,.3),lam('#d83a2a'),NB);deb.castShadow=true;deb.frustumCulled=false;rB.g.add(deb);
const dm=new THREE.Matrix4();
const bank=(t,o={})=>{resetRoom(rB);rB.col(o.u||0,o.col||'#2a3a5a');hideT(TB);card.visible=false;deb.visible=false;
 const H=[5,6,7];tw.forEach((x,i)=>{const n=i<o.n?(i===o.n-1?Math.max(1,Math.round(H[i]*clamp(o.k??1))):H[i]):0;x.set(n);tl[i].visible=i<o.n;tl[i].position.y=.16+n*.3+.45});
 if(o.card!=null){card.visible=true;card.position.set(lerp(3.4,0,ease(clamp(o.card))),3.5,-2.4);face(card)}
 if(o.burst>0){deb.visible=true;const R=rng(3),k=o.burst;for(let i=0;i<NB;i++){const a=R()*6.28,v=1+R()*3.2;dm.makeRotationFromEuler(new THREE.Euler(k*R()*8,R()*6,k*R()*6));dm.setPosition(1.7+Math.cos(a)*v*k,Math.max(.1,1+R()*1.5+3*k-5.5*k*k),-2.2+Math.sin(a)*v*k);deb.setMatrixAt(i,dm)}deb.instanceMatrix.needsUpdate=true}
 if(o.st!=null)putT(TB,o.st+(o.mood||'worry'),o.x??2.3,.9,o.z??.2,t)};
// ---------- стол сверху: план выхода
const tA=K.makeTable('tA','ПЛАН ВЫХОДА',[['СТОП НОВЫМ ЗАЙМАМ','ни одного нового кредита'],['ВСЕ ДОЛГИ НА ЛИСТ','сумма, процент, платёж'],['СНАЧАЛА САМЫЙ ДОРОГОЙ','сверх минимума, каждый месяц']]);
const pen=new THREE.Group();pen.add(cyl(.09,2.2,'#2a5fc0',0,0,0));pen.rotation.set(PI/2,0,.6);tA.g.add(pen);
const table=(hl,col,px,pz)=>{tA.g.visible=true;scene.background=new THREE.Color('#e9c58c');tA.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col||'#ffd23f')});pen.position.set(px??3.0,.12,pz??1.0)};
// ---------- город
K.billboard(city.g,'КАК ВЫБРАТЬСЯ','ИЗ ДОЛГОВОЙ ПЕТЛИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ЗАВТРА','ГОРШОЧЕК КАШИ',0,9,24,16,9,'#7dff9a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const tak=T('Так делал Тришка'),otr=T('Тришка отрезал'),zap=T('рукава на заплаты.'),kor=T('Рукава коротки —'),pol=T('отрезал полы.'),d100=T('Долг 100.'),zak=T('Закрыли'),p20=T('переплата 20% —'),u120=T('уже 120.'),esh=T('Ещё раз —'),b144=T('144.'),stop=T('стоп новым займам.'),vyp=T('Выпишите все долги'),dor=T('самый дорогой —');
const shots=[
{id:'hook',t0:0,t1:tak,out:'whipR',f(t,u){izba(t,{st:0,mood:'worry',x:.3,z:-1.4,sign:1});camPath(u,[-1.6,.8,3.8],[-.4,1.2,2.6],[.2,1.5,-1.6],[.2,1.6,-1.6],[66,60],.03);
 fx.draw=K.hook(['НОВЫЙ КРЕДИТ,','ЧТОБЫ ЗАКРЫТЬ СТАРЫЙ?'],0,S('s02')-.05)}},
{id:'tri',t0:tak,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){izba(t,{st:0,mood:'happy',x:.3,z:-1.4,sign:1});const a=lerp(.6,-.3,u);cam.position.set(.3+Math.sin(a)*3.4,lerp(1.2,1.6,u),-1.4+Math.cos(a)*3.4);cam.lookAt(.3,1.6,-1.4);cam.fov=60;cam.updateProjectionMatrix();
 fx.draw=K.hook(['НОВЫЙ КРЕДИТ,','ЧТОБЫ ЗАКРЫТЬ СТАРЫЙ?'],0,S('s02')-.05)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'elbow',t0:S('s03'),t1:otr,in:'whipL',out:'zoom',f(t,u){izba(t,{st:0,mood:'worry',x:0,z:-1.2});camPath(u,[1.6,2.2,2.6],[.9,1.6,1.6],[.2,1.3,-1.2],[.3,1.2,-1.2],[60,52],-.04);fx.tags=[{txt:'ДЫРЫ НА ЛОКТЯХ',t:S('s03')+.05,xy:[.5,.15]}]}},
{id:'cut1',t0:otr,t1:kor,in:'zoom',out:'whipR',f(t,u){const k=ss(zap,zap+.4,t);cloth(t,k>.5?1:0,lerp(2.6,1.3,ss(otr,zap,t)),lerp(.6,-.4,ss(otr,zap,t)),Math.abs(Math.sin(t*9)));top(u,-.5,.4,8.2,6.6,0,0,60);
 if(k>0)fx.flash=Math.max(0,.4-(t-zap)/.3);fx.tags=t>zap?[{txt:'РУКАВА → ЗАПЛАТЫ',t:zap,xy:[.5,.12]}]:[]}},
{id:'short',t0:kor,t1:pol,in:'whipR',out:'whipUp',f(t,u){izba(t,{st:1,mood:'worry',x:0,z:-1.4});const x=lerp(-2.2,1.6,u);cam.position.set(x,1.4,1.8);cam.lookAt(x*.3,1.4,-1.4);cam.fov=62;cam.updateProjectionMatrix();fx.tags=[{txt:'РУКАВА КОРОТКИ',t:kor+.05,xy:[.5,.15]}]}},
{id:'cut2',t0:pol,t1:S('s04'),in:'whipUp',out:'zoom',f(t,u){const k=ss(pol+.5,pol+.8,t);cloth(t,k>.5?2:1,lerp(-1.8,0,u),lerp(2.6,1.2,u),Math.abs(Math.sin(t*9)));top(u,.4,-.3,7.6,6.2,0,.6,60);
 if(k>0)fx.flash=Math.max(0,.4-(t-pol-.5)/.3);fx.tags=t>pol+.5?[{txt:'ПОЛЫ → НА РУКАВА',t:pol+.5,xy:[.5,.12]}]:[]}},
{id:'result',t0:S('s04'),t1:S('s05'),in:'zoom',out:'whipL',f(t,u){izba(t,{st:2,mood:'shock',x:0,z:-1.4,col:'#6a2a2a',u:ss(0,.6,u)});camPath(u,[0,.5,4.6],[0,1.0,2.6],[0,1.4,-1.4],[0,1.5,-1.4],[66,60],.03*(1-u));
 fx.draw=K.big('ДЫР НЕ МЕНЬШЕ',T('а дыр не меньше.'),S('s05')-.05,'#ff8a5a',140,.13)}},
{id:'d100',t0:S('s05'),t1:zak,in:'whipL',out:'whipR',f(t,u){bank(t,{n:1,k:ss(d100,d100+.5,t),st:0,x:2.3});camPath(u,[-2.0,1.0,3.4],[-1.0,1.5,2.6],[-1.7,1.0,-2.2],[-1.4,1.2,-2.2],[66,60],.03);
 fx.tags=[{txt:'С ДОЛГАМИ ТАК ЖЕ',t:S('s05')+.05,xy:[.5,.15]}]}},
{id:'d120',t0:zak,t1:esh,in:'whipR',out:'whipUp',f(t,u){bank(t,{n:t>u120?2:1,k:ss(u120,u120+.5,t),card:ss(zak,zak+.8,t),st:1,x:2.3});camPath(u,[1.8,1.2,3.4],[.4,1.6,2.8],[-.6,1.9,-2.2],[-.4,2.1,-2.2],[68,64],-.03);
 fx.draw=K.big(t>u120?'100 → 120':'+20%',p20,esh-.05,'#ff8a5a',170,.13)}},
{id:'d144',t0:esh,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){const h=t-b144;bank(t,{n:h>0?3:2,k:ss(b144,b144+.35,t),card:1,burst:h>.3?clamp((h-.3)/1.1):0,st:2,mood:h>0?'shock':'worry',x:2.6,col:h>0?'#7a2a2a':'#2a3a5a',u:h>0?ss(0,.4,h):0});
 camPath(u,[-1.2,2.6,3.6],[.2,1.8,2.6],[.6,1.4,-2.2],[1.4,1.6,-2.2],[68,62],.03);const sk=h>.25?Math.max(0,1-(h-.25)/.5):0;cam.position.x+=Math.sin(t*53)*.2*sk;cam.position.y+=Math.sin(t*41)*.07*sk;
 if(h>.25){fx.crack={p:[1.7,.05,-2.2],a:clamp((h-.25)*3),seed:6};fx.flash=Math.max(0,1-(h-.25)/.25)}fx.draw=K.big('144',b144,S('s06')-.05,'#ff5a5a',300,.14)}},
{id:'pay',t0:S('s06'),t1:S('s07'),in:'whipL',out:'whipUp',f(t,u){bank(t,{n:3,card:1,st:2,mood:'sad',x:2.6,col:'#7a2a2a',u:1});const a=lerp(-.5,.3,u);cam.position.set(Math.sin(a)*5.2,lerp(3.4,2.2,u),-1.0+Math.cos(a)*5.2);cam.lookAt(0,1.4,-2.0);cam.fov=62;cam.updateProjectionMatrix();
 fx.tags=[{txt:'ПЛАТИТЕ, А ДОЛГ РАСТЁТ',t:S('s06')+.05,xy:[.5,.15]}]}},
{id:'rule',t0:S('s07'),t1:vyp,in:'whipUp',out:'whipL',f(t,u){table([t>stop,0,0],'#ff6a5a');top(u,-.6,.2,11.5,8.6,0,0,58);fx.draw=K.big('СТОП НОВЫМ ЗАЙМАМ',stop,vyp-.05,'#ffffff',120,.13)}},
{id:'list',t0:vyp,t1:dor,in:'whipL',out:'whipR',f(t,u){table([1,1,0],'#7dff9a',lerp(3.0,1.4,u),lerp(1.0,.0,u));top(u,.3,-.3,7.5,6.4,-.2,-.6,58);fx.tags=[{txt:'ВСЕ ДОЛГИ НА ЛИСТ',t:vyp,xy:[.5,.12]}]}},
{id:'dear',t0:dor,t1:S('s08'),in:'whipR',out:'whipUp',f(t,u){table([1,1,1],'#7dff9a',1.4,1.9);top(u,-.2,.4,7.0,6.0,0,1.7,58);fx.tags=[{txt:'СНАЧАЛА САМЫЙ ДОРОГОЙ',t:dor,xy:[.5,.12]}]}},
{id:'sum',t0:S('s08'),t1:S('s09'),in:'whipUp',out:'whipR',f(t,u){izba(t,{st:2,mood:'sad',x:0,z:-1.4,col:'#2a5a4a',u:ss(0,.5,u)});const a=lerp(-.5,.4,u);cam.position.set(Math.sin(a)*4.4,lerp(1.3,1.9,u),-1.4+Math.cos(a)*4.4);cam.lookAt(0,1.5,-1.4);cam.fov=60;cam.updateProjectionMatrix();
 fx.draw=K.big('НЕ РЕЖЬ РУКАВ',T('из нового долга —'),S('s09')-.05,'#7dff9a',140,.13)}},
{id:'next',t0:S('s09'),t1:dur,in:'whipR',out:null,f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
];
return shots};
