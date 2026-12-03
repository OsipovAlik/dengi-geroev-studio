import {kit} from '/lib_ru.js';
// 79 Ларчик (Крылов): мудрец ищет секретный замок, а ларчик просто открывался; деньги так же: не хитрая схема, а 10% с каждого дохода сразу; доход 100 → 10 в месяц → за год 120 > месячного дохода; правило: откладывать в день зарплаты, а не остаток
// Цветовая идея: тёмно-синяя мастерская «поиска секрета» → тёплый золотой свет из открытого ларчика; правило — спокойный зелёный
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink,talk}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- мудрец-механик (своя рисовка): зелёный халат, кожаный фартук, круглые очки, белая борода, лупа
const sage=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.24;
 for(const s of[-1,1]){c.fillStyle='#4a3424';c.lineWidth=8;c.beginPath();c.roundRect(w*(.5+s*.1)-w*.08,h*.93,w*.16,h*.05,8);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#3a8a6a';c.beginPath();c.moveTo(w*.3,h*.4);c.lineTo(w*.7,h*.4);c.lineTo(w*.78,h*.94);c.lineTo(w*.22,h*.94);c.closePath();c.fill();c.stroke();
 c.fillStyle='#a8703a';c.beginPath();c.moveTo(w*.37,h*.5);c.lineTo(w*.63,h*.5);c.lineTo(w*.66,h*.88);c.lineTo(w*.34,h*.88);c.closePath();c.fill();c.stroke();
 c.fillStyle='#d0d0d8';c.fillRect(w*.44,h*.62,w*.12,h*.04);c.strokeRect(w*.44,h*.62,w*.12,h*.04);
 for(const s of[-1,1]){let yy=.66,xx=.3;if(mood==='think'&&s>0){yy=.3;xx=.3}if(mood==='shock'){yy=.22;xx=.4}if(mood==='angry'){yy=.5;xx=.36}if(mood==='happy'){yy=.2;xx=.36}
  c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.17),h*.44);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle='#3a8a6a';c.lineWidth=11;c.stroke();c.fillStyle='#f0c8a0';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.045,0,7);c.fill();c.stroke();
  if(mood==='think'&&s>0){c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.moveTo(w*(.5+xx),h*yy);c.lineTo(w*(.5+xx-.04),h*(yy-.07));c.stroke();c.fillStyle='rgba(200,240,255,.6)';c.lineWidth=10;c.beginPath();c.arc(w*(.5+xx-.07),h*(yy-.11),w*.08,0,7);c.fill();c.stroke()}}c.lineWidth=11;
 c.fillStyle='#f0c8a0';c.beginPath();c.arc(w*hx,h*hy,w*.19,0,7);c.fill();c.stroke();
 c.fillStyle='#ececec';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(hx+s*.17),h*(hy-.04),w*.06,h*.04,0,0,7);c.fill();c.stroke()}
 c.beginPath();c.moveTo(w*(hx-.16),h*(hy+.06));c.quadraticCurveTo(w*(hx-.1),h*(hy+.24),w*hx,h*(hy+.27));c.quadraticCurveTo(w*(hx+.1),h*(hy+.24),w*(hx+.16),h*(hy+.06));c.quadraticCurveTo(w*hx,h*(hy+.12),w*(hx-.16),h*(hy+.06));c.closePath();c.fill();c.stroke();
 c.fillStyle='#e8a890';c.beginPath();c.arc(w*hx,h*(hy+.035),w*.035,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){c.fillStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(w*(hx+s*.08),h*(hy-.01),w*.05,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+s*.08),h*(hy-.008),w*(mood==='shock'?.016:.024),0,7);c.fill();c.strokeStyle='#b8862a';c.lineWidth=6;c.beginPath();c.arc(w*(hx+s*.08),h*(hy-.01),w*.065,0,7);c.stroke();c.strokeStyle=INK}
 c.lineWidth=8;if(mood==='angry'){for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.15),h*(hy-.08));c.lineTo(w*(hx+s*.04),h*(hy-.05));c.stroke()}}
 if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.11),w*.04,h*.025,0,0,7);c.fill();c.stroke()}
 else if(mood==='happy'){c.fillStyle='#7a1a2a';c.beginPath();c.arc(w*hx,h*(hy+.09),w*.06,0,PI);c.closePath();c.fill();c.stroke()}
 else{c.beginPath();c.moveTo(w*(hx-.05),h*(hy+.1));c.lineTo(w*(hx+.05),h*(hy+.1));c.stroke()}};
