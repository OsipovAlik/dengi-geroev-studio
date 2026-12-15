import {kit} from '/lib_ru.js';
// 102 «Маша и медведь» (русская народная сказка): медведь нёс короб «с пирожками», а внутри сидела Маша.
// Деньги: кредит 1000, в «коробку» кладут страховку 100 и пакет услуг 50 → долг 1150 (+15%), проценты начисляют на всю сумму.
// Правило: перед подписью спроси, что лежит в сумме, и откажись от лишнего.
// Цветовая идея: тёплая медовая изба → зелёный лес → холодный «банковский» синий → красный лишний груз → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffc21a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- герои (своя рисовка)
const eyes=(c,w,h,y,dx,r,mood)=>{for(const s of[-1,1]){const ex=w*(.5+s*dx),ey=h*y;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?w*r*.4:0),ey+2,w*r*(mood==='shock'?.35:.5),0,7);c.fill();c.lineWidth=8;c.beginPath();
 if(mood==='angry'||mood==='tired'){c.moveTo(ex+s*w*r*1.6,ey-h*(mood==='tired'?.03:.05));c.lineTo(ex-s*w*r*.4,ey-h*(mood==='tired'?.05:.028))}else if(mood==='shock'){c.moveTo(ex-w*r,ey-h*.06);c.lineTo(ex+w*r,ey-h*.065)}else{c.moveTo(ex-w*r,ey-h*.045);c.lineTo(ex+w*r,ey-h*.045)}c.stroke()}};
const mouth=(c,w,h,y,mood)=>{c.lineWidth=8;c.beginPath();if(mood==='angry'||mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*y,w*(mood==='angry'?.07:.045),h*.03,0,0,7);c.fill();c.stroke()}else if(mood==='tired'){c.arc(w*.5,h*(y+.03),w*.06,PI*1.15,PI*1.85);c.stroke()}else if(mood==='sly'){c.arc(w*.53,h*(y-.02),w*.06,PI*.15,PI*.75);c.stroke()}else{c.arc(w*.5,h*(y-.02),w*.07,PI*.15,PI*.85);c.stroke()}};
// Маша: синий сарафан с белыми цветами, жёлтый платок в горошек, рыжая коса; mood happy | sly | shock
const masha=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#c8402a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.09),h*.965,w*.08,h*.02,0,0,7);c.fill();c.stroke()}
 c.fillStyle='#fbf6ea';c.beginPath();c.roundRect(w*.36,h*.48,w*.28,h*.2,w*.06);c.fill();c.stroke();
 c.fillStyle='#2f5fc8';c.beginPath();c.moveTo(w*.38,h*.5);c.lineTo(w*.62,h*.5);c.lineTo(w*.78,h*.95);c.lineTo(w*.22,h*.95);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';for(let i=0;i<6;i++){const x=w*(.3+i*.08),y=h*(.84+(i%2)*.04);for(let k=0;k<5;k++){c.beginPath();c.arc(x+Math.cos(k*1.26)*w*.018,y+Math.sin(k*1.26)*w*.018,w*.012,0,7);c.fill()}}
 const up=mood==='shock';c.lineWidth=12;c.strokeStyle='#fbf6ea';c.beginPath();c.moveTo(w*.38,h*.53);c.lineTo(w*.22,h*(up?.4:.64));c.stroke();c.beginPath();c.moveTo(w*.62,h*.53);c.lineTo(w*.78,h*(up?.4:.64));c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#f0be98';for(const x of[.22,.78]){c.beginPath();c.arc(w*x,h*(up?.39:.65),w*.04,0,7);c.fill();c.stroke()}
 c.fillStyle='#d8702a';c.beginPath();c.moveTo(w*.68,h*.32);c.quadraticCurveTo(w*.84,h*.46,w*.78,h*.6);c.lineTo(w*.72,h*.58);c.quadraticCurveTo(w*.76,h*.46,w*.64,h*.38);c.closePath();c.fill();c.stroke();
 c.fillStyle='#f0be98';c.beginPath();c.arc(w*.5,h*.3,w*.24,0,7);c.fill();c.stroke();
 c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w*.22,h*.33);c.quadraticCurveTo(w*.2,h*.05,w*.5,h*.06);c.quadraticCurveTo(w*.8,h*.05,w*.78,h*.33);c.quadraticCurveTo(w*.7,h*.17,w*.5,h*.18);c.quadraticCurveTo(w*.3,h*.17,w*.22,h*.33);c.fill();c.stroke();
 c.fillStyle=RED;for(let i=0;i<7;i++){c.beginPath();c.arc(w*(.3+i*.067),h*(.12+Math.sin(i)*.015),w*.014,0,7);c.fill()}
 c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w*.5,h*.44);c.lineTo(w*.42,h*.5);c.lineTo(w*.58,h*.5);c.closePath();c.fill();c.stroke();
 eyes(c,w,h,.3,.1,.055,mood);c.fillStyle='#f0a0a0';for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.15),h*.36,w*.033,0,7);c.fill()}mouth(c,w,h,.39,mood)};
