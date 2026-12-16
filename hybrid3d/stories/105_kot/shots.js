import {kit} from '/lib_ru.js';
// 105 «Кот, который гулял сам по себе» (Р. Киплинг): кот заранее договорился с Женщиной — одна похвала: вход в пещеру,
// вторая: место у огня, третья: молоко. Развеселил ребёнка, усыпил его, поймал мышь — и получил всё. С Мужчиной не договорился — тот швырнул сапог.
// Деньги: ждал за работу 100, получил 50 «по-дружески» — минус половина. Правило: до начала назови сколько, когда и за что, и запиши.
// Цветовая идея: тёмная синяя ночь → тёплый оранжевый огонь пещеры (договор) → красный удар без договора → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',FIRE='#ff8a1a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,y,dx,r,mood)=>{for(const s of[-1,1]){const ex=w*(.5+s*dx),ey=h*y;c.fillStyle=mood==='night'?'#ffe060':'#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();
 if(mood==='night'||mood==='sly'){c.ellipse(ex,ey,w*r*.22,w*r*.8,0,0,7)}else c.arc(ex,ey+2,w*r*(mood==='shock'?.3:.5),0,7);c.fill();c.lineWidth=8;c.beginPath();
 if(mood==='sly'){c.moveTo(ex+s*w*r*1.4,ey-h*.05);c.lineTo(ex-s*w*r*.5,ey-h*.03)}else if(mood==='shock'){c.moveTo(ex-w*r,ey-h*.07);c.lineTo(ex+w*r,ey-h*.075)}else{c.moveTo(ex-w*r,ey-h*.055);c.lineTo(ex+w*r,ey-h*.055)}c.stroke()}};
// кот: серый полосатый, хвост трубой; mood sly | happy | shock | night
const cat=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const G='#8a8f9a';
 c.fillStyle=G;c.beginPath();c.moveTo(w*.7,h*.85);c.quadraticCurveTo(w*.98,h*.8,w*.9,h*.45);c.lineTo(w*.82,h*.47);c.quadraticCurveTo(w*.86,h*.74,w*.66,h*.76);c.closePath();c.fill();c.stroke();
 c.beginPath();c.roundRect(w*.26,h*.5,w*.46,h*.42,w*.18);c.fill();c.stroke();
 c.strokeStyle='#4a4e58';c.lineWidth=8;for(let i=0;i<3;i++){c.beginPath();c.moveTo(w*.3,h*(.6+i*.09));c.quadraticCurveTo(w*.38,h*(.62+i*.09),w*.42,h*(.58+i*.09));c.stroke()}c.strokeStyle=INK;c.lineWidth=10;
 c.fillStyle='#e8e8ec';c.beginPath();c.ellipse(w*.5,h*.72,w*.1,h*.12,0,0,7);c.fill();c.stroke();
 c.fillStyle=G;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.08),h*.14);c.lineTo(w*(.5+s*.2),h*.0);c.lineTo(w*(.5+s*.22),h*.2);c.closePath();c.fill();c.stroke()}
 c.beginPath();c.arc(w*.5,h*.29,w*.23,0,7);c.fill();c.stroke();
 c.strokeStyle='#4a4e58';c.lineWidth=7;for(const x of[-.06,0,.06]){c.beginPath();c.moveTo(w*(.5+x),h*.1);c.lineTo(w*(.5+x),h*.16);c.stroke()}c.strokeStyle=INK;
 c.fillStyle='#ff8aa0';c.beginPath();c.moveTo(w*.47,h*.34);c.lineTo(w*.53,h*.34);c.lineTo(w*.5,h*.37);c.closePath();c.fill();
 c.lineWidth=4;for(const s of[-1,1])for(const k of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.08),h*(.36+k*.01));c.lineTo(w*(.5+s*.3),h*(.34+k*.03));c.stroke()}
 c.lineWidth=7;c.beginPath();if(mood==='shock'){c.arc(w*.5,h*.4,w*.035,0,7);c.stroke()}else{c.arc(w*.46,h*.37,w*.04,0,PI*(mood==='sly'?.7:.9));c.arc(w*.54,h*.37,w*.04,PI*.1,PI);c.stroke()}
 eyes(c,w,h,.26,.1,.055,mood)};
