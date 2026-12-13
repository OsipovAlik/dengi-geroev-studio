import {kit} from '/lib_ru.js';
// 99 Ёж и заяц (братья Гримм): заяц поспорил с ежом на золотую монету, кто быстрее по борозде; ёж поставил на другом конце ежиху; «Я уже здесь!»; 73 забега — ни одной победы.
// Деньги: в ставках и казино хозяин в среднем забирает 5% каждой ставки: 20 ставок × 100 × 5% = 100.
// Правило: не играй на деньги в игру, где не видишь, как устроен выигрыш.
// Цветовая идея: азартный фиолетово-красный казино-свет и зелёное поле → красная тревога на «Я уже здесь!» → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,cx,cy,r,mood)=>{for(const s of[-1,1]){const ex=w*(cx+s*.09),ey=h*cy;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*(mood==='shock'?r*1.25:r),0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='smug'?w*.012:0),ey+2,w*r*.45,0,7);c.fill();c.lineWidth=7;c.beginPath();
 if(mood==='smug'){c.moveTo(ex-w*.05,ey-h*.03);c.lineTo(ex+w*.05,ey-h*.03+s*h*.01)}else if(mood==='shock'){c.moveTo(ex-w*.05,ey-h*.055);c.lineTo(ex+w*.05,ey-h*.055)}else if(mood==='tired'){c.moveTo(ex-s*w*.05,ey-h*.025);c.lineTo(ex+s*w*.04,ey-h*.04)}else{c.moveTo(ex-w*.05,ey-h*.04);c.quadraticCurveTo(ex,ey-h*.055,ex+w*.05,ey-h*.04)}c.stroke();c.lineWidth=9}};
const mouth=(c,w,h,cx,cy,mood)=>{c.lineWidth=6;c.beginPath();if(mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*cx,h*cy,w*.04,h*.025,0,0,7);c.fill();c.stroke()}else if(mood==='smug'){c.moveTo(w*(cx-.08),h*cy);c.quadraticCurveTo(w*(cx+.02),h*(cy+.03),w*(cx+.1),h*(cy-.015));c.stroke()}else if(mood==='tired'){c.moveTo(w*(cx-.07),h*(cy+.015));c.quadraticCurveTo(w*cx,h*(cy-.015),w*(cx+.07),h*(cy+.015));c.stroke()}else{c.fillStyle='#7a1a1a';c.moveTo(w*(cx-.09),h*cy);c.quadraticCurveTo(w*cx,h*(cy+.06),w*(cx+.09),h*cy);c.closePath();c.fill();c.stroke()}c.lineWidth=9};
// заяц (своя рисовка): серый, длинные уши, красный шарф; mood: happy | smug | shock | tired
const hare=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#b8b8c4';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.94,w*.1,h*.03,0,0,7);c.fill();c.stroke();c.fillRect(w*(.5+s*.1)-w*.035,h*.78,w*.07,h*.15);c.strokeRect(w*(.5+s*.1)-w*.035,h*.78,w*.07,h*.15)}
 c.beginPath();c.ellipse(w*.5,h*.66,w*.18,h*.15,0,0,7);c.fill();c.stroke();c.fillStyle='#f4f4f8';c.beginPath();c.ellipse(w*.5,h*.69,w*.1,h*.1,0,0,7);c.fill();
 c.lineWidth=12;c.strokeStyle='#b8b8c4';const up=mood==='shock'||mood==='happy';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.15),h*.58);c.lineTo(w*(.5+s*(up?.34:.26)),h*(up?.46:.74));c.stroke()}c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#d8302a';c.fillRect(w*.34,h*.5,w*.32,h*.04);c.strokeRect(w*.34,h*.5,w*.32,h*.04);c.fillRect(w*.56,h*.52,w*.06,h*.1);c.strokeRect(w*.56,h*.52,w*.06,h*.1);
 for(const s of[-1,1]){c.fillStyle='#b8b8c4';c.beginPath();c.ellipse(w*(.5+s*.1),h*.12,w*.06,h*.12,s*.12,0,7);c.fill();c.stroke();c.fillStyle='#f0a8b8';c.beginPath();c.ellipse(w*(.5+s*.1),h*.13,w*.025,h*.08,s*.12,0,7);c.fill()}
 c.fillStyle='#b8b8c4';c.beginPath();c.arc(w*.5,h*.34,w*.21,0,7);c.fill();c.stroke();
 eyes(c,w,h,.5,.32,.045,mood);c.fillStyle='#f08aa0';c.beginPath();c.ellipse(w*.5,h*.375,w*.03,h*.017,0,0,7);c.fill();c.lineWidth=5;c.stroke();c.lineWidth=9;
 c.fillStyle='#fff';c.fillRect(w*.47,h*.405,w*.06,h*.03);c.strokeRect(w*.47,h*.405,w*.06,h*.03);mouth(c,w,h,.5,.395,mood);
 if(mood==='tired'){c.fillStyle='#8ad0ff';c.beginPath();c.ellipse(w*.75,h*.27,w*.025,h*.025,0,0,7);c.fill();c.lineWidth=4;c.stroke();c.lineWidth=9}};
