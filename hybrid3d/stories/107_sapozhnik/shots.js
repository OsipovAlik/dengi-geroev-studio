import {kit} from '/lib_ru.js';
// 107 «Откупщик и сапожник» (И. А. Крылов): сапожник пел с утра до ночи; богач-откупщик подарил ему мешок денег.
// Сапожник спрятал мешок, перестал петь и спать (вдруг украдут?) и в итоге вернул деньги.
// Деньги: сумма без плана пугает или утекает по мелочам; дай частям работу: 50% запас, 30% цель или долг, 20% радость (= 100%).
// Правило: у крупной суммы должна быть работа — распредели её в первые сутки.
// Цветовая идея: солнечная жёлто-зелёная мастерская (песни) → ночная фиолетовая тревога → три банки-цвета плана → снова солнце.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',BLUE='#3a7ac8';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// мешок денег, нота, сапог, монета
const sack=(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#c8a060';c.beginPath();c.moveTo(w*.35,h*.22);c.quadraticCurveTo(w*.02,h*.5,w*.12,h*.85);c.quadraticCurveTo(w*.5,h*1.0,w*.88,h*.85);c.quadraticCurveTo(w*.98,h*.5,w*.65,h*.22);c.closePath();c.fill();c.stroke();
 c.fillStyle='#b08848';c.beginPath();c.moveTo(w*.3,h*.05);c.lineTo(w*.7,h*.05);c.lineTo(w*.62,h*.22);c.lineTo(w*.38,h*.22);c.closePath();c.fill();c.stroke();c.strokeStyle='#8a2a2a';c.lineWidth=14;c.beginPath();c.moveTo(w*.33,h*.22);c.lineTo(w*.67,h*.22);c.stroke();
 c.strokeStyle=INK;c.lineWidth=10;c.fillStyle=GOLD;c.beginPath();c.arc(w*.5,h*.6,w*.17,0,7);c.fill();c.stroke();c.beginPath();c.arc(w*.5,h*.6,w*.1,0,7);c.stroke()};
