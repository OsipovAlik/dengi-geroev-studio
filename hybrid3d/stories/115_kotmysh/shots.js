import {kit} from '/lib_ru.js';
// 115 «Кот и мышь в товариществе» (братья Гримм): вместе спрятали на зиму горшок жира; кот трижды сбегал к нему тайком и съел всё; зимой горшок пуст.
// Деньги: 20 в месяц × 12 = 240 за год; трижды взяли по 80 = 240 → осталось 0.
// Правило: общий счёт видят оба, сверка раз в месяц, крупная трата только вместе.
// Цветовая идея: тёплый дом → тёмный подвал-тайна → ледяная зима → ясный зелёный.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',FAT='#fff0c0';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- рисунки: кот (милый / хитрый / сытый / пойман) и мышь в фартуке (рада / в шоке / сердита)
const catD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;const col='#4a4658',lt='#f0e8dc';
 c.lineWidth=30;c.beginPath();c.moveTo(w*.7,h*.86);c.bezierCurveTo(w*1.0,h*.88,w*.82,h*.6,w*.94,h*.5);c.stroke();c.strokeStyle=col;c.lineWidth=14;c.stroke();c.strokeStyle=INK;c.lineWidth=12;
 const fat=mood==='full'?1.35:1;c.fillStyle=col;c.beginPath();c.ellipse(w*.5,h*.75,w*.2*fat,h*.19,0,0,7);c.fill();c.stroke();c.fillStyle=lt;c.beginPath();c.ellipse(w*.5,h*.77,w*.115*fat,h*.13,0,0,7);c.fill();
 c.fillStyle=lt;[-1,1].forEach(s=>{c.beginPath();c.ellipse(w*(.5+s*.12),h*.945,w*.085,h*.032,0,0,7);c.fill();c.stroke()});
 c.fillStyle=col;[-1,1].forEach(s=>{c.beginPath();c.moveTo(w*(.5+s*.27),h*.27);c.lineTo(w*(.5+s*.26),h*.04);c.lineTo(w*(.5+s*.07),h*.17);c.closePath();c.fill();c.stroke()});
 c.beginPath();c.ellipse(w*.5,h*.35,w*.3,h*.2,0,0,7);c.fill();c.stroke();c.fillStyle=lt;c.beginPath();c.ellipse(w*.5,h*.44,w*.15,h*.08,0,0,7);c.fill();c.fillStyle='#e8607a';c.beginPath();c.ellipse(w*.5,h*.4,w*.035,h*.018,0,0,7);c.fill();
 c.lineWidth=6;c.strokeStyle='#fff';[-1,1].forEach(s=>[-.02,.02].forEach(d=>{c.beginPath();c.moveTo(w*(.5+s*.17),h*(.42+d*.5));c.lineTo(w*(.5+s*.42),h*(.41+d));c.stroke()}));c.strokeStyle=INK;
 const ey=h*.32;c.lineWidth=9;c.fillStyle='#c8f060';if(mood==='full'){c.strokeStyle='#c8f060';[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.13),ey+8,w*.055,PI*1.1,PI*1.9);c.stroke()});c.strokeStyle=INK}
 else{[-1,1].forEach(s=>{c.beginPath();c.ellipse(w*(.5+s*.13),ey,w*.07,h*(mood==='sly'?.028:.045),0,0,7);c.fill();c.stroke()});c.fillStyle=INK;const dx=mood==='sly'?w*.025:0;[-1,1].forEach(s=>{c.beginPath();c.ellipse(w*(.5+s*.13)+dx,ey,w*(mood==='caught'?.014:.024),h*(mood==='sly'?.024:.033),0,0,7);c.fill()})}
 c.lineWidth=9;if(mood==='caught'){c.beginPath();c.ellipse(w*.5,h*.465,w*.045,h*.025,0,0,7);c.fillStyle='#7a1a1a';c.fill();c.stroke()}else{c.beginPath();c.moveTo(w*.42,h*.445);c.quadraticCurveTo(w*.46,h*.485,w*.5,h*.445);c.quadraticCurveTo(w*.54,h*.485,w*(mood==='sly'?.62:.58),h*(mood==='sly'?.425:.445));c.stroke()}
 if(mood==='full'){c.fillStyle=FAT;[[.4,.47],[.57,.485],[.48,.7],[.6,.62]].forEach(([a,b])=>{c.beginPath();c.ellipse(w*a,h*b,w*.035,h*.02,0,0,7);c.fill();c.lineWidth=5;c.stroke()})}};
