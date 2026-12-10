import {kit} from '/lib_ru.js';
// 92 Щука и Кот (Крылов): щука напросилась с котом ловить мышей, крысы отъели ей хвост. Мораль: «беда, коль пироги начнёт печи сапожник».
// Деньги: не вкладывай туда, где не понимаешь, откуда доход.
// Расчёт: вложил 100, потерял половину → 50; чтобы вернуться к 100, нужно 50×(1+100%) = 100, то есть +100%.
// Правило: не можешь за минуту объяснить, как это приносит деньги, — не вкладывай; сначала разберись, начни с малого.
// Цветовая идея: спокойный синий пруд → тревожный красный амбар и потери → зелёный честного правила.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a',BLUE='#2f7fd0';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// щука (своя рисовка): длинная зелёная, пятнистая, зубастая; хвост целый или отъеден
const pike=(mood,tail)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const by=h*.55;
 if(tail){c.fillStyle='#4f8a3a';c.beginPath();c.moveTo(w*.86,by);c.lineTo(w*.99,by-h*.3);c.lineTo(w*.95,by);c.lineTo(w*.99,by+h*.3);c.closePath();c.fill();c.stroke()}
 c.fillStyle='#6aa84a';c.beginPath();c.moveTo(w*.08,by);c.quadraticCurveTo(w*.3,by-h*.36,w*.62,by-h*.22);c.quadraticCurveTo(w*.82,by-h*.12,w*(tail?.88:.8),by);c.quadraticCurveTo(w*.82,by+h*.12,w*.62,by+h*.2);c.quadraticCurveTo(w*.3,by+h*.32,w*.08,by);c.closePath();c.fill();c.stroke();
 c.fillStyle='#e8e090';c.beginPath();c.moveTo(w*.14,by+h*.04);c.quadraticCurveTo(w*.4,by+h*.26,w*.7,by+h*.12);c.quadraticCurveTo(w*.4,by+h*.16,w*.14,by+h*.04);c.fill();
 c.fillStyle='#d8d070';const R=rng(7);for(let i=0;i<9;i++){c.beginPath();c.ellipse(w*(.3+R()*.45),by-h*(.02+R()*.14),w*.018,h*.03,0,0,7);c.fill()}
 c.fillStyle='#4f8a3a';c.beginPath();c.moveTo(w*.5,by-h*.24);c.lineTo(w*.62,by-h*.42);c.lineTo(w*.66,by-h*.2);c.closePath();c.fill();c.stroke();
 if(!tail){c.fillStyle='#c8402a';c.beginPath();for(let i=0;i<6;i++){c.lineTo(w*(.8+(i%2)*.04),by-h*.1+i*h*.04)}c.closePath();c.fill();c.lineWidth=6;c.stroke();c.lineWidth=9}
 const ex=w*.22,ey=by-h*.1;c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.045,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex-w*.01,ey+2,w*(mood==='shock'?.014:.022),0,7);c.fill();
 if(mood==='sad'){c.beginPath();c.moveTo(ex-w*.05,ey-h*.1);c.lineTo(ex+w*.04,ey-h*.06);c.stroke()}c.lineWidth=9;
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.06,by+h*.02);c.lineTo(w*.2,by+h*.05);c.lineTo(w*.06,by+h*.08);c.closePath();c.fill();c.lineWidth=5;c.stroke();for(let i=0;i<4;i++){c.beginPath();c.moveTo(w*(.08+i*.03),by+h*.03);c.lineTo(w*(.09+i*.03),by+h*.07);c.stroke()}};
// кот (своя рисовка): серый, сидит, большая голова
const cat=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const col='#8a8a96';
 c.fillStyle=col;c.beginPath();c.moveTo(w*.66,h*.92);c.quadraticCurveTo(w*.98,h*.9,w*.9,h*.6);c.lineTo(w*.84,h*.62);c.quadraticCurveTo(w*.88,h*.82,w*.64,h*.84);c.closePath();c.fill();c.stroke();
 c.beginPath();c.ellipse(w*.5,h*.76,w*.2,h*.2,0,0,7);c.fill();c.stroke();c.fillStyle='#e8e8ee';c.beginPath();c.ellipse(w*.5,h*.76,w*.09,h*.12,0,0,7);c.fill();
 c.fillStyle=col;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.08),h*.2);c.lineTo(w*(.5+s*.22),h*.06);c.lineTo(w*(.5+s*.25),h*.28);c.closePath();c.fill();c.stroke()}
 c.beginPath();c.arc(w*.5,h*.34,w*.25,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){const ex=w*(.5+s*.1),ey=h*.31;c.fillStyle='#d8e84a';c.beginPath();c.arc(ex,ey,w*.055,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(ex,ey,w*.012,w*.04,0,0,7);c.fill()}
 c.fillStyle='#e87a8a';c.beginPath();c.arc(w*.5,h*.39,w*.025,0,7);c.fill();c.stroke();c.lineWidth=4;for(const s of[-1,1])for(let i=0;i<2;i++){c.beginPath();c.moveTo(w*(.5+s*.08),h*(.4+i*.02));c.lineTo(w*(.5+s*.28),h*(.37+i*.05));c.stroke()}
 c.lineWidth=7;c.beginPath();c.moveTo(w*.43,h*.44);c.quadraticCurveTo(w*.47,h*(mood==='smile'?.48:.45),w*.5,h*.43);c.quadraticCurveTo(w*.53,h*(mood==='smile'?.48:.45),w*.57,h*.44);c.stroke()};
