import {kit} from '/lib_ru.js';
// 100 «Три медведя» (Л. Н. Толстой): девочка отхлебнула из каждой чашки, а чашку Мишутки выхлебала до дна.
// Деньги: подписки — «по ложечке»: кино 5 + музыка 5 + облако 5 + игра 5 + доставка 5 = 25 в месяц; 25 × 12 = 300 в год.
// Правило: раз в месяц открой выписку и отмени всё, чем не пользовался 30 дней.
// Цветовая идея: тёплый медовый дом → холодный серо-синий «пусто» → красная потеря → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- герои (своя рисовка)
const eyes=(c,w,h,y,dx,r,mood)=>{for(const s of[-1,1]){const ex=w*(.5+s*dx),ey=h*y;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*r,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+2,w*r*(mood==='shock'?.35:.5),0,7);c.fill();c.lineWidth=8;c.beginPath();
 if(mood==='angry'){c.moveTo(ex+s*w*r*1.6,ey-h*.05);c.lineTo(ex-s*w*r*.4,ey-h*.028)}else if(mood==='sad'){c.moveTo(ex+s*w*r*1.4,ey-h*.03);c.lineTo(ex-s*w*r*.6,ey-h*.05)}else{c.moveTo(ex-w*r,ey-h*.045);c.lineTo(ex+w*r,ey-h*.045)}c.stroke()}};
const mouth=(c,w,h,y,mood)=>{c.lineWidth=8;c.beginPath();if(mood==='angry'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*y,w*.07,h*.025,0,0,7);c.fill();c.stroke()}else if(mood==='shock'){c.fillStyle='#7a1a1a';c.ellipse(w*.5,h*y,w*.045,h*.03,0,0,7);c.fill();c.stroke()}else if(mood==='sad'){c.arc(w*.5,h*(y+.03),w*.06,PI*1.15,PI*1.85);c.stroke()}else{c.arc(w*.5,h*(y-.02),w*.07,PI*.15,PI*.85);c.stroke()}};
// девочка: жёлтое платье, светлые косички, красный бант; mood happy | shock | spoon (с ложкой)
const girl=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#e8b088';c.fillRect(w*.38,h*.82,w*.08,h*.14);c.fillRect(w*.54,h*.82,w*.08,h*.14);c.strokeRect(w*.38,h*.82,w*.08,h*.14);c.strokeRect(w*.54,h*.82,w*.08,h*.14);
 c.fillStyle='#c8402a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.09),h*.965,w*.08,h*.02,0,0,7);c.fill();c.stroke()}
 c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w*.38,h*.5);c.lineTo(w*.62,h*.5);c.lineTo(w*.76,h*.84);c.lineTo(w*.24,h*.84);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.arc(w*(.32+i*.09),h*.8,w*.018,0,7);c.fill()}
 c.lineWidth=12;c.strokeStyle='#e8b088';c.beginPath();c.moveTo(w*.4,h*.54);c.lineTo(w*.26,h*(mood==='shock'?.42:.66));c.stroke();c.beginPath();c.moveTo(w*.6,h*.54);if(mood==='spoon'||mood==='shock')c.lineTo(w*.76,h*.42);else c.lineTo(w*.74,h*.66);c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 if(mood==='spoon'){c.fillStyle='#c0c4c8';c.lineWidth=7;c.beginPath();c.moveTo(w*.77,h*.42);c.lineTo(w*.84,h*.3);c.stroke();c.beginPath();c.ellipse(w*.85,h*.28,w*.04,h*.022,-.6,0,7);c.fill();c.stroke();c.lineWidth=9}
 c.fillStyle='#f0be98';c.beginPath();c.arc(w*.5,h*.3,w*.25,0,7);c.fill();c.stroke();
 c.fillStyle='#f4cf5a';c.beginPath();c.arc(w*.5,h*.27,w*.26,PI*1.02,PI*1.98);c.quadraticCurveTo(w*.5,h*.2,w*.24,h*.26);c.fill();c.stroke();
 for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.24),h*.3);c.quadraticCurveTo(w*(.5+s*.36),h*.42,w*(.5+s*.32),h*.52);c.lineTo(w*(.5+s*.27),h*.5);c.quadraticCurveTo(w*(.5+s*.3),h*.4,w*(.5+s*.21),h*.34);c.closePath();c.fill();c.stroke()}
 c.fillStyle='#e8402a';c.beginPath();c.moveTo(w*.5,h*.08);c.lineTo(w*.38,h*.03);c.lineTo(w*.38,h*.12);c.closePath();c.moveTo(w*.5,h*.08);c.lineTo(w*.62,h*.03);c.lineTo(w*.62,h*.12);c.closePath();c.fill();c.stroke();
 eyes(c,w,h,.31,.1,.055,mood);c.fillStyle='#f0a0a0';for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.16),h*.37,w*.035,0,7);c.fill()}mouth(c,w,h,.4,mood==='spoon'?'happy':mood)};
