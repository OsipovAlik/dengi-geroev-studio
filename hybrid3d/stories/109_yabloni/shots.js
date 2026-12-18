import {kit} from '/lib_ru.js';
// 109 «Старик и яблони» (Л. Н. Толстой): старик сажал яблони; ему сказали — зачем, плодов не дождёшься;
// он ответил: я не съем — другие съедят, мне спасибо скажут.
// Деньги: 100 под 10% в год: 1,1^7 ≈ 1,95 (почти 200), 1,1^14 ≈ 3,80 (около 380). Отложить начало на 7 лет = потерять одно удвоение.
// Правило: начни откладывать сегодня, хоть понемногу.
// Цветовая идея: серо-голубая весна с голыми прутиками → зелёный рост → золотые яблоки-монеты.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f';
// ---------- деревья: ствол + крона + яблоки, растут по k 0..1
const mkTree=(seed,gold=false)=>{const g=new THREE.Group();const tr=cyl(.09,1,'#7a5232',0,.5,0,{r2:.05});g.add(tr);const cr=new THREE.Mesh(new THREE.SphereGeometry(1,22,16),lam('#4aa83a'));cr.castShadow=true;cr.receiveShadow=true;g.add(cr);
 const R=rng(seed);const ap=[];for(let i=0;i<12;i++){const a=R()*PI*2,b=R()*1.2-.2;const m=gold?cyl(.11,.04,GOLD):new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),lam('#e83a2a'));if(gold)m.rotation.x=PI/2;m.castShadow=true;g.add(m);ap.push({m,d:[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)]})}
 g.grow=(k,apples)=>{const h=lerp(.5,2.2,k),r=lerp(.08,1.0,k);tr.scale.set(lerp(.4,1.6,k),h,lerp(.4,1.6,k));tr.position.y=h/2;cr.visible=k>.12;cr.scale.setScalar(r);cr.position.y=h+r*.6;
  ap.forEach((a,i)=>{a.m.visible=i<apples*12&&cr.visible;a.m.position.set(a.d[0]*r*1.02,h+r*.6+a.d[1]*r*1.02,a.d[2]*r*1.02);if(gold)a.m.lookAt(a.m.position.x*2,a.m.position.y,a.m.position.z*2)})};return g};