const mouseD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const col='#c8b8a8';
 c.beginPath();c.moveTo(w*.68,h*.88);c.bezierCurveTo(w*.98,h*.95,w*.8,h*.6,w*.97,h*.62);c.stroke();c.fillStyle=col;c.beginPath();c.ellipse(w*.5,h*.76,w*.2,h*.19,0,0,7);c.fill();c.stroke();
 c.fillStyle='#e8607a';c.beginPath();c.moveTo(w*.38,h*.64);c.lineTo(w*.62,h*.64);c.lineTo(w*.67,h*.9);c.lineTo(w*.33,h*.9);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';[[.42,.72],[.55,.7],[.48,.82],[.6,.83]].forEach(([a,b])=>{c.beginPath();c.arc(w*a,h*b,w*.018,0,7);c.fill()});
 [-1,1].forEach(s=>{c.fillStyle=col;c.beginPath();c.arc(w*(.5+s*.25),h*.2,w*.155,0,7);c.fill();c.stroke();c.fillStyle='#f4a8b8';c.beginPath();c.arc(w*(.5+s*.25),h*.2,w*.085,0,7);c.fill()});
 c.fillStyle=col;c.beginPath();c.arc(w*.5,h*.4,w*.25,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.lineWidth=8;const ey=h*.36,big=mood==='shock'?1.25:1;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey,w*.062*big,0,7);c.fill();c.stroke()});c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey+3,w*(mood==='shock'?.018:.03),0,7);c.fill()});
 c.fillStyle='#e8607a';c.beginPath();c.ellipse(w*.5,h*.47,w*.04,h*.025,0,0,7);c.fill();c.stroke();
 c.lineWidth=9;if(mood==='shock'){c.fillStyle='#7a1a1a';c.beginPath();c.ellipse(w*.5,h*.56,w*.045,h*.045,0,0,7);c.fill();c.stroke()}else if(mood==='angry'){c.beginPath();c.arc(w*.5,h*.59,w*.06,PI*1.15,PI*1.85);c.stroke();[-1,1].forEach(s=>{c.beginPath();c.moveTo(w*(.5+s*.18),ey-h*.1);c.lineTo(w*(.5+s*.04),ey-h*.055);c.stroke()})}else{c.beginPath();c.arc(w*.5,h*.5,w*.07,PI*.12,PI*.88);c.stroke()}};
const C_={nice:drawn(1.4,1.7,catD('nice')),sly:drawn(1.4,1.7,catD('sly')),full:drawn(1.4,1.7,catD('full')),caught:drawn(1.4,1.7,catD('caught'))},M_={happy:drawn(1.0,1.0,mouseD('happy')),shock:drawn(1.0,1.0,mouseD('shock')),angry:drawn(1.0,1.0,mouseD('angry'))};
const ALL=[...Object.values(C_),...Object.values(M_)];ALL.forEach(m=>{scene.add(m);m.visible=false});
const put=(o,mood,x,y,z,t,bob=0,sp=5)=>{Object.entries(o).forEach(([k,m])=>{m.visible=k===mood;if(k===mood){m.position.set(x,y+Math.abs(Math.sin(t*sp))*bob,z);face(m);m.rotation.z=bob>0?Math.sin(t*sp*2)*bob*.5:0}})};
// ---------- горшок: стенка-точёный профиль, внутри круг «жира»
const makePot=(s=1)=>{const g=new THREE.Group();const pr=[[.0,0],[.36,0],[.56,.22],[.6,.48],[.5,.72],[.44,.8],[.5,.88],[.44,.88],[.38,.8],[.43,.7],[.5,.48],[.46,.25],[.3,.08],[0,.06]].map(([x,y])=>new THREE.Vector2(x,y));const m=new THREE.Mesh(new THREE.LatheGeometry(pr,36),lam('#b85a34',{side:THREE.DoubleSide}));m.castShadow=true;m.receiveShadow=true;g.add(m);
 const band=new THREE.Mesh(new THREE.TorusGeometry(.6,.03,8,40),lam('#ffd23f'));band.rotation.x=PI/2;band.position.y=.46;g.add(band);const f=cyl(1,.02,FAT,0,0,0);f.receiveShadow=true;g.add(f);g.scale.setScalar(s);
 return{g,set(k){f.visible=k>0.01;const y=lerp(.1,.74,k);f.position.y=y;const r=y<.25?lerp(.3,.45,(y-.08)/.17):y<.48?.47:.42;f.scale.set(r,1,r)}}};
