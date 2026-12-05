import {kit} from '/lib_ru.js';
// 82 Царь Мидас (античный миф): всё, чего он касался, становилось золотом — хлеб и вода тоже, богач чуть не умер от голода;
// деньги: всё в вещах, которые быстро не продашь, а 100 нужно сегодня; срочная продажа −20%;
// запас на 3 месяца при расходах 50 = 150, доступные за день; правило: богатство — то, что достанешь за день
// Цветовая идея: царский фиолетовый → удушливое сплошное золото → спокойный мятный, когда появляется доступный запас
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- царь Мидас (своя рисовка): круглая голова, зубчатая корона, рыжая борода, фиолетовая мантия с золотой каймой
const king=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.5,hy=.27;
 const robe=mood==='happy2'?'#2a9a7a':'#6a2a9a';
 c.fillStyle='#3a2a2a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.965,w*.09,h*.025,0,0,7);c.fill();c.stroke()}
 c.fillStyle=robe;c.beginPath();c.moveTo(w*.34,h*.47);c.lineTo(w*.66,h*.47);c.lineTo(w*.78,h*.95);c.lineTo(w*.22,h*.95);c.closePath();c.fill();c.stroke();
 c.fillStyle=GOLD;c.beginPath();c.moveTo(w*.48,h*.48);c.lineTo(w*.52,h*.48);c.lineTo(w*.54,h*.95);c.lineTo(w*.46,h*.95);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.roundRect(w*.22,h*.9,w*.56,h*.05,8);c.fill();c.stroke();
 for(const s of[-1,1]){let xx=.3,yy=.72;if(mood==='happy'||mood==='happy2'){xx=.36;yy=.4}if(mood==='shock'){xx=.22;yy=.36}if(mood==='touch'&&s>0){xx=.44;yy=.5}if(mood==='sad'){xx=.12;yy=.36}
  const hand=(mood==='touch'&&s>0)||mood==='gold'?GOLD:'#ffd0a8';
  c.strokeStyle=INK;c.lineWidth=26;c.beginPath();c.moveTo(w*(.5+s*.15),h*.52);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle=robe;c.lineWidth=15;c.stroke();
  c.fillStyle=hand;c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.05,0,7);c.fill();c.stroke();
  if(mood==='touch'&&s>0){c.strokeStyle=GOLD;c.lineWidth=6;for(let k=0;k<6;k++){const a=k*PI/3;c.beginPath();c.moveTo(w*(.5+s*xx)+Math.cos(a)*w*.07,h*yy+Math.sin(a)*w*.07);c.lineTo(w*(.5+s*xx)+Math.cos(a)*w*.11,h*yy+Math.sin(a)*w*.11);c.stroke()}c.strokeStyle=INK}}
 c.lineWidth=10;c.fillStyle='#ffd0a8';c.beginPath();c.arc(w*hx,h*hy,w*.24,0,7);c.fill();c.stroke();
 c.fillStyle='#d8703a';c.beginPath();c.moveTo(w*(hx-.22),h*(hy+.02));c.quadraticCurveTo(w*(hx-.2),h*(hy+.2),w*hx,h*(hy+.23));c.quadraticCurveTo(w*(hx+.2),h*(hy+.2),w*(hx+.22),h*(hy+.02));c.quadraticCurveTo(w*hx,h*(hy+.1),w*(hx-.22),h*(hy+.02));c.fill();c.stroke();
 c.fillStyle='#ffd0a8';c.beginPath();c.ellipse(w*hx,h*(hy+.075),w*.08,h*.03,0,0,7);c.fill();
 c.lineWidth=7;for(const s of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(w*(hx+s*.085),h*(hy-.02),w*.055,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+s*.085),h*(hy-.017),w*(mood==='shock'||mood==='sad'?.016:.027),0,7);c.fill();
  c.lineWidth=9;c.beginPath();if(mood==='sad'){c.moveTo(w*(hx+s*.04),h*(hy-.07));c.lineTo(w*(hx+s*.14),h*(hy-.055))}else if(mood==='shock'){c.moveTo(w*(hx+s*.04),h*(hy-.08));c.lineTo(w*(hx+s*.14),h*(hy-.09))}else{c.moveTo(w*(hx+s*.04),h*(hy-.065));c.lineTo(w*(hx+s*.14),h*(hy-.07))}c.stroke();c.lineWidth=7}
 c.fillStyle='#ff9a7a';c.beginPath();c.arc(w*hx,h*(hy+.03),w*.035,0,7);c.fill();c.stroke();
 if(mood==='shock'||mood==='sad'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.085),w*.04,h*(mood==='shock'?.028:.015),0,0,7);c.fill();c.stroke()}else{c.lineWidth=8;c.beginPath();c.arc(w*hx,h*(hy+.06),w*.06,.25,PI-.25);c.stroke()}
 c.fillStyle=GOLD;c.lineWidth=9;c.beginPath();c.moveTo(w*(hx-.2),h*(hy-.12));c.lineTo(w*(hx-.22),h*(hy-.24));c.lineTo(w*(hx-.11),h*(hy-.17));c.lineTo(w*hx,h*(hy-.27));c.lineTo(w*(hx+.11),h*(hy-.17));c.lineTo(w*(hx+.22),h*(hy-.24));c.lineTo(w*(hx+.2),h*(hy-.12));c.closePath();c.fill();c.stroke();
 c.fillStyle='#c8302a';c.beginPath();c.arc(w*hx,h*(hy-.16),w*.025,0,7);c.fill();c.stroke()};
