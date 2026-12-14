import {kit} from '/lib_ru.js';
// 101 «Два товарища» (Л. Н. Толстой): навстречу медведь, один залез на дерево и бросил другого; тот притворился мёртвым, медведь обнюхал и ушёл.
// Деньги: поручительство по кредиту друга — друг берёт 100, перестаёт платить, банк требует с поручителя все 100 плюс пени, не половину.
// Правило: поручайся и давай в долг только ту сумму, которую готов потерять.
// Цветовая идея: дружеский зелёный лес → холодная синяя тревога → красный долг → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a';
const drawn=(w,h,draw,base=true)=>{const g=new THREE.PlaneGeometry(w,h);if(base)g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- герои (своя рисовка)
const eyes=(c,w,h,y,dx,r,mood)=>{for(const s of[-1,1]){const ex=w*(.5+s*dx),ey=h*y;if(mood==='lie'){c.lineWidth=8;c.beginPath();c.moveTo(ex-w*r,ey);c.quadraticCurveTo(ex,ey+h*.015,ex+w*r,ey);c.stroke();continue}
 c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?w*r*.4:0),ey+2,w*r*(mood==='shock'?.35:.5),0,7);c.fill();c.lineWidth=8;c.beginPath();
 if(mood==='angry'){c.moveTo(ex+s*w*r*1.6,ey-h*.05);c.lineTo(ex-s*w*r*.4,ey-h*.028)}else if(mood==='shock'){c.moveTo(ex-w*r,ey-h*.06);c.lineTo(ex+w*r,ey-h*.065)}else{c.moveTo(ex-w*r,ey-h*.045);c.lineTo(ex+w*r,ey-h*.045)}c.stroke()}};
const mouth=(c,w,h,y,mood)=>{c.lineWidth=8;c.beginPath();if(mood==='angry'||mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*y,w*(mood==='angry'?.07:.045),h*.03,0,0,7);c.fill();c.stroke()}else if(mood==='lie'){c.moveTo(w*.45,h*y);c.lineTo(w*.55,h*y);c.stroke()}else if(mood==='sly'){c.arc(w*.53,h*(y-.02),w*.06,PI*.15,PI*.75);c.stroke()}else{c.arc(w*.5,h*(y-.02),w*.07,PI*.15,PI*.85);c.stroke()}};
// товарищ: shirt — цвет рубахи, cap — картуз; mood happy | sly | shock | lie
const man=(shirt,hair,capC,mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#3a3a4a';c.fillRect(w*.36,h*.74,w*.11,h*.22);c.fillRect(w*.53,h*.74,w*.11,h*.22);c.strokeRect(w*.36,h*.74,w*.11,h*.22);c.strokeRect(w*.53,h*.74,w*.11,h*.22);
 c.fillStyle='#4a2a1a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.09),h*.965,w*.09,h*.022,0,0,7);c.fill();c.stroke()}
 c.fillStyle=shirt;c.beginPath();c.roundRect(w*.28,h*.47,w*.44,h*.32,w*.08);c.fill();c.stroke();c.fillStyle='#d8382e';c.fillRect(w*.3,h*.7,w*.4,h*.03);c.strokeRect(w*.3,h*.7,w*.4,h*.03);
 const up=mood==='shock';c.lineWidth=13;c.strokeStyle=shirt;c.beginPath();c.moveTo(w*.32,h*.52);c.lineTo(w*.18,h*(up?.36:.68));c.stroke();c.beginPath();c.moveTo(w*.68,h*.52);c.lineTo(w*.82,h*(up?.36:.68));c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#f0be98';for(const x of[.18,.82]){c.beginPath();c.arc(w*x,h*(up?.35:.69),w*.045,0,7);c.fill();c.stroke()}
 c.beginPath();c.arc(w*.5,h*.29,w*.25,0,7);c.fill();c.stroke();
 c.fillStyle=hair;c.beginPath();c.moveTo(w*.3,h*.35);c.quadraticCurveTo(w*.5,h*.52,w*.7,h*.35);c.quadraticCurveTo(w*.5,h*.43,w*.3,h*.35);c.fill();c.stroke();
 c.fillStyle=capC;c.beginPath();c.ellipse(w*.5,h*.15,w*.26,h*.07,0,PI,0);c.fill();c.stroke();c.beginPath();c.ellipse(w*.62,h*.16,w*.2,h*.025,0,0,7);c.fill();c.stroke();
 eyes(c,w,h,.27,.1,.055,mood);c.fillStyle='#e8a07a';c.beginPath();c.arc(w*.5,h*.31,w*.03,0,7);c.fill();c.lineWidth=6;c.stroke();mouth(c,w,h,.38,mood)};
