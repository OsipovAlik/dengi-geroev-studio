import {kit} from '/lib_ru.js';
// 95 Ходжа Насреддин (восточный фольклор): хозяин харчевни требует с бедняка плату за запах плова; Насреддин звенит монетами — «за запах платят звоном». Квиты.
// Деньги: навязанные сборы — запах плова: сервис 10 + доставка 5 + упаковка 3 = 18 сверху; 100 → 118, +18%.
// Правило: плати только за то, что заказал и видел в цене; проверяй чек до оплаты, спрашивай про каждую лишнюю строку.
// Цветовая идея: тёплый песочный базар → красный чек → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// Насреддин (своя рисовка): полосатый халат, белая чалма, чёрная борода; mood: smile | sly | coins (поднял руку с монетами)
const nas=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#2a8a5a';c.beginPath();c.moveTo(w*.28,h*.96);c.lineTo(w*.34,h*.52);c.lineTo(w*.66,h*.52);c.lineTo(w*.72,h*.96);c.closePath();c.fill();c.stroke();
 c.save();c.beginPath();c.moveTo(w*.28,h*.96);c.lineTo(w*.34,h*.52);c.lineTo(w*.66,h*.52);c.lineTo(w*.72,h*.96);c.closePath();c.clip();c.fillStyle='#f0c43a';for(let i=0;i<6;i++)c.fillRect(w*(.3+i*.075),h*.5,w*.025,h*.5);c.restore();
 c.fillStyle='#c8402a';c.fillRect(w*.33,h*.68,w*.34,h*.04);c.strokeRect(w*.33,h*.68,w*.34,h*.04);
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.97,w*.08,h*.02,0,0,7);c.fill()}
 // руки
 c.lineWidth=14;c.strokeStyle='#2a8a5a';c.beginPath();c.moveTo(w*.36,h*.56);c.lineTo(w*.24,h*.72);c.stroke();c.beginPath();c.moveTo(w*.64,h*.56);if(mood==='coins'){c.lineTo(w*.8,h*.4)}else{c.lineTo(w*.76,h*.72)}c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#e8b088';c.beginPath();c.arc(w*.24,h*.73,w*.04,0,7);c.fill();c.stroke();const hx=mood==='coins'?w*.8:w*.76,hy=mood==='coins'?h*.39:h*.73;c.beginPath();c.arc(hx,hy,w*.04,0,7);c.fill();c.stroke();
 if(mood==='coins'){c.fillStyle='#8a5a2a';c.beginPath();c.ellipse(hx,hy-h*.06,w*.07,h*.05,0,0,7);c.fill();c.stroke();c.fillStyle=GOLD;for(const[dx,dy]of[[-.1,-.12],[.1,-.13],[0,-.17]]){c.beginPath();c.arc(hx+w*dx,hy+h*dy,w*.03,0,7);c.fill();c.lineWidth=5;c.stroke()}c.lineWidth=9}
 // голова
 c.fillStyle='#e8b088';c.beginPath();c.arc(w*.5,h*.33,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle='#1e1a1a';c.beginPath();c.moveTo(w*.32,h*.36);c.quadraticCurveTo(w*.34,h*.54,w*.5,h*.56);c.quadraticCurveTo(w*.66,h*.54,w*.68,h*.36);c.quadraticCurveTo(w*.5,h*.46,w*.32,h*.36);c.fill();c.stroke();
 c.fillStyle='#e8b088';c.beginPath();c.ellipse(w*.5,h*.415,w*.07,h*.02,0,0,7);c.fill();
 c.lineWidth=6;c.beginPath();c.moveTo(w*.44,h*.41);c.quadraticCurveTo(w*.5,h*(mood==='sly'?.425:.44),w*.56,h*.41);c.stroke();c.lineWidth=9;
 for(const s of[-1,1]){const ex=w*(.5+s*.08),ey=h*.32;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.045,0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?w*.015:0),ey+2,w*.02,0,7);c.fill();c.lineWidth=7;c.beginPath();c.moveTo(ex-w*.05,ey-h*(mood==='sly'&&s>0?.05:.04));c.lineTo(ex+w*.05,ey-h*.045);c.stroke();c.lineWidth=9}
 c.fillStyle=INK;c.beginPath();c.arc(w*.5,h*.37,w*.018,0,7);c.fill();
 // чалма
 c.fillStyle='#fbf6ea';c.beginPath();c.ellipse(w*.5,h*.17,w*.26,h*.1,0,0,7);c.fill();c.stroke();c.lineWidth=5;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(w*.3,h*(.17+i*.03));c.quadraticCurveTo(w*.5,h*(.12+i*.03),w*.7,h*(.17+i*.03));c.stroke()}c.lineWidth=9;c.fillStyle='#c8402a';c.beginPath();c.arc(w*.5,h*.08,w*.04,0,7);c.fill();c.stroke()};