const bear=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const fur='#7a4422',muz='#d8a878';
 c.fillStyle=fur;c.beginPath();c.roundRect(w*.15,h*.45,w*.7,h*.51,w*.22);c.fill();c.stroke();c.fillStyle=muz;c.beginPath();c.ellipse(w*.5,h*.72,w*.19,h*.16,0,0,7);c.fill();c.stroke();
 c.fillStyle=fur;for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.21),h*.1,w*.09,0,7);c.fill();c.stroke()}
 c.fillStyle=fur;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.3),h*.55,w*.1,h*.06,s*.6,0,7);c.fill();c.stroke()}
 c.beginPath();c.arc(w*.5,h*.27,w*.27,0,7);c.fill();c.stroke();c.fillStyle=muz;c.beginPath();c.ellipse(w*.5,h*.34,w*.13,h*.07,0,0,7);c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.31,w*.05,h*.024,0,0,7);c.fill();eyes(c,w,h,.235,.1,.05,mood);mouth(c,w,h,.37,mood);
 if(mood==='tired'){c.fillStyle='#6ac0f0';c.beginPath();c.ellipse(w*.78,h*.2,w*.03,h*.03,0,0,7);c.fill();c.lineWidth=5;c.stroke()}};
const MA={};for(const md of['happy','sly','shock'])MA[md]=drawn(.9,1.45,masha(md));
const BE={};for(const md of['happy','tired','shock'])BE[md]=drawn(1.9,2.3,bear(md));
const BB=[...Object.values(MA),...Object.values(BE)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- короб: плетёный, с крышкой и пирожками; front можно убрать, чтобы видеть Машу внутри
const weave=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#c8904a';c.fillRect(0,0,w,h);c.strokeStyle='#7a4a1a';c.lineWidth=6;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke()}for(let r=0;r<8;r++)for(let k=0;k<8;k++){c.fillStyle=(r+k)%2?'#b07838':'#dca060';c.fillRect(k*32+4,r*32+5,24,22)}});
const wl=()=>lam('#fff',{map:weave});
function makeBox(){const g=new THREE.Group();const W_=1.3,H_=.9,D_=1.0,t=.06;
 const mk=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wl());m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m};
 mk(W_,t,D_,0,t/2,0);mk(W_,H_,t,0,H_/2,-D_/2);mk(t,H_,D_,-W_/2,H_/2,0);mk(t,H_,D_,W_/2,H_/2,0);const front=mk(W_,H_,t,0,H_/2,D_/2);
 const lid=new THREE.Group();lid.position.y=H_;g.add(lid);const lp=new THREE.Mesh(new THREE.BoxGeometry(W_+.08,t,D_+.08),wl());lp.castShadow=true;lid.add(lp);
 const R=rng(7);for(let i=0;i<7;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.17,14,10),lam(['#d8902a','#c87a1a','#e8a83a'][i%3]));p.scale.set(1.3,.55,.8);p.position.set(-.42+(i%4)*.28,.08,i<4?-.2:.2);p.rotation.y=R()*PI;p.castShadow=true;lid.add(p)}
 const tag=K.stand(1.1,.36,'#fff',[{t:'ПИРОЖКИ',s:64,y:.56,c:INK}],0,H_*.55,D_/2+.04);g.add(tag);
 return{g,front,lid,tag,H:H_}}