// ---------- 1. домик: стол, полка с банками, коробка-копилка
const rH=K.room('home115','#e8c890');const hg=new THREE.Group();rH.g.add(hg);hg.add(box(2.6,.08,.5,'#8a5a3a',0,2.5,-3.6));[['#c85a4a',-.9],['#5a9a6a',-.3],['#4a7ab8',.35],['#d8a030',.95]].forEach(([c,x])=>{hg.add(cyl(.18,.4,c,x,2.75,-3.6));hg.add(cyl(.2,.06,'#6a4028',x,2.98,-3.6))});
const rug=cyl(1.9,.03,'#c85a5a',0,.015,-1.8);rug.receiveShadow=true;hg.add(rug);const rug2=cyl(1.5,.035,'#f0d8a8',0,.018,-1.8);rug2.receiveShadow=true;hg.add(rug2);const pH=makePot(1);pH.g.position.set(.1,.03,-1.5);hg.add(pH.g);
const home=(u,to,k=1)=>{resetRoom(rH);rH.col(u,to);pH.g.visible=k>=0;pH.set(Math.max(k,0))};
// ---------- 2. тайник: каменный подвал с нишей, бочками и свечой
const rV=K.room('vault115','#6a6488');const vg=new THREE.Group();rV.g.add(vg);vg.add(box(2.2,.5,1.2,'#7a7490',0,.25,-2.6));const pV=makePot(1.15);pV.g.position.set(0,.5,-2.6);vg.add(pV.g);
[[-2.2,-3.2],[2.2,-3.1],[2.3,-1.9]].forEach(([x,z])=>{const b=cyl(.45,1.1,'#8a5a3a',x,.55,z);vg.add(b);[.25,.85].forEach(y=>vg.add(cyl(.47,.06,'#4a4a58',x,y,z)))});
const cand=cyl(.07,.35,'#fff4d8',-.85,.68,-2.4);vg.add(cand);const flame=new THREE.Mesh(new THREE.SphereGeometry(.07,10,10),new THREE.MeshBasicMaterial({color:'#ffd23f'}));flame.scale.y=1.8;flame.position.set(-.85,.96,-2.4);vg.add(flame);const cl=new THREE.PointLight('#ffb050',9,7);cl.position.set(-.85,1.3,-2.0);vg.add(cl);
const vault=(t,u,to,k)=>{resetRoom(rV);rV.col(u,to);pV.set(k);rV.hemi.intensity=2.7;flame.scale.y=1.8+Math.sin(t*17)*.25;cl.intensity=9+Math.sin(t*13)*1.5};
// ---------- 3. горшок сверху
const gP=new THREE.Group();const pfl=plane(30,30,lam('#8a84a8'),0,0,0,-PI/2);pfl.receiveShadow=true;gP.add(pfl);const pT=makePot(2.6);gP.add(pT.g);
const cuts=['ПОЧАТ','ПОЛОВИНА','ДОЧИСТА'].map(s=>{const m=K.stand(2.6,.7,'#fff',[{t:s,s:110,y:.55,c:RED}],0,.05,2.35);m.rotation.x=-PI/2;gP.add(m);return m});
const paw=new THREE.Group();const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.34,3.2,6,14),lam('#4a4658'));arm.rotation.x=PI/2;arm.position.z=-2.0;arm.castShadow=true;paw.add(arm);const pad=new THREE.Mesh(new THREE.SphereGeometry(.46,18,12),lam('#f0e8dc'));pad.castShadow=true;paw.add(pad);[-.25,0,.25].forEach(x=>{const k=new THREE.Mesh(new THREE.SphereGeometry(.17,12,8),lam('#f0e8dc'));k.position.set(x,.05,.4);paw.add(k)});gP.add(paw);
gP.add(new THREE.HemisphereLight('#fff','#a89ac8',3.0));sunRig(gP,[-4,14,5],[0,0,0],'#fff1d9',2.4,7);addSet('pot115',gP);
const potTop=(bg,k,i,pz)=>{gP.visible=true;scene.background=new THREE.Color(bg);pT.set(k);cuts.forEach(m=>m.visible=false);paw.visible=pz!==null;if(pz!==null)paw.position.set(.1,2.45,pz)};
// ---------- 4. зима: домик, ёлки, снег
const gN=new THREE.Group();const sn=plane(200,200,lam('#eaf4ff'),0,0,0,-PI/2);sn.receiveShadow=true;gN.add(sn);gN.add(box(4,2.6,3.4,'#a8663a',0,1.3,-6));
{const r1=box(3.2,.3,4.2,'#ffffff',-1.1,3.35,-6);r1.rotation.z=.75;const r2=box(3.2,.3,4.2,'#ffffff',1.1,3.35,-6);r2.rotation.z=-.75;gN.add(r1,r2);const gb=new THREE.Mesh(new THREE.ConeGeometry(2.0,1.9,4),lam('#a8663a'));gb.position.set(0,3.3,-6);gb.rotation.y=PI/4;gb.scale.set(1,1,1.1);gN.add(gb);gN.add(box(.95,1.7,.1,'#5a3420',0,.85,-4.27));[-1.35,1.35].forEach(x=>{gN.add(box(.8,.8,.1,'#ffd870',x,1.5,-4.27));gN.add(box(.08,.8,.12,'#5a3420',x,1.5,-4.24));gN.add(box(.8,.08,.12,'#5a3420',x,1.5,-4.24))});gN.add(box(.6,1.2,.6,'#8a5a4a',1.1,4.4,-6.4));
 const R=rng(115);for(let i=0;i<34;i++){const a=R()*PI*2,r=9+R()*28,x=Math.cos(a)*r,z=-6+Math.sin(a)*r,s=.8+R()*1.1;if(z>2&&Math.abs(x)<9)continue;[0,1,2].forEach(j=>{const c=new THREE.Mesh(new THREE.ConeGeometry((1.5-j*.38)*s,1.7*s,10),lam(j===2?'#ffffff':'#2f7a68'));c.position.set(x,(1.1+j*1.0)*s,z);c.castShadow=true;gN.add(c)})}}