// ---------- 1. сад на холме
const gG=new THREE.Group();const ground=plane(200,200,lam('#a8c86a'),0,0,0,-PI/2);ground.receiveShadow=true;gG.add(ground);
const rows=[];for(let i=0;i<5;i++){const t=mkTree(10+i);t.position.set(-2+i*1.4,0,-2.2-(i%2)*.7);gG.add(t);rows.push(t)}
const holes=rows.map(t=>{const h=cyl(.3,.06,'#5a3a22',t.position.x,.03,t.position.z);gG.add(h);return h});
const fence=[];for(let i=0;i<16;i++){const p=box(.12,.9,.12,'#b08a5a',-8+i,.45,-6.5);gG.add(p);fence.push(p)}gG.add(box(16,.08,.06,'#b08a5a',-.5,.7,-6.5));
const gHemi=new THREE.HemisphereLight('#fff','#a8a07a',3.0);gG.add(gHemi);sunRig(gG,[-8,16,10],[0,0,-2],'#fff4d8',2.5,14);addSet('garden109',gG);
const garden=(bg,k,apples=0,hemi=3)=>{gG.visible=true;scene.background=new THREE.Color(bg);gHemi.intensity=hemi;rows.forEach((t,i)=>t.grow(clamp(k*1.1-i*.03),apples))};
// люди
const old=new Puppet('man',1.65),nb1=new Puppet('woman',1.6),nb2=new Puppet('big',1.85),kid=new Puppet('woman',1.05),kid2=new Puppet('man',1.1);const PP=[old,nb1,nb2,kid,kid2];PP.forEach(p=>scene.add(p.m));
const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const oldM=(t,x,z,o={})=>old.pose(x,z,{expr:'smile',col:'#6a5a3a',hair:'#e8e8e8',blink:bl(t),...o});
// ---------- 2. денежная яблоня сверху
const gT=new THREE.Group();const tg=plane(40,40,lam('#8ab85a'),0,0,0,-PI/2);tg.receiveShadow=true;gT.add(tg);const mt=mkTree(77,true);gT.add(mt);
const tHemi=new THREE.HemisphereLight('#fff','#a8a07a',3.0);gT.add(tHemi);sunRig(gT,[-5,20,6],[0,0,0],'#fff1d9',2.4,8);addSet('mtree109',gT);
const mtree=(bg,k,ap)=>{gT.visible=true;scene.background=new THREE.Color(bg);mt.grow(k,ap)};
// ---------- 3. комната роста: три башни 100 / ≈195 / ≈380 (одна пачка ≈ 50)
const rM=K.room('rM109','#8aa0b8');const tbl=box(4.2,.7,1.1,'#7a4a2a',0,.35,-1.9);rM.g.add(tbl);
const tw=[[-1.4,'#9ab8d8','СЕЙЧАС','100'],[0,'#8ad07a','7 ЛЕТ','≈195'],[1.4,GOLD,'14 ЛЕТ','≈380']].map(([x,col,a,b])=>{const o=K.tower(col,x,-1.9);o.g.position.y=.7;rM.g.add(o.g);
 const s=K.stand(1.25,.7,'#fff',[{t:a,s:60,y:.32,c:INK},{t:b,s:80,y:.75,c:'#2a7a2a'}],x,.35,-1.32);rM.g.add(s);return{o,s}});