// ---------- 1. изба (комната)
const rI=K.room('rI102','#d8a05a');
const stove=new THREE.Group();stove.position.set(-1.9,0,-2.6);rI.g.add(stove);const sb=box(1.6,2.2,1.4,'#f4efe4',0,1.1,0);sb.castShadow=true;stove.add(sb);stove.add(box(.7,.5,.1,'#2a1a14',0,.7,.71));
const signI=K.stand(2.4,.7,'#ffd23f',[{t:'ИЗБА МЕДВЕДЯ',s:80,y:.55,c:INK}],1.2,3.55,-3.92);rI.g.add(signI);
const bxI=makeBox();bxI.g.position.set(.6,0,-.6);rI.g.add(bxI.g);
const izba=(t,u,to='#d8a05a')=>{resetRoom(rI);rI.col(u,to);bxI.front.visible=true;bxI.lid.position.y=bxI.H;bxI.lid.rotation.set(0,0,0);bxI.tag.visible=true};
// ---------- 2. лес с тропой
const gF=new THREE.Group();const gr=plane(400,400,lam('#78b85a'),0,0,0,-PI/2);gr.receiveShadow=true;gF.add(gr);
const path=plane(2.4,80,lam('#d8c08a'),0,.02,0,-PI/2);path.receiveShadow=true;gF.add(path);
for(let i=0;i<90;i++){const R=rng(300+i);const a=R()*PI*2,r=5+R()*45;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<3.5)continue;const h=3+R()*5;const tr=new THREE.Group();tr.position.set(x,0,z);const cone=new THREE.Mesh(new THREE.ConeGeometry(1.2+R()*.9,h,7),lam(['#2a7a3a','#3a8a4a','#1e6a36'][i%3],{flatShading:true}));cone.position.y=h/2+.8;cone.castShadow=true;tr.add(cone);tr.add(cyl(.2,.9,'#6a4a2a',0,.45,0));gF.add(tr)}
const village=new THREE.Group();village.position.set(0,0,-26);gF.add(village);[[-3,0],[3,-1]].forEach(([x,z],i)=>{const hb=box(3,2.4,3,'#c8904a',x,1.2,z);hb.castShadow=true;village.add(hb);const rf=new THREE.Mesh(new THREE.ConeGeometry(2.5,1.6,4),lam(i?'#c8402a':'#8a3a2a',{flatShading:true}));rf.position.set(x,3.2,z);rf.rotation.y=PI/4;rf.castShadow=true;village.add(rf)});
const bxF=makeBox();gF.add(bxF.g);
const heavy=[K.stand(1.5,.42,RED,[{t:'СТРАХОВКА',s:70,y:.56,c:'#fff'}],0,0,0),K.stand(1.5,.42,'#7a3ad0',[{t:'ПАКЕТ УСЛУГ',s:64,y:.56,c:'#fff'}],0,0,0)];heavy.forEach(m=>gF.add(m));
gF.add(new THREE.HemisphereLight('#f0f8ff','#8ab070',3.0));sunRig(gF,[-14,26,16],[0,0,-2],'#fff0d0',2.5,30);addSet('forest102',gF);
// медведь с коробом на спине; x,z — позиция, load — показать таблички груза
const forest=(t,bg='#9ad4f4')=>{gF.visible=true;scene.background=new THREE.Color(bg);bxF.g.visible=false;heavy.forEach(m=>m.visible=false)};
const carry=(t,x,z,mood='happy',load=0,s=1.15)=>{const bob=Math.abs(Math.sin(t*6))*.06;show(BE[mood],x,bob,z,s);bxF.g.visible=true;bxF.g.position.set(x+.45,2.3*s+bob,z-.6);bxF.g.scale.setScalar(.8);bxF.g.rotation.set(0,.25,0);bxF.front.visible=true;bxF.lid.position.y=bxF.H;bxF.tag.visible=!load;
 heavy.forEach((m,i)=>{m.visible=load>i;m.position.set(x+.45,2.3*s+bob+1.05+i*.5,z-.55);m.lookAt(cam.position.x,m.position.y,cam.position.z)})};