// медведи: kind papa | mama | kid; mood calm | angry | sad
const bear=(kind,mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;
 const fur={papa:'#7a4422',mama:'#a8683a',kid:'#c08a52'}[kind],muz='#e2b888';
 c.fillStyle=fur;c.beginPath();c.roundRect(w*.17,h*.46,w*.66,h*.5,w*.2);c.fill();c.stroke();
 if(kind==='mama'){c.fillStyle='#fbf6ea';c.beginPath();c.roundRect(w*.3,h*.56,w*.4,h*.34,w*.06);c.fill();c.stroke()}
 else if(kind==='kid'){c.fillStyle='#d8382e';c.beginPath();c.roundRect(w*.2,h*.5,w*.6,h*.28,w*.1);c.fill();c.stroke()}
 else{c.fillStyle=muz;c.beginPath();c.ellipse(w*.5,h*.72,w*.18,h*.15,0,0,7);c.fill();c.stroke()}
 c.fillStyle=fur;for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.2),h*.1,w*.085,0,7);c.fill();c.stroke()}
 c.beginPath();c.arc(w*.5,h*.27,w*.26,0,7);c.fill();c.stroke();
 if(kind==='mama'){c.fillStyle='#e8402a';c.beginPath();c.moveTo(w*.22,h*.22);c.quadraticCurveTo(w*.5,h*.0,w*.78,h*.22);c.lineTo(w*.7,h*.15);c.quadraticCurveTo(w*.5,h*.07,w*.3,h*.15);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.arc(w*(.36+i*.09),h*(.13-Math.sin(i*1.1)*.01),w*.015,0,7);c.fill()}}
 c.fillStyle=muz;c.beginPath();c.ellipse(w*.5,h*.34,w*.12,h*.065,0,0,7);c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.31,w*.045,h*.022,0,0,7);c.fill();
 eyes(c,w,h,.235,.1,.05,mood);mouth(c,w,h,.37,mood);
 if(mood==='sad'&&kind==='kid'){c.fillStyle='#6ac0f0';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.14),h*.29,w*.025,h*.02,0,0,7);c.fill()}}};