const baby=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=8;c.fillStyle='#f4e4c0';c.beginPath();c.roundRect(w*.15,h*.45,w*.7,h*.5,w*.2);c.fill();c.stroke();c.fillStyle='#ffd8b8';c.beginPath();c.arc(w*.5,h*.33,w*.25,0,7);c.fill();c.stroke();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.09),h*.31,w*.03,0,7);c.fill()}c.lineWidth=6;c.beginPath();c.arc(w*.5,h*.38,w*.07,PI*.1,PI*.9);c.stroke()};
const mouse=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=7;c.fillStyle='#a8a0a0';c.beginPath();c.ellipse(w*.5,h*.6,w*.32,h*.25,0,0,7);c.fill();c.stroke();for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.2),h*.32,w*.12,0,7);c.fill();c.stroke()}
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.1),h*.55,w*.04,0,7);c.fill()}c.beginPath();c.moveTo(w*.82,h*.7);c.quadraticCurveTo(w*.98,h*.9,w*.9,h*.98);c.stroke()};
const boot=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=10;c.fillStyle='#7a4a22';c.beginPath();c.moveTo(w*.3,h*.05);c.lineTo(w*.6,h*.05);c.lineTo(w*.6,h*.6);c.lineTo(w*.95,h*.75);c.lineTo(w*.95,h*.95);c.lineTo(w*.25,h*.95);c.closePath();c.fill();c.stroke()};
const CA={};for(const md of['sly','happy','shock','night'])CA[md]=drawn(1.0,1.1,cat(md));
const BA=drawn(.7,.7,baby),MO=drawn(.4,.35,mouse),BO=drawn(.6,.6,boot);
const BB=[...Object.values(CA),BA,MO,BO];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
const W=new Puppet('woman',1.7);scene.add(W.m);const M=new Puppet('man',1.8);scene.add(M.m);const PP=[W,M];
const blink=(t)=>((t*.7)%3)<.1?1:0;
// ---------- 1. пещера: огонь, миска, колыбель, три плиты договора на полу
const rC=K.room('rC105','#5a4a5a');
const fireG=new THREE.Group();fireG.position.set(1.2,0,-2.4);rC.g.add(fireG);for(let i=0;i<5;i++){const l=cyl(.08,1.0,'#6a3a1a',0,.08,0);l.rotation.z=PI/2;l.rotation.y=i*PI/5;fireG.add(l)}
const flames=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.35-i*.08,1.0-i*.2,8),new THREE.MeshBasicMaterial({color:['#ff5a1a','#ff9a2a','#ffe060'][i]}));m.position.y=.5;fireG.add(m);return m});
const fl=new THREE.PointLight('#ff9a3a',6,8,1.2);fl.position.set(0,1.2,0);fireG.add(fl);
const bowl=new THREE.Group();bowl.position.set(-.2,0,.6);rC.g.add(bowl);bowl.add(cyl(.32,.16,'#c87a3a',0,.08,0));bowl.add(cyl(.27,.02,'#ffffff',0,.17,0));
const cradle=box(1.1,.45,.7,'#a8783a',-1.6,.23,-2.2);cradle.castShadow=true;rC.g.add(cradle);
const plate=(n,txt,col)=>canvasTex(512,512,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=18;c.strokeRect(9,9,w-18,h-18);c.fillStyle=INK;c.textAlign='center';c.textBaseline='middle';c.font='800 230px Pop';c.fillText(n,w/2,h*.38);c.font='800 80px Pop';c.fillText(txt,w/2,h*.8,w-40)});
const plates=[['1','ВХОД'],['2','ОГОНЬ'],['3','МОЛОКО']].map(([n,txt],i)=>{const mat=new THREE.MeshLambertMaterial({map:plate(n,txt,'#f6f2e6')});const m=plane(1.1,1.1,mat,-1.3+i*1.3,.03,1.2,-PI/2);m.receiveShadow=true;rC.g.add(m);return{m,mat,n,txt,lit:plate(n,txt,'#ffd23f')}});
plates.forEach(p=>p.dim=p.mat.map);
const cave=(t,u,{to='#a8582a',lit=0,fire=true,milk=false}={})=>{resetRoom(rC);rC.col(u,to);fireG.visible=fire;flames.forEach((m,i)=>{m.scale.set(1,1+Math.sin(t*17+i*2)*.15,1)});bowl.visible=milk;plates.forEach((p,i)=>{p.mat.map=i<lit?p.lit:p.dim})};
// ---------- 2. ночной лес (дрон)
const gN=new THREE.Group();const gr=plane(400,400,lam('#2a4a3a'),0,0,0,-PI/2);gr.receiveShadow=true;gN.add(gr);
const path=plane(2.4,90,lam('#5a6a5a'),0,.02,-20,-PI/2);path.receiveShadow=true;gN.add(path);
for(let i=0;i<80;i++){const R=rng(800+i);const x=(R()<.5?-1:1)*(2.5+R()*30),z=10-R()*70;const h=3+R()*5;const cone=new THREE.Mesh(new THREE.ConeGeometry(1+R()*.8,h,7),lam(['#1e4a3a','#24583e','#183a30'][i%3],{flatShading:true}));cone.position.set(x,h/2+.5,z);cone.castShadow=true;gN.add(cone);gN.add(cyl(.18,.6,'#3a2a1a',x,.3,z))}
const moon=new THREE.Mesh(new THREE.CircleGeometry(4,32),new THREE.MeshBasicMaterial({color:'#fff4c0'}));moon.position.set(12,26,-70);gN.add(moon);
gN.add(new THREE.HemisphereLight('#a8c0ff','#2a3a4a',2.4));sunRig(gN,[14,26,-20],[0,0,0],'#c8d8ff',1.8,30);addSet('night105',gN);
const night=(t)=>{gN.visible=true;scene.background=new THREE.Color('#1a2448');moon.lookAt(cam.position)};
// ---------- 3. комната с экраном оплаты
const rP=K.room('rP105','#5a6a9a');
const scr=(lines,bg)=>canvasTex(960,600,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.15)';c.fillRect(0,0,w,60);c.textAlign='center';lines.forEach(([t,s,y,col])=>{c.font=`800 ${s}px Pop`;c.fillStyle=col||'#fff';c.fillText(t,w/2,y,w-60)})});
const chat=canvasTex(960,600,(c,w,h)=>{c.fillStyle='#e8eef4';c.fillRect(0,0,w,h);c.fillStyle='#3a6aa8';c.fillRect(0,0,w,70);c.fillStyle='#fff';c.font='800 40px Pop';c.textAlign='left';c.fillText('ЗАКАЗЧИК',30,48);
 const bub=(x,y,bw,lines,bg)=>{c.fillStyle=bg;c.beginPath();c.roundRect(x,y,bw,lines.length*62+30,24);c.fill();c.fillStyle=INK;c.font='800 46px Pop';lines.forEach((l,i)=>c.fillText(l,x+26,y+62+i*62))};
 bub(250,100,680,['Договорились:','100 — до пятницы —','за логотип.'],'#c8f0b8');bub(30,350,360,['Да, верно!'],'#fff');c.fillStyle=GREEN;c.font='800 60px Pop';c.fillText('✔',440,410)});
