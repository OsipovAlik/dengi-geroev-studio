import {kit} from '/lib_ru.js';
// 112 «Мешок» (И. А. Крылов): пустой мешок валялся в прихожей, об него вытирали ноги; набили червонцами — все стали хвалить;
// золото вынули — мешок выбросили. Деньги: 20% зарплаты на вещи напоказ × 12 месяцев = 240% = 2,4 зарплаты в год.
// Правило: перед покупкой спроси — купил бы, если бы никто не увидел? Если нет — отложи эти деньги на своё.
// Цветовая идея: серая прихожая → золото (почёт) → красный (выбросили) → зелёный план.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',SACK='#c8a878';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- рисунки мешка: пустой (грустный, со следом ботинка), полный (гордый, с золотом)
const eyes=(c,w,h,ey,mood)=>{c.fillStyle='#fff';c.lineWidth=8;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey,w*.055,0,7);c.fill();c.stroke()});c.fillStyle=INK;
 if(mood==='proud'){c.lineWidth=9;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey,w*.05,PI*1.1,PI*1.9);c.stroke()})}else[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey+5,w*.024,0,7);c.fill()})};
const sackD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;
 if(mood==='empty'||mood==='sad'){c.fillStyle='#a89878';c.beginPath();c.moveTo(w*.08,h*.95);c.quadraticCurveTo(w*.05,h*.62,w*.24,h*.56);c.lineTo(w*.42,h*.5);c.lineTo(w*.5,h*.42);c.lineTo(w*.6,h*.52);c.quadraticCurveTo(w*.95,h*.6,w*.92,h*.95);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(40,30,20,.5)';c.lineWidth=5;for(let i=0;i<4;i++){c.beginPath();c.moveTo(w*(.2+i*.17),h*.66);c.lineTo(w*(.25+i*.15),h*.9);c.stroke()}
  if(mood==='empty'){c.fillStyle='rgba(60,45,35,.75)';c.beginPath();c.ellipse(w*.66,h*.8,w*.1,h*.05,-.3,0,7);c.fill();c.beginPath();c.ellipse(w*.78,h*.74,w*.05,h*.035,-.3,0,7);c.fill()}
  c.strokeStyle=INK;eyes(c,w,h,h*.7,'sad');c.lineWidth=9;c.beginPath();c.arc(w*.5,h*.86,w*.06,PI*1.15,PI*1.85);c.stroke();return}
 // полный
 c.fillStyle=SACK;c.beginPath();c.moveTo(w*.38,h*.2);c.quadraticCurveTo(w*.02,h*.35,w*.1,h*.75);c.quadraticCurveTo(w*.2,h*.99,w*.5,h*.98);c.quadraticCurveTo(w*.8,h*.99,w*.9,h*.75);c.quadraticCurveTo(w*.98,h*.35,w*.62,h*.2);c.closePath();c.fill();c.stroke();
 c.fillStyle=GOLD;[[.4,.14],[.5,.1],[.6,.14],[.46,.06],[.56,.05]].forEach(([x,y])=>{c.beginPath();c.ellipse(w*x,h*y,w*.07,h*.035,0,0,7);c.fill();c.stroke()});
 c.fillStyle='#8a5a2a';c.beginPath();c.roundRect(w*.34,h*.18,w*.32,h*.06,8);c.fill();c.stroke();
 c.fillStyle=GOLD;c.beginPath();c.arc(w*.5,h*.8,w*.11,0,7);c.fill();c.stroke();c.fillStyle=INK;c.font=`800 ${Math.round(w*.13)}px Pop`;c.textAlign='center';c.textBaseline='middle';c.fillText('$',w*.5,h*.805);
 c.strokeStyle=INK;eyes(c,w,h,h*.46,mood);c.lineWidth=10;c.beginPath();c.arc(w*.5,h*.56,w*.09,PI*.15,PI*.85);c.stroke();
 c.fillStyle='#f0a090';[-1,1].forEach(s=>{c.beginPath();c.ellipse(w*(.5+s*.2),h*.55,w*.04,h*.02,0,0,7);c.fill()})};
