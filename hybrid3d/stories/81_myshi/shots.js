import {kit} from '/lib_ru.js';
// 81 Городская и деревенская мышь (Эзоп): в городе богато — сыр, пироги, ковёр, но каждый ужин прерывают собаки; деньги: доход 100 → 120, а все 20 уходят на жизнь подороже; половину прибавки (10) откладывать — за год 120 = месячная зарплата; правило: каждую прибавку пополам
// Цветовая идея: тревожный бордово-золотой «богатый» город → спокойный зелёно-соломенный деревенский свет, когда появляются накопления
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- мыши (своя рисовка): городская — серая, бордовый жилет, бабочка; деревенская — рыжая, соломенная шляпа, синий комбинезон
const mouse=(kind,mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.5,hy=.33;const fur=kind==='city'?'#a8a8b8':'#c88a50',cl=kind==='city'?'#8a1a3a':'#3a6ac8';
 c.lineWidth=9;c.beginPath();c.moveTo(w*.62,h*.88);c.bezierCurveTo(w*.95,h*.92,w*.95,h*.7,w*.82,h*.62);c.stroke();c.lineWidth=10;
 for(const s of[-1,1]){c.fillStyle=fur;c.beginPath();c.ellipse(w*(.5+s*.09),h*.95,w*.08,h*.03,0,0,7);c.fill();c.stroke()}
 c.fillStyle=fur;c.beginPath();c.ellipse(w*.5,h*.73,w*.2,h*.22,0,0,7);c.fill();c.stroke();
 c.fillStyle=cl;c.beginPath();if(kind==='city'){c.moveTo(w*.33,h*.58);c.lineTo(w*.67,h*.58);c.lineTo(w*.64,h*.86);c.lineTo(w*.36,h*.86);c.closePath()}else{c.roundRect(w*.36,h*.66,w*.28,h*.24,14)}c.fill();c.stroke();
 if(kind==='city'){c.fillStyle='#ffd23f';for(let i=0;i<3;i++){c.beginPath();c.arc(w*.5,h*(.64+i*.07),w*.015,0,7);c.fill()}}
 for(const s of[-1,1]){let xx=.27,yy=.78;if(mood==='happy'){xx=.33;yy=.5}if(mood==='shock'){xx=.36;yy=.36}if(mood==='eat'&&s>0){xx=.18;yy=.62}
  c.strokeStyle=INK;c.lineWidth=18;c.beginPath();c.moveTo(w*(.5+s*.15),h*.62);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle=fur;c.lineWidth=9;c.stroke();c.fillStyle='#ffc0c8';c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.04,0,7);c.fill();c.stroke()}
 if(mood==='eat'){c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w*.6,h*.6);c.lineTo(w*.78,h*.56);c.lineTo(w*.76,h*.66);c.closePath();c.fill();c.stroke()}
 c.lineWidth=10;for(const s of[-1,1]){c.fillStyle=fur;c.beginPath();c.arc(w*(hx+s*.2),h*(hy-.12),w*.13,0,7);c.fill();c.stroke();c.fillStyle='#ffb0c0';c.beginPath();c.arc(w*(hx+s*.2),h*(hy-.12),w*.075,0,7);c.fill()}
 c.fillStyle=fur;c.beginPath();c.arc(w*hx,h*hy,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle='#e8e0e8';c.beginPath();c.ellipse(w*hx,h*(hy+.06),w*.11,h*.05,0,0,7);c.fill();c.stroke();
 c.fillStyle='#ff7a9a';c.beginPath();c.arc(w*hx,h*(hy+.035),w*.035,0,7);c.fill();c.stroke();
 c.lineWidth=4;for(const s of[-1,1])for(const k of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.08),h*(hy+.05));c.lineTo(w*(hx+s*.28),h*(hy+.04+k*.025));c.stroke()}
 c.lineWidth=7;for(const s of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(w*(hx+s*.075),h*(hy-.03),w*.05,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+s*.075),h*(hy-.027),w*(mood==='shock'?.015:.025),0,7);c.fill()}
 if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.11),w*.035,h*.025,0,0,7);c.fill();c.stroke()}else{c.beginPath();c.arc(w*hx,h*(hy+.085),w*.045,.2,PI-.2);c.stroke()}
 if(kind==='city'){c.fillStyle='#c8302a';c.lineWidth=6;c.beginPath();c.moveTo(w*.5,h*.555);c.lineTo(w*.43,h*.53);c.lineTo(w*.43,h*.58);c.closePath();c.moveTo(w*.5,h*.555);c.lineTo(w*.57,h*.53);c.lineTo(w*.57,h*.58);c.closePath();c.fill();c.stroke()}
 else{c.fillStyle='#f0d070';c.lineWidth=8;c.beginPath();c.ellipse(w*hx,h*(hy-.16),w*.3,h*.03,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(w*(hx-.14),h*(hy-.16));c.quadraticCurveTo(w*hx,h*(hy-.32),w*(hx+.14),h*(hy-.16));c.closePath();c.fill();c.stroke();c.strokeStyle='#c8302a';c.lineWidth=10;c.beginPath();c.moveTo(w*(hx-.13),h*(hy-.19));c.lineTo(w*(hx+.13),h*(hy-.19));c.stroke()}};