const flakes=[];{const R=rng(77);for(let i=0;i<130;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.05,6,5),new THREE.MeshBasicMaterial({color:'#fff'}));m.userData={x:-8+R()*16,y:R()*9,z:-6+R()*13,s:1+R()*1.4};gN.add(m);flakes.push(m)}}
gN.add(new THREE.HemisphereLight('#f0f8ff','#a8c0e0',3.0));sunRig(gN,[-7,12,6],[0,0,-3],'#fff4e8',2.0,12);const pN=makePot(1.1);pN.g.position.set(.15,0,.2);gN.add(pN.g);addSet('win115',gN);
const winter=(t,pot)=>{gN.visible=true;scene.background=new THREE.Color('#9ac8ec');pN.g.visible=pot;pN.set(0);flakes.forEach(m=>{const d=m.userData;m.position.set(d.x+Math.sin(t*1.3+d.x)*.3,((d.y-t*d.s)%9+9)%9,d.z)})};
// ---------- 5. башня из 12 пачек по 20 — 240
const rM=K.room('rM115','#c8d0c0');const packs=[...Array(12)].map((_,i)=>{const b=box(1.5,.2,.9,['#3aa85a','#5ac078'][i%2],0,.12+i*.22,-2.2);rM.g.add(b);return b});const lT=K.stand(1.3,.6,'#fff',[{t:'240',s:120,y:.56,c:GREEN}],0,0,-1.7);rM.g.add(lT);const lZ=K.stand(1.5,.9,'#fff',[{t:'0',s:190,y:.56,c:RED}],0,.6,-1.8);rM.g.add(lZ);
const roomM=(u,to,n,takes=[],t=0)=>{resetRoom(rM);rM.col(u,to);packs.forEach((b,i)=>{b.visible=i<n;b.position.set(0,.12+i*.22,-2.2);b.rotation.y=0;const g=2-Math.floor(i/4);if(takes[g]!==undefined){const q=clamp((t-takes[g])/.45);if(q>0){b.position.x=q*q*5;b.position.y+=Math.sin(q*PI)*.4;b.rotation.y=q*2;if(q>=1)b.visible=false}}});lT.visible=false;lZ.visible=false};
// ---------- 6. телефон с общим счётом
const rP=K.room('ph115','#a8d8b0');const ph=new THREE.Group();ph.add(box(1.5,2.6,.14,'#22222c',0,0,0));const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.36,2.42),new THREE.MeshBasicMaterial({map:canvasTex(680,1210,(c,w,h)=>{c.fillStyle='#f4fff4';c.fillRect(0,0,w,h);c.fillStyle=GREEN;c.fillRect(0,0,w,300);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='800 70px Pop';c.fillText('ОБЩИЙ СЧЁТ',w/2,95,w-60);c.font='800 130px Pop';c.fillText('240',w/2,215);
 [['КОТ','+10',GREEN],['МЫШЬ','+10',GREEN],['КОТ','+10',GREEN],['МЫШЬ','+10',GREEN]].forEach(([n,v,col],i)=>{const y=410+i*195;c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.roundRect(40,y-75,w-80,155,30);c.fill();c.stroke();c.fillStyle=INK;c.font='800 66px Pop';c.textAlign='left';c.fillText(n,80,y+5);c.fillStyle=col;c.textAlign='right';c.fillText(v,w-80,y+5)})})}));scr.position.z=.08;ph.add(scr);ph.position.set(0,2.0,-2.6);rP.g.add(ph);