const bear=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const fur='#6a3a1e',muz='#d8a878';
 c.fillStyle=fur;c.beginPath();c.roundRect(w*.15,h*.45,w*.7,h*.51,w*.22);c.fill();c.stroke();c.fillStyle=muz;c.beginPath();c.ellipse(w*.5,h*.72,w*.19,h*.16,0,0,7);c.fill();c.stroke();
 c.fillStyle=fur;for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.21),h*.1,w*.09,0,7);c.fill();c.stroke()}
 for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.3),h*.55,w*.1,h*.06,s*.6,0,7);c.fill();c.stroke();c.fillStyle='#fbf6ea';for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(w*(.5+s*.37+k*.03),h*.5);c.lineTo(w*(.5+s*.39+k*.03),h*.47);c.lineTo(w*(.5+s*.35+k*.03),h*.49);c.fill()}c.fillStyle=fur}
 c.beginPath();c.arc(w*.5,h*.27,w*.27,0,7);c.fill();c.stroke();c.fillStyle=muz;c.beginPath();c.ellipse(w*.5,h*.34,w*.13,h*.07,0,0,7);c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.31,w*.05,h*.024,0,0,7);c.fill();eyes(c,w,h,.235,.1,.05,mood);mouth(c,w,h,.37,mood)};
const FR={},ME={};for(const md of['happy','sly','shock'])FR[md]=drawn(1.0,1.75,man('#3a9a4a','#8a5a2a','#2a5a2a',md));
for(const md of['happy','shock','lie'])ME[md]=drawn(1.0,1.75,man('#3d6fd0','#3a2a1a','#c8402a',md));
const BE={};for(const md of['angry','calm'])BE[md]=drawn(1.9,2.3,bear(md));
const BB=[...Object.values(FR),...Object.values(ME),...Object.values(BE)];BB.forEach(m=>{scene.add(m);m.visible=false});
const lying=drawn(1.0,1.75,man('#3d6fd0','#3a2a1a','#c8402a','lie'),false);scene.add(lying);lying.visible=false;
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. комната: друг просит поручиться
const rO=K.room('rO101','#7aa86a');
const asks=K.stand(2.8,.8,'#ffd23f',[{t:'ПОРУЧИСЬ, А?',s:100,y:.55,c:INK}],-1.2,3.55,-3.92);rO.g.add(asks);
const desk=new THREE.Group();desk.position.set(.4,0,-1.6);rO.g.add(desk);desk.add(box(2.0,.08,1.0,'#8a5a2a',0,.82,0));[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]].forEach(([x,z])=>desk.add(box(.08,.82,.08,'#5a3a1a',x,.41,z)));
const docT=canvasTex(300,400,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle=INK;c.font='800 34px Pop';c.textAlign='center';c.fillText('ДОГОВОР',w/2,50);c.fillStyle='#bbb';for(let i=0;i<8;i++)c.fillRect(30,90+i*30,w-60-(i%3)*40,10);c.strokeStyle='#2a4ad0';c.lineWidth=5;c.beginPath();c.moveTo(150,340);c.quadraticCurveTo(190,300,230,345);c.stroke()});
desk.add(plane(.6,.8,lam('#fff',{map:docT}),0,.87,0,-PI/2));
const office=(t,u,to='#7aa86a')=>{resetRoom(rO);rO.col(u,to)};
// ---------- 2. договор поручительства сверху
const tD=K.makeTable('tD101','ПОРУЧИТЕЛЬСТВО',[['ЗАЁМЩИК: ДРУГ','кредит 100'],['ПОРУЧИТЕЛЬ: ТЫ','отвечаешь за весь долг'],['НЕ ПЛАТИТ ОН —','платишь ты']],'#b07a4a');
const pen=new THREE.Group();pen.add(cyl(.07,1.6,'#2a4ad0',0,0,0).rotateZ(PI/2));pen.add(new THREE.Mesh(new THREE.ConeGeometry(.07,.25,12),lam('#e8c060')).rotateZ(-PI/2).translateY(.92));pen.position.set(1.4,.12,2.0);pen.rotation.y=.6;tD.g.add(pen);
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 3. лес с большим деревом
const gF=new THREE.Group();const gr=plane(400,400,lam('#78b85a'),0,0,0,-PI/2);gr.receiveShadow=true;gF.add(gr);
const path=plane(2.4,60,lam('#d8c08a'),0,.02,0,-PI/2);path.receiveShadow=true;gF.add(path);
for(let i=0;i<80;i++){const R=rng(500+i);const a=R()*PI*2,r=6+R()*45;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<4)continue;const h=3+R()*5;const tr=new THREE.Group();tr.position.set(x,0,z);const cone=new THREE.Mesh(new THREE.ConeGeometry(1.2+R()*.9,h,7),lam(['#2a7a3a','#3a8a4a','#1e6a36'][i%3],{flatShading:true}));cone.position.y=h/2+.8;cone.castShadow=true;tr.add(cone);tr.add(cyl(.2,.9,'#6a4a2a',0,.45,0));gF.add(tr)}
const big=new THREE.Group();big.position.set(2.6,0,-1);gF.add(big);
const trunk=cyl(.38,6.5,'#7a4a2a',0,3.25,0);trunk.castShadow=true;big.add(trunk);
const branch=box(2.2,.22,.3,'#7a4a2a',-1.0,3.0,.2);branch.rotation.z=.18;branch.castShadow=true;big.add(branch);
for(let i=0;i<6;i++){const R=rng(90+i);const s=new THREE.Mesh(new THREE.IcosahedronGeometry(1.4+R()*.6,0),lam(['#2f8a3a','#3a9a48'][i%2],{flatShading:true}));s.position.set((R()-.5)*2.4,5.4+R()*1.4,(R()-.5)*2-.3);s.castShadow=true;big.add(s)}
const trunkSign=K.stand(1.9,.5,'#ffffff',[{t:'ПОРУЧИТЕЛЬСТВО',s:54,y:.55,c:INK}],0,1.7,.4);big.add(trunkSign);
gF.add(new THREE.HemisphereLight('#f0f8ff','#8ab070',3.0));sunRig(gF,[-14,26,16],[0,0,-2],'#fff0d0',2.5,30);addSet('forest101',gF);
const forest=(t,bg='#9ad4f4',sign=false)=>{gF.visible=true;scene.background=new THREE.Color(bg);trunkSign.visible=sign};
// ---------- 4. площадь: долг друга переезжает к тебе
const gT=new THREE.Group();gT.add(Object.assign(plane(200,200,lam('#e8d8c0'),0,0,0,-PI/2),{receiveShadow:true}));
const tw=K.tower('#ff8a3a',-2.6,-2);gT.add(tw.g);const tp=K.tower(RED,0,0);tw.g.add(tp.g);
const s100=K.stand(2.6,.9,'#ffffff',[{t:'КРЕДИТ 100',s:110,y:.55,c:'#e86a1a'}],0,3.8,0);tw.g.add(s100);
const sP=K.stand(1.8,.6,RED,[{t:'+ ПЕНИ',s:90,y:.55,c:'#fff'}],0,5.2,0);tw.g.add(sP);
const sFr=K.stand(2.0,.8,'#3a9a4a',[{t:'ДРУГ',s:120,y:.55,c:'#fff'}],-4.6,2.9,-2);gT.add(sFr);
const sMe=K.stand(2.0,.8,'#3d6fd0',[{t:'ТЫ',s:130,y:.55,c:'#fff'}],4.6,2.9,-2);gT.add(sMe);
for(let i=0;i<12;i++){const R=rng(60+i);const h=6+R()*9;const b=box(4,h,4,['#d8c0a0','#a8c0d0','#c8b8d8'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gT.add(b)}
const deb=[];{const geo=new THREE.BoxGeometry(.5,.2,.32);for(let i=0;i<30;i++){const R=rng(800+i);const m=new THREE.Mesh(geo,lam(i%3?RED:'#ffb0a0'));m.castShadow=true;m.userData={v:[(R()-.5)*9,2+R()*5,(R()-.5)*5+1.5],r:R()*12};m.visible=false;gT.add(m);deb.push(m)}}
gT.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gT,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('tower101',gT);
const towers=(t,{n=10,x=-2.6,pen=0,boom=-1,bg='#a8d8f0'}={})=>{gT.visible=true;scene.background=new THREE.Color(bg);tw.set(n);tw.g.position.x=x;tw.g.scale.setScalar(1.3);s100.visible=n>=10;tp.set(pen);tp.g.position.y=3.0;sP.visible=pen>0;
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(x+v[0]*k*.5,Math.max(.1,1+v[1]*k-4.9*k*k),-2+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 5. правило
const tR=K.makeTable('tR101','ПРАВИЛО',[['ПОРУЧИТЕЛЬСТВО = ТВОЙ ДОЛГ','весь, а не половина'],['ДАЁШЬ В ДОЛГ?','только то, что готов потерять'],['НЕ ГОТОВ ПОТЕРЯТЬ?','откажи вежливо']],'#c58a4e');
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ЧЕМ ЭТО КОНЧАЕТСЯ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЧТО В КОРОБЕ?',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const sv=T('Сначала вспомни'),vm=T('вышел медведь.'),od=T('Один залез на дерево,'),bv=T('бросил внизу.'),
 pm=T('и притворился мёртвым.'),mo=T('Медведь обнюхал его'),iu=T('и ушёл.'),db=T('Друг берёт'),k100=T('кредит 100,'),pp=T('перестаёт платить,'),bp=T('и банк приходит'),kt=T('к тебе.'),
 a100=T('все 100'),pn=T('плюс пени.'),np=T('Не половину —'),vs=T('всё.'),pr=T('поручайся'),kg=T('которую готов'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:sv,out:'whipR',f(t,u){office(t,0);show(FR.sly,-.5,0,.2);show(ME.happy,.5,0,.4);camPath(u,[.1,1.3,3.9],[.05,1.25,3.3],[0,1.1,0],[0,1.1,-.2],[62,56],.02);fx.draw=K.hook(['ПОРУЧИТЬСЯ','ЗА КРЕДИТ ДРУГА?'],-1,sv-.05,['#ffffff','#ffd23f'])}},
{id:'doc',t0:sv,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){table(tD,[t>sv+.3?1:0,t>sv+.8?1:0,t>sv+1.3?1:0],'#ff9a8a','#f0e0c8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:vm,in:'whipL',out:'whipR',f(t,u){forest(t);const z=lerp(6,3.5,u);show(FR.happy,-.5,0,z,1.2);show(ME.happy,.5,0,z+.3,1.2);linPath(u,[-12,14,22],[-4,5,12],[0,0,0],[0,1,3],[58,56],.03);fx.tags=[{txt:'Л. Н. ТОЛСТОЙ',t:S('s03')+.2,xy:[.5,.12]}]}},
{id:'bear',t0:vm,t1:od,in:'whipR',out:'whipUp',f(t,u){forest(t);show(BE.angry,0,0,lerp(-1.5,-.6,u),1.25);show(FR.shock,-.9,0,3.0);show(ME.shock,.7,0,3.2);camPath(u,[0,.6,7.8],[0,.55,7.2],[0,1.6,0],[0,1.7,0],[62,58],0);shake(t,vm+.1,.1,.6)}},
{id:'tree',t0:od,t1:S('s04'),in:'whipUp',out:'whipL',f(t,u){forest(t);const cl=ss(od,od+.9,t);show(FR.shock,lerp(1.8,1.3,cl),lerp(0,3.05,cl),-.85);show(ME.shock,.5,0,-1.3);camPath(u,[-1.8,1.0,5.2],[-1.2,2.4,5.6],[1.0,1.4,-.5],[1.2,2.4,-.6],[62,62],.02);fx.draw=K.big('БРОСИЛ',bv,S('s04')-.05,'#ff5a4a',190,.12)}},
{id:'dead',t0:S('s04'),t1:mo,in:'whipL',out:'whipR',f(t,u){forest(t,'#8ab4d4');lying.visible=true;lying.position.set(0,.04,1.0);lying.rotation.set(-PI/2,0,0);topv(u,-.4,.4,3.6,2.8,0,0,.4,60);fx.tags=[{txt:'НЕ ДЫШИТ',t:pm+.4,xy:[.5,.12]}]}},
{id:'sniff',t0:mo,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){forest(t,'#8ab4d4');lying.visible=true;lying.position.set(0,.04,1.0);lying.rotation.set(-PI/2,0,-PI/2);const go=ss(iu,iu+.9,t);show(t>iu?BE.calm:BE.angry,lerp(-1.4,-5,go),0,lerp(.2,-2,go),1.1);const a=lerp(-.3,.25,u);cam.position.set(Math.sin(a)*4.6,lerp(2.6,3.0,u),1+Math.cos(a)*4.6);look(-.5,.3,.8,58)}},
{id:'same',t0:S('s05'),t1:db,in:'whipUp',out:'whipR',f(t,u){forest(t,'#9ad4f4',true);show(FR.sly,1.6,3.05,-.85);show(ME.happy,.2,0,.8);camPath(u,[-.8,1.2,6.2],[-.3,2.2,5.2],[1.4,1.6,-.6],[1.6,2.2,-.6],[62,60],.02)}},
{id:'loan',t0:db,t1:pp,in:'whipR',out:'whipL',f(t,u){towers(t,{n:Math.round(ss(k100-.3,k100+.6,t)*10)});camPath(u,[-6,2.6,10],[-4,3,8.5],[-2.6,2.4,-2],[-2.6,2.6,-2],[58,56],.02);fx.draw=K.big('100',k100+.1,pp-.05,'#ff8a3a',260,.14)}},
{id:'move',t0:pp,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){const mv=ss(bp,kt+.2,t);towers(t,{x:lerp(-2.6,2.6,mv),bg:t>kt?'#c8c8f0':'#a8d8f0'});linPath(u,[-5,4,12],[5,4,12],[-1,2.4,-2],[2,2.4,-2],[58,58],.03);fx.tags=[{txt:'БАНК: ПЛАТИ ТЫ',t:kt,xy:[.5,.12]}]}},
{id:'demand',t0:S('s06'),t1:np,in:'whipUp',out:'whipR',f(t,u){towers(t,{x:2.6,pen:Math.round(ss(pn-.1,pn+.5,t)*3),bg:'#f0c8c0'});camPath(u,[8,1.6,9],[6.5,2.8,8],[2.6,2.8,-2],[2.6,3.4,-2],[58,58],.02);fx.draw=K.big('100 + ПЕНИ',a100,np-.05,'#ff3a2a',170,.13)}},
{id:'boom',t0:np,t1:S('s07'),in:'whipR',out:'whipL',f(t,u){const b=vs+.05;towers(t,{x:2.6,pen:3,boom:b,bg:t>b?'#f4b0a8':'#f0c8c0'});const a=lerp(.35,-.05,u);cam.position.set(2.6+Math.sin(a)*13,lerp(3,4.5,ease(u)),-2+Math.cos(a)*13);look(2.6,3.4,-2,60);shake(t,b,.35,.8);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[2.6,.02,-.8],a:clamp(h*3),seed:101}}fx.draw=K.big(t>b?'ВСЁ':'НЕ ½',np,S('s07')-.05,'#ff3a2a',280,.13)}},
{id:'rule',t0:S('s07'),t1:kg,in:'whipL',out:'whipR',f(t,u){table(tR,[t>pr-.1?1:0,t>pr+.6?1:0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'lose',t0:kg,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){table(tR,[1,1,1],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('ГОТОВ ПОТЕРЯТЬ?',kg,S('s08')-.05,'#ffffff',130,.1)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){forest(t,'#b8e0f8');show(ME.happy,.2,0,.9);show(FR.shock,1.6,3.05,-.85);camPath(u,[-.6,1.4,5.0],[-.3,1.6,4.2],[.8,1.6,-.2],[.8,1.7,-.3],[62,58],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});lying.visible=false;f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