const MS={};for(const k of['city','country'])for(const md of['eat','happy','shock','calm']){const m=drawn(1.0,1.5,mouse(k,md));scene.add(m);m.visible=false;MS[k+md]=m}
const BB=Object.values(MS);
const putMs=(k,md,x,z,t,walk=0,y=0)=>{const m=MS[k+md];m.visible=true;m.position.set(x,y+Math.abs(Math.sin(t*(walk?9:2.6)))*(walk?.06:.02),z)};
// пёс (своя рисовка): большая морда в дверях
const dogT=(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=14;c.fillStyle='#8a5a30';c.beginPath();c.ellipse(w*.5,h*.45,w*.36,h*.3,0,0,7);c.fill();c.stroke();
 c.fillStyle='#5a3a1a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.36),h*.42,w*.1,h*.2,s*.3,0,7);c.fill();c.stroke()}
 c.fillStyle='#c89a6a';c.beginPath();c.ellipse(w*.5,h*.62,w*.22,h*.15,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.53,w*.07,h*.04,0,0,7);c.fill();
 c.fillStyle='#7a1a2a';c.beginPath();c.moveTo(w*.36,h*.66);c.quadraticCurveTo(w*.5,h*.82,w*.64,h*.66);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.1),h*.665);c.lineTo(w*(.5+s*.08),h*.72);c.lineTo(w*(.5+s*.06),h*.665);c.closePath();c.fill()}
 for(const s of[-1,1]){c.fillStyle='#fff';c.lineWidth=9;c.beginPath();c.arc(w*(.5+s*.13),h*.36,w*.06,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(.5+s*.13),h*.37,w*.025,0,7);c.fill();c.lineWidth=12;c.beginPath();c.moveTo(w*(.5+s*.22),h*.27);c.lineTo(w*(.5+s*.06),h*.31);c.stroke()}};