const phoneR=(u,to)=>{resetRoom(rP);rP.col(u,to)};
// ---------- 7. правило и билборды
const tR=K.makeTable('tR115','ОБЩАЯ КОПИЛКА',[['СЧЁТ ВИДЯТ ОБА','доступ и уведомления'],['СВЕРКА — РАЗ В МЕСЯЦ','один день, 5 минут'],['КРУПНАЯ ТРАТА','только вдвоём']],'#c58a4e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.34:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ОБЩЕЙ КОПИЛКИ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','МЕЛЬНИК И ОСЁЛ',0,9,24,16,9,'#ffb07a');
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const km=T('Кот и мышь'),gz=T('горшок жира.'),ak=T('А кот')-.6,tr=T('трижды сбегал'),kn=T('к нему тайком —'),sv=T('и съел всё.'),ag=T('А горшок'),pu=T('пустой.'),ov=T('Откладывали вдвоём'),g240=T('за год 240.'),od=T('Один три раза'),v80=T('взял по 80'),prm=T('и промолчал.'),os=T('Осталось'),nol=T('ноль.'),
 at=T('а тайна.'),pr=T('Правило:'),osc=T('общий счёт'),sb=T('видят оба.'),sve=T('Сверка —'),kt=T('Крупная трата —'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:km,out:'whipR',f(t,u){camPath(u,[.5,1.0,3.2],[0,1.1,2.4],[0,1.2,-1.9],[0,1.25,-1.9],[58,54],.02);home(.2,'#ffd890',-1);put(C_,'sly',-.75,0,-1.9,t,.01,3);put(M_,'shock',.85,0,-1.6,t,.02,9);
 fx.draw=K.hook(['КОПИТЕ ВДВОЁМ,','А ДЕНЕГ НЕТ?'],-1,km-.05,['#ffffff',GOLD])}},
{id:'pair',t0:km,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){const a=lerp(-.42,.3,u);cam.position.set(Math.sin(a)*4.9,lerp(2.6,1.8,u),-1.7+Math.cos(a)*4.9);look(0,.7,-1.7,58);home(.2,'#ffd890',1);put(C_,'nice',-1.05,0,-1.9,t,.03,4);put(M_,'happy',1.1,0,-1.7,t,.06,5);fx.draw=K.big('КОТ И МЫШЬ',km+.05,S('s02')-.05,GOLD,170,.14)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'hide',t0:S('s03'),t1:ak,in:'whipL',out:'whipR',f(t,u){camPath(u,[-1.4,2.6,3.0],[-.2,1.9,2.9],[0,.85,-2.6],[0,.9,-2.6],[60,56],-.03);vault(t,.3,'#a890d0',1);put(C_,'nice',-1.12,0,-2.1,t,.02,4);put(M_,'happy',1.08,0,-1.9,t,.04,5);
 fx.tags=[{txt:'БРАТЬЯ ГРИММ',t:S('s03')+.1,xy:[.5,.1]}];fx.draw=K.big('ЗАПАС НА ЗИМУ',T('на зиму'),ak-.05,GOLD,125,.17)}},
{id:'sneak',t0:ak,t1:tr,in:'whipR',out:'whipUp',f(t,u){linPath(u,[1.6,1.0,2.6],[.7,1.1,2.4],[-.3,1.0,-2.4],[-.1,1.0,-2.4],[58,54],.03);vault(t,.8,'#4a4490',1);put(C_,'sly',lerp(-1.5,-.8,u),0,-1.7,t,.05,8);fx.draw=K.big('ТСС...',ak+.05,tr-.05,'#ffffff',200,.14)}},
{id:'thrice',t0:tr,t1:sv,in:'whipUp',out:'whipL',f(t,u){topv(u,-.25,.25,8.4,7.6,0,0,.65,54);const p=clamp((t-tr)/(sv-tr))*3,i=Math.min(2,Math.floor(p)),q=p-i;potTop('#8a84a8',lerp(1-i*.33,i===2?0:1-(i+1)*.33,ss(.35,.6,q)),i,-4.6+Math.sin(clamp(q*1.05)*PI)*4.4);fx.draw=K.big(['РАЗ','ДВА','ТРИ!'][i],tr+i*(sv-tr)/3,tr+(i+1)*(sv-tr)/3,RED,190,.12)}},
{id:'full',t0:sv,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){camPath(u,[.6,1.3,2.0],[.2,1.35,1.4],[-.1,1.0,-2.0],[-.1,1.0,-2.0],[56,50],0);vault(t,.8,'#4a4490',0);pV.g.visible=true;put(C_,'full',-.1,0,-1.5,t,.02,4);fx.draw=K.big('СЪЕЛ ВСЁ',sv,S('s04')-.05,RED,190,.13)}},
{id:'winter',t0:S('s04'),t1:ag,in:'zoom',out:'whipUp',f(t,u){linPath(u,[-9,7.5,9],[-3.5,3.6,6.5],[0,2.0,-5],[0,2.0,-5],[60,54],.06*(1-u));winter(t,false);fx.draw=K.big('ЗИМА',S('s04')+.05,ag-.05,'#ffffff',240,.14)}},
{id:'empty',t0:ag,t1:S('s05'),in:'whipUp',out:'whipR',f(t,u){camPath(u,[.9,3.0,5.2],[.4,2.5,4.6],[.1,.55,0],[.1,.6,0],[56,52],-.02);winter(t,true);put(M_,'shock',-.9,0,-.1,t,.04,10);put(C_,'caught',1.15,0,-.8,t,.01,3);shake(t,pu,.1,.4);fx.draw=K.big('ПУСТО!',pu,S('s05')-.05,RED,220,.13)}},
{id:'same',t0:S('s05'),t1:ov,in:'whipR',out:'whipUp',f(t,u){const a=lerp(.6,-.1,u);cam.position.set(Math.sin(a)*4.6,lerp(1.3,1.9,u),-1.7+Math.cos(a)*4.6);look(0,.8,-1.7,58);home(.5,'#a8e0a8',.25+u*.3);put(C_,'nice',-1.0,0,-1.8,t,.04,5);put(M_,'happy',1.05,0,-1.6,t,.08,6);fx.draw=K.big('КОПИЛКА НА ДВОИХ',S('s05')+.05,ov-.05,'#ffffff',120,.13)}},
{id:'save',t0:ov,t1:od,in:'whipUp',out:'whipL',f(t,u){camPath(u,[-1.4,.9,2.4],[-.2,1.7,2.8],[0,1.1,-2.2],[0,1.75,-2.2],[62,62],.02);const n=Math.round(lerp(1,12,ss(ov-.2,g240+.3,t)));roomM(ss(ov,od,t)*.6,'#a8e0a8',n);lT.visible=true;lT.position.set(0,n*.22+.45,-2.0);
 lT.visible=t>g240;fx.draw=t<g240?K.big('ПО 20 В МЕСЯЦ',T('по 20 в месяц —')-.3,g240,'#ffffff',150,.13):K.big('20 × 12 = 240',g240,od-.05,GREEN,150,.13)}},
{id:'take',t0:od,t1:os,in:'whipL',out:'whipR',f(t,u){camPath(u,[.6,1.7,3.6],[.0,1.7,3.4],[-.1,1.3,-2.2],[-.1,1.25,-2.2],[62,60],-.02);const d=(prm+.1-od)/3;const tk=[od+.15,od+.15+d,od+.15+2*d];roomM(ss(od,os,t)*.7,'#8a84a8',12,tk,t);put(C_,'sly',-1.35,0,-1.6,t,.05,7);
 const i=t<tk[1]?0:t<tk[2]?1:2;fx.draw=t<prm+.25?K.big('−80',tk[i],i<2?tk[i+1]:prm+.25,RED,240,.13):K.big('МОЛЧОК',prm+.25,os-.02,'#ffffff',190,.13)}},
{id:'zero',t0:os,t1:S('s06'),in:'whipR',out:'whipUp',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*5.2,lerp(1.7,1.6,u),-2+Math.cos(a)*5.2);look(0,.85,-2.0,60);roomM(.8,'#8a84a8',0);lZ.visible=true;lZ.position.y=lerp(2.6,.9,ss(os,nol+.1,t));put(M_,'shock',-1.0,.0,-1.3,t,.03,9);shake(t,nol+.05,.1,.4);fx.draw=K.big('240 − 240 = 0',nol,S('s06')-.05,RED,150,.13)}},
{id:'impact',t0:S('s06'),t1:pr,in:'whipUp',out:'whipL',f(t,u){const hit=at;const a=lerp(.35,-.2,u);cam.position.set(Math.sin(a)*5.0,lerp(2.0,1.7,u),-1.8+Math.cos(a)*5.0);look(0,.95,-2.3,62);vault(t,1,t<hit?'#4a4490':'#b83a3a',0);const h=t-hit;pV.g.visible=h<0;put(C_,h<0?'sly':'caught',-1.15,0,-1.6,t,h<0?.02:.03,11);put(M_,'angry',1.15,0,-1.5,t,.03,8);
 shake(t,hit,.25,.8);if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,2.4,-3.95],a:clamp(h*3),seed:115};rV.debris.visible=true;shards.forEach(s=>{const d=s.userData;s.visible=true;s.position.set(d.vx*h*2,Math.max(.05,1+d.vy*h-5*h*h),-2.5+d.vz*h*2);s.rotation.set(h*d.r,h*d.r*1.3,0)})}
 fx.draw=t<hit?K.big('НЕ ТРАТА',T('не трата,'),hit,'#ffffff',190,.13):K.big('А ТАЙНА',hit,pr-.05,RED,230,.13)}},
{id:'both',t0:pr,t1:sve,in:'whipL',out:'whipR',f(t,u){camPath(u,[1.2,1.6,3.7],[.2,1.7,3.6],[0,1.2,-2.4],[0,1.2,-2.4],[64,62],.03);phoneR(.3,'#c8f0c8');put(C_,'nice',-1.05,0,-1.5,t,.02,4);put(M_,'happy',1.0,0,-1.3,t,.04,5);fx.draw=t<osc?K.big('ПРАВИЛО',pr,osc,GREEN,200,.12):K.big('ВИДЯТ ОБА',sb-.2,sve-.05,GREEN,180,.12)}},
{id:'check',t0:sve,t1:kt,in:'whipR',out:'whipL',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table([1,t>sve+.15?1:0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('РАЗ В МЕСЯЦ',T('раз в месяц.')-.2,kt-.05,GREEN,170,.1)}},
{id:'big',t0:kt,t1:S('s08'),in:'whipL',out:'whipR',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table([1,1,1],'#9ae08a','#e8f4d8');fx.draw=K.big('ТОЛЬКО ВДВОЁМ',T('только вдвоём.'),S('s08')-.05,GREEN,150,.12)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){camPath(u,[.7,1.7,3.6],[.2,1.6,3.3],[0,.8,-1.8],[0,.8,-1.8],[56,53],-.02);home(.4,'#c8f0a8',1);put(C_,'nice',-1.0,0,-1.9,t,.01,3);put(M_,'happy',1.05,0,-1.7,t,.04,5)}},
];
const shards=[];{const R=rng(51);for(let i=0;i<16;i++){const m=box(.12+R()*.22,.06,.1+R()*.2,'#b85a34',0,0,0);m.userData={vx:(R()-.5)*3,vy:1.5+R()*3,vz:R()*1.6,r:4+R()*8};vg.add(m);m.visible=false;shards.push(m)}}
shots.forEach(s=>{const f=s.f;s.f=function(t,u){ALL.forEach(m=>{m.visible=false});shards.forEach(m=>m.visible=false);pV.g.visible=true;f.call(this,t,u)}});
return shots};