const SCR=[scr([['ПРИБАВКА',100,200],['ПОТОМ…',130,380,'#ffd23f']],'#5a5a7a'),scr([['ПЕРЕВОД',90,170],['50',220,410,'#ffd23f'],['«ПО-ДРУЖЕСКИ»',70,540]],'#c8402a'),chat];
const mon=new THREE.Group();mon.position.set(.3,0,-2.6);rP.g.add(mon);const mb=box(3.4,2.2,.18,'#1e2028',0,2.2,0);mb.castShadow=true;mon.add(mb);mon.add(box(.25,1.1,.2,'#1e2028',0,.55,0));
const scrM=new THREE.MeshBasicMaterial({map:SCR[0]});mon.add(plane(3.15,1.95,scrM,0,2.2,.1));
const stool=box(.7,1.5,.7,'#e8b040',-1.0,.75,-.9);stool.castShadow=true;rP.g.add(stool);
const room=(t,u,to,k)=>{resetRoom(rP);rP.col(u,to);scrM.map=SCR[k]};
// ---------- 4. площадь: 100 → 50
const gP=new THREE.Group();gP.add(Object.assign(plane(200,200,lam('#e0dccc'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<12;i++){const R=rng(60+i);const h=6+R()*9;const b=box(4,h,4,['#c8d0e0','#d0c8c0','#c0d0c8'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gP.add(b)}
const twA=K.tower(GREEN,-1.4,-2),twB=K.tower('#ff8a3a',1.4,-2);gP.add(twA.g,twB.g);twA.g.scale.setScalar(1.3);twB.g.scale.setScalar(1.3);
const sA=K.stand(2.2,.85,'#fff',[{t:'ЖДАЛ',s:70,y:.3,c:INK},{t:'100',s:120,y:.7,c:GREEN}],-1.4,4.7,-2),sB=K.stand(2.2,.85,'#fff',[{t:'ПОЛУЧИЛ',s:70,y:.3,c:INK},{t:'50',s:120,y:.7,c:RED}],1.4,2.7,-2);gP.add(sA,sB);
gP.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gP,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('plaza105',gP);
const plaza=(t,{b=0,bg='#e8e0d0'}={})=>{gP.visible=true;scene.background=new THREE.Color(bg);twA.set(10);twB.set(b);sB.visible=b>0};
// ---------- 5. правило на столе
const tR=K.makeTable('tR105','ДОГОВОР',[['СКОЛЬКО','сумма цифрой'],['КОГДА','дата оплаты'],['ЗА ЧТО','что именно сделать']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ТРИ ВЕЩИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','СИЛА ВЕНИКА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const kk=T('Кот Киплинга'),vm=T('выбил себе молоко —'),pd=T('по договору.'),ph1=T('похвалит раз —'),vp=T('вход в пещеру,'),dv=T('два —'),mo=T('место у огня,'),tr=T('три —'),ml=T('молоко.'),
 rz=T('Развеселил ребёнка,'),us=T('усыпил,'),pm=T('поймал мышь —'),vs=T('и всё получил.'),nd=T('не договорился —'),shv=T('и тот швырнул'),sap=T('в него сапог.'),
 z100=T('ждал 100,'),p50=T('а получил 50 —'),pdr=T('по-дружески.'),dn=T('до начала назови —'),sk=T('сколько,'),kg=T('когда'),zc=T('и за что.'),zp=T('И запиши,'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const woman=(t,x,z,o={})=>W.pose(x,z,{expr:'smile',col:'#c86a3a',hair:'#3a2a1a',blink:blink(t),...o});
const man=(t,x,z,o={})=>M.pose(x,z,{expr:'angry',col:'#7a5a3a',blink:blink(t+.4),...o});
const shots=[
{id:'hook',t0:0,t1:kk,out:'zoom',f(t,u){camPath(u,[-.5,2.3,3.4],[-.4,2.25,2.6],[-.5,2.0,-2.6],[-.5,2.0,-2.6],[66,62],.02);room(t,0,'#5a6a9a',0);show(CA.sly,-1.0,1.5,-.9,1.0);fx.draw=K.hook(['ПРИБАВКУ ОБЕЩАЮТ','ПОТОМ?'],-1,kk-.05,['#ffffff','#ffd23f'])}},
{id:'walk',t0:kk,t1:S('s02'),in:'zoom',out:'whipUp',f(t,u){night(t);const z=lerp(2,-1,u);show(CA.night,0,Math.abs(Math.sin(t*6))*.05,z,1.3);camPath(u,[1.6,.6,z+4.2],[.8,1.0,z+3.4],[0,1.1,z],[0,1.3,z],[58,54],.02);fx.tags=[{txt:'Р. КИПЛИНГ · СКАЗКА',t:kk+.1,xy:[.5,.1]}];fx.draw=K.big('ПО ДОГОВОРУ',pd,S('s02')-.05,'#ffd23f',170,.2)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'deal',t0:S('s03'),t1:ph1,in:'whipL',out:'whipUp',f(t,u){camPath(u,[-.3,.9,4.2],[.2,1.3,3.4],[0,1.1,-1],[0,1.25,-1],[62,58],.02);cave(t,0,{milk:false});woman(t,-1.1,-1.2,{talk:1});show(CA.sly,.9,0,-.4,1.0)}},
{id:'plates',t0:ph1,t1:dv,in:'whipUp',out:'whipR',f(t,u){topv(u,-.4,.3,3.9,3.5,0,0,1.0,74);cave(t,u*.3,{lit:t>vp?1:0});show(CA.happy,-1.3,0,.35,.9)}},
{id:'fire',t0:dv,t1:S('s04'),in:'whipR',out:'whipL',f(t,u){const a=lerp(.9,.1,u);cam.position.set(Math.sin(a)*2.6,lerp(1.4,2.2,u),.8+Math.cos(a)*2.6);look(.4,.6,-1.2,62);cave(t,.3+u*.4,{lit:t>tr?3:2,milk:t>ml-.1});show(CA.happy,.4,0,-1.6,.9);fx.draw=K.big('МОЛОКО',ml,S('s04')-.05,'#ffffff',190,.15)}},
{id:'baby',t0:S('s04'),t1:pm,in:'whipL',out:'whipR',f(t,u){linPath(u,[-3.6,1.4,2.6],[-2.2,1.5,2.4],[-1.8,.7,-2.2],[-1.4,.7,-2.2],[56,54],.02);cave(t,.7,{lit:3});show(BA,-1.6,.45,-2.2,1);show(CA.happy,-.6,Math.abs(Math.sin(t*5))*.15*(t<us?1:0),-1.6,.9);woman(t,-2.6,-2.6,{expr:'smile'});fx.tags=[{txt:t<us?'ХА-ХА!':'ЗЗЗ…',t:rz+.2,xy:[.5,.14]}]}},
{id:'mouse',t0:pm,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){camPath(u,[.2,1.3,3.6],[.4,1.1,3.0],[.3,.5,.1],[.3,.55,.1],[58,54],-.02);cave(t,.8,{lit:3,milk:true});show(CA.happy,.6,0,-.1,.9);show(MO,1.05,0,.45,1);fx.draw=K.big('ВСЁ ПОЛУЧИЛ',vs,S('s05')-.05,'#ffd23f',150,.14)}},
{id:'man',t0:S('s05'),t1:sap,in:'whipUp',out:'whipL',f(t,u){camPath(u,[2.4,.8,3.6],[1.8,1.6,3.0],[.7,1.0,-1],[.7,1.1,-1],[60,56],.02);cave(t,.8,{to:'#8a3a2a',lit:3,milk:true});man(t,1.6,-1.6,{aR:[lerp(.4,2.6,ss(shv,sap,t)),.3],talk:1});show(CA.sly,-.4,0,-.6,.9);fx.draw=K.big('НЕ ДОГОВОРИЛСЯ',nd,shv-.05,'#ff5a3a',120,.14)}},
{id:'boot',t0:sap,t1:S('s06'),in:'whipL',out:'whipR',f(t,u){const b=sap+.25;const a=lerp(.4,-.1,u);cam.position.set(-.4+Math.sin(a)*4.4,lerp(1.2,1.8,u),-.6+Math.cos(a)*4.4);look(-.4,.6,-.6,60);cave(t,1,{to:'#c8302a',lit:3,milk:true});man(t,1.6,-1.6,{aR:[1.2,.1],expr:'rage'});
 const k=ss(sap,b,t);show(BO,lerp(1.4,-.3,k),lerp(2.0,.1,k)+Math.sin(k*PI)*.6,-.6,1);BO.rotation.z=k*4;show(t>b?CA.shock:CA.sly,t>b?-1.3:-.4,t>b?Math.max(0,Math.sin((t-b)*6)*.5):0,-.8,.9);shake(t,b,.25,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[-.3,.02,-.6],a:clamp(h*3),seed:105}}fx.draw=K.big('БЕЗ ДОГОВОРА',b,S('s06')-.05,'#ff3a2a',140,.13)}},
{id:'money',t0:S('s06'),t1:pdr,in:'whipR',out:'zoom',f(t,u){linPath(u,[-5,2.6,7.5],[-2,3.2,6.6],[-.5,1.8,-2],[.4,1.8,-2],[58,58],.02);plaza(t,{b:t>p50?Math.round(lerp(1,5,ss(p50,p50+.4,t))):0});[sA,sB].forEach(s=>{const p=new THREE.Vector3();s.getWorldPosition(p);s.lookAt(cam.position.x,p.y,cam.position.z)});fx.draw=K.big('−50%',p50+.3,pdr+.6,RED,250,.14)}},
{id:'friend',t0:pdr,t1:S('s07'),in:'zoom',out:'whipL',f(t,u){camPath(u,[1.8,1.8,2.4],[.9,2.1,1.2],[.3,2.2,-2.6],[.3,2.2,-2.6],[58,56],.03);room(t,u,'#c86a5a',1)}},
{id:'rule',t0:S('s07'),t1:sk,in:'whipL',out:'whipR',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table(tR,[0,0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('ДО НАЧАЛА',dn,sk-.05,'#ffffff',170,.12)}},
{id:'three',t0:sk,t1:zp,in:'whipR',out:'zoom',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table(tR,[1,t>kg-.05?1:0,t>zc-.05?1:0],'#9ae08a','#e8f4d8')}},
{id:'write',t0:zp,t1:S('s08'),in:'zoom',out:'whipL',f(t,u){camPath(u,[-1.4,2.0,2.6],[-.2,2.2,1.0],[.3,2.2,-2.6],[.3,2.2,-2.6],[58,56],-.02);room(t,u,'#5aa86a',2);fx.draw=K.big('ЗАПИШИ',zp,S('s08')-.05,GREEN,200,.12)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[1.0,1.6,3.0],[.6,1.8,2.2],[.6,.8,-.6],[.6,.9,-.6],[58,52],-.02);cave(t,1,{to:'#e8903a',lit:3,milk:true});show(CA.happy,.2,0,.0,1.0)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1);m.rotation.set(0,0,0)});PP.forEach(p=>p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible){const rz=m.rotation.z;face(m);m.rotation.z=rz}});PP.forEach(p=>{if(p.m.visible)p.m.rotation.y=Math.atan2(cam.position.x-p.m.position.x,cam.position.z-p.m.position.z)})}});
return shots};
