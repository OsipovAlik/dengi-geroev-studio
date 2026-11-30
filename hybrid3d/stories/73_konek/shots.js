import {kit} from '/lib_ru.js';
// 73 Конёк-Горбунок (Ершов): «бесплатное» перо Жар-птицы принесло Ивану беды; приз, за который просят заплатить: доставка 10 + налог 30 + страховка 20 = 60, а приза нет; правило: настоящий выигрыш не просит заплатить
// Цветовая идея: ночная синева с золотым свечением пера → тревожный красный счетов → спокойный зелёный правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw,basic=true)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);if(m.userData.full){m.quaternion.copy(cam.quaternion)}else m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,hx,hy,mood,sp=.08)=>{c.lineWidth=9;c.strokeStyle=INK;c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*(hy-.01),w*(mood==='shock'?.055:.045),0,7);c.fill();c.stroke()}
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*sp),h*(hy-.005),w*.022,0,7);c.fill()}};
// ---------- Иван (своя рисовка): красная рубаха с поясом, синие штаны, соломенные волосы
const ivan=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.25;
 for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=26;c.beginPath();c.moveTo(w*(.5+s*.08),h*.7);c.lineTo(w*(.5+s*.1),h*.95);c.stroke();c.strokeStyle='#3a5ab8';c.lineWidth=14;c.stroke();c.fillStyle='#6a4a2a';c.fillRect(w*(.5+s*.1)-w*.06,h*.94,w*.12,h*.045)}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#e83a2a';c.beginPath();c.moveTo(w*.3,h*.42);c.lineTo(w*.7,h*.42);c.lineTo(w*.74,h*.74);c.lineTo(w*.26,h*.74);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd23f';c.fillRect(w*.27,h*.6,w*.46,h*.035);c.strokeRect(w*.27,h*.6,w*.46,h*.035);c.fillStyle='#ffd23f';c.fillRect(w*.47,h*.43,w*.06,h*.12);
 const up=mood==='hold';for(const s of[-1,1]){const yy=(up&&s>0)?.2:(mood==='shock'?.36:.7);c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.18),h*.45);c.lineTo(w*(.5+s*.3),h*yy);c.stroke();c.strokeStyle='#e83a2a';c.lineWidth=11;c.stroke();c.fillStyle='#f2c8a0';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*.3),h*yy,w*.04,0,7);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#f2c8a0';c.beginPath();c.arc(w*hx,h*hy,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle='#f0d060';c.beginPath();c.arc(w*hx,h*(hy-.01),w*.21,PI*1.02,PI*1.98);c.lineTo(w*(hx+.21),h*(hy+.02));c.lineTo(w*(hx-.21),h*(hy+.02));c.closePath();c.fill();c.stroke();
 c.fillStyle='#f08a7a';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.12),h*(hy+.07),w*.03,0,7);c.fill()}
 eyes(c,w,h,hx,hy+.035,mood,.075);c.lineWidth=8;
 if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.11),w*.045,h*.03,0,0,7);c.fill();c.stroke()}else{c.beginPath();c.arc(w*hx,h*(hy+.08),w*.07,PI*.15,PI*.85);c.stroke()}};
// ---------- Конёк-Горбунок (своя рисовка): маленький, два горба, длинные уши
const konek=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.3;const F='#c8925a';
 for(const s of[-1,1])for(const k of[.12,.25]){c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.moveTo(w*(.5+s*k),h*.72);c.lineTo(w*(.5+s*k),h*.95);c.stroke();c.strokeStyle=F;c.lineWidth=10;c.stroke();c.fillStyle=INK;c.fillRect(w*(.5+s*k)-w*.035,h*.94,w*.07,h*.04)}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#a8703a';for(const s of[-1,1]){c.beginPath();c.arc(w*(.5+s*.16),h*.56,w*.11,PI,0);c.fill();c.stroke()}
 c.fillStyle=F;c.beginPath();c.ellipse(w*.5,h*.66,w*.33,h*.12,0,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){c.save();c.translate(w*(hx+s*.1),h*(hy-.1));c.rotate(s*.25);c.fillStyle=F;c.beginPath();c.ellipse(0,-h*.12,w*.05,h*.14,0,0,7);c.fill();c.stroke();c.fillStyle='#f4b6a8';c.beginPath();c.ellipse(0,-h*.12,w*.022,h*.1,0,0,7);c.fill();c.restore()}
 c.fillStyle='#6a3a1a';c.beginPath();c.ellipse(w*hx,h*(hy-.12),w*.08,h*.05,0,0,7);c.fill();c.stroke();
 c.fillStyle=F;c.beginPath();c.ellipse(w*hx,h*hy,w*.17,h*.13,0,0,7);c.fill();c.stroke();
 c.fillStyle='#e8b888';c.beginPath();c.ellipse(w*hx,h*(hy+.08),w*.11,h*.06,0,0,7);c.fill();c.stroke();c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.04),h*(hy+.075),w*.015,0,7);c.fill()}
 eyes(c,w,h,hx,hy-.02,mood,.07);c.lineWidth=8;
 if(mood==='talk'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.115),w*.04,h*.018,0,0,7);c.fill();c.stroke()}};