const GR={};for(const md of['happy','shock','spoon'])GR[md]=drawn(1.0,1.5,girl(md));
const BR={};for(const k of['papa','mama','kid'])for(const md of['calm','angry','sad']){const s={papa:[1.6,2.4],mama:[1.4,2.15],kid:[1.0,1.45]}[k];BR[k+md]=drawn(s[0],s[1],bear(k,md))}
const BB=[...Object.values(GR),...Object.values(BR)];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. дом медведей (комната) со столом и тремя чашками
const rH=K.room('rH100','#c89a5a');
const tbl=new THREE.Group();tbl.position.set(0,0,-1.2);rH.g.add(tbl);
tbl.add(box(2.6,.08,1.2,'#8a5a2a',0,.86,0));[[-1.2,-.5],[1.2,-.5],[-1.2,.5],[1.2,.5]].forEach(([x,z])=>tbl.add(box(.09,.86,.09,'#5a3a1a',x,.43,z)));
const clothT=canvasTex(512,256,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);c.fillStyle='#e8402a';for(let x=0;x<w;x+=64)for(let y=0;y<h;y+=64)if(((x+y)/64)%2==0)c.fillRect(x,y,64,64)});
tbl.add(plane(2.2,.9,lam('#fff',{map:clothT}),0,.905,0,-PI/2));
const soupT=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#e89a3a';c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill();const R=rng(3);for(let i=0;i<40;i++){c.fillStyle=R()>.5?'#f6c86a':'#c86a2a';c.beginPath();c.arc(R()*w,R()*h,6+R()*8,0,7);c.fill()}});
const cups=[];[[-.75,.25,'#4a6ad0'],[0,.2,'#2a9a6a'],[.72,.15,'#d83a5a']].forEach(([x,r,col],i)=>{const g=new THREE.Group();g.position.set(x,.91,0);const bowl=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.7,r*.8,28,1,true),lam(col,{side:THREE.DoubleSide}));bowl.position.y=r*.4;bowl.castShadow=true;g.add(bowl);g.add(cyl(r*.7,.02,col,0,.01,0));const s=new THREE.Mesh(new THREE.CircleGeometry(r*.97,28),lam('#fff',{map:soupT}));s.rotation.x=-PI/2;s.position.y=r*.72;g.add(s);const sp=box(.04,.02,r*1.6,'#c0c4c8',r*1.2,.02,r*.2);g.add(sp);tbl.add(g);cups.push({g,s,r})});
const lab=K.stand(1.0,.36,'#fff',[{t:'МИШУТКА',s:62,y:.56,c:INK}],.72,.93,-.42);lab.rotation.x=-PI/2;tbl.add(lab);
const signH=K.stand(2.6,.7,'#ffd23f',[{t:'ДОМ ТРЁХ МЕДВЕДЕЙ',s:74,y:.55,c:INK}],-1.7,3.55,-3.92);rH.g.add(signH);
const emptyS=K.stand(1.6,1.0,'#ff5a4a',[{t:'ПУСТО',s:120,y:.56,c:'#fff'}],1.6,3.3,-3.9);rH.g.add(emptyS);
const home=(t,u,to,col='#c89a5a',soup=1)=>{resetRoom(rH);rH.base.set(col);rH.col(u,to||col);emptyS.visible=false;cups.forEach((c,i)=>{c.s.position.y=c.r*.72;c.s.scale.setScalar(1);c.s.visible=true});const k=cups[2];k.s.visible=soup>.02;k.s.position.y=lerp(.05,k.r*.72,soup);k.s.scale.setScalar(lerp(.72,1,soup))};
// ---------- 2. лес и избушка (дрон)
const gF=new THREE.Group();const gr=plane(400,400,lam('#7fbf5a'),0,0,0,-PI/2);gr.receiveShadow=true;gF.add(gr);
const path=plane(2.2,40,lam('#d8c08a'),0,.02,10,-PI/2);path.receiveShadow=true;gF.add(path);
for(let i=0;i<70;i++){const R=rng(400+i);const a=R()*PI*2,r=7+R()*40;const x=Math.cos(a)*r,z=Math.sin(a)*r-4;if(Math.abs(x)<3&&z>-2)continue;const h=3+R()*4;const tr=new THREE.Group();tr.position.set(x,0,z);const cone=new THREE.Mesh(new THREE.ConeGeometry(1.2+R()*.8,h,7),lam(['#2a7a3a','#3a8a4a','#1e6a36'][i%3],{flatShading:true}));cone.position.y=h/2+.8;cone.castShadow=true;tr.add(cone);tr.add(cyl(.2,.9,'#6a4a2a',0,.45,0));gF.add(tr)}
const hut=new THREE.Group();hut.position.set(0,0,-6);gF.add(hut);
const hw=box(5,3,4,'#a8703a',0,1.5,0);hw.castShadow=true;hw.receiveShadow=true;hut.add(hw);
for(let i=0;i<6;i++)hut.add(box(5.05,.06,4.05,'#6a4222',0,.4+i*.5,0));
const roof=new THREE.Mesh(new THREE.ConeGeometry(3.9,2.2,4),lam('#c8402a',{flatShading:true}));roof.rotation.y=PI/4;roof.position.y=4.1;roof.castShadow=true;hut.add(roof);
hut.add(box(1.1,1.9,.1,'#5a3218',0,.95,2.02));const win=box(.9,.8,.1,'#ffe08a',1.6,1.9,2.02);hut.add(win);hut.add(box(.9,.8,.1,'#ffe08a',-1.6,1.9,2.02));
const hs=K.stand(3.2,.8,'#ffd23f',[{t:'ТРИ МЕДВЕДЯ',s:96,y:.56,c:INK}],0,3.3,2.08);hut.add(hs);
gF.add(new THREE.HemisphereLight('#f0f8ff','#8ab070',3.0));sunRig(gF,[-14,26,16],[0,0,-4],'#fff0d0',2.5,30);addSet('forest100',gF);
const forest=(t)=>{gF.visible=true;scene.background=new THREE.Color('#9ad4f4')};
// ---------- 3. выписка на столе (вид сверху): пять «ложечек»
const subs=['КИНО','МУЗЫКА','ОБЛАКО','ИГРА','ДОСТАВКА'];
const gS=new THREE.Group();
const wood=canvasTex(1024,1024,(c,w,h)=>{const R=rng(12);for(let i=0;i<8;i++){const x=i*w/8,v=R()*26;c.fillStyle=`rgb(${150+v},${100+v*.7},${60+v*.4})`;c.fillRect(x,0,w/8,h);c.strokeStyle='rgba(50,25,10,.75)';c.lineWidth=4;c.strokeRect(x,-5,w/8,h+10)}},{wrap:true});wood.repeat.set(6,6);
const top=plane(40,40,lam('#fff',{map:wood}),0,0,0,-PI/2);top.receiveShadow=true;gS.add(top);
const stT=canvasTex(920,1200,(c,w,h)=>{c.fillStyle='#f6f2e6';c.fillRect(0,0,w,h);c.fillStyle=INK;c.font='800 84px Pop';c.textAlign='center';c.textBaseline='middle';c.fillText('ВЫПИСКА',w/2,110);c.fillStyle='#c9c3b2';for(let i=0;i<2;i++)c.fillRect(80,190+i*40,w-160-i*200,14);
 subs.forEach((s,i)=>{const y=330+i*150;c.strokeStyle=INK;c.lineWidth=5;c.strokeRect(50,y-60,w-100,120);c.fillStyle=INK;c.font='800 64px Pop';c.textAlign='left';c.fillText(s,90,y+4);c.textAlign='right';c.fillStyle='#c8302a';c.fillText('−5',w-90,y+4);c.textAlign='center'})});