const SK={empty:drawn(1.3,1.0,sackD('empty')),sad:drawn(1.3,1.0,sackD('sad')),proud:drawn(1.2,1.5,sackD('proud')),full:drawn(1.2,1.5,sackD('full'))};
const ALL=Object.values(SK);ALL.forEach(m=>{scene.add(m);m.visible=false});
const sack=(mood,x,y,z,t,bob=0,sc=1)=>{Object.entries(SK).forEach(([k,m])=>{m.visible=k===mood;if(k===mood){m.position.set(x,y+Math.abs(Math.sin(t*5))*bob,z);m.scale.setScalar(sc);face(m)}})};
// ---------- люди
const man=new Puppet('man',1.75),wom=new Puppet('woman',1.65);const PP=[man,wom];PP.forEach(p=>{scene.add(p.m);p.hide()});
const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const manM=(t,x,z,o={})=>man.pose(x,z,{expr:'neutral',col:'#3f6fb5',hair:'#3a2a1a',blink:bl(t),...o});
const womM=(t,x,z,o={})=>wom.pose(x,z,{expr:'smile',col:'#d9506a',hair:'#8a4a22',blink:bl(t,.7),...o});
// ---------- 1. прихожая: комната + дверь, коврик, вешалка, окованный сундук
const rH=K.room('hall112','#8a96a4');const hg=new THREE.Group();rH.g.add(hg);
const door=box(1.3,2.5,.08,'#6a4028',2.95,1.25,-1.6);door.rotation.y=-PI/2;hg.add(door);const knob=cyl(.06,.1,GOLD,2.88,1.2,-1.2);knob.rotation.z=PI/2;hg.add(knob);
hg.add(box(1.8,.03,1.0,'#7a3a3a',1.6,.015,-1.6));hg.add(box(.08,2.2,.08,'#4a3020',-2.6,1.1,-3.4));[-.3,0,.3].forEach(a=>{const h=box(.4,.05,.05,'#4a3020',-2.6+Math.sin(a)*.2,2.1,-3.4+Math.cos(a)*.2);h.rotation.y=a;hg.add(h)});
const chest=new THREE.Group();chest.position.set(-.9,0,-2.6);chest.add(box(1.6,.8,.9,'#7a4a2a',0,.4,0));[-.6,0,.6].forEach(x=>chest.add(box(.08,.82,.92,'#3a3a44',x,.41,0)));chest.add(box(1.62,.1,.92,'#3a3a44',0,.82,0));chest.add(box(.2,.24,.04,GOLD,0,.6,.47));hg.add(chest);
const hall=(u,to)=>{resetRoom(rH);rH.col(u,to);chest.visible=true};
// ---------- 2. сундук сверху: мешок, монеты
const gC=new THREE.Group();const wtex=canvasTex(512,512,(c,w,h)=>{const R=rng(12);for(let i=0;i<6;i++){const v=R()*24;c.fillStyle=`rgb(${120+v},${78+v*.6},${48+v*.4})`;c.fillRect(i*w/6,0,w/6,h);c.strokeStyle='rgba(30,15,5,.7)';c.lineWidth=4;c.strokeRect(i*w/6,-4,w/6,h+8)}},{wrap:true});wtex.repeat.set(6,6);
const cfl=plane(30,30,lam('#fff',{map:wtex}),0,0,0,-PI/2);cfl.receiveShadow=true;gC.add(cfl);
gC.add(box(3.0,.5,2.2,'#7a4a2a',0,.25,0));gC.add(plane(2.7,1.9,lam('#3a2414'),0,.51,0,-PI/2));[-1.1,0,1.1].forEach(x=>gC.add(box(.1,.52,2.22,'#3a3a44',x,.26,0)));
const bag=new THREE.Mesh(new THREE.SphereGeometry(.7,24,14),lam(SACK));bag.scale.set(1,.5,.8);bag.position.set(0,.55,0);bag.castShadow=true;gC.add(bag);
const coins=[];{const R=rng(112);for(let i=0;i<36;i++){const m=cyl(.14,.04,GOLD,0,0,0);const a=R()*PI*2,r=R()*.55;m.userData={x:Math.cos(a)*r,z:Math.sin(a)*r*.75,y:.9+R()*.12,d:R()};m.rotation.x=(R()-.5)*.6;gC.add(m);coins.push(m)}}
gC.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gC,[-5,20,6],[0,0,0],'#fff1d9',2.4,8);addSet('chest112',gC);
const chestTop=(bg,fill,t)=>{gC.visible=true;scene.background=new THREE.Color(bg);bag.scale.set(lerp(1,1.15,fill),lerp(.15,.6,fill),lerp(1,.85,fill));coins.forEach((m,i)=>{const k=clamp(fill*1.15-m.userData.d*.15);m.visible=k>.02&&m.userData.d<fill+.05;m.position.set(m.userData.x,lerp(m.userData.y+2.5,m.userData.y*lerp(.6,1,fill),ease(k)),m.userData.z)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 3. круг зарплаты сверху: 20% напоказ
const gZ=new THREE.Group();const zfl=plane(40,40,lam('#d8d0c4'),0,0,0,-PI/2);zfl.receiveShadow=true;gZ.add(zfl);
const pieTex=(k)=>canvasTex(1024,1024,(c,w,h)=>{c.clearRect(0,0,w,h);c.lineWidth=14;c.strokeStyle=INK;c.fillStyle='#7ab8e8';c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.fill();c.stroke();
 c.fillStyle=GOLD;c.beginPath();c.moveTo(w/2,h/2);c.arc(w/2,h/2,w*.46,-PI/2,-PI/2+PI*2*.2*k);c.closePath();c.fill();c.stroke();
 c.textAlign='center';c.textBaseline='middle';c.font='800 96px Pop';c.fillStyle=INK;c.fillText('ЗАРПЛАТА',w*.42,h*.62);if(k>.9){c.font='800 110px Pop';c.fillText('20%',w*.66,h*.26)}});
const pies=[0,.5,1].map(k=>{const m=plane(4,4,new THREE.MeshLambertMaterial({map:pieTex(k),transparent:true,alphaTest:.1}),0,.05,0,-PI/2);m.castShadow=true;gZ.add(m);return m});
gZ.add(cyl(2.05,.08,'#ffffff',0,.0,0));gZ.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gZ,[-6,22,5],[0,0,0],'#fff1d9',2.6,8);addSet('pie112',gZ);
const pieSet=(bg,k)=>{gZ.visible=true;scene.background=new THREE.Color(bg);pies.forEach((m,i)=>m.visible=i===k)};
// ---------- 4. комната с башнями: 1 зарплата, 1 зарплата, 0,4
const rM=K.room('rM112','#a8a0b0');const tws=[K.tower('#ffd23f',-1.3,-1.9),K.tower('#ffd23f',0,-1.9),K.tower('#ffb03f',1.3,-1.9)];tws.forEach(w=>rM.g.add(w.g));
const tl=['1 ЗАРПЛАТА','2 ЗАРПЛАТЫ','+0,4'].map((s,i)=>{const m=K.stand(1.25,.5,'#fff',[{t:s,s:i==2?80:50,y:.55,c:INK}],-1.3+i*1.3,0,-1.45);rM.g.add(m);return m});
const roomM=(u,to,t,t0,t1)=>{resetRoom(rM);rM.col(u,to);const k=ss(t0,t1,t)*24;tws.forEach((w,i)=>{const n=Math.round(clamp(k-i*10,0,i==2?4:10));w.set(n);tl[i].position.y=Math.max(n,1)*.3+.45;tl[i].visible=n>0})};
// ---------- 5. правило
const tR=K.makeTable('tR112','ПЕРЕД ПОКУПКОЙ',[['КУПИЛ БЫ ТАЙНО?','если никто не увидит'],['НЕТ — НЕ ПОКУПАЙ','это трата напоказ'],['ДЕНЬГИ — НА СВОЁ','в запас или на цель']],'#c58a4e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','КАК НЕ ПОПАСТЬ В ЛОВУШКУ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','ПЕТУШОК И ЗЁРНЫШКО',0,9,24,16,9,'#ffb07a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const eu=T('Это уважение'),ud=T('уйдёт'),vd=T('вместе с деньгами.'),sm=T('Смотри на мешок'),kr=T('из басни Крылова.'),vp=T('в прихожей.'),ob=T('Об него'),vn=T('вытирали ноги.'),
 nz=T('Набили золотом —'),vs=T('и все стали'),eh=T('его хвалить.'),zv=T('Золото вынули —'),mv=T('мешок выбросили.'),np=T('напоказ.'),z20=T('20% зарплаты'),chg=T('для чужих глаз —'),
 zg=T('это за год'),p25=T('почти 2,5'),pr=T('Правило:'),sp=T('спроси себя —'),kb=T('купил бы,'),nu=T('не увидел?'),en=T('Если нет —'),ot=T('отложи эти деньги'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:eu,out:'whipR',f(t,u){camPath(u,[.3,1.0,3.6],[.1,1.1,2.4],[-.6,1.2,-2.4],[-.7,1.3,-2.4],[60,54],.02);hall(.8,'#e8c060');chest.visible=true;sack('proud',-.9,.82,-2.4,t,.03);
 womM(t,-2.2,-1.6,{expr:'smile',aR:[2.2,.6],aL:[1.0,.4]});manM(t,.7,-1.5,{expr:'smile',aL:[2.0,.5],lean:-.1});
 fx.draw=K.hook(['ПОКУПАЕШЬ','РАДИ УВАЖЕНИЯ?'],-1,eu-.05,['#ffffff',GOLD])}},
{id:'gone',t0:eu,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){topv(u,-.3,.3,5.2,4.4,0,0,0,56);chestTop('#b8b0a4',1-ss(ud,vd+.4,t),t);
 fx.draw=t<vd?K.big('УЙДЁТ',ud,vd,RED,220,.12):K.big('С ДЕНЬГАМИ',vd,S('s02')-.05,RED,170,.12)}},
{id:'promise',t0:S('s02'),t1:sm,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'krylov',t0:sm,t1:S('s03'),in:'whipL',out:'whipR',f(t,u){const a=lerp(.8,-.2,u);cam.position.set(1.2+Math.sin(a)*3.2,lerp(1.2,1.6,u),-1.6+Math.cos(a)*3.2);look(1.4,.4,-1.6,56);hall(0,'#8a96a4');chest.visible=false;sack('empty',1.4,0,-1.6,t);
 fx.tags=[{txt:'И. А. КРЫЛОВ',t:kr,xy:[.5,.1]}];fx.draw=K.big('МЕШОК',sm,S('s03')-.05,GOLD,200,.2)}},
{id:'empty',t0:S('s03'),t1:ob,in:'whipR',out:'whipL',f(t,u){camPath(u,[1.6,3.8,1.6],[1.5,2.2,.6],[1.4,.2,-1.6],[1.4,.4,-1.6],[58,54],-.03);hall(0,'#8a96a4');chest.visible=false;sack('sad',1.4,0,-1.6,t);fx.draw=K.big('ПУСТОЙ',S('s03')+.1,ob-.05,'#ffffff',190,.16)}},
{id:'feet',t0:ob,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){linPath(u,[-1.4,.9,2.6],[-.4,.9,2.2],[1.2,.8,-1.6],[1.4,.8,-1.6],[60,56],.02);hall(.1,'#7a8090');chest.visible=false;sack('empty',1.4,0,-1.6,t);
 const x=lerp(2.6,.4,ss(ob,S('s04'),t));manM(t,x,-1.75,{expr:'neutral',walk:t*3,aR:[.3,.2],aL:[.3,.2]});shake(t,vn,.06,.3);fx.draw=K.big('ВЫТИРАЛИ НОГИ',vn,S('s04')-.05,'#ffffff',140,.14)}},
{id:'fill',t0:S('s04'),t1:vs,in:'zoom',out:'whipR',f(t,u){topv(u,.4,-.2,4.6,3.6,0,0,0,56);chestTop(new THREE.Color('#b8b0a4').lerp(new THREE.Color('#f0d080'),u).getStyle(),ss(S('s04'),vs-.2,t),t);
 fx.draw=K.big('ЗОЛОТО',nz,vs-.05,GOLD,240,.12)}},
{id:'praise',t0:vs,t1:zv,in:'whipR',out:'whipL',f(t,u){const a=lerp(-.5,.4,u);cam.position.set(-.9+Math.sin(a)*4.2,lerp(1.1,1.5,u),-2.4+Math.cos(a)*4.2);look(-.9,1.2,-2.4,58);hall(1,'#f0c050');sack('proud',-.9,.82,-2.4,t,.04,1.1);
 womM(t,-2.3,-1.7,{expr:'smile',aR:[2.3,.5],aL:[2.0,.5],talk:1});manM(t,.5,-1.7,{expr:'smile',aL:[2.3,.6],aR:[1.6,.3],talk:1});
 fx.tags=[{txt:'КАКОЙ МЕШОК!',t:vs+.2,xy:[.3,.12]},{txt:'УМНИЦА!',t:eh,xy:[.7,.18]}];fx.draw=K.big('ХВАЛЯТ',eh,zv-.05,GOLD,220,.3)}},
{id:'out',t0:zv,t1:S('s05'),in:'whipL',out:'zoom',f(t,u){camPath(u,[0,1.4,3.6],[.6,1.3,2.6],[.6,1.0,-2.0],[1.6,1.1,-1.8],[60,56],0);hall(1-ss(zv,mv,t)*.7,'#f0c050');
 const k=ss(mv,mv+.5,t);if(t<mv)sack('full',-.9,.82,-2.4,t);else sack('sad',lerp(-.9,2.6,k),.82*(1-k)+Math.sin(k*PI)*.8,lerp(-2.4,-1.6,k),t);
 manM(t,.5,-1.7,{expr:t>mv?'sly':'neutral',aR:t>mv&&t<mv+.6?[2.0,.2]:[.4,.3]});shake(t,mv+.4,.12,.4);fx.draw=t<mv?K.big('ЗОЛОТО ВЫНУЛИ',zv,mv,'#ffffff',140,.14):K.big('ВЫБРОСИЛИ',mv,S('s05')-.05,RED,180,.14)}},
{id:'show',t0:S('s05'),t1:z20,in:'zoom',out:'whipUp',f(t,u){const a=lerp(.4,-.3,u);cam.position.set(Math.sin(a)*3.4,lerp(1.2,1.4,u),-1.6+Math.cos(a)*3.4);look(0,1.0,-1.6,56);hall(.6,'#e870a0');chest.visible=false;
 manM(t,-.2,-1.6,{expr:'sly',aR:[1.9,.6],propR:'phone',aL:[1.0,.5],propL:'bag'});fx.draw=K.big('НАПОКАЗ',np,z20-.05,'#ff8ac0',200,.16)}},
{id:'pie',t0:z20,t1:zg,in:'whipUp',out:'whipL',f(t,u){topv(u,-.4,.4,6.2,5.0,0,0,0,58);const k=t<z20+.3?0:t<z20+.6?1:2;pieSet('#e8e0d4',k);
 fx.draw=t<chg?K.big('20%',z20,chg,GOLD,260,.1):K.big('ДЛЯ ЧУЖИХ ГЛАЗ',chg,zg-.05,'#ffffff',130,.1)}},
{id:'towers',t0:zg,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){camPath(u,[-.6,1.6,3.5],[0,2.0,3.2],[0,1.9,-1.9],[0,2.1,-1.9],[74,70],-.02);roomM(ss(zg,S('s06'),t)*.5,'#e8c060',t,zg+.2,p25+.6);
 fx.draw=t<p25?K.big('× 12 МЕСЯЦЕВ',zg,p25,'#ffffff',150,.12):K.big('≈ 2,4 ЗАРПЛАТЫ',p25,S('s06')-.05,GOLD,150,.12)}},
{id:'impact',t0:S('s06'),t1:pr,in:'whipUp',out:'whipL',f(t,u){const hit=S('s06')+.15;const a=lerp(.5,-.1,u);cam.position.set(Math.sin(a)*4.6,lerp(1.6,1.4,u),-1.6+Math.cos(a)*4.6);look(0,1.2,-1.8,64);hall(1,'#c84a3a');chest.visible=false;rH.hemi.intensity=2.8;
 sack('sad',0,0,-2.0,t);manM(t,lerp(-1.2,-2.4,u),-1.4,{expr:'angry',walk:t*2,aR:[.3,.2]});womM(t,lerp(1.2,2.4,u),-1.4,{expr:'neutral',walk:t*2});
 shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,2.6,-3.95],a:clamp(h*3),seed:112};rH.debris.visible=true}
 fx.draw=K.big('УВАЖЕНИЯ: 0',hit,pr-.05,RED,190,.12)}},
{id:'rule',t0:pr,t1:en,in:'whipL',out:'whipR',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table([t>sp?1:0,0,0],'#9ae08a','#e8f4d8');fx.draw=t<kb?K.big('ПРАВИЛО',pr,kb,GREEN,200,.1):K.big('КУПИЛ БЫ ТАЙНО?',kb,en-.05,'#ffffff',120,.1)}},
{id:'save',t0:en,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table([1,1,t>ot?1:0],'#9ae08a','#e8f4d8');
 fx.draw=t<ot?K.big('НЕТ — НЕ БЕРИ',en,ot,RED,150,.12):K.big('НА СВОЁ',ot,S('s08')-.05,GREEN,220,.12)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[.6,1.0,3.4],[.3,1.1,2.8],[-.6,1.1,-2.2],[-.6,1.15,-2.2],[58,54],-.02);hall(1,'#a8d890');chest.visible=true;sack('full',-.9,.82,-2.4,t);
 manM(t,.7,-1.6,{expr:'smile',aR:[1.4,.4],propR:'cash'})}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){ALL.forEach(m=>m.visible=false);PP.forEach(p=>p.hide());f.call(this,t,u)}});
return shots};