// ---------- перо Жар-птицы
const featherDraw=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=10;const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,'#ff5a1a');g.addColorStop(.5,'#ffb21a');g.addColorStop(1,'#fff27a');c.fillStyle=g;
 c.beginPath();c.moveTo(w*.5,h*.98);c.quadraticCurveTo(w*.05,h*.55,w*.42,h*.04);c.quadraticCurveTo(w*.95,h*.45,w*.5,h*.98);c.fill();c.stroke();c.strokeStyle='#c83a1a';c.lineWidth=7;c.beginPath();c.moveTo(w*.5,h*.98);c.quadraticCurveTo(w*.48,h*.5,w*.44,h*.08);c.stroke();
 c.fillStyle='#3aa8ff';c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.ellipse(w*.47,h*.25,w*.09,h*.06,0,0,7);c.fill();c.stroke()};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const CH={iv:mk(ivan,['happy','shock','hold'],1.3,2.1),kn:mk(konek,['talk','happy'],1.4,1.5)};
const FE=drawn(.45,1.0,featherDraw);scene.add(FE);FE.visible=false;
const BB=[...Object.values(CH.iv),...Object.values(CH.kn),FE];
const put=(who,md,x,z,t,y=0,bob=1,full=false)=>{const m=CH[who][md];m.visible=true;m.userData.full=full;m.position.set(x,y+Math.abs(Math.sin(t*3.2+(who==='kn'?1.1:0)))*.03*bob,z)};
const glowT=canvasTex(256,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,220,120,1)');g.addColorStop(1,'rgba(255,140,20,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
const glow=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:glowT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(glow);glow.visible=false;
const featherAt=(x,y,z,t,full=false,s=1)=>{FE.visible=true;FE.userData.full=full;FE.position.set(x,y+Math.sin(t*2.2)*.04,z);FE.scale.setScalar(s);glow.visible=true;glow.position.set(x,y+.5*s,z+.02);glow.quaternion.copy(cam.quaternion);glow.scale.setScalar(s*(1+Math.sin(t*5)*.06))};
// ---------- 1. стол с телефоном (вид сверху), счета, коробка «приза»
const gP=new THREE.Group();
const wood=canvasTex(1024,1024,(c,w,h)=>{const R=rng(73);for(let i=0;i<8;i++){const x=i*w/8,v=R()*26;c.fillStyle=`rgb(${150+v},${100+v*.7},${60+v*.4})`;c.fillRect(x,0,w/8,h);c.strokeStyle='rgba(50,25,10,.75)';c.lineWidth=4;c.strokeRect(x,-5,w/8,h+10)}},{wrap:true});wood.repeat.set(6,6);
gP.add(Object.assign(plane(40,40,lam('#fff',{map:wood}),0,0,0,-PI/2),{receiveShadow:true}));
const scr=(lines,bg)=>canvasTex(440,840,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(0,0,w,60);c.textAlign='center';c.textBaseline='middle';lines.forEach(([t,s,y,col])=>{c.fillStyle=col;c.font=`800 ${s}px Pop`;c.fillText(t,w/2,h*y,w-40)})});
const SC={win:scr([['ПРИЗ',96,.28,'#fff'],['ВЫ',80,.5,'#ffd23f'],['ВЫИГРАЛИ!',70,.6,'#ffd23f'],['ОПЛАТИТЕ',44,.76,'#fff'],['ДОСТАВКУ',44,.83,'#fff']],'#2a3ac8'),
 pay:scr([['ОПЛАТИТЕ',58,.3,'#fff'],['ЕЩЁ',64,.48,'#ffd23f'],['И ЕЩЁ',64,.6,'#ffd23f'],['И ЕЩЁ…',64,.72,'#ffd23f']],'#c8302a')};