const dog=drawn(2.2,2.0,dogT);scene.add(dog);dog.visible=false;
// ---------- 1. богатая столовая в городе
const rC=K.room('rC','#8a2a4a');
const rug=plane(4.6,5,lam('#fff',{map:canvasTex(512,560,(c,w,h)=>{c.fillStyle='#c8302a';c.fillRect(0,0,w,h);c.strokeStyle='#ffd23f';c.lineWidth=16;c.strokeRect(24,24,w-48,h-48);c.strokeRect(60,60,w-120,h-120);c.fillStyle='#ffd23f';for(let i=0;i<5;i++){c.beginPath();c.arc(w/2,90+i*95,22,0,7);c.fill()}})}),0,.012,.4,-PI/2);rug.receiveShadow=true;rC.g.add(rug);
const tbl=new THREE.Group();tbl.add(box(3.4,.12,1.6,'#8a4a20',0,.9,0));for(const x of[-1.5,1.5])for(const z of[-.65,.65])tbl.add(box(.12,.9,.12,'#6a3a18',x,.45,z));tbl.add(box(3.5,.02,1.7,'#fff8e8',0,.97,0));
const cheese=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,3),lam('#ffd23f'));cheese.position.set(-.8,1.13,0);tbl.add(cheese);
for(const [x,col] of[[.2,'#c8782a'],[.9,'#a8582a']]){tbl.add(cyl(.32,.22,col,x,1.09,.1));tbl.add(cyl(.36,.02,'#ffffff',x,.985,.1))}
tbl.add(cyl(.12,.3,'#c8302a',1.4,1.13,-.4));tbl.add(cyl(.1,.06,'#ffd23f',-1.45,1.0,.45));
tbl.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});tbl.position.set(0,0,-1.6);rC.g.add(tbl);
const dishes=[];for(let i=0;i<8;i++){const m=cyl(.14,.03,i%2?'#ffffff':'#ffd23f',0,0,0);m.castShadow=true;m.visible=false;rC.g.add(m);dishes.push(m)}
const pic=K.stand(1.5,1.1,'#ffd23f',[{t:'ДОРОГО',s:70,y:.5,c:'#8a1a3a'}],-2.95,2.3,-1.4,PI/2);rC.g.add(pic);
const hall=(t,calm=0)=>{resetRoom(rC);rC.col(calm,'#4a5a8a');dishes.forEach(m=>m.visible=false)};
const fly=(t,t0)=>{const k=t-t0;dishes.forEach((m,i)=>{const R=rng(810+i);m.visible=k>0;if(k>0){const kk=Math.min(k,.8);m.position.set(-1.4+i*.4+(R()-.5)*kk*2,Math.max(.03,1.0+(2+R()*1.5)*kk-5*kk*kk),-1.6+(R()*1.5)*kk);m.rotation.set(k*9*R(),k*4,k*6)}})};
// ---------- 2. деревенское поле с мешками зерна
const gF=new THREE.Group();
gF.add(Object.assign(plane(120,120,lam('#a8d070'),0,0,0,-PI/2),{receiveShadow:true}));
const furT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#d8c070';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,90,30,.6)';c.lineWidth=8;for(let i=0;i<14;i++){c.beginPath();c.moveTo(0,i*37);c.lineTo(w,i*37);c.stroke()}});
gF.add(Object.assign(plane(9,9,lam('#fff',{map:furT}),0,.01,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<6;i++){const R=rng(90+i);const hs=new THREE.Mesh(new THREE.ConeGeometry(1.2+R()*.5,2+R(),10),lam('#f0d070'));hs.position.set((i%2?1:-1)*(7+R()*8),1.1,-4-i*5);hs.castShadow=true;gF.add(hs)}
const sacks=[];for(let i=0;i<12;i++){const r=Math.floor(i/4),k=i%4;const g=new THREE.Group();g.add(cyl(.32,.55,'#e8d0a0',0,.28,0));g.add(cyl(.16,.12,'#c8a060',0,.6,0));g.add(K.stand(.5,.3,'#ffffff',[{t:'10',s:110,y:.55,c:'#15131a'}],0,.32,.33));g.position.set(-1.5+k,0,-1+r);g.traverse(m=>{if(m.isMesh)m.castShadow=true});gF.add(g);sacks.push(g)}
const bigSack=new THREE.Group();bigSack.add(cyl(.9,1.8,'#e8d0a0',0,.9,0));bigSack.add(cyl(.4,.3,'#c8a060',0,1.95,0));bigSack.add(K.stand(1.4,.8,'#ffd23f',[{t:'120',s:120,y:.55,c:'#15131a'}],0,1.0,.92));bigSack.position.set(.9,0,-.6);bigSack.traverse(m=>{if(m.isMesh)m.castShadow=true});gF.add(bigSack);
gF.add(new THREE.HemisphereLight('#fff','#8aa06a',3.0));sunRig(gF,[-6,16,8],[0,1,0],'#fff1d9',2.5,12);addSet('field',gF);
const field=(t,{n=0,big=false}={})=>{gF.visible=true;scene.background=new THREE.Color('#bfe8ff');sacks.forEach((g,i)=>{g.visible=!big&&i<n});bigSack.visible=big};
// ---------- 3. площадка дохода: башни «доход» и «расходы», копилка
const gI=new THREE.Group();
gI.add(Object.assign(plane(80,80,lam('#e0c8d0'),0,0,0,-PI/2),{receiveShadow:true}));
const gridT=canvasTex(1024,1024,(c,w,h)=>{c.fillStyle='#f0e0e8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(70,30,40,.35)';c.lineWidth=4;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}});
gI.add(Object.assign(plane(8,8,lam('#fff',{map:gridT}),0,.01,0,-PI/2),{receiveShadow:true}));
const tower=(col,x,z)=>{const g=new THREE.Group();const bs=[];for(let i=0;i<12;i++){const b=box(1.1,.24,.7,i>=10?'#7dffb8':col,0,.13+i*.25,0);b.castShadow=true;b.visible=false;g.add(b);bs.push(b)}g.position.set(x,0,z);gI.add(g);return{g,bs,set(n,hi=-1){bs.forEach((b,i)=>{b.visible=i<n;b.material.color.set(i>=10?(hi>=0?(i<10+hi?'#ff5a3a':'#7dffb8'):'#7dffb8'):col)})}}};
const tIn=tower('#ffd23f',-1.3,0),tEx=tower('#8a2a4a',.1,0);
const piggy=new THREE.Group();piggy.add(new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),lam('#ff9ab8')));piggy.children[0].scale.set(1.2,1,1);piggy.children[0].position.y=.45;piggy.add(cyl(.12,.14,'#ff7aa0',.52,.45,0));piggy.children[1].rotation.z=PI/2;for(const x of[-.25,.25])for(const z of[-.2,.2])piggy.add(cyl(.07,.15,'#ff7aa0',x,.08,z));piggy.add(box(.2,.03,.05,INK,0,.87,0));piggy.traverse(m=>{if(m.isMesh)m.castShadow=true});piggy.position.set(1.6,0,0);gI.add(piggy);
const coin10=cyl(.22,.06,'#ffc21a',0,0,0);coin10.castShadow=true;gI.add(coin10);
const lIn=K.stand(1.4,.55,'#ffd23f',[{t:'ДОХОД',s:80,y:.52,c:'#15131a'}],-1.3,3.55,0);const lEx=K.stand(1.4,.55,'#8a2a4a',[{t:'РАСХОДЫ',s:70,y:.52,c:'#ffffff'}],.1,3.55,0);gI.add(lIn,lEx);
gI.add(new THREE.HemisphereLight('#fff','#8a7a8a',3.0));sunRig(gI,[-6,16,8],[0,1,0],'#fff1d9',2.4,10);addSet('inc',gI);
const inc=(t,{i=10,e=10,hi=-1,pig=false,coin=-1}={})=>{gI.visible=true;scene.background=new THREE.Color('#ffe0ec');tIn.set(i);tEx.set(e,hi);piggy.visible=pig;coin10.visible=coin>=0;if(coin>=0){const k=clamp(coin);coin10.position.set(lerp(-1.3,1.6,k),3.2-2.3*k+Math.sin(k*PI)*.8,0);coin10.rotation.set(k*8,0,0)}};
// ---------- 4. стол сверху: правило
const tR=K.makeTable('tR81','ПРАВИЛО',[['КАЖДУЮ ПРИБАВКУ','делим пополам'],['ПОЛОВИНА — В НАКОПЛЕНИЯ','половина — на жизнь']],'#b58a5e');
const table=(tb,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ДЛЯ ПРИБАВКИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЦАРЬ МИДАС',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const gm=T('Городская мышь'),sy=T('сыр,'),pi=T('пироги,'),ko=T('мягкий ковёр.'),nk=T('Но каждый ужин'),ps=T('прерывали собаки —'),im=T('и мыши'),
 b100=T('было 100,'),s120=T('стало 120 —'),v20=T('и все 20'),pd=T('подороже.'),pp=T('половину прибавки,'),d10=T('10,'),zg=T('за год'),s120b=T('соберётся 120,'),cm=T('целая месячная'),
 kp=T('каждую прибавку —'),pl=T('пополам.'),pol=T('Половина'),vn=T('в накопления.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const DG=ps+.1;
const shots=[
{id:'hook',t0:0,t1:gm,out:'whipR',f(t,u){hall(t);putMs('city','eat',.6,-.6,t);camPath(u,[-1.6,.8,3.4],[-1.0,1.0,2.5],[.3,1.1,-1.2],[.4,1.2,-1.1],[60,56],-.03);fx.draw=K.hook(['ЗАРПЛАТА ВЫРОСЛА,','А ДЕНЕГ НЕТ?'],-1,gm-.05,['#ffffff','#ffd23f'])}},
{id:'mouse',t0:gm,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){hall(t);putMs('city','happy',.6,-.6,t);const a=lerp(-.8,.5,u);cam.position.set(.6+Math.sin(a)*2.8,lerp(1.9,1.3,ease(u)),-.6+Math.cos(a)*2.8);look(.6,1.0,-.6,54);fx.draw=K.big('ГОРОДСКАЯ МЫШЬ',gm,S('s02')-.05,'#ffd23f',150,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'rich',t0:S('s03'),t1:nk,in:'whipL',out:'whipR',f(t,u){hall(t);putMs('city','eat',-.3,-1.05,t,0,.97);camPath(u,[-2.6,2.7,1.6],[.8,2.5,1.4],[-.4,1.0,-1.5],[0,1.0,-1.6],[58,54],.03);fx.tags=[{txt:'СЫР',t:sy,xy:[.2,.5]},{txt:'ПИРОГИ',t:pi,xy:[.78,.52]},{txt:'КОВЁР',t:ko,xy:[.5,.6]}]}},
{id:'dog',t0:nk,t1:im,in:'whipR',out:'whipL',f(t,u){hall(t,ss(DG,DG+.3,t)*.5);putMs('city',t<DG?'eat':'shock',-.8,-.3,t);putMs('country',t<DG?'calm':'shock',0,-.2,t);dog.visible=t>DG-.15;const k=clamp((t-DG+.15)/.25);dog.position.set(1.3,lerp(-1.9,0,ease(k)),-.7);
  fly(t,DG);camPath(u,[-1.8,.6,3.2],[-1.2,.8,2.3],[.4,1.0,-1.6],[.8,1.2,-2],[60,56],.03);shake(t,DG,.16,.7);const h=t-DG;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[.8,.02,-1.6],a:clamp(h*3),seed:81}}fx.draw=K.big('ГАВ!',DG,im-.05,'#ff5a3a',260,.13)}},
{id:'run',t0:im,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){hall(t,.5);const x=lerp(1.5,-2.2,u);putMs('city','shock',x,.8,t,1);putMs('country','shock',x+1,1.1,t,1);linPath(u,[1.6,.7,3.6],[-1.8,.7,3.6],[1.2,.8,.8],[-2.2,.8,.8],[58,58],.02);fx.tags=[{txt:'БЕГОМ!',t:T('бежали.'),xy:[.5,.18]}]}},
{id:'inc',t0:S('s04'),t1:v20,in:'zoom',out:'whipR',f(t,u){const n=t<s120?10:10+Math.min(2,Math.floor((t-s120)/.25)+1);inc(t,{i:n,e:10});const a=lerp(-.5,.2,u);cam.position.set(-.6+Math.sin(a)*6.5,lerp(2.2,2.8,ease(u)),Math.cos(a)*6.5);look(-.6,1.6,0,56);fx.draw=K.big(t<s120?'100':'100 → 120',b100,v20-.05,t<s120?'#ffffff':'#7dffb8',220,.13)}},
{id:'exp',t0:v20,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){const n=10+Math.min(2,Math.floor(clamp((t-v20-.2)/.3)*2));inc(t,{i:12,e:n,hi:2});camPath(u,[2.6,1.0,3.2],[1.6,1.6,2.6],[.1,2.4,0],[.1,2.9,0],[56,52],-.02);fx.draw=K.big('+20 НА ЖИЗНЬ',v20,pd,'#ff5a3a',170,.13);if(t>pd)fx.tags=[{txt:'ПОДОРОЖЕ',t:pd,xy:[.5,.14]}]}},
{id:'half',t0:S('s05'),t1:zg,in:'whipUp',out:'whipL',f(t,u){inc(t,{i:12,e:t<d10?11:11,hi:1,pig:true,coin:t<d10?-1:(t-d10)/.6});const a=lerp(.4,-.2,u);cam.position.set(.2+Math.sin(a)*6,lerp(4.8,3.0,ease(u)),Math.cos(a)*6);look(.2,1.4,0,56);fx.draw=K.big('ПОЛОВИНА = 10',pp,zg-.05,'#7dffb8',170,.13)}},
{id:'year',t0:zg,t1:cm,in:'whipL',out:'whipR',f(t,u){const n=1+Math.floor(clamp((t-zg)/(s120b+.3-zg))*11.99);field(t,{n});topv(u,-.3,.5,7.4,6.0,0,0,0,58);fx.draw=K.big(String(n*10),zg,cm-.05,'#ffd23f',260,.13)}},
{id:'cmp',t0:cm,t1:S('s06'),in:'whipR',out:'whipUp',f(t,u){field(t,{big:true});putMs('country','happy',-1.0,-.2,t);const a=lerp(-.4,.3,u);cam.position.set(Math.sin(a)*5,lerp(2.6,1.6,ease(u)),Math.cos(a)*5);look(0,1.2,-.4,56);shake(t,cm,.06,.3);fx.draw=K.hook(['120 =','МЕСЯЧНАЯ ЗАРПЛАТА'],cm,S('s06')-.05,['#ffffff','#ffd23f'])}},
{id:'rule1',t0:S('s06'),t1:pol,in:'whipUp',out:'whipL',f(t,u){table(tR,[t>kp-.1?1:0,0],'#7dffb8','#9ae0b8');topv(u,-.4,.25,10.6,9.0,.6,0,-.4,60);fx.draw=K.big('ПОПОЛАМ',pl,pol-.05,'#ffffff',200,.13)}},
{id:'rule2',t0:pol,t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table(tR,[1,t>pol+.2?1:0],'#7dffb8','#9ae0b8');topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['ПОЛОВИНА —','В НАКОПЛЕНИЯ'],pol+.05,S('s07')-.05,['#ffffff','#7dffb8'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){field(t,{big:true});putMs('country','happy',-1.0,-.2,t);putMs('city','calm',-2.0,-.3,t);camPath(u,[-1.8,1.1,2.8],[-1.4,1.2,2.2],[-1.4,.9,-.3],[-1.4,.95,-.3],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});dog.visible=false;f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)});if(dog.visible)face(dog)}});
return shots};