// ёж и ежиха (своя рисовка): круглые, колючки сзади; ежиха в красном платке; mood: smug | happy | shock
const hog=(mood,wife)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#5a3a22';c.beginPath();for(let i=0;i<=18;i++){const a=PI*1.05+i/18*PI*.9*1.1-.05;const r=i%2?w*.44:w*.34;c.lineTo(w*.5+Math.cos(a)*r*1.05,h*.5+Math.sin(a)*r*1.05)}c.lineTo(w*.92,h*.62);c.lineTo(w*.08,h*.62);c.closePath();c.fill();c.stroke();
 c.fillStyle='#c89060';c.beginPath();c.ellipse(w*.5,h*.66,w*.34,h*.27,0,0,7);c.fill();c.stroke();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.16),h*.95,w*.11,h*.035,0,0,7);c.fill()}
 c.fillStyle='#f0d0a8';c.beginPath();c.ellipse(w*.5,h*.6,w*.24,h*.2,0,0,7);c.fill();c.stroke();
 if(wife){c.fillStyle='#d8302a';c.beginPath();c.moveTo(w*.22,h*.5);c.quadraticCurveTo(w*.5,h*.22,w*.78,h*.5);c.lineTo(w*.7,h*.46);c.quadraticCurveTo(w*.5,h*.34,w*.3,h*.46);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.arc(w*(.36+i*.09),h*(.4-Math.sin(i/3*PI)*.04),w*.015,0,7);c.fill()}}
 eyes(c,w,h,.5,.56,.05,mood);c.fillStyle=INK;c.beginPath();c.arc(w*.5,h*.64,w*.035,0,7);c.fill();mouth(c,w,h,.5,.71,mood)};