const note=(c,w,h)=>{c.fillStyle=INK;c.strokeStyle=INK;c.lineWidth=w*.08;c.beginPath();c.ellipse(w*.32,h*.8,w*.2,h*.13,-.4,0,7);c.fill();c.beginPath();c.moveTo(w*.5,h*.78);c.lineTo(w*.5,h*.1);c.quadraticCurveTo(w*.8,h*.2,w*.85,h*.45);c.stroke()};
const shoe=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=10;c.fillStyle='#8a3a2a';c.beginPath();c.moveTo(w*.25,h*.1);c.lineTo(w*.55,h*.1);c.lineTo(w*.58,h*.55);c.lineTo(w*.92,h*.68);c.lineTo(w*.92,h*.92);c.lineTo(w*.2,h*.92);c.closePath();c.fill();c.stroke()};
const SK=drawn(.7,.75,sack),SH=drawn(.5,.5,shoe),SH2=drawn(.5,.5,shoe);const NT=[0,1,2,3].map(()=>drawn(.35,.45,note));
const BB=[SK,SH,SH2,...NT];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
const notes=(t,x,y,z,on=1)=>{if(!on)return;NT.forEach((m,i)=>{const k=((t*.5+i*.25)%1);show(m,x+Math.sin(t*2+i*1.7)*.5,y+k*1.2,z+.1*i,.8+k*.4)})};
// люди
const C_=new Puppet('man',1.7),O_=new Puppet('big',1.9);const PP=[C_,O_];PP.forEach(p=>scene.add(p.m));
const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const cob=(t,x,z,o={},y=0)=>C_.pose(x,z,{expr:'smile',col:'#5a7a3a',hair:'#8a5a2a',blink:bl(t),...o},y);
const otk=(t,x,z,o={})=>O_.pose(x,z,{expr:'neutral',col:'#8a2a4a',hair:'#2a1a1a',tie:'#ffd23f',blink:bl(t,.5),...o});
// ---------- 1. мастерская сапожника
const rS=K.room('rS107','#c8b04a');const bench=box(2.0,.8,.8,'#8a5a32',.9,.4,-2.2);rS.g.add(bench);
const hatch=new THREE.Group();hatch.position.set(0,.01,.6);rS.g.add(hatch);const hole=plane(1.2,1.0,new THREE.MeshBasicMaterial({color:'#1a1218'}),0,.005,0,-PI/2);hatch.add(hole);
const lid=new THREE.Group();lid.position.set(-.6,0,0);hatch.add(lid);const lidM=box(1.2,.06,1.0,'#7a5030',.6,.03,0);lid.add(lidM);
const shop=(t,u,to)=>{resetRoom(rS);rS.col(u,to);hatch.visible=false};
// ---------- 2. палаты откупщика
const rO=K.room('rO107','#8a3a5a');const chest=box(1.4,.9,.8,'#c89a2a',-1.6,.45,-2.6);rO.g.add(chest);
const rich=(t,u,to)=>{resetRoom(rO);rO.col(u,to)};
// ---------- 3. площадь: куча монет без плана
const gP=new THREE.Group();gP.add(Object.assign(plane(200,200,lam('#d8d4e4'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<12;i++){const R=rng(170+i);const h=6+R()*9;const b=box(4,h,4,['#c8d0e0','#d0c8c0','#c0d0c8'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gP.add(b)}
const coins=[];{const R=rng(107);for(let i=0;i<70;i++){const lay=Math.floor(i/14),a=R()*PI*2,r=(1-lay*.18)*1.4*Math.sqrt(R());const c=cyl(.22,.07,GOLD,Math.cos(a)*r,.04+lay*.08+R()*.04,-2+Math.sin(a)*r);c.rotation.z=(R()-.5)*.3;gP.add(c);coins.push({m:c,x:c.position.x,y:c.position.y,z:c.position.z,a:R()*PI*2,d:3+R()*6})}}
const sP=K.stand(2.6,.9,'#fff',[{t:'БЕЗ ПЛАНА',s:90,y:.55,c:RED}],0,2.6,-2);gP.add(sP);
gP.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gP,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('plaza107',gP);
const plaza=(t,leak,bg)=>{gP.visible=true;scene.background=new THREE.Color(bg);coins.forEach((c,i)=>{const k=clamp(leak*1.6-i/coins.length*.9);c.m.visible=k<.98;c.m.position.set(c.x+Math.cos(c.a)*c.d*k,c.y+Math.sin(k*PI)*2,c.z+Math.sin(c.a)*c.d*k)})};
// ---------- 4. три банки плана (сверху)
const gJ=new THREE.Group();const tabT=plane(30,30,lam('#c58a4e'),0,0,0,-PI/2);tabT.receiveShadow=true;gJ.add(tabT);
const jars=[['50%','ЗАПАС',BLUE,.5],['30%','ЦЕЛЬ / ДОЛГ',GREEN,.3],['20%','РАДОСТЬ','#ff8a3a',.2]].map(([p,n,col,f],i)=>{const x=(i-1)*1.5;const g=new THREE.Group();g.position.set(x,0,0);gJ.add(g);
 const glass=cyl(.55,1.6,new THREE.MeshLambertMaterial({color:'#cfe8ff',transparent:true,opacity:.35,depthWrite:false}),0,.8,0);glass.castShadow=false;g.add(glass);
 const fill=cyl(.5,1,col,0,0,0);g.add(fill);const lid=cyl(.58,.12,'#6a6a7a',0,1.66,0);g.add(lid);
 const lab=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15),new THREE.MeshBasicMaterial({map:label(512,512,'#fff',[{t:p,s:170,y:.42,c:col},{t:n,s:n.length>8?64:84,y:.8,c:INK}],{border:INK,bw:14})}));lab.rotation.x=-PI/2;lab.position.set(0,1.73,0);g.add(lab);
 return{g,fill,f,lab}});
gJ.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gJ,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('jars107',gJ);
const jarSet=(t,k,bg='#f4ead8')=>{gJ.visible=true;scene.background=new THREE.Color(bg);jars.forEach((j,i)=>{const v=Math.max(.02,1.5*j.f*clamp(k[i]));j.fill.scale.y=v;j.fill.position.y=v/2+.02})};
// ---------- 5. правило на столе
const tR=K.makeTable('tR107','ПЛАН НА СУММУ',[['50% — ЗАПАС','подушка на чёрный день'],['30% — ЦЕЛЬ ИЛИ ДОЛГ','что давно откладывал'],['20% — РАДОСТЬ','без чувства вины']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПЛАН НА ПЕРВЫЕ СУТКИ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','ЛИСА И КУВШИН',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const sk=T('Сапожник Крылова'),pm=T('получил мешок денег —'),ps=T('и потерял сон.'),pb=T('пока богач-откупщик'),nd=T('не подарил ему денег.'),sm=T('спрятал мешок —'),pp=T('и перестал петь'),vu=T('вдруг украдут?'),vi=T('В итоге'),vd=T('вернул деньги.'),
 lp=T('либо пугают,'),lu=T('либо утекают'),zp=T('50% — в запас,'),nc=T('30% — на цель'),dv=T('20% —'),nr=T('на радость.'),pv=T('Правило:'),uk=T('у крупной суммы'),db=T('должна быть работа.'),re=T('Распредели её'),ps2=T('в первые сутки —'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:sk,out:'zoom',f(t,u){camPath(u,[.3,1.3,3.4],[.2,1.35,2.6],[-.1,1.35,-1],[-.1,1.35,-1],[62,58],.02);shop(t,0,'#c8b04a');cob(t,-.5,-1.1,{expr:'shock',aR:[.6,.3]});show(SK,.2,0,-.9,1);fx.draw=K.hook(['ПРЕМИЯ ИСЧЕЗЛА','ЗА МЕСЯЦ?'],-1,sk-.05,['#ffffff',GOLD])}},
{id:'cobbler',t0:sk,t1:S('s02'),in:'zoom',out:'whipUp',f(t,u){const a=lerp(.7,-.2,u);cam.position.set(-.3+Math.sin(a)*3.0,lerp(.8,1.1,u),-1.0+Math.cos(a)*3.0);look(-.2,1.15,-1.0,56);shop(t,ss(ps-.2,ps+.3,t),'#3a3a7a');cob(t,-.5,-1.1,{expr:t>ps?'shock':'smile',aR:[.6,.3]});show(SK,.2,0,-.9,1);
 fx.tags=[{txt:'И. А. КРЫЛОВ · БАСНЯ',t:sk+.1,xy:[.5,.1]}];fx.draw=K.big('ПОТЕРЯЛ СОН',ps,S('s02')-.05,'#ffffff',150,.2)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'sing',t0:S('s03'),t1:pb,in:'whipL',out:'whipR',f(t,u){linPath(u,[-2.4,1.0,3.0],[-1.2,1.2,3.2],[-.2,1.1,-1.4],[.4,1.1,-1.4],[60,58],.02);shop(t,0,'#c8b04a');cob(t,0,-1.6,{expr:'smile',talk:1,aR:[1.6,.4],aL:[.6,.6]});show(SH,.7,.8,-2.0,1);show(SH2,1.2,.8,-2.0,.9);notes(t,0,1.7,-1.5)}},
{id:'gift',t0:pb,t1:S('s04'),in:'whipR',out:'whipUp',f(t,u){camPath(u,[1.6,.7,3.0],[.9,1.3,2.6],[0,1.1,-1.2],[0,1.15,-1.2],[60,56],-.02);rich(t,0,'#8a3a5a');otk(t,-1.0,-1.4,{expr:'sly',aR:[1.1,.2]});cob(t,.9,-1.2,{expr:t>nd?'shock':'smile'});
 const k=ss(nd-.3,nd+.4,t);show(SK,lerp(-.5,.25,k),lerp(.7,.2,k),-1.2,.9);fx.draw=K.big('МЕШОК ДЕНЕГ',nd,S('s04')-.05,GOLD,150,.16)}},
{id:'hide',t0:S('s04'),t1:pp,in:'whipUp',out:'whipL',f(t,u){topv(u,-.5,.3,3.85,3.5,0,0,.2,76);shop(t,.3,'#5a5a8a');hatch.visible=true;lid.rotation.z=-lerp(1.9,0,ss(sm+.6,pp-.1,t));const k=ss(sm,sm+.6,t);show(SK,0,.06,lerp(-.4,.65,k),lerp(.9,.6,k));SK.rotation.x=-PI/2;cob(t,-1.0,-.8,{expr:'sly',aR:[1.0,.4]})}},
{id:'night',t0:pp,t1:vu,in:'whipL',out:'whipR',f(t,u){camPath(u,[1.4,1.0,2.6],[.7,1.25,1.8],[-.2,1.2,-1.2],[-.2,1.25,-1.2],[58,52],.02);shop(t,1,'#2a2a6a');rS.hemi.intensity=1.6;rS.sun.intensity=1.2;cob(t,-.2,-1.3,{expr:'shock',blink:0});hatch.visible=true;
 fx.draw=K.big('НИ ПЕСЕН, НИ СНА',pp+.1,vu-.05,'#c8c8ff',120,.16)}},
{id:'thief',t0:vu,t1:vi,in:'whipR',out:'whipUp',f(t,u){const hit=vu+.15;const a=lerp(.4,-.2,u);cam.position.set(-.2+Math.sin(a)*3.4,lerp(1.1,1.5,u),-1.2+Math.cos(a)*3.4);look(-.2,1.1,-1.2,60);shop(t,1,'#5a1a4a');rS.hemi.intensity=1.8;rS.sun.intensity=1.4;
 cob(t,-.2,-1.3,{expr:'shock',aL:[2.2,.6],aR:[2.2,.6],blink:0},Math.max(0,Math.sin((t-hit)*7))*.25*(t>hit&&t<hit+.45?1:0));hatch.visible=true;shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[-.2,1.6,-3.9],a:clamp(h*3),seed:107};rS.debris.visible=true}
 fx.draw=K.big('ВОР?!',hit,vi-.05,RED,260,.16)}},
{id:'return',t0:vi,t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){linPath(u,[-2.2,1.2,3.2],[-1.0,1.3,3.0],[0,1.1,-1.2],[.4,1.1,-1.2],[58,56],.02);rich(t,u*.4,'#c8803a');otk(t,1.0,-1.4,{expr:'shock'});cob(t,-.8,-1.2,{expr:'smile',aR:[1.1,.2]});
 const k=ss(vd-.2,vd+.5,t);show(SK,lerp(-.25,.55,k),lerp(.2,.7,k),-1.25,.9);fx.draw=K.big('ВЕРНУЛ',vd,S('s05')-.05,'#ffffff',190,.16)}},
{id:'pile',t0:S('s05'),t1:lu,in:'zoom',out:'whipUp',f(t,u){camPath(u,[-3,1.0,5.6],[-1.6,1.5,4.6],[0,.6,-2],[0,.8,-2],[56,54],.02);plaza(t,0,'#e8e0ec');sP.lookAt(cam.position.x,2.6,cam.position.z);shake(t,lp,.08,.4)}},
{id:'leak',t0:lu,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){const a=lerp(-.6,.5,u);cam.position.set(Math.sin(a)*8,lerp(7,5.5,u),-2+Math.cos(a)*8);look(0,.4,-2,58);plaza(t,ss(lu,S('s06'),t),'#e8e0ec');sP.lookAt(cam.position.x,2.6,cam.position.z);
 fx.tags=[{txt:'КОФЕ',t:lu+.2,xy:[.2,.42]},{txt:'ДОСТАВКА',t:lu+.5,xy:[.74,.46]},{txt:'«СКИДКА!»',t:lu+.8,xy:[.3,.55]},{txt:'ПОДПИСКА',t:lu+1.1,xy:[.68,.61]}]}},
{id:'jars',t0:S('s06'),t1:nc,in:'whipL',out:'whipR',f(t,u){topv(u,-.4,.3,9.0,7.8,0,0,0,62);jarSet(t,[ss(zp,zp+.8,t),0,0])}},
{id:'jars2',t0:nc,t1:S('s07'),in:'whipR',out:'zoom',f(t,u){const a=lerp(.5,-.4,u);cam.position.set(Math.sin(a)*6.2,lerp(3.4,4.0,u),Math.cos(a)*6.2);look(0,.5,0,58);jarSet(t,[1,ss(nc,nc+.8,t),ss(dv,dv+.8,t)]);jars.forEach(j=>{j.lab.rotation.set(-PI/2+.9,0,0)});
 fx.draw=K.big('= 100%',nr,S('s07')-.05,GREEN,200,.12)}},
{id:'rule',t0:S('s07'),t1:re,in:'zoom',out:'whipL',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table(tR,[t>uk?1:0,t>uk+.3?1:0,t>uk+.6?1:0],'#9ae08a','#e8f4d8');fx.draw=K.big('У СУММЫ — РАБОТА',db,re-.05,'#ffffff',110,.1)}},
{id:'day',t0:re,t1:S('s08'),in:'whipL',out:'whipR',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table(tR,[1,1,1],'#9ae08a','#e8f4d8');
 fx.draw=K.big(Math.round(lerp(0,24,ss(re,S('s08')-.3,t)))+' Ч',ps2-.3,S('s08')-.05,GOLD,240,.12)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){camPath(u,[.6,1.2,3.6],[.4,1.3,2.8],[.2,1.15,-1.6],[.2,1.2,-1.6],[60,56],-.02);shop(t,1,'#e8c84a');cob(t,0,-1.6,{expr:'smile',talk:1,aR:[1.6,.4]});show(SH,.7,.8,-2.0,1);notes(t,0,1.7,-1.5)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1);m.rotation.set(0,0,0)});PP.forEach(p=>p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible&&m!==SK||(m===SK&&m.visible&&m.rotation.x===0)){const rz=m.rotation.z;face(m);m.rotation.z=rz}})}});
return shots};