const paper=plane(4.6,6,lam('#fff',{map:stT}),0,.03,0,-PI/2);paper.receiveShadow=true;gS.add(paper);
const hlS=subs.map((_,i)=>{const m=plane(4.1,.58,new THREE.MeshBasicMaterial({color:'#ff8a7a',transparent:true,opacity:0,depthWrite:false}),0,.045,(330+i*150-600)/200,-PI/2);gS.add(m);return m});
const spoons=subs.map((_,i)=>{const g=new THREE.Group();g.add(box(.12,.05,1.3,'#c0c4c8',0,.05,0));const b=new THREE.Mesh(new THREE.SphereGeometry(.28,16,8,0,PI*2,0,PI/2),lam('#d0d4d8'));b.scale.set(1,.3,1.4);b.position.set(0,.05,-.8);b.castShadow=true;g.add(b);g.position.set(-3.4,0,(330+i*150-600)/200);g.rotation.y=-.5;gS.add(g);return g});
const totS=K.stand(3.6,1.0,'#ff5a4a',[{t:'= 25 В МЕСЯЦ',s:104,y:.56,c:'#fff'}],0,.08,-4.1);totS.rotation.x=-PI/2;gS.add(totS);
gS.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gS,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('stmt100',gS);
const stmt=(t,on,tot)=>{gS.visible=true;scene.background=new THREE.Color('#f0e0c8');hlS.forEach((m,i)=>{m.material.opacity=on[i]?.55:0});spoons.forEach((s,i)=>{s.visible=on[i]>0;s.position.y=on[i]?lerp(.8,0,clamp(on[i])):0});totS.visible=tot};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 4. площадь: 25 → 300
const gT=new THREE.Group();gT.add(Object.assign(plane(200,200,lam('#e8d8c0'),0,0,0,-PI/2),{receiveShadow:true}));
const twA=K.tower('#ff8a3a',-3,-2);twA.g.scale.setScalar(1.4);gT.add(twA.g);const twB=K.tower(RED,2.2,-2);gT.add(twB.g);
const sA=K.stand(2.8,1.0,'#ffffff',[{t:'25 / МЕС',s:150,y:.55,c:'#e86a1a'}],-3,3.2,-2);gT.add(sA);
const sB=K.stand(3.6,1.4,'#ffffff',[{t:'300 / ГОД',s:150,y:.55,c:RED}],2.2,1,-1.2);gT.add(sB);
for(let i=0;i<12;i++){const R=rng(60+i);const h=6+R()*9;const b=box(4,h,4,['#d8c0a0','#a8c0d0','#c8b8d8'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gT.add(b)}
const deb=[];{const geo=new THREE.BoxGeometry(.5,.2,.32);for(let i=0;i<30;i++){const R=rng(700+i);const m=new THREE.Mesh(geo,lam(i%3?RED:'#ffb0a0'));m.castShadow=true;m.userData={v:[(R()-.5)*9,2+R()*5,(R()-.5)*5+1.5],r:R()*12};m.visible=false;gT.add(m);deb.push(m)}}
gT.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gT,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('tower100',gT);
const towers=(t,{a=0,b=0,drop=1,boom=-1,bg='#a8d8f0'}={})=>{gT.visible=true;scene.background=new THREE.Color(bg);twA.set(a);sA.visible=a>=5;twB.set(b);twB.g.scale.set(1.6,1.6*4.4,1.6);twB.g.position.y=lerp(0,22,1-drop);sB.visible=boom>0&&t>boom+.15;sB.position.y=13.6;
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(2.2+v[0]*k*.5,Math.max(.1,1+v[1]*k-4.9*k*k),-2+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 5. правило
const tR=K.makeTable('tR100','ПРАВИЛО',[['РАЗ В МЕСЯЦ','открой выписку'],['30 ДНЕЙ НЕ НУЖНО?','отмени подписку'],['ОСТАЛОСЬ НУЖНОЕ','остальное — в копилку']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ЗАКРОЙ ДЫРУ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ДРУГ НА ДЕРЕВЕ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const ks=T('Как суп'),otx=T('и отхлебнула'),vd=T('выхлебала до дна.'),mv=T('Медведи вернулись —'),pu=T('пусто.'),
 c1=T('Кино — 5,'),c2=T('музыка — 5,'),c3=T('облако — 5,'),c4=T('игра — 5,'),c5=T('доставка — 5.'),
 vl=T('Вроде по ложечке,'),m25=T('25 в месяц.'),y300=T('За год — 300.'),
 rm=T('раз в месяц'),ov=T('открой выписку'),ot=T('и отмени всё,'),d30=T('30 дней.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const drain=(t)=>1-ss(vd-.6,vd+.5,t);
const shots=[
{id:'hook',t0:0,t1:ks,out:'whipR',f(t,u){home(t,0);show(GR.spoon,-.75,0,.35);camPath(u,[.5,1.25,3.6],[.35,1.15,2.8],[-.2,1.0,-.6],[-.15,1.0,-.7],[62,56],.02);fx.draw=K.hook(['ДЕНЬГИ УТЕКАЮТ','КАЖДЫЙ МЕСЯЦ?'],-1,ks-.05,['#ffffff','#ffd23f'])}},
{id:'cup',t0:ks,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){home(t,0,null,'#c89a5a',lerp(1,.35,u));topv(u,-.5,.4,2.4,1.8,.72,.9,-1.2,64);fx.tags=[{txt:'ЧАШКА МИШУТКИ',t:ks+.1,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:otx,in:'whipL',out:'zoom',f(t,u){forest(t);show(GR.happy,lerp(.3,0,u),0,lerp(4,-2.6,u),1.3);linPath(u,[-14,13,22],[-3,4.5,6.5],[0,1,-3],[0,1.6,-4],[58,56],.03);fx.tags=[{txt:'Л. Н. ТОЛСТОЙ',t:S('s03')+.2,xy:[.5,.12]}]}},
{id:'sip',t0:otx,t1:S('s04'),in:'zoom',out:'whipL',f(t,u){home(t,0);show(GR.spoon,-.6,0,-.2);const a=lerp(.5,-.2,u);cam.position.set(-.3+Math.sin(a)*3.2,lerp(1.6,1.4,u),-.8+Math.cos(a)*3.2);look(-.3,1.05,-.8,58);fx.tags=[{txt:'ЛОЖЕЧКУ',t:otx+.15,xy:[.28,.14]},{txt:'ЕЩЁ ЛОЖЕЧКУ',t:otx+.7,xy:[.7,.17]}]}},
{id:'empty',t0:S('s04'),t1:mv,in:'whipL',out:'whipUp',f(t,u){home(t,0,null,'#c89a5a',drain(t));topv(u,-.3,.5,2.2,1.7,.72,.9,-1.2,66);fx.draw=K.big('ДО ДНА',vd,mv-.05,'#ffffff',200,.14)}},
{id:'bears',t0:mv,t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){const hit=t>pu;home(t,ss(pu-.1,pu+.3,t),'#6a7aa0','#c89a5a',0);emptyS.visible=hit;show(BR[hit?'papaangry':'papacalm'],-.75,0,-.4);show(BR[hit?'mamaangry':'mamacalm'],.3,0,-.2);show(BR[hit?'kidsad':'kidcalm'],.55,0,1.0);camPath(u,[-.1,1.45,3.8],[.0,1.4,3.5],[0,1.25,0],[0,1.3,0],[74,70],.0);shake(t,pu,.1,.5);if(hit)fx.flash=Math.max(0,.6-(t-pu)*2.5)}},
{id:'subs',t0:S('s05'),t1:vl,in:'zoom',out:'whipR',f(t,u){const on=[c1,c2,c3,c4,c5].map(x=>ss(x-.1,x+.25,t));stmt(t,on,false);topv(u,-.25,.2,11.2,9.8,-.4,0,1.3,60)}},
{id:'sum',t0:vl,t1:y300,in:'whipR',out:'whipUp',f(t,u){towers(t,{a:Math.round(ss(vl,m25+.2,t)*5)});camPath(u,[-8,2.2,9],[-5.5,2.6,7.5],[-3,1.4,-2],[-3,1.6,-2],[56,52],.02);fx.draw=K.big('25',m25,y300-.05,'#ff8a3a',300,.14)}},
{id:'boom',t0:y300,t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){const b=y300+.35;const dr=ss(y300,b,t);towers(t,{a:5,b:10,drop:dr,boom:b,bg:t>b?'#f4c0b8':'#a8d8f0'});const a=lerp(.35,-.05,u);cam.position.set(Math.sin(a)*24,lerp(4,7,ease(u)),-2+Math.cos(a)*24);look(0,8,-2,60);shake(t,b,.35,.8);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[2.2,.02,-.6],a:clamp(h*3),seed:100}}fx.draw=K.big('300',b,S('s07')-.05,'#ff3a2a',300,.13)}},
{id:'rule',t0:S('s07'),t1:ot,in:'whipL',out:'whipR',f(t,u){table(tR,[t>rm-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60)}},
{id:'cancel',t0:ot,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){table(tR,[1,1,t>d30-.1?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56);fx.draw=K.big('ОТМЕНИ',ot+.05,S('s08')-.05,'#ffffff',170,.1)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){home(t,0,null,'#a8d890',1);show(GR.happy,-.65,0,-.2);show(BR.kidcalm,.4,0,.1);camPath(u,[.2,1.3,3.2],[.0,1.25,2.5],[-.2,1.05,-.2],[-.2,1.05,-.3],[60,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