// хозяин харчевни (своя рисовка): толстый, фартук, тюбетейка; mood: calm | angry
const host=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#a8402a';c.beginPath();c.ellipse(w*.5,h*.7,w*.32,h*.26,0,0,7);c.fill();c.stroke();c.fillStyle='#fbf6ea';c.beginPath();c.moveTo(w*.34,h*.6);c.lineTo(w*.66,h*.6);c.lineTo(w*.7,h*.9);c.lineTo(w*.3,h*.9);c.closePath();c.fill();c.stroke();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.14),h*.97,w*.09,h*.022,0,0,7);c.fill()}
 c.lineWidth=16;c.strokeStyle='#a8402a';c.beginPath();c.moveTo(w*.22,h*.6);if(mood==='angry'){c.lineTo(w*.08,h*.38)}else{c.lineTo(w*.14,h*.76)}c.stroke();c.beginPath();c.moveTo(w*.78,h*.6);c.lineTo(w*.88,h*.76);c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#e0a070';const fx_=mood==='angry'?[w*.08,h*.37]:[w*.14,h*.77];c.beginPath();c.arc(fx_[0],fx_[1],w*.045,0,7);c.fill();c.stroke();c.beginPath();c.arc(w*.88,h*.77,w*.045,0,7);c.fill();c.stroke();
 c.fillStyle='#e0a070';c.beginPath();c.arc(w*.5,h*.32,w*.22,0,7);c.fill();c.stroke();
 c.fillStyle='#2a4aa8';c.beginPath();c.moveTo(w*.33,h*.2);c.quadraticCurveTo(w*.5,h*.04,w*.67,h*.2);c.closePath();c.fill();c.stroke();
 c.fillStyle='#2a1a1a';c.beginPath();c.moveTo(w*.38,h*.4);c.quadraticCurveTo(w*.5,h*.36,w*.62,h*.4);c.quadraticCurveTo(w*.5,h*.43,w*.38,h*.4);c.fill();
 for(const s of[-1,1]){const ex=w*(.5+s*.09),ey=h*.3;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.045,0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*.02,0,7);c.fill();c.lineWidth=8;c.beginPath();if(mood==='angry'){c.moveTo(ex-s*w*.07,ey-h*.065);c.lineTo(ex+s*w*.03,ey-h*.04)}else{c.moveTo(ex-w*.05,ey-h*.05);c.lineTo(ex+w*.05,ey-h*.05)}c.stroke();c.lineWidth=9}
 c.lineWidth=6;c.beginPath();if(mood==='angry'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*.45,w*.06,h*.03,0,0,7);c.fill();c.stroke()}else{c.moveTo(w*.44,h*.45);c.quadraticCurveTo(w*.5,h*.48,w*.56,h*.45);c.stroke()}};