const phone=new THREE.Group();phone.add(box(2.2,.14,4.2,'#15131a',0,.07,0));const pScr=plane(1.96,3.8,new THREE.MeshBasicMaterial({map:SC.win}),0,.15,0,-PI/2);phone.add(pScr);phone.traverse(o=>{if(o.isMesh)o.castShadow=true});gP.add(phone);
const bill=(a,b,x,z,r)=>{const m=plane(1.7,1.1,new THREE.MeshBasicMaterial({map:label(340,220,'#fff6e8',[{t:a,s:40,y:.32,c:'#15131a'},{t:b,s:84,y:.7,c:'#c8302a'}],{border:INK,bw:8})}),x,.2,z,-PI/2);m.rotation.z=r;gP.add(m);return m};
const BL=[bill('ДОСТАВКА','10',-2.4,-1.1,.15),bill('НАЛОГ','30',2.4,-.2,-.12),bill('СТРАХОВКА','20',-2.3,1.3,-.1)];const BLz=BL.map(b=>b.position.clone());
const total=plane(2.4,1.0,new THREE.MeshBasicMaterial({map:label(480,200,'#ffd23f',[{t:'ИТОГО 60',s:96,y:.55,c:'#15131a'}],{border:INK,bw:10})}),2.3,.22,1.9,-PI/2);gP.add(total);
const gift=new THREE.Group();gift.position.set(0,0,-6);const GR='#c8302a';gift.add(box(1.6,.08,1.6,GR,0,.04,0),box(1.6,1.1,.08,GR,0,.55,.76),box(1.6,1.1,.08,GR,0,.55,-.76),box(.08,1.1,1.6,GR,.76,.55,0),box(.08,1.1,1.6,GR,-.76,.55,0));gift.add(box(.2,1.12,1.64,'#ffd23f',0,.55,0));
const lid=new THREE.Group();lid.add(box(1.75,.22,1.75,GR,0,0,0),box(.22,.24,1.78,'#ffd23f',0,0,0));lid.position.y=1.2;gift.add(lid);gift.traverse(o=>{if(o.isMesh)o.castShadow=true});gP.add(gift);
const deb=[];for(let i=0;i<16;i++){const m=box(.16,.16,.16,i%2?'#c8302a':'#ffd23f',0,0,0);m.visible=false;gP.add(m);deb.push(m)}
gP.add(new THREE.HemisphereLight('#fff','#8a7a6a',3.0));sunRig(gP,[-5,22,6],[0,0,-1],'#fff1d9',2.4,12);addSet('desk2',gP);
const desk=(t,{s='win',bills=[99,99,99],tot=0,open=-1,boom=-1,bg='#2a2a48'}={})=>{gP.visible=true;scene.background=new THREE.Color(bg);pScr.material.map=SC[s];
 BL.forEach((b,i)=>{const k=ss(bills[i],bills[i]+.35,t);b.visible=k>0;b.position.set(BLz[i].x,lerp(3,.2+i*.01,k),BLz[i].z)});total.visible=tot>0;
 const ko=open>=0?ss(open,open+.5,t):0;lid.position.set(ko*1.4,1.2+ko*2.2,ko*-.6);lid.rotation.set(ko*-1.2,0,ko*1.6);
 deb.forEach((m,i)=>{const R=rng(500+i);const k=boom>=0?t-boom:-1;m.visible=k>0&&k<1.4;if(m.visible){m.position.set((R()-.5)*k*5,1.2+k*(2+R()*3)-6*k*k,-6+(R()-.5)*k*4);m.rotation.set(k*9*R(),k*7,0)}})};