const HR={happy:drawn(1.15,2.0,hare('happy')),smug:drawn(1.15,2.0,hare('smug')),shock:drawn(1.15,2.0,hare('shock')),tired:drawn(1.15,2.0,hare('tired'))};
const HG={smug:drawn(.9,.9,hog('smug',false)),happy:drawn(.9,.9,hog('happy',false))};const WF={smug:drawn(.9,.9,hog('smug',true)),happy:drawn(.9,.9,hog('happy',true))};
const BB=[...Object.values(HR),...Object.values(HG),...Object.values(WF)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. поле с бороздой (вдоль оси x, старт x=-11, финиш x=+11)
const gF=new THREE.Group();
const grassT=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#7ac85a';c.fillRect(0,0,w,h);const R=rng(2);for(let i=0;i<200;i++){c.fillStyle=R()>.5?'#6ab84a':'#8ad86a';c.fillRect(R()*w,R()*h,5,9)}},{wrap:true});grassT.repeat.set(80,80);
gF.add(Object.assign(plane(300,300,lam('#fff',{map:grassT}),0,0,0,-PI/2),{receiveShadow:true}));
const fieldT=canvasTex(1024,256,(c,w,h)=>{c.fillStyle='#a8703a';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle='#7a4a22';c.fillRect(0,i*32+12,w,10)}});
gF.add(Object.assign(plane(26,8,lam('#fff',{map:fieldT}),0,.02,-1,-PI/2),{receiveShadow:true}));
const furrow=box(24,.12,.8,'#6a3a18',0,.06,0);furrow.receiveShadow=true;gF.add(furrow);
const flagS=K.stand(1.6,.6,'#ffffff',[{t:'СТАРТ',s:80,y:.56,c:INK}],-11.6,1.8,.8);gF.add(flagS,cyl(.05,1.6,'#3a2a1a',-11.6,.8,.75));
const flagF=K.stand(1.6,.6,'#ffd23f',[{t:'ФИНИШ',s:80,y:.56,c:INK}],11.6,1.8,.8);gF.add(flagF,cyl(.05,1.6,'#3a2a1a',11.6,.8,.75));
const score=K.stand(3.4,1.8,'#ffffff',[{t:'ЗАЯЦ — ЁЖ',s:60,y:.25,c:'#555'},{t:'0 : 73',s:180,y:.65,c:RED}],0,.05,3.2);score.rotation.x=-PI/2;gF.add(score);
const coinF=cyl(.35,.08,GOLD,-10.4,.1,1.6);coinF.castShadow=true;gF.add(coinF);
for(let i=0;i<14;i++){const R=rng(60+i);const x=(R()-.5)*60,z=-12-R()*25;gF.add(cyl(.25,2.4,'#6a4a2a',x,1.2,z));const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(1.6+R(),0),lam(['#3a9a4a','#4ab05a','#2a8a3a'][i%3]));cr.position.set(x,3.4,z);cr.castShadow=true;gF.add(cr)}
const dust=[];{const geo=new THREE.BoxGeometry(.2,.2,.2);for(let i=0;i<30;i++){const R=rng(500+i);const m=new THREE.Mesh(geo,lam(i%2?'#a8703a':'#7a4a22'));m.castShadow=true;m.userData={v:[(R()-.5)*6,2+R()*4,(R()-.5)*5],r:R()*12};m.visible=false;gF.add(m);dust.push(m)}}
gF.add(new THREE.HemisphereLight('#fff6e0','#8aa070',2.6));sunRig(gF,[-8,22,12],[0,0,0],'#fff1d0',2.2,18);addSet('field99',gF);
const field=(t,{bg=null,boom=-1,at=[0,0,0]}={})=>{gF.visible=true;scene.background=bg?new THREE.Color(bg):SKY;
 dust.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(at[0]+v[0]*k*.5,Math.max(.1,at[1]+v[1]*k-4.9*k*k),at[2]+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 2. казино: рулетка и хозяин
const rC=K.room('rC99','#4a2a6a');
const rt=new THREE.Group();rt.position.set(.6,0,-1.8);rC.g.add(rt);
rt.add(box(2.8,.1,1.7,'#1a7a3a',0,.85,0),box(2.9,.08,1.8,'#5a2a1a',0,.79,0));[[-1.3,-.7],[1.3,-.7],[-1.3,.7],[1.3,.7]].forEach(([x,z])=>rt.add(box(.1,.8,.1,'#3a1a0a',x,.4,z)));
const wheelT=canvasTex(512,512,(c,w,h)=>{const n=37;for(let i=0;i<n;i++){c.fillStyle=i===0?'#1aa84a':(i%2?'#d8202a':'#151515');c.beginPath();c.moveTo(w/2,h/2);c.arc(w/2,h/2,w/2,i/n*PI*2,(i+1)/n*PI*2);c.fill()}c.fillStyle='#c8a050';c.beginPath();c.arc(w/2,h/2,w*.26,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=8;c.stroke();c.fillStyle=GOLD;c.beginPath();c.arc(w/2,h/2,w*.06,0,7);c.fill();c.stroke()});
const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.08,48),[lam('#5a2a1a'),lam('#fff',{map:wheelT}),lam('#5a2a1a')]);wheel.position.set(-.6,.94,0);wheel.castShadow=true;rt.add(wheel);
const ball=new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),lam('#ffffff'));rt.add(ball);
const chipsC=[];for(let i=0;i<6;i++){const ch=cyl(.09,.04,['#e8402a','#3a7ae8','#ffc21a'][i%3],.4+(i%3)*.25,.92+Math.floor(i/3)*.04,.2-(i%2)*.3);rt.add(ch);chipsC.push(ch)}
const signC=K.stand(2.6,.7,'#ffd23f',[{t:'ПРАВИЛА ПИШЕТ ХОЗЯИН',s:56,y:.56,c:INK}],.2,3.1,-3.95);rC.g.add(signC);
const boss=new Puppet('officer2',1.85);scene.add(boss.m);boss.hide();
const casino=(u,to='#a8203a')=>{resetRoom(rC);rC.col(u,to)};
const spin=(t)=>{wheel.rotation.y=t*2.2;const a=-t*4.5;ball.position.set(-.6+Math.cos(a)*.5,1.0,Math.sin(a)*.5)};
// ---------- 3. стол: 20 ставок по 100
const gM=new THREE.Group();
const felt=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#1a7a3a';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=4;for(let i=0;i<8;i++){c.strokeRect(i*64,0,64,h)}},{wrap:true});felt.repeat.set(12,12);
gM.add(Object.assign(plane(40,40,lam('#fff',{map:felt}),0,0,0,-PI/2),{receiveShadow:true}));
const stakes=[];for(let i=0;i<20;i++){const x=-1.8+(i%4)*1.2,z=-2.4+Math.floor(i/4)*1.15;const g=new THREE.Group();g.position.set(x,0,z);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.12,32),[lam('#c8302a'),lam('#fff',{map:label(256,256,'#e8402a',[{t:'100',s:96,y:.55,c:'#fff'}],{border:'#fff',bw:18})}),lam('#c8302a')]);ch.position.y=.06;ch.castShadow=true;g.add(ch);
 const bite=new THREE.Mesh(new THREE.CylinderGeometry(.46,.46,.13,32,1,false,0,PI*2*.05),lam('#ffc21a'));bite.position.y=.065;g.add(bite);gM.add(g);stakes.push({g,bite,x,z})}