// крыса (своя рисовка)
const rat=(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.moveTo(w*.8,h*.7);c.quadraticCurveTo(w*.98,h*.5,w*.9,h*.3);c.stroke();
 c.fillStyle='#6a5a5a';c.beginPath();c.ellipse(w*.55,h*.7,w*.28,h*.22,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(w*.35,h*.55);c.lineTo(w*.04,h*.74);c.lineTo(w*.32,h*.86);c.closePath();c.fill();c.stroke();
 c.fillStyle='#e8a0a8';c.beginPath();c.arc(w*.4,h*.46,w*.08,0,7);c.fill();c.stroke();c.fillStyle='#ff4a3a';c.beginPath();c.arc(w*.24,h*.68,w*.035,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(w*.08,h*.76);c.lineTo(w*.12,h*.84);c.lineTo(w*.15,h*.77);c.fill()};
const PK={};for(const md of['calm','shock','sad'])PK[md]=drawn(1.8,.9,pike(md,true));PK.cut=drawn(1.8,.9,pike('sad',false));PK.cutShock=drawn(1.8,.9,pike('shock',false));
const CT={};for(const md of['calm','smile'])CT[md]=drawn(1.0,1.3,cat(md));
const RT=[];for(let i=0;i<5;i++)RT.push(drawn(.55,.4,rat));
const BB=[...Object.values(PK),...Object.values(CT),...RT];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z)=>{m.visible=true;m.position.set(x,y,z)};
// ---------- 1. пруд с камышами
const gP=new THREE.Group();
gP.add(Object.assign(plane(300,300,lam('#5aa04a'),0,0,0,-PI/2),{receiveShadow:true}));
const water=new THREE.Mesh(new THREE.CircleGeometry(7,48),lam(BLUE));water.rotation.x=-PI/2;water.position.set(0,.04,-5);water.receiveShadow=true;gP.add(water);
const rim=new THREE.Mesh(new THREE.RingGeometry(7,7.2,48),new THREE.MeshBasicMaterial({color:INK}));rim.rotation.x=-PI/2;rim.position.set(0,.045,-5);gP.add(rim);
for(let i=0;i<30;i++){const R=rng(300+i);const a=R()*PI*2,r=7.2+R()*1.2;const x=Math.cos(a)*r,z=-5+Math.sin(a)*r;if(z>0&&Math.abs(x)<3)continue;const rd=cyl(.04,1.2+R()*.8,'#4a7a2a',x,.7,z);rd.castShadow=true;gP.add(rd);const tp=cyl(.09,.35,'#6a3a1a',x,1.4+R()*.4,z);gP.add(tp)}
for(let i=0;i<50;i++){const R=rng(900+i);const x=-30+R()*60,z=-16-R()*20;const tr=new THREE.Group();tr.add(cyl(.2,1.4,'#5a3a1a',0,.7,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(1+R()*.5,2.8+R(),7),lam(['#2a7a32','#3a8a3a','#226a2a'][i%3],{flatShading:true}));cr.position.y=2.6;tr.add(cr);tr.position.set(x,0,z);tr.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gP.add(tr)}
const barnB=new THREE.Group();barnB.add(box(4,3,3,'#b84a3a',0,1.5,0));const roof=new THREE.Mesh(new THREE.ConeGeometry(3.2,1.6,4),lam('#6a3a2a',{flatShading:true}));roof.rotation.y=PI/4;roof.position.y=3.8;barnB.add(roof);barnB.add(box(1.2,1.9,.1,'#5a2a1a',0,.95,1.52));barnB.position.set(9,0,-2);barnB.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gP.add(barnB);
gP.add(new THREE.HemisphereLight('#fff','#5a7a3a',3.0));sunRig(gP,[-10,28,14],[0,0,-3],'#fff0c8',2.5,30);addSet('pond92',gP);
const pond=(bg='#a8d8f0')=>{gP.visible=true;scene.background=new THREE.Color(bg)};
// ---------- 2. амбар внутри: мешки, крысы
const rB=K.room('rB92','#c8a070');
for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8),lam('#e8d8a8',{flatShading:true}));s.scale.set(1,1.3,.9);s.position.set(-2.2+i*.5,.5,-3.3+(i%2)*.3);s.castShadow=true;rB.g.add(s)}
const barn=(t,red=0)=>{resetRoom(rB);rB.col(red,'#d0402a')};
// ---------- 3. комната друга: три двери-предложения
const rO=K.room('rO92','#7aa0d0');
const offers=[['БИЗНЕС','#f0a030'],['МОНЕТЫ','#e8d040'],['СХЕМА','#d05ad0']].map(([txt,col],i)=>{const s=K.stand(1.5,.75,col,[{t:txt,s:84,y:.5,c:INK}],-1.9+i*1.9,2.9,-3.9);rO.g.add(s);const d=box(1.2,2.0,.08,'#5a3a2a',-1.9+i*1.9,1.0,-3.93);rO.g.add(d);const q=K.stand(.6,.6,'#ffffff',[{t:'?',s:120,y:.55,c:RED}],-1.9+i*1.9,1.75,-3.85);rO.g.add(q);return s});
const friend=new Puppet('man',1.75);scene.add(friend.m);friend.hide();const me=new Puppet('woman',1.65);scene.add(me.m);me.hide();
const office=(t,red=0)=>{resetRoom(rO);rO.col(red,'#e05a3a')};
// ---------- 4. площадь с башней денег: 100 → 50 → нужно +100%
const gT=new THREE.Group();
gT.add(Object.assign(plane(200,200,lam('#d8cbb8'),0,0,0,-PI/2),{receiveShadow:true}));
const tw=K.tower(GREEN,0,-2);gT.add(tw.g);tw.g.scale.set(1.6,1.6,1.6);
const ghost=new THREE.Mesh(new THREE.BoxGeometry(1.8,4.8,1.15),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.25,depthWrite:false}));ghost.position.set(0,2.6,-2);gT.add(ghost);
const ghostE=new THREE.LineSegments(new THREE.EdgesGeometry(ghost.geometry),new THREE.LineBasicMaterial({color:INK}));ghostE.position.copy(ghost.position);gT.add(ghostE);
const s100=K.stand(2.4,1.1,'#ffffff',[{t:'100',s:200,y:.55,c:GREEN}],-2.2,3.6,-2);gT.add(s100);
const s50=K.stand(2.4,1.1,'#ffffff',[{t:'50',s:200,y:.55,c:RED}],-2.2,3.6,-2);gT.add(s50);
const sP=K.stand(2.8,1.2,'#ffffff',[{t:'+100%',s:180,y:.55,c:RED}],2.3,4.6,-2);gT.add(sP);
for(let i=0;i<10;i++){const R=rng(60+i);const h=4+R()*6;const b=box(4,h,4,['#b8a8c8','#a8c0d0','#d0b8a0'][i%3],-22+i*5,h/2,-10);b.castShadow=true;b.receiveShadow=true;gT.add(b)}
const deb=[];{const geo=new THREE.BoxGeometry(.5,.16,.32);for(let i=0;i<26;i++){const R=rng(700+i);const m=new THREE.Mesh(geo,lam(i%3?GREEN:GOLD));m.castShadow=true;m.userData={v:[(R()-.5)*6,2+R()*4,(R()-.5)*4+1],r:R()*12};m.visible=false;gT.add(m);deb.push(m)}}
gT.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gT,[-8,22,12],[0,0,-2],'#fff0d0',2.4,16);addSet('tower92',gT);
const towerSet=(t,{n=10,g=0,s=1,p=0,boom=-1,bg='#a8d8f0'}={})=>{gT.visible=true;scene.background=new THREE.Color(bg);tw.set(n);ghost.visible=ghostE.visible=g>0;ghost.material.opacity=.25*g;s100.visible=s===1;s50.visible=s===2;sP.visible=p>0;sP.scale.setScalar(Math.max(.01,p));
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2;if(!m.visible)return;const v=m.userData.v;m.position.set(v[0]*k*.5,Math.max(.08,4.5+v[1]*k-4.9*k*k),-2+v[2]*k*.5);m.rotation.set(k*m.userData.r,k*5,0)})};
// ---------- 5. стол: «откуда доход?» и правило
const tQ=K.makeTable('tQ92','ДОХОД 30% В МЕСЯЦ!',[['ОТКУДА?','???'],['КТО ПЛАТИТ?','???'],['РИСК?','???']],'#b07a4a');
const tR=K.makeTable('tR92','ПРАВИЛО',[['1 МИНУТА','объясни, откуда доход'],['РАЗБЕРИСЬ','до того как вложить'],['С МАЛОГО','небольшая сумма']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ДЛЯ ВЛОЖЕНИЙ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЗАЮШКИНА ИЗБУШКА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const sk=T('Щука у Крылова'),sk2=T('с котом'),lm=T('ловить мышей.'),it=T('Итог:'),ko=T('крысы отъели'),
 dz=T('друг зовёт'),vb=T('в бизнес,'),vm=T('в монеты,'),vs=T('в чужую схему,'),nz=T('а ты не знаешь,'),
 v100=T('вложил 100,'),pp=T('потерял половину —'),o50=T('осталось 50.'),cv=T('Чтобы вернуть'),n100=T('нужно уже +100%.'),
 nm=T('не можешь'),zm=T('за минуту объяснить,'),nv=T('не вкладывай.'),sr=T('Сначала разберись,'),pm=T('потом начни с малого.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const bob=(t,k=1)=>Math.sin(t*3)*.05*k;
const shots=[
{id:'hook',t0:0,t1:sk,out:'whipR',f(t,u){pond();show(PK.calm,-.4,-.25+bob(t),-2.4);show(CT.smile,2.2,0,.6);camPath(u,[.2,1.0,1.4],[-.1,.8,.7],[-.3,.45,-2.4],[-.4,.4,-2.4],[56,50],.03);fx.draw=K.hook(['ВЛОЖИЛ ДЕНЬГИ','НЕ ПОНИМАЯ?'],-1,sk-.05,['#ffffff','#ffd23f'])}},
{id:'pike',t0:sk,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){pond('#b8e0f8');show(PK.calm,0,-.2+bob(t),-2.6);const a=lerp(-.6,.5,u);cam.position.set(Math.sin(a)*3.2,lerp(.8,1.0,u),-2.6+Math.cos(a)*3.2);look(0,.35,-2.6,52);fx.draw=K.big('ЩУКА (КРЫЛОВ)',sk+.05,S('s02')-.05,'#ffd23f',130,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'ask',t0:S('s03'),t1:lm,in:'whipL',out:'zoom',f(t,u){pond();const k=ss(S('s03'),sk2+.3,t);show(PK.calm,lerp(-.2,1.2,k),lerp(-.2,.3,k)+Math.sin(k*PI)*.5,lerp(-2.4,-.4,k));show(CT.calm,1.9,0,.6);camPath(u,[.4,1.0,3.8],[.8,.95,3.2],[1.2,.6,-.9],[1.5,.6,-.6],[60,56],.02);fx.tags=[{txt:'КОТ',t:sk2,xy:[.7,.12]}]}},
{id:'barndoor',t0:lm,t1:it,in:'zoom',out:'zoom',f(t,u){pond('#f0d8a8');camPath(u,[2,2.2,8],[8.6,1.3,2.4],[9,1.4,-2],[9,1.0,-.4],[58,50],.0);show(CT.calm,8.2,0,.4)}},
{id:'barn',t0:it,t1:ko,in:'zoom',out:'whipR',f(t,u){barn(t,.3);show(PK.calm,-.4,.05,-1.6);show(CT.smile,1.6,0,-2.2);RT.forEach((r,i)=>show(r,lerp(-3,-1.2,ss(it,ko,t))+i*.15,0,-3+i*.35));camPath(u,[-2.2,1.0,2.6],[-.8,.9,1.8],[-.6,.5,-1.8],[-.4,.5,-1.8],[58,54],.02);fx.draw=K.big('ЛОВИТЬ МЫШЕЙ?',it,ko-.05,'#ffffff',140,.13)}},
{id:'bite',t0:ko,t1:S('s04'),in:'whipR',out:'whipUp',f(t,u){barn(t,lerp(.4,.9,u));const c=t>ko+.7;show(c?PK.cutShock:PK.shock,-.4,.05,-1.6);RT.forEach((r,i)=>{const a=i*1.26+t*3;show(r,-.4+Math.cos(a)*.9,0,-1.6+Math.sin(a)*.5)});const a=lerp(.5,-.4,u);cam.position.set(-.4+Math.sin(a)*2.4,lerp(1.4,1.0,u),-1.6+Math.cos(a)*2.4);look(-.4,.4,-1.6,52);shake(t,ko+.7,.1,.4);fx.draw=K.big('БЕЗ ХВОСТА',ko+.7,S('s04')-.05,'#ff5a4a',170,.13)}},
{id:'friend',t0:S('s04'),t1:vb,in:'whipUp',out:'whipL',f(t,u){office(t,.1);friend.pose(-.8,-.8,{expr:'sly',col:'#d05a3a',aR:[1.8,.5],talk:1,blink:blink(t)});me.pose(.5,.3,{expr:'neutral',col:'#3a6aa8',blink:blink(t+.4)});camPath(u,[1.2,1.4,3.8],[.9,1.5,3.1],[-.2,1.3,-1.0],[-.3,1.35,-1.2],[60,56],.03);fx.draw=K.hook(['ДРУГ ЗОВЁТ'],dz,vb-.05,['#ffffff'])}},
{id:'offers',t0:vb,t1:nz,in:'whipL',out:'zoom',f(t,u){office(t,lerp(.2,.6,u));const x=lerp(-2.2,2.2,ss(vb-.2,vs+.5,t));cam.position.set(x,2.0,.6);look(x,2.1,-3.9,56);fx.tags=[{txt:'БИЗНЕС',t:vb,xy:[.5,.12]},{txt:'МОНЕТЫ',t:vm,xy:[.5,.17]},{txt:'СХЕМА',t:vs,xy:[.5,.22]}]}},
{id:'where',t0:nz,t1:S('s05'),in:'zoom',out:'whipR',f(t,u){table(tQ,[t>nz+.3?1:0,t>nz+.7?1:0,t>nz+1.1?1:0],'#ff8a7a','#f4dcd0');topv(u,-.3,.3,10.4,8.6,0,0,0,60);fx.draw=K.big('ОТКУДА ДОХОД?',T('откуда там доход.'),S('s05')-.05,'#ffffff',130,.1)}},
{id:'hundred',t0:S('s05'),t1:pp,in:'whipR',out:'whipUp',f(t,u){towerSet(t,{n:Math.round(clamp(ss(v100-.3,v100+.5,t))*10),s:1});camPath(u,[-.6,1.4,10],[.4,3.5,9.4],[0,2.4,-2],[0,3.0,-2],[60,56],.02);fx.draw=K.big('100',v100,pp-.05,'#3aa85a',300,.13)}},
{id:'loss',t0:pp,t1:cv,in:'whipUp',out:'whipL',f(t,u){const b=pp+.35;const hit=t>b;towerSet(t,{n:hit?5:10,s:hit?2:1,boom:b,g:hit?1:0,bg:hit?'#f4c8c0':'#a8d8f0'});camPath(u,[3,2.4,10],[1.6,3.2,8.4],[0,2.6,-2],[-.6,2.6,-2],[58,56],.02);shake(t,b,.24,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.02,-1],a:clamp(h*3),seed:92}}fx.draw=K.big('−50%',b,cv-.05,'#ff3a2a',260,.13)}},
{id:'need',t0:cv,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){towerSet(t,{n:5,s:2,g:1,p:ss(n100-.1,n100+.3,t),bg:'#f8e0d8'});const a=lerp(-.4,.25,u);cam.position.set(Math.sin(a)*11,lerp(1.5,4.5,ease(u)),-2+Math.cos(a)*11);look(0,2.8,-2,58);fx.draw=K.big('НУЖНО +100%',n100,S('s06')-.05,'#ffffff',150,.12)}},
{id:'rule',t0:S('s06'),t1:sr,in:'whipUp',out:'whipL',f(t,u){table(tR,[t>zm-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60);fx.draw=K.big('НЕ ВКЛАДЫВАЙ',nv,sr-.05,'#ffffff',150,.1)}},
{id:'small',t0:sr,t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table(tR,[1,t>sr-.1?1:0,t>pm-.1?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.4,3.6,u),.6+Math.cos(a)*6);look(0,0,.4,56);shake(t,pm,.05,.3)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){pond('#f0c8a0');show(PK.cut,0,-.2+bob(t,.5),-2.6);camPath(u,[1.4,1.0,3.0],[.6,.9,2.2],[0,.35,-2.6],[0,.35,-2.6],[54,50],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});friend.hide();me.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