const KG={};for(const md of['calm','happy','shock','touch','sad','happy2'])for(const n of[0,1]){const m=drawn(1.3,2.3,king(md));scene.add(m);m.visible=false;KG[md+n]=m}
const BB=Object.values(KG);
const putK=(md,x,z,t,y=0,n=0,walk=0)=>{const m=KG[md+n];m.visible=true;m.position.set(x,y+Math.abs(Math.sin(t*(walk?9:2.4)))*(walk?.06:.02),z)};
// ---------- 1. тронный зал: стол с хлебом, кувшином, яблоками; всё становится золотом
const rH=K.room('rH','#5a2a8a');
const rug=plane(3.2,6,lam('#fff',{map:canvasTex(320,600,(c,w,h)=>{c.fillStyle='#8a1a3a';c.fillRect(0,0,w,h);c.strokeStyle=GOLD;c.lineWidth=14;c.strokeRect(20,20,w-40,h-40)})}),0,.012,.5,-PI/2);rug.receiveShadow=true;rH.g.add(rug);
const throne=new THREE.Group();throne.add(box(1.4,.6,1,'#6a3a9a',0,.3,0));throne.add(box(1.4,2.2,.2,'#6a3a9a',0,1.1,-.5));throne.add(box(1.6,.2,.3,GOLD,0,2.25,-.5));for(const x of[-.6,.6])throne.add(cyl(.12,.25,GOLD,x,2.45,-.5));throne.position.set(0,0,-3.3);throne.traverse(m=>{if(m.isMesh)m.castShadow=true});rH.g.add(throne);
const tbl=new THREE.Group();tbl.add(box(2.6,.1,1.3,'#8a4a20',0,.85,0));for(const x of[-1.15,1.15])for(const z of[-.5,.5])tbl.add(box(.1,.85,.1,'#6a3a18',x,.42,z));
const cloth=box(2.7,.02,1.4,'#fff8e8',0,.91,0);tbl.add(cloth);
const goldy=[];const gm=(col)=>{const m=lam(col);m.userData.c0=new THREE.Color(col);goldy.push(m);return m};
const bread=new THREE.Mesh(new THREE.SphereGeometry(.34,18,12),gm('#c8782a'));bread.scale.set(1.3,.6,.9);bread.position.set(-.65,1.08,0);tbl.add(bread);
const jug=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,.5,16),gm('#4a8ad0'));jug.position.set(.85,1.17,-.2);tbl.add(jug);
const cup=new THREE.Mesh(new THREE.CylinderGeometry(.11,.08,.2,14),gm('#e8e8f0'));cup.position.set(1.12,1.02,.3);tbl.add(cup);
for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),gm(i==1?'#7ac84a':'#d8302a'));a.position.set(.2+i*.2,1.04,.25+(i%2)*.1);tbl.add(a)}
const plate=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.03,24),gm('#ffffff'));plate.position.set(-.65,.93,0);tbl.add(plate);
tbl.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});tbl.position.set(0,0,-1.4);rH.g.add(tbl);
const sparks=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.06),new THREE.MeshBasicMaterial({color:'#fff3a0'}));m.visible=false;rH.g.add(m);sparks.push(m)}
const hall=(t,col=0,gold=0,toCol=GOLD)=>{resetRoom(rH);throne.visible=true;rH.col(col,toCol);goldy.forEach(m=>m.color.copy(m.userData.c0).lerp(new THREE.Color(GOLD),gold));cloth.material.color.set('#fff8e8').lerp(new THREE.Color(GOLD),gold*.8);sparks.forEach(m=>m.visible=false)};
const spark=(t,k,cx,cy,cz)=>{sparks.forEach((m,i)=>{const R=rng(820+i);const a=R()*7+t*2,r=.2+((t*.8+R())%1)*.6;m.visible=k>0;m.position.set(cx+Math.cos(a)*r,cy+R()*.5+((t+R())%1)*.4,cz+Math.sin(a)*r);m.rotation.set(t*5,t*3,0)})};
// ---------- 2. площадка имущества: машина и дом в золоте, счёт врача, ценник −20%, башня процентов
const gA=new THREE.Group();
gA.add(Object.assign(plane(90,90,lam('#d8c8e0'),0,0,0,-PI/2),{receiveShadow:true}));
const tileT=canvasTex(1024,1024,(c,w,h)=>{c.fillStyle='#ece0f0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,30,70,.35)';c.lineWidth=4;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}});
gA.add(Object.assign(plane(10,10,lam('#fff',{map:tileT}),0,.01,0,-PI/2),{receiveShadow:true}));
const car=new THREE.Group();car.add(box(2.4,.6,1.1,GOLD,0,.5,0));car.add(box(1.3,.5,1.0,GOLD,-.1,1.05,0));car.add(box(1.1,.36,1.02,'#bfe8ff',-.1,1.07,0,{edge:false}));for(const x of[-.8,.8])for(const z of[-.56,.56]){const w=cyl(.27,.16,'#2a2a2a',x,.27,z);w.rotation.x=PI/2;car.add(w)}
car.position.set(-1.5,0,-.4);car.traverse(m=>{if(m.isMesh)m.castShadow=true});gA.add(car);
const house=new THREE.Group();house.add(box(1.8,1.5,1.6,GOLD,0,.75,0));const roof=new THREE.Mesh(new THREE.ConeGeometry(1.45,.9,4),lam('#e8a010'));roof.rotation.y=PI/4;roof.position.y=1.95;house.add(roof);house.add(box(.4,.7,.02,'#8a5a10',0,.35,.81));house.position.set(1.6,0,-.8);house.traverse(m=>{if(m.isMesh)m.castShadow=true});gA.add(house);
const lCar=K.stand(1.5,.5,'#ffffff',[{t:'МАШИНА',s:80,y:.52}],-1.5,2.1,-.4);const lHouse=K.stand(1.5,.5,'#ffffff',[{t:'РЕМОНТ',s:80,y:.52}],1.6,2.9,-.8);gA.add(lCar,lHouse);
const bill=K.stand(1.7,1.1,'#ff5a3a',[{t:'ВРАЧ',s:80,y:.3,c:'#ffffff'},{t:'100',s:150,y:.7,c:'#ffffff'}],0,1.5,.9);gA.add(bill);
const tag=new THREE.Group();tag.add(K.stand(1.2,.7,'#ffd23f',[{t:'−20%',s:140,y:.55,c:'#c8302a'}],0,0,0));tag.position.set(-1.5,2.4,.3);gA.add(tag);
const pct=[];for(let i=0;i<8;i++){const b=box(.8,.28,.6,'#c8302a',0,0,0);b.visible=false;b.position.set(2.0,.16+i*.3,1.4);gA.add(b);pct.push(b)}
const lPct=K.stand(1.3,.45,'#c8302a',[{t:'КРЕДИТ %',s:70,y:.52,c:'#ffffff'}],2.0,2.95,1.75);gA.add(lPct);
gA.add(new THREE.HemisphereLight('#fff','#8a7a9a',3.0));sunRig(gA,[-6,16,8],[0,1,0],'#fff1d9',2.4,10);addSet('assets',gA);
const assets=(t,{billY=null,tagK=-1,np=-1}={})=>{gA.visible=true;scene.background=new THREE.Color('#e8d8f0');bill.visible=billY!==null;if(billY!==null)bill.position.y=billY;tag.visible=tagK>=0;if(tagK>=0){tag.position.y=lerp(4.5,2.4,ease(clamp(tagK)));tag.rotation.z=Math.sin(t*6)*.08*(1-clamp(tagK))}pct.forEach((b,i)=>b.visible=i<np);lPct.visible=np>=0};
// ---------- 3. запас: три коробки по 50 → 150, мятный свет
const gR=new THREE.Group();
gR.add(Object.assign(plane(90,90,lam('#bfe8d0'),0,0,0,-PI/2),{receiveShadow:true}));
const tileR=canvasTex(1024,1024,(c,w,h)=>{c.fillStyle='#e0f6ea';c.fillRect(0,0,w,h);c.strokeStyle='rgba(20,70,50,.35)';c.lineWidth=4;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}});
gR.add(Object.assign(plane(10,10,lam('#fff',{map:tileR}),0,.01,0,-PI/2),{receiveShadow:true}));
const jars=[];for(let i=0;i<3;i++){const g=new THREE.Group();g.add(box(1.0,1.0,1.0,'#2a9a7a',0,.5,0));g.add(box(1.05,.12,1.05,'#1a6a5a',0,1.06,0));g.add(K.stand(.8,.5,'#ffffff',[{t:'50',s:150,y:.55}],0,.55,.51));g.add(K.stand(.9,.3,'#ffd23f',[{t:'МЕСЯЦ '+(i+1),s:60,y:.55}],0,1.35,0));g.position.set(-1.4+i*1.4,0,0);g.traverse(m=>{if(m.isMesh)m.castShadow=true});gR.add(g);jars.push(g)}
const wallet=new THREE.Group();wallet.add(box(1.8,.25,1.2,'#8a4a20',0,.13,0));wallet.add(box(1.6,.03,1.0,'#2a9a7a',0,.27,0));wallet.add(plane(1.3,.7,new THREE.MeshBasicMaterial({map:label(512,280,'#ffffff',[{t:'150',s:200,y:.55}],{border:INK,bw:12})}),0,.29,0,-PI/2));wallet.position.set(0,0,1.8);wallet.traverse(m=>{if(m.isMesh)m.castShadow=true});gR.add(wallet);
const coins=[];for(let i=0;i<9;i++){const R=rng(870+i);const a=i/9*PI*2;const m=cyl(.15,.05,GOLD,Math.cos(a)*.95,.3,1.8+Math.sin(a)*.62);m.castShadow=true;gR.add(m);coins.push(m)}
gR.add(new THREE.HemisphereLight('#fff','#7aa08a',3.0));sunRig(gR,[-6,16,8],[0,1,0],'#fff1d9',2.4,10);addSet('res',gR);
const res=(t,{n=3,w=true}={})=>{gR.visible=true;wallet.visible=w;coins.forEach(m=>m.visible=w);scene.background=new THREE.Color('#c8f0e0');jars.forEach((g,i)=>{g.visible=i<n})};
// ---------- 4. стол сверху: правило
const tR=K.makeTable('tR82','ПРАВИЛО',[['ЗАПАС НА 3 МЕСЯЦА','достаётся за 1 день'],['ПОТОМ — ВЕЩИ','машина, ремонт, вложения']],'#b58a5e');
const table=(tb,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПРО ЗАПАС',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','БРЕМЕНСКИЕ МУЗЫКАНТЫ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const cm=T('Царь Мидас'),mp=T('Всё, чего касался'),sz=T('становилось золотом —'),hz=T('даже хлеб'),vz=T('и вода.'),bc=T('Богач чуть'),og=T('от голода.'),
 vv=T('всё в вещах,'),np_=T('не продашь.'),sz2=T('А сломался зуб —'),n100=T('и 100 нужно'),m20=T('минус 20%.'),az=T('А запас'),m3=T('на 3 месяца'),r50=T('при расходах 50 —'),s150=T('150,'),dd=T('доступные за день.'),
 br=T('богатство —'),zd=T('за день.'),tm=T('Три месяца расходов —'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const IMP=sz2+.05;
const shots=[
{id:'hook',t0:0,t1:cm,out:'whipR',f(t,u){hall(t,.9,1);putK('calm',0,-2.5,t);camPath(u,[-1.4,.7,3.4],[-.9,.9,2.5],[0,1.3,-1.8],[0,1.4,-1.8],[60,56],-.03);fx.draw=K.hook(['ВСЁ В ВЕЩАХ,','А НА ВРАЧА НЕТ?'],-1,cm-.05,['#ffffff','#ffd23f'])}},
{id:'king',t0:cm,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){hall(t,0,0);putK('happy',0,-2.5,t);const a=lerp(-.7,.5,u);cam.position.set(Math.sin(a)*3.2,lerp(2.0,1.4,ease(u)),-2.5+Math.cos(a)*3.2);look(0,1.5,-2.5,54);fx.draw=K.big('ЦАРЬ МИДАС',cm,S('s02')-.05,'#ffd23f',170,.13)}},
{id:'promise',t0:S('s02'),t1:mp,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'wish',t0:mp,t1:hz,in:'whipL',out:'zoom',f(t,u){const g=ss(sz-.2,sz+.6,t);hall(t,g,0);putK(t<sz?'happy':'touch',0,-2.5,t);if(t>sz)spark(t,1,.55,1.3,-2.3);camPath(u,[1.8,1.0,2.6],[.6,1.5,1.2],[0,1.4,-2.3],[0,1.5,-2.4],[58,52],.03);fx.tags=t>sz?[{txt:'ВСЁ — В ЗОЛОТО',t:sz,xy:[.5,.14]}]:[]}},
{id:'top',t0:hz,t1:bc,in:'zoom',out:'whipR',f(t,u){hall(t,1,0);const gb=ss(hz,hz+.5,t),gw=ss(vz,vz+.5,t);goldy.forEach((m,i)=>{const k=(m===bread.material||m===plate.material)?gb:gw;m.color.copy(m.userData.c0).lerp(new THREE.Color(GOLD),k)});throne.visible=false;spark(t,1,-.65,.95,-1.4);topv(u,-.5,.6,2.7,2.2,-.2,.9,-1.4,66);fx.tags=[{txt:'ХЛЕБ',t:hz,xy:[.3,.22]},{txt:'ВОДА',t:vz,xy:[.7,.22]}]}},
{id:'hunger',t0:bc,t1:S('s04'),in:'whipR',out:'whipL',f(t,u){hall(t,1,1);putK(t<og?'shock':'sad',0,-2.5,t);camPath(u,[-.3,.5,2.6],[0,.6,1.6],[0,1.3,-2.2],[0,1.5,-2.4],[62,58],-.02);shake(t,og,.1,.5);fx.draw=K.hook(['ЗОЛОТО','НЕ ЕДЯТ'],og-.1,S('s04')-.05,['#ffffff','#ffd23f'])}},
{id:'things',t0:S('s04'),t1:sz2,in:'whipL',out:'whipR',f(t,u){assets(t);const a=lerp(-.6,.4,u);cam.position.set(Math.sin(a)*7.5,lerp(3.6,2.8,ease(u)),Math.cos(a)*7.5);look(0,1.0,-.5,54);fx.tags=t>np_?[{txt:'БЫСТРО НЕ ПРОДАШЬ',t:np_,xy:[.5,.14]}]:[{txt:'ВСЁ В ВЕЩАХ',t:vv,xy:[.5,.14]}]}},
{id:'bill',t0:sz2,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){const k=clamp((t-sz2)/.25);assets(t,{billY:lerp(5,1.5,k*k)});camPath(u,[.4,1.3,4.6],[.2,1.5,4.0],[0,1.4,.6],[0,1.5,.6],[56,52],0);shake(t,IMP,.18,.7);const h=t-IMP;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.02,1.2],a:clamp(h*3),seed:82}}fx.draw=K.big('100 — СЕГОДНЯ!',n100,S('s05')-.05,'#ff5a3a',150,.13)}},
{id:'sale',t0:S('s05'),t1:az,in:'whipUp',out:'whipR',f(t,u){assets(t,{tagK:(t-m20+.2)/.4});linPath(u,[-3.8,1.4,3.2],[-.6,1.6,3.6],[-1.8,1.2,-.4],[-1.2,1.3,-.4],[54,50],.02);fx.draw=K.big('−20% ЦЕНЫ',m20,az-.05,'#ff5a3a',190,.13)}},
{id:'res',t0:az,t1:s150,in:'whipR',out:'whipUp',f(t,u){const n=t<m3?1:1+Math.min(2,Math.floor((t-m3)/.35)+1);res(t,{n,w:false});const a=lerp(-.5,.3,u);cam.position.set(Math.sin(a)*6,lerp(2.4,3.2,ease(u)),Math.cos(a)*6);look(0,.8,0,54);fx.draw=K.big(t<r50?'3 МЕСЯЦА':'3 × 50',az,s150-.05,'#ffffff',200,.13)}},
{id:'wallet',t0:s150,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){res(t);topv(u,-.6,.5,4.4,3.2,0,0,1.8,58);shake(t,s150,.05,.3);fx.draw=K.big('= 150',s150,dd,'#2a9a7a',220,.13);if(t>dd)fx.tags=[{txt:'ЗА 1 ДЕНЬ',t:dd,xy:[.5,.14]}]}},
{id:'rule1',t0:S('s06'),t1:tm,in:'whipL',out:'whipR',f(t,u){table(tR,[t>br?1:0,0],'#7dffb8','#9ae0c8');topv(u,-.4,.25,10.6,9.0,.6,0,-.4,60);fx.draw=K.hook(['БОГАТСТВО =','ДОСТАНЕШЬ ЗА ДЕНЬ'],br,tm-.05,['#ffffff','#7dffb8'])}},
{id:'rule2',t0:tm,t1:S('s07'),in:'whipR',out:'whipL',f(t,u){table(tR,[1,0],'#7dffb8','#9ae0c8');topv(u,.25,-.2,9.4,8.2,.6,0,.4,58);fx.draw=K.big('ВСЕГДА ПОД РУКОЙ',tm+.1,S('s07')-.05,'#7dffb8',140,.13)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){hall(t,1,0,'#4ac0a0');putK('happy2',0,-2.5,t);camPath(u,[-1.2,1.0,2.8],[-.8,1.2,2.2],[0,1.4,-2.2],[0,1.45,-2.3],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