const MD=['think','shock','angry','happy'];const SG={};MD.forEach(md=>{SG[md]=drawn(1.1,1.9,sage(md));scene.add(SG[md]);SG[md].visible=false});
const BB=Object.values(SG);
const putS=(md,x,z,t)=>{const m=SG[md];m.visible=true;m.position.set(x,Math.abs(Math.sin(t*2.6))*.02,z)};
// ---------- 1. мастерская с ларчиком
const rW=K.room('rW','#3a5aa8');
const bench=box(2.4,.9,1.3,'#8a5a30',0,.45,-1.6);rW.g.add(bench);
const shelf=new THREE.Group();for(let i=0;i<3;i++){shelf.add(box(2,.08,.4,'#6a4a2a',0,1.4+i*.7,0));for(let k=0;k<4;k++)shelf.add(box(.2+((i+k)%3)*.08,.3,.25,['#c8302a','#ffd23f','#5aa0e0','#7a7a7a'][(i+k)%4],-.7+k*.45,1.6+i*.7,0))}shelf.position.set(-2.75,0,-1.4);shelf.rotation.y=PI/2;rW.g.add(shelf);
const toolT=canvasTex(512,320,(c,w,h)=>{c.fillStyle='#d8c098';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.lineWidth=12;c.lineCap='round';for(let i=0;i<6;i++){const x=50+i*80;c.beginPath();c.moveTo(x,60);c.lineTo(x+(i%2?20:-10),250);c.stroke();c.beginPath();c.arc(x,60,16,0,7);c.stroke()}});
rW.g.add(plane(2.2,1.4,lam('#fff',{map:toolT}),2.97,2.2,-1.2,0,-PI/2));
// ларчик: корпус, крышка на петлях, гвоздики, замок
const chest=new THREE.Group();const CY=.9;chest.position.set(0,CY,-1.6);rW.g.add(chest);
const lidT=canvasTex(512,360,(c,w,h)=>{c.fillStyle='#a8582a';c.fillRect(0,0,w,h);c.strokeStyle='#ffc21a';c.lineWidth=16;c.strokeRect(24,24,w-48,h-48);c.beginPath();c.moveTo(w/2,40);c.lineTo(w-60,h/2);c.lineTo(w/2,h-40);c.lineTo(60,h/2);c.closePath();c.stroke();c.fillStyle='#ffc21a';c.beginPath();c.arc(w/2,h/2,30,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=8;c.stroke()});
chest.add(box(.9,.45,.6,'#8a4420',0,.225,0));chest.add(box(.92,.06,.62,'#ffc21a',0,.42,0));
const inner=plane(.82,.52,new THREE.MeshBasicMaterial({color:'#ffd860'}),0,.43,0,-PI/2);chest.add(inner);
const lidP=new THREE.Group();lidP.position.set(0,.45,-.31);chest.add(lidP);const lid=box(.94,.14,.64,'#8a4420',0,.07,.32);lidP.add(lid);lidP.add(plane(.9,.6,lam('#fff',{map:lidT}),0,.145,.32,-PI/2));
const studs=[];for(let i=0;i<5;i++)for(const y of[.1,.34]){const s=box(.05,.05,.03,'#ffc21a',-.36+i*.18,y,.31);chest.add(s);studs.push(s)}
chest.add(box(.16,.18,.04,'#ffc21a',0,.33,.32));
const glow=plane(1.6,1.6,new THREE.MeshBasicMaterial({map:E.GLOW,color:'#ffd860',transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),0,.7,0);chest.add(glow);
const pops=[];for(let i=0;i<14;i++){const m=cyl(.07,.025,'#ffd23f',0,0,0);m.visible=false;chest.add(m);pops.push(m)}
const shop=(t,warm=0,open=0,openT=-1)=>{resetRoom(rW);rW.col(warm,'#e8b048');lidP.rotation.x=-1.75*open;glow.material.opacity=open*.8;inner.visible=open>0;
 pops.forEach((m,i)=>{const R=rng(40+i);const k=openT>=0?t-openT:-1;m.visible=k>0&&k<1.4;if(m.visible){m.position.set((R()-.5)*k*1.6,.4+k*(1.6+R())-2.8*k*k,(R()-.5)*k*1.2+.1);m.rotation.set(k*9*R(),k*5,0)}});studs.forEach(s=>s.material.emissive&&s.material.emissive.set('#000'))};
// ---------- 2. тёмная комната «хитрой схемы»
const rS=K.room('rS','#4a3a6a');
const schT=canvasTex(1024,640,(c,w,h)=>{c.fillStyle='#24302a';c.fillRect(0,0,w,h);c.strokeStyle='#6a4a2a';c.lineWidth=24;c.strokeRect(12,12,w-24,h-24);c.strokeStyle='#f0f0e0';c.lineWidth=6;const R=rng(79);const P=[];for(let i=0;i<9;i++)P.push([90+R()*(w-180),90+R()*(h-180)]);for(let i=0;i<16;i++){const a=P[i%9],b=P[(i*4+3)%9];c.beginPath();c.moveTo(a[0],a[1]);c.bezierCurveTo(a[0]+200*(R()-.5),a[1]-150,b[0]+200*(R()-.5),b[1]+150,b[0],b[1]);c.stroke()}
 c.font='800 54px Pop';c.textAlign='center';c.textBaseline='middle';['ФОРЕКС','КРИПТО','СХЕМА','БЫСТРО','СЕКРЕТ','x10','???','БОНУС','ВЛОЖИ'].forEach((s,i)=>{c.fillStyle='#24302a';c.fillRect(P[i][0]-110,P[i][1]-38,220,76);c.strokeStyle='#ffd23f';c.lineWidth=5;c.strokeRect(P[i][0]-110,P[i][1]-38,220,76);c.fillStyle='#ffffff';c.fillText(s,P[i][0],P[i][1]+3)})});
const board=plane(3.7,2.3,lam('#fff',{map:schT}),.3,2.45,-3.94);rS.g.add(board);
const schemeRoom=(t)=>{resetRoom(rS);rS.col(0,'#4a3a6a');rS.sun.intensity=2.2};
// ---------- 3. площадка «по 10 каждый месяц»: 12 стопок, потом 120 против 100
const gM=new THREE.Group();
const flT=canvasTex(1024,768,(c,w,h)=>{c.fillStyle='#d8f0d0';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=6;c.font='800 70px Pop';c.textAlign='center';c.textBaseline='middle';for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=k*w/4,y=r*h/3;c.fillStyle=(r+k)%2?'#c0e8b8':'#e8f8e0';c.fillRect(x,y,w/4,h/3);c.strokeRect(x,y,w/4,h/3);c.fillStyle='rgba(20,60,30,.55)';c.fillText(String(r*4+k+1),x+w/8,y+h/3-50)}});
gM.add(Object.assign(plane(4,3,lam('#fff',{map:flT}),0,.01,0,-PI/2),{receiveShadow:true}));
gM.add(Object.assign(plane(80,80,lam('#a8d8a0'),0,0,0,-PI/2),{receiveShadow:true}));
const ST=[];for(let i=0;i<12;i++){const r=Math.floor(i/4),k=i%4;const g=new THREE.Group();for(let j=0;j<5;j++){const cn=cyl(.32,.08,'#ffc21a',0,.05+j*.1,0);cn.castShadow=true;g.add(cn)}g.position.set(-1.5+k,0,-1+r);gM.add(g);ST.push(g)}
const big120=new THREE.Group();for(let j=0;j<12;j++){const cn=cyl(.55,.38,j%2?'#ffc21a':'#f0b010',0,.2+j*.4,0);cn.castShadow=true;big120.add(cn)}big120.position.set(-1.4,0,0);gM.add(big120);
const sal=box(1.1,4.0,1.1,'#7aa0c8',1.4,2.0,0);sal.castShadow=true;gM.add(sal);
const lab120=K.stand(1.6,.7,'#ffc21a',[{t:'120',s:130,y:.52,c:'#15131a'}],-1.4,5.3,.6);gM.add(lab120);
const lab100=K.stand(2.0,.9,'#ffffff',[{t:'100',s:110,y:.38,c:'#15131a'},{t:'ДОХОД МЕСЯЦА',s:38,y:.8,c:'#555'}],1.4,4.6,.6);gM.add(lab100);
const ten=K.stand(2.4,1.3,'#ffd23f',[{t:'10%',s:200,y:.52,c:'#15131a'}],0,2.2,-2.2);gM.add(ten);
gM.add(new THREE.HemisphereLight('#fff','#7a9a6a',3.0));sunRig(gM,[-6,16,8],[0,1,0],'#fff1d9',2.4,10);addSet('months',gM);
const months=(t,{n=0,cmp=false,showTen=false}={})=>{gM.visible=true;scene.background=new THREE.Color('#bfe8ff');ST.forEach((g,i)=>{g.visible=!cmp&&i<n});big120.visible=cmp;sal.visible=cmp;lab120.visible=cmp;lab100.visible=cmp;ten.visible=showTen};
// ---------- 4. стол сверху: правило
const tR=K.makeTable('tR79','ПРАВИЛО',[['В ДЕНЬ ЗАРПЛАТЫ','сразу 10% в сторону'],['НЕ «ЧТО ОСТАНЕТСЯ»','в конце месяца — ноль']],'#b58a5e');
const table=(tb,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','СПОСОБ ДЛЯ ЛЮБОЙ ЗАРПЛАТЫ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','МОЛОЧНИЦА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const op=T('Ответ проще,'),pl=T('про ларчик.'),sk=T('секретный замок:'),ve=T('вертел его,'),zh=T('жал на гвоздики —'),no=T('и не открыл.'),al=T('А ларчик'),pr=T('просто'),ot=T('открывался.'),
 xs=T('хитрую схему,'),ar=T('а работает'),p10=T('10%'),sr=T('сразу.'),d100=T('Доход 100 —'),o10=T('откладываете 10.'),cg=T('Через год'),u120=T('у вас 120:'),bc=T('больше целого'),
 dz=T('в день зарплаты,'),an=T('а не то,'),ko=T('в конце месяца.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const OT=ot+.15;
const shots=[
{id:'hook',t0:0,t1:op,out:'whipR',f(t,u){shop(t);putS('angry',1.2,-1.4,t);camPath(u,[-.9,1.1,3.4],[-.5,1.25,2.6],[.3,1.2,-1.6],[.4,1.3,-1.6],[60,56],-.03);fx.draw=K.hook(['НЕ ВЫХОДИТ','НАКОПИТЬ?'],-1,op-.05,['#ffffff','#ffd23f'])}},
{id:'chest',t0:op,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){shop(t,.1);putS('think',1.25,-1.4,t);const a=lerp(-.7,.35,u);cam.position.set(Math.sin(a)*2.4,lerp(1.9,1.4,ease(u)),-1.6+Math.cos(a)*2.4);look(0,1.15,-1.6,54);fx.draw=K.big('ЛАРЧИК',pl,S('s02')-.05,'#ffd23f',240,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'search',t0:S('s03'),t1:ve,in:'whipL',out:'whipUp',f(t,u){shop(t);putS('think',.95,-1.25,t);camPath(u,[2.4,1.2,1.6],[1.6,1.55,.4],[.6,1.3,-1.6],[.7,1.5,-1.4],[56,50],.03);fx.tags=[{txt:'СЕКРЕТ?',t:sk,xy:[.3,.2]}]}},
{id:'turn',t0:ve,t1:no,in:'whipUp',out:'whipR',f(t,u){shop(t);chest.rotation.y=Math.sin(t*2.2)*.5;studs.forEach((s,i)=>{s.scale.setScalar(t>zh&&(Math.floor(t*6)%10)===i?2.2:1)});topv(u,-.8,.6,3.2,2.4,0,CY,-1.6,56);fx.tags=[{txt:'ЩЁЛК',t:zh+.1,xy:[.25,.25]},{txt:'ЩЁЛК',t:zh+.5,xy:[.72,.3]}]}},
{id:'fail',t0:no,t1:al,in:'whipR',out:'whipL',f(t,u){shop(t);chest.rotation.y=0;putS('angry',1.1,-1.3,t);camPath(u,[-1.8,.6,2.6],[-1.2,.8,2.0],[.5,1.2,-1.5],[.6,1.3,-1.5],[58,54],.04);fx.draw=K.big('НЕ ОТКРЫЛ',no,al-.05,'#ff5a3a',200,.13)}},
{id:'open',t0:al,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){chest.rotation.y=0;const o=ss(OT,OT+.18,t);shop(t,o*.7,o,OT);putS(t>OT?'shock':'think',1.15,-1.3,t);camPath(u,[-.6,1.6,1.4],[-.1,1.85,.3],[0,1.15,-1.6],[0,1.1,-1.65],[56,52],.0);shake(t,OT,.12,.7);const h=t-OT;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[.7,.92,-1.0],a:clamp(h*3),seed:79}}fx.draw=K.big('ПРОСТО',pr,S('s04')-.05,'#ffd23f',240,.13)}},
{id:'scheme',t0:S('s04'),t1:ar,in:'zoom',out:'whipR',f(t,u){schemeRoom(t);putS('think',-.95,-1.7,t);linPath(u,[-1.2,1.7,3.7],[.9,1.9,3.5],[-.2,1.9,-3.9],[.5,2.0,-3.9],[62,60],.02);fx.draw=K.big('ХИТРАЯ СХЕМА?',xs,ar-.05,'#ffffff',150,.13)}},
{id:'ten',t0:ar,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){months(t,{n:t>sr?1:0,showTen:true});camPath(u,[-1.4,.8,4.2],[-.4,1.6,2.8],[0,1.6,-2.2],[-.5,.6,-1.2],[58,54],.03);fx.draw=t<p10?K.big('ПРОСТОЕ',ar,p10,'#ffffff',200,.13):K.big('10% СРАЗУ',p10,S('s05')-.05,'#ffd23f',190,.13)}},
{id:'year',t0:S('s05'),t1:u120,in:'whipUp',out:'whipL',f(t,u){const n=t<cg?1:1+Math.floor(clamp((t-cg)/(u120-cg))*11.99);months(t,{n});topv(u,-.3,.5,7.2,6.0,0,0,0,58);fx.draw=t<cg?K.big('100 → 10',d100,cg-.02,'#ffffff',200,.13):K.big(String(n*10),cg,u120-.05,'#ffd23f',260,.13)}},
{id:'cmp',t0:u120,t1:S('s06'),in:'whipL',out:'whipR',f(t,u){months(t,{cmp:true});const a=lerp(-.35,.25,u);cam.position.set(Math.sin(a)*8.5,lerp(1.4,2.8,ease(u)),Math.cos(a)*8.5);look(0,2.6,0,58);shake(t,bc,.08,.4);fx.draw=K.big('120 > 100',bc,S('s06')-.05,'#ffd23f',220,.13)}},
{id:'rule1',t0:S('s06'),t1:an,in:'whipR',out:'whipUp',f(t,u){table(tR,[t>dz-.1?1:0,0],'#7dffb8','#9ae0b8');topv(u,-.4,.25,10.6,9.0,.6,0,-.4,60);fx.draw=K.big('В ДЕНЬ ЗАРПЛАТЫ',dz,an-.05,'#ffffff',130,.13)}},
{id:'rule2',t0:an,t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){table(tR,[1,t>an+.2?1:0],'#7dffb8','#9ae0b8');topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['СНАЧАЛА СЕБЕ,','ПОТОМ ТРАТЫ'],an+.05,S('s07')-.05,['#ffffff','#7dffb8'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){chest.rotation.y=0;shop(t,.7,1,-1);putS('happy',1.15,-1.3,t);camPath(u,[-1.3,1.3,2.6],[-.8,1.35,2.0],[.4,1.2,-1.5],[.45,1.25,-1.5],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});chest.rotation.y=0;studs.forEach(st=>st.scale.setScalar(1));f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