const roomM=(t,u,to,n,hide3=false)=>{resetRoom(rM);rM.col(u,to);tw.forEach((w,i)=>{w.o.set(n[i]);w.s.position.y=.7+n[i]*.3+.45;w.s.visible=!(hide3&&i==2)})};
// ---------- 4. правило на столе
const tR=K.makeTable('tR109','ПОСАДИ СЕГОДНЯ',[['НАЧНИ СЕГОДНЯ','не «когда будет больше»'],['ХОТЬ ПОНЕМНОГУ','сумма важна меньше срока'],['НЕ ВЫКАПЫВАЙ','дай деньгам расти годами']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПОЧЕМУ НАЧИНАТЬ СЕГОДНЯ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','ТРИ КАЛАЧА И БАРАНКА',0,9,24,16,9,'#ffb07a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const st=T('Старик у Толстого'),sy=T('сажал яблони.'),es=T('Ему сказали:'),za=T('зачем?'),nd=T('не дождёшься.'),ao=T('А он ответил:'),ds=T('другие съедят'),sk=T('и спасибо скажут.'),
 p100=T('100 под 10%'),c7=T('через 7 лет'),p200=T('станут почти 200,'),c14=T('а через 14 —'),p380=T('около 380.'),on=T('Отложишь начало'),pot=T('потеряешь'),cu=T('целое удвоение.'),
 pv=T('Правило:'),seg2=T('сегодня,'),hp=T('хоть понемногу.'),vr=T('Время работает'),kp=T('кто уже посадил.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:st,out:'whipR',f(t,u){camPath(u,[.6,.9,3.6],[.3,1.0,2.8],[0,1.1,-1],[0,1.15,-1],[60,56],.02);garden('#c8d4e0',0,0,2.6);oldM(t,-.3,-1.2,{expr:'neutral',aR:[.9,.6],propR:'cash'});
 fx.draw=K.hook(['ЖДЁШЬ, КОГДА','ДЕНЕГ СТАНЕТ БОЛЬШЕ?'],-1,st-.05,['#ffffff',GOLD])}},
{id:'tolstoy',t0:st,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){const a=lerp(.6,-.2,u);cam.position.set(Math.sin(a)*4,lerp(1.0,1.4,u),-1.6+Math.cos(a)*4);look(0,1.0,-1.6,56);garden('#c8d4e0',.08,0,2.8);oldM(t,-.8,-1.3,{aR:[1.6,.3],aL:[.5,.4]});
 fx.tags=[{txt:'Л. Н. ТОЛСТОЙ',t:st+.1,xy:[.5,.1]}];fx.draw=K.big('НЕ ЖДАЛ',T('так не ждал.'),S('s02')-.05,GREEN,140,.2)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'plant',t0:S('s03'),t1:es,in:'whipL',out:'whipR',f(t,u){linPath(u,[-4.2,1.2,2.6],[-1.4,1.2,2.8],[-2,.7,-2.4],[0,.7,-2.4],[56,54],.02);garden('#d0dce8',.05,0,3);const x=lerp(-2.6,-.3,u);oldM(t,x,-1.5,{aR:[1.0,.8],aL:[1.0,.8],walk:Math.sin(t*8)});
 fx.draw=K.big('САЖАЛ ЯБЛОНИ',sy,es-.05,'#ffffff',130,.16)}},
{id:'why',t0:es,t1:S('s04'),in:'whipR',out:'zoom',f(t,u){camPath(u,[1.8,1.0,3.2],[1.0,1.1,2.6],[0,1.15,-1.6],[0,1.2,-1.6],[58,54],-.02);garden('#d0dce8',.05,0,3);oldM(t,-1.0,-1.7,{expr:'neutral'});
 nb1.pose(.4,-1.3,{expr:'sly',col:'#c84a6a',hair:'#5a3a2a',blink:bl(t,.3),aR:[1.3,.4],talk:1});nb2.pose(1.3,-1.5,{expr:t>nd?'smile':'sly',col:'#4a6aa8',hair:'#2a2a2a',blink:bl(t,.7),aL:[.6,.9]});
 fx.draw=K.big(t<nd?'ЗАЧЕМ?':'НЕ ДОЖДЁШЬСЯ!',za,S('s04')-.05,RED,t<nd?220:130,.16)}},
{id:'answer',t0:S('s04'),t1:ds,in:'zoom',out:'whipL',f(t,u){camPath(u,[.2,1.3,2.4],[.1,1.35,1.9],[-.2,1.35,-1.2],[-.2,1.4,-1.2],[52,48],0);garden('#d8e4c8',.12,0,3.2);oldM(t,-.2,-1.2,{talk:1,aL:[.6,.6]});
 fx.draw=K.big('Я НЕ СЪЕМ',ao+.2,ds-.05,'#ffffff',170,.16)}},
{id:'years',t0:ds,t1:S('s05'),in:'whipL',out:'whipUp',f(t,u){const a=lerp(-1.0,.6,u);cam.position.set(Math.sin(a)*9,lerp(4.5,6,u),-2.2+Math.cos(a)*9);look(0,1.2,-2.2,52);const k=ss(ds,S('s05'),t);garden('#e0ecc0',lerp(.15,1,k),ss(.6,1,k),3.2);
 kid.pose(-.6,0,{expr:'smile',col:'#ff8a3a',hair:'#8a5a2a',blink:bl(t),aR:[2.2,.2]});kid2.pose(.6,.2,{expr:'smile',col:'#3a8ac8',hair:'#2a1a1a',blink:bl(t,.4),aL:[2.2,.2]});kid.m.visible=kid2.m.visible=false;
 fx.draw=K.big('СПАСИБО!',sk+.1,S('s05')-.05,GREEN,180,.16)}},
{id:'seed',t0:S('s05'),t1:c7,in:'whipUp',out:'whipR',f(t,u){topv(u,-.5,.4,7,6,0,0,0,56);mtree('#eaf2d8',.15,0);fx.tags=[{txt:'10% — ПРИМЕР, НЕ ОБЕЩАНИЕ',t:p100+.2,xy:[.5,.1]}];fx.draw=K.big('100',p100,c7-.05,'#ffffff',260,.2)}},
{id:'grow7',t0:c7,t1:c14,in:'whipR',out:'whipL',f(t,u){topv(u,.4,1.4,7.5,8.5,0,1.5,0,56);mtree('#eaf2d8',lerp(.3,.6,ss(c7,c14,t)),ss(p200-.3,c14,t)*.5);fx.draw=K.big('≈195',p200,c14-.05,GREEN,260,.2)}},
{id:'grow14',t0:c14,t1:S('s06'),in:'whipL',out:'whipR',f(t,u){const a=lerp(-.8,.4,u);cam.position.set(Math.sin(a)*5.5,lerp(2.2,3.4,u),Math.cos(a)*5.5);look(0,2.2,0,58);mtree('#f4ecc8',lerp(.6,1,ss(c14,p380+.4,t)),lerp(.5,1,ss(c14,p380+.4,t)));
 fx.draw=K.big('≈380',p380,S('s06')-.05,GOLD,280,.2)}},
{id:'towers',t0:S('s06'),t1:pot,in:'whipR',out:'whipUp',f(t,u){camPath(u,[0,1.6,3.9],[0,1.7,3.3],[0,1.9,-1.9],[0,1.95,-1.9],[72,68],0);roomM(t,ss(S('s06'),pot,t)*.3,'#c8a04a',[2,4,8]);
 fx.draw=K.big('+7 ЛЕТ ОЖИДАНИЯ',on+.2,pot-.05,'#ffffff',110,.14)}},
{id:'lose',t0:pot,t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){const hit=cu+.1;const a=lerp(.4,-.2,u);cam.position.set(Math.sin(a)*5,lerp(2.2,1.7,u),-1.9+Math.cos(a)*5);look(.3,1.9,-1.9,72);roomM(t,1,'#c84a3a',[2,4,t>hit?4:8],t>hit);rM.hemi.intensity=2.8;
 shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.4,2.4,-3.9],a:clamp(h*3),seed:109};rM.debris.visible=true}
 fx.draw=K.big('−1 УДВОЕНИЕ',hit,S('s07')-.05,RED,170,.14)}},
{id:'rule',t0:S('s07'),t1:hp,in:'whipL',out:'whipR',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table(tR,[t>seg2?1:0,0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('СЕГОДНЯ',seg2,hp-.05,GREEN,200,.1)}},
{id:'little',t0:hp,t1:vr,in:'whipR',out:'zoom',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table(tR,[1,1,0],'#9ae08a','#e8f4d8');fx.draw=K.big('ХОТЬ 5%',hp+.1,vr-.05,GOLD,200,.12)}},
{id:'orchard',t0:vr,t1:S('s08'),in:'zoom',out:'whipL',f(t,u){const a=lerp(-.5,.5,u);cam.position.set(Math.sin(a)*7,lerp(2.5,3.5,u),-2.2+Math.cos(a)*7);look(0,1.6,-2.2,56);garden('#f8e8a8',1,1,3.4);oldM(t,-.5,-1.3,{expr:'smile',aR:[1.8,.3]});
 kid.pose(.8,-1.9,{expr:'smile',col:'#ff8a3a',hair:'#8a5a2a',blink:bl(t),aR:[2.2,.2]});fx.draw=K.big('ПОСАДИ',kp,S('s08')-.05,'#ffffff',200,.14)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[1.2,1.0,3.4],[.6,1.1,2.8],[0,1.2,-1.2],[0,1.25,-1.2],[58,54],-.02);garden('#f8e8a8',1,1,3.4);oldM(t,-.3,-1.0,{expr:'smile',talk:1,aR:[1.6,.4]})}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){PP.forEach(p=>p.hide());f.call(this,t,u)}});
return shots};