const NS={};for(const md of['smile','sly','coins'])NS[md]=drawn(1.15,1.85,nas(md));
const HS={};for(const md of['calm','angry'])HS[md]=drawn(1.3,1.8,host(md));
const BB=[...Object.values(NS),...Object.values(HS)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
const poor=new Puppet('man',1.7);scene.add(poor.m);poor.hide();
// ---------- 1. базар и харчевня с казаном плова
const gB=new THREE.Group();
const sand=plane(300,300,lam('#e8cc94'),0,0,0,-PI/2);sand.receiveShadow=true;gB.add(sand);
const houses=[];for(let i=0;i<16;i++){const R=rng(70+i);const w=3+R()*2,h=2.6+R()*2.4;const side=i<8?-1:1;const x=side*(5+R()*1.2),z=6-(i%8)*4.2;const b=box(3.4,h,w,['#e0b884','#d8a870','#ecc89a'][i%3],x,h/2,z);b.castShadow=true;b.receiveShadow=true;gB.add(b);
 const aw=box(1.4,.08,w*.8,['#c8402a','#2a8a5a','#2a6ad0','#f0a020'][i%4],x-side*2.3,2.2,z);aw.rotation.z=side*.25;aw.castShadow=true;gB.add(aw);houses.push(b)}
for(let i=0;i<5;i++){const R=rng(150+i);const d=new THREE.Mesh(new THREE.SphereGeometry(1.4,16,8,0,PI*2,0,PI/2),lam('#2aa0b0'));d.position.set(-14+i*7,6+R()*3,-30);d.castShadow=true;gB.add(d);gB.add(box(3,6+R()*3,3,'#e0b884',-14+i*7,(6+R()*3)/2,-30))}
// харчевня: навес, стол, казан
const kz=new THREE.Group();kz.position.set(1.2,0,-1.6);gB.add(kz);
kz.add(box(4.2,.1,3,'#c8402a',0,2.7,0));[[-2,-1.4],[2,-1.4],[-2,1.4],[2,1.4]].forEach(([x,z])=>kz.add(box(.12,2.7,.12,'#6a3a1a',x,1.35,z)));
kz.add(cyl(.9,.5,'#6a4a3a',0,.25,0));const pot=new THREE.Mesh(new THREE.CylinderGeometry(.85,.55,.6,28,1,true),lam('#2a2a2e',{side:THREE.DoubleSide}));pot.position.y=.8;kz.add(pot);
const plovT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#f0b040';c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill();const R=rng(5);for(let i=0;i<700;i++){c.fillStyle=R()>.8?'#e0602a':'#fff0c8';const a=R()*7,r=R()*w*.47;c.fillRect(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,R()>.8?14:6,4)}c.fillStyle='#8a5a2a';for(let i=0;i<9;i++){c.beginPath();c.arc(w/2+Math.cos(i)*w*.22,h/2+Math.sin(i*1.3)*w*.2,16,0,7);c.fill()}c.fillStyle='#f8f0d8';c.beginPath();c.arc(w/2,h/2,40,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=10;c.beginPath();c.arc(w/2,h/2,w/2-5,0,7);c.stroke()});
const plov=new THREE.Mesh(new THREE.CircleGeometry(.84,32),lam('#fff',{map:plovT}));plov.rotation.x=-PI/2;plov.position.y=1.08;plov.receiveShadow=true;kz.add(plov);
const sign=K.stand(2.2,.8,'#ffd23f',[{t:'ПЛОВ',s:150,y:.56,c:INK}],0,3.2,1.5);kz.add(sign);
const steamT=canvasTex(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,4,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
const steam=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:steamT,transparent:true,depthWrite:false}));kz.add(m);steam.push(m)}
gB.add(new THREE.HemisphereLight('#fff','#c8a878',3.0));sunRig(gB,[-10,24,12],[0,0,-2],'#fff0d0',2.5,20);addSet('bazaar95',gB);
const bazaar=(t,bg='#9ad4f4')=>{gB.visible=true;scene.background=new THREE.Color(bg);steam.forEach((m,i)=>{const k=((t*.45+i/9)%1);m.position.set(Math.sin(i*2.1+t)*.4,1.2+k*2.2,Math.cos(i*1.7)*.3);m.scale.setScalar(.5+k*.9);m.material.opacity=.8*(1-k);m.lookAt(cam.position)})};
// ---------- 2. чек на столе
const tC=K.makeTable('tC95','ЧЕК',[['ПЛОВ — 100','то, что заказал'],['СЕРВИС +10','не заказывал'],['ДОСТАВКА +5, УПАКОВКА +3','не заказывал']],'#a87a4a');
const tot=K.stand(2.6,1.2,'#ff5a4a',[{t:'ИТОГО 118',s:120,y:.56,c:'#fff'}],0,.06,4.0);tot.rotation.x=-PI/2;tC.g.add(tot);
const coinsT=[];for(let i=0;i<8;i++){const R=rng(20+i);const m=cyl(.3,.06,GOLD,3.2+R()*1.2,.04+i*.0,-1.5+R()*3);tC.g.add(m);coinsT.push(m)}
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 3. площадь: 100 → 118
const gT=new THREE.Group();gT.add(Object.assign(plane(200,200,lam('#e8d4b0'),0,0,0,-PI/2),{receiveShadow:true}));
const twA=K.tower(GREEN,-1.6,-2);twA.g.scale.setScalar(1.5);gT.add(twA.g);const twB=K.tower(RED,1.6,-2);gT.add(twB.g);
const sA=K.stand(2.4,1.0,'#ffffff',[{t:'100',s:180,y:.55,c:GREEN}],-1.6,5.4,-2);gT.add(sA);
const sB=K.stand(2.6,1.0,'#ffffff',[{t:'118',s:180,y:.55,c:RED}],1.6,6.4,-2);gT.add(sB);
for(let i=0;i<10;i++){const R=rng(60+i);const h=5+R()*7;const b=box(4,h,4,['#e0b884','#a8c0d0','#d0b8a0'][i%3],-22+i*5,h/2,-11);b.castShadow=true;b.receiveShadow=true;gT.add(b)}
const deb=[];{const geo=new THREE.CylinderGeometry(.22,.22,.06,14);for(let i=0;i<26;i++){const R=rng(700+i);const m=new THREE.Mesh(geo,lam(i%3?GOLD:RED));m.castShadow=true;m.userData={v:[(R()-.5)*7,2+R()*4,(R()-.5)*4+1],r:R()*12};m.visible=false;gT.add(m);deb.push(m)}}
gT.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gT,[-8,22,12],[0,0,-2],'#fff0d0',2.4,16);addSet('tower95',gT);
const towers=(t,{a=10,b=0,bs=1,sb=0,boom=-1,bg='#a8d8f0'}={})=>{gT.visible=true;scene.background=new THREE.Color(bg);twA.set(a);twB.set(b);twB.g.scale.set(1.5,1.5*bs,1.5);sB.visible=sb>0;sB.scale.setScalar(Math.max(.01,sb));
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(1.6+v[0]*k*.5,Math.max(.05,5+v[1]*k-4.9*k*k),-2+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 4. правило
const tR=K.makeTable('tR95','ПРАВИЛО',[['ПЛАТИ ЗА ЗАКАЗ','и за цену, что видел'],['ЧЕК — ДО ОПЛАТЫ','а не после'],['ЛИШНЯЯ СТРОКА?','спроси, за что']],'#c58a4e');
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ВЕРНИ ЛИШНИЕ ДЕНЬГИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЛИСА БЕЗ ХВОСТА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const hn=T('Ходжа Насреддин'),zp=T('запах плова,'),hp=T('а хозяин потребовал'),pz=T('плату за запах.'),
 mu=T('монетами у уха:'),zd=T('звон денег.'),kv=T('Квиты.'),
 eb=T('сборы,'),sv=T('сервис 10,'),dv=T('доставка 5,'),up=T('упаковка 3.'),b100=T('Было 100,'),s118=T('стало 118 —'),p18=T('плюс 18%.'),
 pz2=T('плати только за то,'),zk=T('что заказал'),pc=T('Проверяй чек'),sp=T('и спрашивай'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:hn,out:'whipR',f(t,u){bazaar(t);show(NS.sly,-.6,0,.2);camPath(u,[-.4,1.3,4.6],[-.5,1.2,3.6],[-.2,1.2,-.6],[-.3,1.15,-.6],[58,52],.02);fx.draw=K.hook(['ЗАКАЗ НА 100,','А В ЧЕКЕ 118?'],-1,hn-.05,['#ffffff','#ffd23f'])}},
{id:'hero',t0:hn,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){bazaar(t);show(NS.smile,-.6,0,.2);const a=lerp(-.6,.3,u);cam.position.set(-.6+Math.sin(a)*3.0,lerp(1.0,1.4,u),.2+Math.cos(a)*3.0);look(-.6,1.3,.2,52);fx.tags=[{txt:'ХОДЖА НАСРЕДДИН',t:hn+.05,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:zp,in:'whipL',out:'whipR',f(t,u){bazaar(t);poor.pose(-1.2,-.2,{expr:'smile',col:'#8a7a6a',sit:true,blink:blink(t)});show(HS.calm,2.4,0,-1.8);linPath(u,[-6,9,16],[-2,4,7],[0,0,-6],[0,1,-1.4],[58,56],.03);fx.tags=[{txt:'ХАРЧЕВНЯ',t:S('s03')+.2,xy:[.5,.12]}]}},
{id:'kazan',t0:zp,t1:hp,in:'whipR',out:'whipL',f(t,u){bazaar(t);topv(u,-.6,.4,1.5,1.2,1.2,1.08,-1.6,78);fx.draw=K.big('ЗАПАХ ПЛОВА',zp+.05,hp-.05,'#ffffff',140,.12)}},
{id:'demand',t0:hp,t1:S('s04'),in:'whipL',out:'whipR',f(t,u){bazaar(t,'#f4c8a0');poor.pose(-1.0,-.2,{expr:'shock',col:'#8a7a6a',sit:true,blink:blink(t)});show(HS.angry,.3,0,-.4,1.1);camPath(u,[1.8,.9,3.0],[1.4,.8,2.4],[-.2,1.1,-.4],[-.1,1.2,-.4],[58,56],.03);shake(t,pz,.08,.4);fx.draw=K.big('ПЛАТИ ЗА ЗАПАХ!',pz,S('s04')-.05,'#ff5a4a',130,.12)}},
{id:'coins',t0:S('s04'),t1:zd,in:'whipR',out:'whipUp',f(t,u){bazaar(t);show(HS.angry,1.1,0,-.6);show(t>mu-.2?NS.coins:NS.sly,-.4,0,-.2);const a=lerp(.5,-.1,u);cam.position.set(.35+Math.sin(a)*3.8,lerp(1.3,1.5,u),-.3+Math.cos(a)*3.8);look(.35,1.2,-.4,56);fx.tags=[{txt:'ДЗЫНЬ!',t:mu+.1,xy:[.3,.12]},{txt:'ДЗЫНЬ!',t:mu+.5,xy:[.7,.15]}]}},
{id:'ring',t0:zd,t1:kv,in:'whipUp',out:'whipL',f(t,u){bazaar(t);show(NS.coins,-.4,0,-.2);show(HS.calm,1.1,0,-.6);camPath(u,[-1.0,1.6,2.6],[-.8,1.55,2.1],[-.3,1.35,-.2],[-.3,1.4,-.2],[52,48],.02);fx.draw=K.big('ЗВОН = ЗАПАХ',zd,kv-.05,'#ffd23f',150,.12)}},
{id:'kvity',t0:kv,t1:S('s05'),in:'whipL',out:'zoom',f(t,u){bazaar(t);show(NS.smile,-.4,0,-.2);show(HS.calm,1.1,0,-.6);poor.pose(-1.4,-.1,{expr:'smile',col:'#8a7a6a',sit:true,blink:blink(t)});camPath(u,[-.2,1.6,3.0],[-.2,5.5,6.5],[.0,1.2,-.4],[.0,.8,-1],[56,58],.02);fx.draw=K.big('КВИТЫ',kv,S('s05')-.05,'#ffffff',190,.12)}},
{id:'fees',t0:S('s05'),t1:b100,in:'zoom',out:'whipUp',f(t,u){table(tC,[0,t>sv-.05?1:0,t>dv-.05?1:0],'#ff8a7a','#f0e0c8');tot.visible=t>up;topv(u,-.3,.25,11.5,9.8,0,0,.5,62);fx.tags=[{txt:'НЕ ЗАКАЗЫВАЛ',t:T('которых ты не заказывал:'),xy:[.5,.12]}]}},
{id:'towers',t0:b100,t1:p18,in:'whipUp',out:'whipL',f(t,u){const g=ss(s118-.1,s118+.6,t);towers(t,{a:Math.round(clamp(ss(b100-.2,b100+.5,t))*10),b:Math.round(g*10),bs:1.18,sb:ss(s118+.3,s118+.6,t)});camPath(u,[-4,1.6,11],[-.5,3.4,11],[-1,3,-2],[0,3.6,-2],[58,58],.02)}},
{id:'boom',t0:p18,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){const b=p18+.1;const hit=t>b;towers(t,{b:10,bs:1.18,sb:1,boom:b,bg:hit?'#f4c0b8':'#a8d8f0'});const a=lerp(.4,-.1,u);cam.position.set(Math.sin(a)*12,lerp(2.4,4.5,ease(u)),-2+Math.cos(a)*12);look(0,4,-2,62);shake(t,b,.25,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.6,.02,-1],a:clamp(h*3),seed:95}}fx.draw=K.big('+18%',b,S('s06')-.05,'#ff3a2a',280,.13)}},
{id:'rule',t0:S('s06'),t1:pc,in:'whipUp',out:'whipR',f(t,u){table(tR,[t>pz2-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'check',t0:pc,t1:S('s07'),in:'whipR',out:'whipL',f(t,u){table(tR,[1,1,t>sp-.1?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('ПРОВЕРЬ ЧЕК',pc+.05,sp-.05,'#ffffff',140,.1)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){bazaar(t,'#f8d8a8');show(NS.smile,-.4,0,-.2);camPath(u,[.4,1.1,3.0],[.0,1.1,2.3],[-.4,1.2,-.2],[-.4,1.2,-.3],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});poor.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