// ---------- 3. договор кредита сверху
const tC=K.makeTable('tC102','КРЕДИТ',[['ДЕНЬГИ','1000 — то, что просил'],['СТРАХОВКА','+100 «в подарок»'],['ПАКЕТ УСЛУГ','+50 мелким шрифтом']],'#9aa8c0');
const sum=K.stand(2.2,.7,'#fff',[{t:'ИТОГО 1150',s:96,y:.55,c:RED}],0,.06,-3.65);sum.rotation.x=-PI/2;tC.g.add(sum);
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 4. площадь: огромный короб «КРЕДИТ», в него летят лишние кубы; башни долга
const gP=new THREE.Group();gP.add(Object.assign(plane(200,200,lam('#d8dce8'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<12;i++){const R=rng(60+i);const h=6+R()*9;const b=box(4,h,4,['#a8b8d8','#c0c8e0','#9aaccc'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gP.add(b)}
const bigBox=makeBox();bigBox.g.scale.setScalar(3);bigBox.g.position.set(-3.2,0,-2.5);bigBox.tag.visible=false;gP.add(bigBox.g);
const bbSign=K.stand(3.2,.9,'#fff',[{t:'КРЕДИТ',s:120,y:.55,c:'#2a4ad0'}],-3.2,1.4,-.95);gP.add(bbSign);
const cubes=[['СТРАХОВКА',RED],['ПАКЕТ',  '#7a3ad0']].map(([txt,col],i)=>{const g=new THREE.Group();const b=box(1.2,1.2,1.2,col,0,0,0);b.castShadow=true;g.add(b);const s=K.stand(1.1,.4,'#fff',[{t:txt,s:66,y:.56,c:INK}],0,0,.62);g.add(s);gP.add(g);return g});
const tw=K.tower('#ff8a3a',2.4,-2);gP.add(tw.g);const tp=K.tower(RED,0,0);tw.g.add(tp.g);
const s1000=K.stand(2.4,.8,'#fff',[{t:'1000',s:120,y:.55,c:'#e86a1a'}],0,3.6,0);tw.g.add(s1000);
const s15=K.stand(1.8,.6,RED,[{t:'+150',s:96,y:.55,c:'#fff'}],0,4.9,0);tw.g.add(s15);
const coins=[];for(let i=0;i<14;i++){const c=cyl(.22,.06,GOLD,0,0,0);c.castShadow=true;c.visible=false;gP.add(c);coins.push(c)}
const deb=[];{const geo=new THREE.BoxGeometry(.5,.2,.32);for(let i=0;i<30;i++){const R=rng(900+i);const m=new THREE.Mesh(geo,lam(i%3?RED:'#ffb0a0'));m.castShadow=true;m.userData={v:[(R()-.5)*9,2+R()*5,(R()-.5)*5+1.5],r:R()*12};m.visible=false;gP.add(m);deb.push(m)}}
gP.add(new THREE.HemisphereLight('#fff','#a8a8c0',3.0));sunRig(gP,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('plaza102',gP);
const plaza=(t,{fill=0,n=10,pen=0,boom=-1,drip=-1,bg='#b8c8f0'}={})=>{gP.visible=true;scene.background=new THREE.Color(bg);tw.set(n);tw.g.scale.setScalar(1.25);s1000.visible=n>=10;tp.set(pen);tp.g.position.y=3.0;s15.visible=pen>0;
 cubes.forEach((g,i)=>{const k=clamp(fill*2-i);const x0=6+i*2.5,y0=7+i;g.position.set(lerp(x0,-3.2,k),lerp(y0,2.1+i*.2,k)+Math.sin(k*PI)*3,lerp(4,-2.5,k));g.rotation.set(k*3,k*4+i,0);g.visible=fill>0&&k<.98});
 coins.forEach((c,i)=>{const k=t-drip-i*.12;c.visible=drip>0&&k>0;if(!c.visible)return;c.position.set(2.4+(i%3-1)*.25,Math.max(4.3+i*.07,9-9*k*k),-2+(i%2)*.2);c.rotation.x=k*6});
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(2.4+v[0]*k*.5,Math.max(.1,1+v[1]*k-4.9*k*k),-2+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 5. правило
const tR=K.makeTable('tR102','ПРАВИЛО',[['СПРОСИ ДО ПОДПИСИ','что входит в сумму?'],['ЛИШНЕЕ ВЫЧЕРКНИ','страховку, пакет, подписки'],['ПЕРЕСЧИТАЙ ИТОГ','сколько отдашь всего']],'#c58a4e');
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ЧТО ЛЕЖИТ В КОРОБЕ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЛИСА И ДРОЗД',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const fok=T('Это фокус'),dm=T('и думал,'),vn=T('что внутри'),at=T('А там'),sm=T('сидела Маша.'),ks=T('кладут страховку'),pu=T('и пакет услуг.'),
 p50=T('пакет 50.'),p15=T('Это плюс 15%'),pk=T('и проценты капают'),vs=T('на всю сумму.'),cg=T('чужой груз'),km=T('каждый месяц.'),pp=T('перед подписью'),otk=T('и откажись'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:fok,out:'whipR',f(t,u){izba(t,0);show(BE.happy,-.9,0,-.9,1.05);const peek=ss(.6,1.4,t);bxI.lid.position.y=bxI.H+peek*.35;bxI.lid.rotation.z=-peek*.25;bxI.tag.visible=false;show(MA.sly,.6,lerp(-.6,.4,peek),-.6,.75);camPath(u,[.2,1.35,3.3],[.1,1.25,2.8],[0,1.2,-.6],[0,1.15,-.7],[62,56],.02);fx.draw=K.hook(['ВЗЯЛ 1000 —','ДОЛЖЕН 1150?'],-1,fok-.05,['#ffffff','#ffd23f'])}},
{id:'trick',t0:fok,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){izba(t,u,'#e8b060');topv(u,-.6,.6,3.4,2.6,.6,0,-.6,58);fx.tags=[{txt:'РУССКАЯ НАРОДНАЯ СКАЗКА',t:fok+.2,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:vn,in:'whipL',out:'whipR',f(t,u){forest(t);const z=lerp(8,2,u);carry(t,0,z);linPath(u,[-14,15,24],[-5,6,13],[0,0,0],[0,1.5,2],[58,56],.03)}},
{id:'pies',t0:vn,t1:at,in:'whipR',out:'zoom',f(t,u){forest(t);carry(t,0,2,'happy');bxF.tag.visible=false;camPath(u,[1.4,5.6,4.4],[.9,5.0,3.0],[.45,3.0,1.4],[.45,3.0,1.4],[56,50],.02);fx.draw=K.big('ПИРОЖКИ?',dm,at-.05,'#ffd23f',170,.13)}},
{id:'inside',t0:at,t1:S('s04'),in:'zoom',out:'whipUp',f(t,u){izba(t,u,'#e8b060');bxI.front.visible=false;bxI.tag.visible=false;show(t>sm?MA.happy:MA.sly,.6,.05,-.65,.7);camPath(u,[.6,.95,1.6],[.75,.8,1.1],[.6,.6,-.65],[.6,.55,-.65],[60,64],0);fx.draw=K.big('МАША',sm,S('s04')-.05,'#ffffff',200,.14)}},
{id:'credit',t0:S('s04'),t1:ks,in:'whipUp',out:'whipR',f(t,u){table(tC,[t>S('s04')+.4?1:0,0,0],'#9ad0ff','#dce4f0');sum.visible=false;topv(u,-.3,.25,10.6,9.4,0,0,.6,60)}},
{id:'fill',t0:ks,t1:S('s05'),in:'whipR',out:'whipL',f(t,u){plaza(t,{fill:ss(ks,pu+.6,t),n:0});const a=lerp(.55,.15,u);cam.position.set(-3.2+Math.sin(a)*12,lerp(6.5,5,u),-2.5+Math.cos(a)*12);look(-2.2,2,-2.5,58);s1000.visible=false}},
{id:'contract',t0:S('s05'),t1:p15,in:'whipL',out:'whipUp',f(t,u){table(tC,[1,t>S('s05')+.1?1:0,t>p50-.05?1:0],'#ff9a8a','#f0d8d8');sum.visible=t>p50+.3;topv(u,.3,-.3,9.6,10.6,0,0,.9,60)}},
{id:'boom',t0:p15,t1:pk,in:'whipUp',out:'whipR',f(t,u){const b=p15+.1;plaza(t,{pen:t>b?2:0,boom:b,bg:t>b?'#f4b8b0':'#c8d0f0'});const a=lerp(.4,-.05,u);cam.position.set(2.4+Math.sin(a)*12,lerp(3,4.2,ease(u)),-2+Math.cos(a)*12);look(2.4,3.2,-2,60);shake(t,b,.35,.8);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[2.4,.02,-.6],a:clamp(h*3),seed:102}}fx.draw=K.big('+15%',b,pk-.05,'#ff3a2a',300,.13)}},
{id:'drip',t0:pk,t1:S('s06'),in:'whipR',out:'whipL',f(t,u){plaza(t,{pen:2,drip:pk+.1,bg:'#f4c8c0'});camPath(u,[5.5,2.2,6.5],[4.5,5.5,5.5],[2.4,3.4,-2],[2.4,4.2,-2],[56,56],.02);fx.draw=K.big('% НА 1150',vs,S('s06')-.05,'#ffffff',170,.13)}},
{id:'burden',t0:S('s06'),t1:km,in:'whipL',out:'whipR',f(t,u){forest(t,'#c8d8e8');const x=lerp(-1.2,1.2,u);carry(t,x,1,'tired',ss(S('s06'),cg+.3,t)*2+.01);linPath(u,[-6,1.6,8.5],[4,1.8,8.5],[x-1,1.9,1],[x+1,2.0,1],[58,58],.02)}},
{id:'month',t0:km,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){forest(t,'#c8d8e8');carry(t,0,-4,'tired',2);linPath(u,[0,5,12],[0,12,18],[0,1.5,-4],[0,1,-8],[58,58],0);fx.draw=K.big('× 12 МЕСЯЦЕВ',km,S('s07')-.05,'#ffd23f',150,.13)}},
{id:'rule',t0:S('s07'),t1:otk,in:'whipUp',out:'whipR',f(t,u){table(tR,[t>pp-.1?1:0,0,t>T('что лежит в сумме,')?1:0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,0,0,.6,60)}},
{id:'cross',t0:otk,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){table(tR,[1,1,1],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('ЛИШНЕЕ — ПРОЧЬ',otk,S('s08')-.05,'#ffffff',130,.1)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){forest(t,'#b8e0f8');show(MA.happy,-.7,0,1.2,1.1);show(BE.happy,.8,0,.4,1.05);camPath(u,[-.3,1.4,5.2],[-.1,1.5,4.4],[0,1.5,.6],[0,1.6,.6],[62,58],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