// ---------- 2. ночное поле: холмы, звёзды, светящееся перо
const gF=new THREE.Group();
const nightT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#2a4a5a';c.fillRect(0,0,w,h);const R=rng(7);for(let i=0;i<260;i++){c.strokeStyle=`rgba(20,${50+R()*40},50,.6)`;c.lineWidth=3;const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(R()-.5)*8,y-12);c.stroke()}},{wrap:true});nightT.repeat.set(30,30);
gF.add(Object.assign(plane(300,300,lam('#fff',{map:nightT}),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<9;i++){const R=rng(40+i);const hl=new THREE.Mesh(new THREE.SphereGeometry(6+R()*5,16,10),lam(i%2?'#1f3a4a':'#24424e',{flatShading:true}));hl.scale.y=.35;hl.position.set((R()-.5)*70,-.5,-25-R()*30);gF.add(hl)}
const starG=new THREE.BufferGeometry();const sp=[];const RS=rng(99);for(let i=0;i<400;i++){const a=RS()*PI*2,e=.1+RS()*1.2,r=80;sp.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r)}starG.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));gF.add(new THREE.Points(starG,new THREE.PointsMaterial({color:'#fff6d0',size:.5,sizeAttenuation:true})));
const moon=new THREE.Mesh(new THREE.CircleGeometry(4,32),new THREE.MeshBasicMaterial({color:'#fff3c0'}));moon.position.set(-18,22,-60);gF.add(moon);
for(let i=0;i<10;i++){const R=rng(600+i);const s=i%2?1:-1;const tr=new THREE.Group();tr.add(cyl(.15,1.4,'#3a2a2a',0,.7,0));const cr=new THREE.Mesh(new THREE.ConeGeometry(1.0+R()*.4,3,7),lam('#1a3a3a',{flatShading:true}));cr.position.y=2.6;tr.add(cr);tr.position.set(s*(5+R()*10),0,-4-R()*16);tr.traverse(o=>{if(o.isMesh)o.castShadow=true});gF.add(tr)}
const fLight=new THREE.PointLight('#ffb84a',8,9,1.4);fLight.position.set(0,1.0,0);fLight.castShadow=false;gF.add(fLight);
gF.add(new THREE.HemisphereLight('#a8c0ff','#2a3a4a',2.6));sunRig(gF,[-10,18,8],[0,0,-2],'#c8d8ff',1.6,16);addSet('field',gF);
const field=(t,{lamp=1}={})=>{gF.visible=true;scene.background=new THREE.Color('#141c44');fLight.intensity=8*lamp};
// ---------- 3. царские палаты
const rP=K.room('rP','#c8a040');
const throne=new THREE.Group();throne.position.set(1.6,0,-3.2);throne.add(box(1.3,.7,1.0,'#a8302a',0,.35,0),box(1.3,2.2,.25,'#a8302a',0,1.1,-.45),box(1.5,.2,.3,'#ffd23f',0,2.25,-.45));throne.traverse(o=>{if(o.isMesh)o.castShadow=true});rP.g.add(throne);
const crown=K.stand(1.0,.6,'#ffd23f',[{t:'ЦАРЬ',s:56,y:.56,c:'#15131a'}],1.6,2.8,-3.5);rP.g.add(crown);
const ord1=K.stand(1.7,1.2,'#fff3d0',[{t:'УКАЗ:',s:40,y:.22,c:'#a8302a'},{t:'ДОБУДЬ',s:46,y:.5,c:'#15131a'},{t:'ЖАР-ПТИЦУ',s:44,y:.78,c:'#15131a'}],-1.75,2.35,-3.95);rP.g.add(ord1);
const ord2=K.stand(1.7,1.2,'#fff3d0',[{t:'УКАЗ:',s:40,y:.22,c:'#a8302a'},{t:'ДОБУДЬ',s:46,y:.5,c:'#15131a'},{t:'ЦАРЬ-ДЕВИЦУ',s:40,y:.78,c:'#15131a'}],-2.95,2.35,-1.6,PI/2);rP.g.add(ord2);
const hall=(t,u=0,o1=0,o2=0)=>{resetRoom(rP);rP.col(u,'#a8302a');ord1.visible=o1>0;ord2.visible=o2>0};
// ---------- 4. правило
const tR=K.makeTable('tR','ПРАВИЛО',[['ПРИЗ НЕ ПРОСИТ ДЕНЕГ','настоящий выигрыш бесплатный'],['ПРОСЯТ ЗАПЛАТИТЬ?','это обман — закройте']],'#b58a5e');
const rule=(t,hl)=>{tR.g.visible=true;scene.background=new THREE.Color('#9ae0b8');tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set('#7dffb8')})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРИЗНАК ОБМАНА',0,9,-26,16,9,'#7dffb8');K.billboard(city.g,'ДАЛЬШЕ','КРИЧАЛ «ВОЛК!»',0,9,24,16,9,'#ffd23f');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const iz=T('Иван из сказки'),bs=T('бесплатное.'),kg=T('Конёк-Горбунок'),nb=T('не бери перо'),mn=T('много непокою'),iw=T('Иван взял.'),pb=T('пришли беды:'),zj=T('за самой Жар-птицей,'),ap=T('а потом'),zc=T('за Царь-девицей.'),d10=T('10.'),pn=T('Потом налог'),v30=T('30.'),ps=T('Потом страховка —'),v20=T('20.'),it=T('Итого 60,'),pn2=T('а приза нет.'),nv=T('настоящий выигрыш'),pd=T('Просят денег'),eo=T('это обман.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const shots=[
{id:'hook',t0:0,t1:iz,out:'whipR',f(t,u){field(t);put('iv','hold',0,0,t);featherAt(.38,1.75,.05,t,false,.9);camPath(u,[1.0,.9,4.6],[.5,1.0,3.6],[0,1.15,0],[0,1.2,0],[60,56],-.03);fx.draw=K.hook(['ВЫИГРАЛИ ПРИЗ?','ПЛАТИТЕ ЗА НЕГО?'],-1,iz-.05)}},
{id:'ivan',t0:iz,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){field(t);put('iv','hold',-.4,0,t);featherAt(-.02,1.75,.05,t,false,.9);put('kn','happy',1.2,.3,t);const a=lerp(-.8,-.15,u);cam.position.set(Math.sin(a)*8,lerp(6.5,2.0,ease(u)),Math.cos(a)*8);cam.lookAt(.2,1.2,0);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('БЕСПЛАТНОЕ?',bs-.1,S('s02')-.05,'#ffd23f',150,.13)}},
{id:'promise',t0:S('s02'),t1:kg,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'warn',t0:kg,t1:mn,in:'whipL',out:'whipUp',f(t,u){field(t);put('kn','talk',.6,.6,t);put('iv','happy',-1.0,-.2,t);featherAt(.1,0,-1.2,t,false,.8);camPath(u,[2.6,.7,3.6],[1.9,.8,2.9],[.4,.8,0],[.4,.85,0],[58,54],.02);fx.draw=K.big('НЕ БЕРИ ПЕРО!',nb,mn-.05,'#ff8a5a',140,.13)}},
{id:'feather',t0:mn,t1:iw,in:'whipUp',out:'whipR',f(t,u){field(t);featherAt(0,0,0,t,true,1.6);topv(u,-.6,.5,5.6,4.2,0,0,0,60);fx.draw=K.big('МНОГО НЕПОКОЮ',mn+.05,iw-.05,'#ffffff',130,.13)}},
{id:'take',t0:iw,t1:S('s04'),in:'whipR',out:'zoom',f(t,u){field(t);put('iv','hold',0,0,t);const k=ss(iw,iw+.5,t);featherAt(.38,lerp(0,1.75,k),.05,t,false,.9);camPath(u,[.9,.6,3.2],[.5,.9,2.6],[0,1.3,0],[.1,1.5,0],[60,56],-.02);fx.draw=K.big('ВЗЯЛ',iw+.1,S('s04')-.05,'#ffd23f',220,.13)}},
{id:'hall',t0:S('s04'),t1:zj,in:'zoom',out:'whipL',f(t,u){hall(t,ss(S('s04'),pb+.4,t)*.6);put('iv','happy',-.4,-1.4,t);camPath(u,[0,3.4,3.6],[.3,1.6,2.8],[.6,1.2,-2.8],[.6,1.3,-2.8],[60,56],0);fx.draw=K.big('БЕДЫ',pb,zj-.05,'#ff5a3a',220,.13)}},
{id:'order1',t0:zj,t1:ap,in:'whipL',out:'whipR',f(t,u){hall(t,.6,1);camPath(u,[.4,1.7,2.4],[-.6,2.1,.4],[-1.7,2.2,-3.95],[-1.75,2.35,-3.95],[58,50],.02);fx.draw=K.big('ЖАР-ПТИЦУ!',zj+.1,ap-.05,'#ffd23f',150,.13)}},
{id:'order2',t0:ap,t1:S('s05'),in:'whipR',out:'zoom',f(t,u){hall(t,.85,1,1);linPath(u,[1.6,1.6,2.6],[.6,2.0,1.0],[-2.95,2.2,-1.6],[-2.95,2.35,-1.6],[58,52],-.02);fx.draw=K.big('ЦАРЬ-ДЕВИЦУ!',zc,S('s05')-.05,'#ff5a3a',140,.13)}},
{id:'scam',t0:S('s05'),t1:S('s06'),in:'zoom',out:'whipUp',f(t,u){desk(t);camPath(u,[0,1.6,4.6],[0,3.4,3.0],[0,0,0],[0,0,.2],[58,56],.02);fx.draw=K.big('МОШЕННИКИ',S('s05')+.05,S('s06')-.05,'#ff5a3a',150,.13)}},
{id:'bill1',t0:S('s06'),t1:pn,in:'whipUp',out:'whipL',f(t,u){desk(t,{s:'pay',bills:[d10-.3,99,99]});topv(u,-.3,.15,9.6,8.6,0,0,.3,60);fx.draw=K.big('ДОСТАВКА 10',d10-.2,pn-.05,'#ffffff',140,.13)}},
{id:'bill2',t0:pn,t1:ps,in:'whipL',out:'whipR',f(t,u){desk(t,{s:'pay',bills:[-9,v30-.3,99]});topv(u,.15,-.2,9.0,8.4,.4,0,.1,60);fx.draw=K.big('+30 НАЛОГ',v30-.2,ps-.05,'#ff8a5a',150,.13)}},
{id:'bill3',t0:ps,t1:it,in:'whipR',out:'whipUp',f(t,u){desk(t,{s:'pay',bills:[-9,-9,v20-.3]});topv(u,-.2,.3,8.8,9.8,0,0,.3,60);fx.draw=K.big('+20 СТРАХОВКА',v20-.2,it-.05,'#ff8a5a',130,.13)}},
{id:'boom',t0:it,t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){const h=t-(pn2+.1);desk(t,{s:'pay',bills:[-9,-9,-9],tot:1,open:pn2-.1,boom:pn2+.1,bg:'#3a1a2a'});camPath(u,[1.6,2.8,-1.4],[.8,3.4,-2.6],[0,.6,-6],[0,.5,-6],[60,56],-.02);shake(t,pn2+.1,.3,.7);if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.6,-5.2],a:clamp(h*3),seed:73}}fx.draw=K.big(t<pn2?'−60':'ПРИЗА НЕТ',it+.05,S('s07')-.05,'#ff5a3a',t<pn2?280:170,.13)}},
{id:'rule',t0:S('s07'),t1:pd,in:'whipL',out:'zoom',f(t,u){rule(t,[t>nv-.1,0]);topv(u,-.4,.25,10.6,9.0,.6,0,0,60);fx.draw=K.big('ПРИЗ БЕСПЛАТНЫЙ',nv,pd-.05,'#ffffff',112,.13)}},
{id:'fraud',t0:pd,t1:S('s08'),in:'zoom',out:'whipUp',f(t,u){rule(t,[0,1]);topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['ПРОСЯТ ДЕНЕГ?','ЭТО ОБМАН'],pd+.05,S('s08')-.05,['#ffffff','#ff5a3a'])}},
{id:'next',t0:S('s08'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){field(t,{lamp:.4});put('iv','happy',-.7,1.6,t);put('kn','happy',.8,1.7,t);camPath(u,[1.0,1.0,7.0],[.2,1.1,6.0],[0,1.1,1.2],[0,1.15,1.2],[56,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>m.visible=false);glow.visible=false;f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