const houseS=K.stand(2.6,.9,'#ffd23f',[{t:'ХОЗЯИНУ',s:90,y:.56,c:INK}],0,.04,-4.3);houseS.rotation.x=-PI/2;gM.add(houseS);
const pile=[];for(let i=0;i<20;i++){const c_=cyl(.38,.06,GOLD,(i%5-2)*.5,.04+Math.floor(i/5)*.07,-3.3);c_.castShadow=true;gM.add(c_);pile.push(c_)}
const sumS=K.stand(4.6,1.0,'#ffffff',[{t:'20 × 100 × 5% = 100',s:84,y:.56,c:INK}],0,.04,3.6);sumS.rotation.x=-PI/2;gM.add(sumS);
gM.add(new THREE.HemisphereLight('#fff','#7a9a8a',3.0));sunRig(gM,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('stakes99',gM);
const stakesSet=(n,eat,sum,bg='#1a4a2a')=>{gM.visible=true;scene.background=new THREE.Color(bg);sumS.visible=sum;stakes.forEach((s,i)=>{s.g.visible=i<n;s.bite.visible=eat>i});pile.forEach((p,i)=>p.visible=i<eat)};
// ---------- 4. правило
const tR=K.makeTable('tR99','ПРАВИЛО',[['НЕ ВИДИШЬ, КАК ПЛАТЯТ?','не ставь деньги'],['ПРАВИЛА ПИШЕТ ХОЗЯИН','он в плюсе всегда'],['ОТЫГРАТЬСЯ?','это ещё одна ставка']],'#a8c58a');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО, КОТОРОЕ СБЕРЕЖЁТ ДЕНЬГИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','МАША И МЕДВЕДЬ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const zs=T('Заяц из сказки'),zp=T('заяц поспорил'),zm=T('на золотую монету:'),kb=T('кто быстрее'),nk=T('на другом конце'),ez=T('ежиху.'),pr=T('Заяц прибегал,'),yz=T('«Я уже здесь!»'),n73=T('73 забега —'),nv=T('ни одной победы.'),
 pp=T('правила пишет'),hz=T('хозяин,'),zb=T('забирает'),p5=T('5% каждой ставки.'),s100=T('Ставишь по 100 —'),z20=T('за 20 ставок'),ts=T('теряешь сотню.'),
 ni=T('не играй на деньги'),gn=T('где не видишь,'),kv=T('как устроен'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const boom=yz+.1;
const shots=[
{id:'hook',t0:0,t1:zs,out:'whipR',f(t,u){casino(.3);spin(t);show(HR.tired,-1.0,0,-.6);camPath(u,[-.6,1.2,3.4],[-.8,1.15,2.6],[-.9,1.1,-.8],[-.9,1.1,-.8],[58,52],.02);fx.draw=K.hook(['СТАВКИ?','ВОТ-ВОТ ОТЫГРАЮСЬ?'],-1,zs-.05,['#ffffff','#ffd23f'])}},
{id:'hero',t0:zs,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){field(t);show(HR.smug,-9,0,1.2);const a=lerp(-.6,.4,u);cam.position.set(-9+Math.sin(a)*3.4,lerp(.9,1.4,u),1.2+Math.cos(a)*3.4);look(-9,1.2,1.2,52);fx.tags=[{txt:'ЗАЯЦ',t:zs+.05,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'bet',t0:S('s03'),t1:kb,in:'whipL',out:'whipUp',f(t,u){field(t);show(HR.smug,-11.0,0,1.0);show(HG.smug,-9.6,0,1.3);camPath(u,[-10.3,1.0,5.6],[-10.3,1.1,4.4],[-10.3,.9,1.1],[-10.3,.9,1.1],[58,54],.02);fx.tags=[{txt:'БРАТЬЯ ГРИММ',t:S('s03')+.1,xy:[.5,.12]}];fx.draw=K.big('НА ЗОЛОТОЙ',zm,kb-.05,'#ffd23f',170,.2)}},
{id:'drone',t0:kb,t1:S('s04'),in:'whipUp',out:'whipR',f(t,u){field(t);show(HR.smug,-11.0,0,1.0);show(HG.smug,-9.6,0,1.3);linPath(u,[14,16,18],[-4,9,12],[4,0,0],[-8,0,0],[58,56],.04);fx.draw=K.big('КТО БЫСТРЕЕ?',kb+.05,S('s04')-.05,'#ffffff',160,.12)}},
{id:'wife',t0:S('s04'),t1:pr,in:'whipR',out:'whipL',f(t,u){field(t);show(WF.smug,10.6,0,.4);show(HG.smug,-9.6,0,1.3);camPath(u,[10.6,5.5,5.5],[10.6,1.0,3.2],[10.6,.3,.4],[10.6,.5,.4],[56,50],.02);fx.tags=[{txt:'ЕЖИХА — НА ФИНИШЕ',t:ez-.1,xy:[.5,.12]}]}},
{id:'run',t0:pr,t1:yz,in:'whipL',out:'whipR',f(t,u){field(t);const x=lerp(-9,9.2,ease(u));show(HR.happy,x,Math.abs(Math.sin(t*14))*.3,.9);show(WF.smug,10.6,0,.4);cam.position.set(x-1.5,1.3,5.2);look(x+1.2,1.0,.6,58)}},
{id:'here',t0:yz,t1:n73,in:'whipR',out:'whipUp',f(t,u){const hit=t>boom;field(t,{bg:hit?'#e85a4a':null,boom,at:[9.6,0,.9]});show(hit?HR.shock:HR.happy,9.6,0,.9);show(WF.happy,10.6,0,.4);camPath(u,[9.8,1.0,4.2],[9.9,1.0,3.6],[10.0,.9,.6],[10.0,.9,.6],[56,54],.02);shake(t,boom,.25,.7);const h=t-boom;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[9.8,.05,2.2],a:clamp(h*3),seed:99}}fx.draw=K.big('Я УЖЕ ЗДЕСЬ!',boom,n73-.05,'#ffd23f',150,.12)}},
{id:'score',t0:n73,t1:S('s05'),in:'whipUp',out:'whipL',f(t,u){field(t);topv(u,-.4,.35,9.0,7.2,0,0,2.2,60)}},
{id:'casino',t0:S('s05'),t1:hz,in:'whipL',out:'whipR',f(t,u){casino(ss(S('s05'),hz,t));spin(t);boss.pose(.6,-2.9,{expr:'sly',blink:((t*.37)%1)<.035,aL:[.3,.2],aR:[.3,.2]});show(HR.smug,-1.5,0,-.4);camPath(u,[-.2,.7,3.8],[.1,1.3,2.6],[.4,1.4,-2.4],[.4,1.6,-2.8],[60,56],.02)}},
{id:'wheel',t0:hz,t1:s100,in:'whipR',out:'whipL',f(t,u){casino(1);spin(t);topv(u,-.4,.5,2.6,1.9,0,.9,-1.8,60);fx.draw=K.big('5% — ХОЗЯИНУ',p5,s100-.05,'#ffd23f',150,.12)}},
{id:'stakes',t0:s100,t1:ts,in:'whipL',out:'whipUp',f(t,u){const n=Math.round(clamp(ss(s100,z20+.6,t))*20);stakesSet(n,Math.round(clamp(ss(z20,ts,t))*20),false);topv(u,-.3,.3,10.6,9.4,0,0,0,62)}},
{id:'lost',t0:ts,t1:S('s06'),in:'whipUp',out:'whipR',f(t,u){stakesSet(20,20,true,'#4a1a2a');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*7,lerp(6.5,5.2,u),1.6+Math.cos(a)*7);look(0,0,3.3,60);shake(t,ts+.25,.15,.5);fx.draw=K.big('−100',ts+.1,S('s06')-.05,'#ff3a2a',260,.12)}},
{id:'rule',t0:S('s06'),t1:gn,in:'whipR',out:'whipL',f(t,u){table(tR,[t>ni-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'rule2',t0:gn,t1:S('s07'),in:'whipL',out:'whipUp',f(t,u){table(tR,[1,1,t>kv?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('НЕ ВИДИШЬ — НЕ ИГРАЙ',gn,S('s07')-.05,'#3aa85a',110,.12)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){field(t);show(HG.happy,-.5,0,1.1,1.3);show(HR.tired,.5,0,.8);camPath(u,[.3,.95,5.0],[-.1,.95,4.3],[0,.72,.9],[0,.72,.9],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});boss.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
