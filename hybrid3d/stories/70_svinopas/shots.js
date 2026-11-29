import {kit} from '/lib_ru.js';
// 70 Свинопас (Андерсен): цена покупки в часах работы; зарабатываете 5 в час — наушники за 100 = 20 часов = 2,5 рабочих дня; правило: перед покупкой разделите цену на свой час
// Цветовая идея: розовый дворец → золото горшочка и трещотки → холодный синий часов → тревожный красный «20 часов» → спокойный зелёный правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// общие черты лица
const eyes=(c,w,h,hx,hy,mood)=>{c.lineWidth=9;c.strokeStyle=INK;c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.08),h*(hy-.01),w*(mood==='shock'?.055:.045),0,7);c.fill();c.stroke()}
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.08+(mood==='sly'?.015:0)),h*(hy-.005),w*.022,0,7);c.fill()}
 if(mood==='sly'){for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.13),h*(hy-.055));c.lineTo(w*(hx+s*.04),h*(hy-.04));c.stroke()}}
 c.lineWidth=10;if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.085),w*.045,h*.035,0,0,7);c.fill();c.stroke()}
 else if(mood==='want'){c.beginPath();c.arc(w*hx,h*(hy+.06),w*.05,PI*.1,PI*.9);c.stroke();c.fillStyle='#e8322a';for(const s of[-1,1]){c.save();c.translate(w*(hx+s*.08),h*(hy-.01));c.beginPath();c.arc(-w*.012,-h*.004,w*.014,0,7);c.arc(w*.012,-h*.004,w*.014,0,7);c.fill();c.restore()}}
 else{c.beginPath();c.arc(w*hx,h*(hy+.05),w*.065,PI*.15,PI*.85);c.stroke()}
 c.fillStyle='rgba(255,90,110,.45)';for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.14),h*(hy+.04),w*.03,0,7);c.fill()}};
// ---------- Принцесса (своя рисовка): большая голова, золотая корона, рыжие локоны, розовое платье
const princess=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.27;
 c.fillStyle='#ff7ab0';c.beginPath();c.moveTo(w*.5,h*.46);c.lineTo(w*.18,h*.96);c.lineTo(w*.82,h*.96);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd23f';c.fillRect(w*.3,h*.8,w*.4,h*.03);c.strokeRect(w*.3,h*.8,w*.4,h*.03);
 const up=mood==='shock'?1:0;for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.09),h*.52);c.lineTo(w*(.5+s*(up?.3:.24)),h*(up?.38:.7));c.stroke();c.strokeStyle='#ffd8b8';c.lineWidth=11;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#c8501a';c.beginPath();c.ellipse(w*hx,h*(hy+.03),w*.3,h*.2,0,0,7);c.fill();c.stroke();
 c.fillStyle='#ffd8b8';c.beginPath();c.arc(w*hx,h*hy,w*.23,0,7);c.fill();c.stroke();
 c.fillStyle='#c8501a';c.beginPath();c.ellipse(w*hx,h*(hy-.09),w*.2,h*.05,0,PI,0);c.fill();
 c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w*(hx-.15),h*(hy-.12));for(let i=0;i<=4;i++){c.lineTo(w*(hx-.15+i*.075),h*(hy-(i%2?.17:.22)));}c.lineTo(w*(hx+.15),h*(hy-.12));c.closePath();c.fill();c.stroke();
 c.fillStyle='#e8322a';c.beginPath();c.arc(w*hx,h*(hy-.16),w*.022,0,7);c.fill();
 eyes(c,w,h,hx,hy,mood)};
// ---------- Свинопас (принц в лохмотьях): бурая шапка, заплатки, хитрая улыбка
const herd=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.27;
 for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=24;c.beginPath();c.moveTo(w*(.5+s*.08),h*.78);c.lineTo(w*(.5+s*.1),h*.97);c.stroke();c.strokeStyle='#5a4a3a';c.lineWidth=12;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#8a6a3a';c.beginPath();c.moveTo(w*.3,h*.47);c.lineTo(w*.7,h*.47);c.lineTo(w*.74,h*.8);c.lineTo(w*.26,h*.8);c.closePath();c.fill();c.stroke();
 c.fillStyle='#b08a50';c.fillRect(w*.36,h*.6,w*.1,h*.06);c.strokeRect(w*.36,h*.6,w*.1,h*.06);c.fillStyle='#6a8a5a';c.fillRect(w*.56,h*.68,w*.09,h*.05);c.strokeRect(w*.56,h*.68,w*.09,h*.05);
 for(const s of[-1,1]){c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.17),h*.5);c.lineTo(w*(.5+s*.26),h*(mood==='happy'?.4:.68));c.stroke();c.strokeStyle='#ffd8b8';c.lineWidth=11;c.stroke()}c.strokeStyle=INK;c.lineWidth=11;
 c.fillStyle='#ffd8b8';c.beginPath();c.arc(w*hx,h*hy,w*.23,0,7);c.fill();c.stroke();
 c.fillStyle='#6a4a2a';c.beginPath();c.ellipse(w*hx,h*(hy-.1),w*.25,h*.07,-.1,PI*1.02,PI*1.98);c.fill();c.stroke();c.beginPath();c.ellipse(w*(hx+.05),h*(hy-.115),w*.2,h*.03,-.1,0,7);c.fill();c.stroke();
 c.fillStyle='#8a5a2a';c.beginPath();c.arc(w*hx,h*(hy+.17),w*.12,PI*.1,PI*.9);c.fill();
 eyes(c,w,h,hx,hy,mood)};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const CH={pr:mk(princess,['happy','want','shock','sly'],1.5,2.1),sw:mk(herd,['sly','happy'],1.5,2.1)};
const BB=[...Object.values(CH.pr),...Object.values(CH.sw)];
const put=(who,md,x,z,t,y=0,bob=1)=>{const m=CH[who][md];m.visible=true;m.position.set(x,y+Math.abs(Math.sin(t*3.4+(who==='sw'?1.3:0)))*.03*bob,z)};
// ---------- предметы: горшочек с бубенчиками, трещотка, наушники, сердечки
const mkPot=()=>{const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.3,.22,.42,24),lam('#b8642a'));p.position.y=.21;p.castShadow=true;g.add(p);g.add(cyl(.33,.06,'#8a4a1a',0,.43,0));
 for(let i=0;i<8;i++){const a=i/8*PI*2;const b=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),new THREE.MeshPhongMaterial({color:'#ffd23f',emissive:'#5a4000',shininess:90}));b.position.set(Math.cos(a)*.34,.4,Math.sin(a)*.34);b.castShadow=true;g.add(b)}
 g.add(cyl(.27,.02,'#3a1a0a',0,.465,0));const st=new THREE.Mesh(new THREE.TorusGeometry(.12,.025,8,20,PI),lam('#8a4a1a'));st.position.y=.46;g.add(st);return g};
const mkRattle=()=>{const g=new THREE.Group();g.add(cyl(.05,.6,'#c89a5a',0,.3,0));const gear=cyl(.22,.1,'#ffd23f',0,.72,0);gear.rotation.z=PI/2;g.add(gear);g.add(box(.08,.08,.5,'#e8762a',0,.72,.2));g.add(box(.3,.36,.12,'#c8402a',0,.72,-.12));g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g};
const mkPhones=()=>{const g=new THREE.Group();const band=new THREE.Mesh(new THREE.TorusGeometry(.32,.05,10,24,PI),lam('#2a2a3a'));band.position.y=.32;g.add(band);for(const s of[-1,1]){const c=cyl(.14,.12,'#ff5a8a',s*.32,.3,0);c.rotation.z=PI/2;g.add(c)}g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g};
const heartTex=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#ff3a6a';c.strokeStyle=INK;c.lineWidth=14;c.beginPath();c.moveTo(w/2,h*.85);c.bezierCurveTo(w*.05,h*.5,w*.15,h*.1,w/2,h*.32);c.bezierCurveTo(w*.85,h*.1,w*.95,h*.5,w/2,h*.85);c.fill();c.stroke()});
const hearts=[];for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.28,.28),new THREE.MeshBasicMaterial({map:heartTex,transparent:true,alphaTest:.05,side:THREE.DoubleSide}));m.visible=false;scene.add(m);hearts.push(m)}
const showHearts=(n,t,cx,cy,cz)=>{const R=rng(5);hearts.forEach((m,i)=>{const a=R()*PI*2,r=.4+R()*1.1,sp=.6+R()*.8;const vis=i<n;m.visible=vis;if(!vis)return;m.position.set(cx+Math.cos(a+t*sp*.4)*r,cy+R()*1.4+Math.sin(t*sp*2+i)*.08,cz+Math.sin(a+t*sp*.4)*r*.4);m.lookAt(cam.position)})};
// ---------- 1. зал дворца (хук): телефон на постаменте, табличка «? ЧАСОВ»
const rP=K.room('rP','#d87aa8');
const ped=box(.8,1.0,.8,'#ffd23f',1.1,.5,-2.2);rP.g.add(ped);const phone=new THREE.Group();phone.position.set(1.1,1.0,-2.2);phone.add(box(.5,.9,.08,'#15131a',0,.45,0));phone.add(plane(.42,.8,new THREE.MeshBasicMaterial({color:'#5ab0ff'}),0,.46,.045));rP.g.add(phone);
rP.g.add(K.stand(1.3,.55,'#ffffff',[{t:'? ЧАСОВ',s:64,y:.55,c:'#15131a'}],1.1,.55,-1.78));
const hall=(t,u=0)=>{resetRoom(rP);rP.col(u,'#ffb0d0')};
// ---------- 2. двор дворца: трава, дворец, свинарник, пень
const gC=new THREE.Group();
const grassT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#7ac85a';c.fillRect(0,0,w,h);const R=rng(70);for(let i=0;i<300;i++){c.strokeStyle=`rgba(40,${110+R()*50},40,.5)`;c.lineWidth=3;const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(R()-.5)*8,y-10);c.stroke()}},{wrap:true});grassT.repeat.set(40,40);
gC.add(Object.assign(plane(200,200,lam('#fff',{map:grassT}),0,0,0,-PI/2),{receiveShadow:true}));
const palace=new THREE.Group();palace.position.set(2,0,-16);palace.add(box(10,5,4,'#ffb0d0',0,2.5,0));for(const x of[-5.5,5.5,0]){palace.add(cyl(1.3,x?8:9.5,'#ff8ab8',x,x?4:4.75,1));const cn=new THREE.Mesh(new THREE.ConeGeometry(1.7,2.6,12),lam('#6a5ad8'));cn.position.set(x,(x?8:9.5)+1.3,1);cn.castShadow=true;palace.add(cn)}
for(let i=0;i<5;i++)palace.add(box(.9,1.4,.1,'#fff6d8',-3.6+i*1.8,2.8,2.06));palace.add(box(1.6,2.6,.1,'#7a3a5a',0,1.3,2.06));palace.traverse(o=>{if(o.isMesh)o.castShadow=true});gC.add(palace);
const sty=new THREE.Group();sty.position.set(-5.5,0,-6);sty.add(box(3.4,1.8,2.4,'#a8784a',0,.9,0));const sr=box(3.8,.15,2.8,'#6a4a2a',0,1.9,0);sr.rotation.z=.08;sty.add(sr);for(let i=0;i<8;i++)sty.add(box(.12,.8,.12,'#8a5a2a',-2+i*.6,.4,2));sty.add(box(4.6,.1,.1,'#8a5a2a',.1,.65,2));
for(let i=0;i<3;i++){const R=rng(40+i);const pig=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.4,16,12),lam('#ffa8c0'));b.scale.set(1.3,.85,.9);b.position.y=.38;pig.add(b);const sn=cyl(.12,.1,'#ff8aa8',.52,.42,0);sn.rotation.z=PI/2;pig.add(sn);pig.position.set(-1.2+i*1.2,0,2.8+R()*.6);pig.rotation.y=R()*2;pig.traverse(o=>{if(o.isMesh)o.castShadow=true});sty.add(pig)}
gC.add(sty);
const stump=cyl(.42,.5,'#8a5a2a',.25,.25,-1.3);gC.add(stump);const pot=mkPot();pot.position.set(.25,.5,-1.3);gC.add(pot);const rat=mkRattle();rat.position.set(.25,.5,-1.3);rat.rotation.z=-.3;gC.add(rat);
for(let i=0;i<14;i++){const R=rng(700+i);const s=i%2?1:-1;const tr=new THREE.Group();tr.add(cyl(.18,1.6,'#7a4a2a',0,.8,0));const cr=new THREE.Mesh(new THREE.SphereGeometry(1.1+R()*.5,10,8),lam(i%3?'#3a9a4a':'#2a8a3a',{flatShading:true}));cr.position.y=2.2;tr.add(cr);tr.position.set(s*(7+R()*10),0,-8-R()*14);tr.traverse(o=>{if(o.isMesh)o.castShadow=true});gC.add(tr)}
gC.add(new THREE.HemisphereLight('#fff6e8','#5a7a3a',3.1));sunRig(gC,[-9,18,10],[0,0,-1],'#fff1d0',2.6,16);addSet('court',gC);
const court=(t,{bg='#a8d8ff',pot:ps=1,rat:rs=0,grey=0}={})=>{gC.visible=true;scene.background=new THREE.Color(bg).lerp(new THREE.Color('#8a8a92'),grey);pot.visible=ps>0;rat.visible=rs>0;rat.children[1].rotation.x=t*6};
// ---------- 3. вид сверху: горшочек и трещотка на соломе
const gT=new THREE.Group();const strawT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#e8c060';c.fillRect(0,0,w,h);const R=rng(9);for(let i=0;i<400;i++){c.strokeStyle=`rgba(${150+R()*60},${110+R()*40},30,.6)`;c.lineWidth=3;const x=R()*w,y=R()*h,a=R()*3;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*30,y+Math.sin(a)*30);c.stroke()}},{wrap:true});strawT.repeat.set(8,8);
gT.add(Object.assign(plane(80,80,lam('#fff',{map:strawT}),0,0,0,-PI/2),{receiveShadow:true}));
const bigPot=mkPot();bigPot.scale.setScalar(4);gT.add(bigPot);const bigRat=mkRattle();bigRat.scale.setScalar(3.4);bigRat.rotation.x=-PI/2;bigRat.position.set(3.1,.6,1.2);gT.add(bigRat);
const t10=K.stand(2.2,1.1,'#ffffff',[{t:'10',s:150,y:.6,c:'#e8322a'}],-2.6,.05,-2.8);t10.rotation.x=-PI/2;gT.add(t10);
const t100=K.stand(2.6,1.1,'#ffd23f',[{t:'100',s:150,y:.6,c:'#e8322a'}],2.9,.05,-3.0);t100.rotation.x=-PI/2;gT.add(t100);
gT.add(new THREE.HemisphereLight('#fff','#8a6a2a',3.0));sunRig(gT,[-5,14,6],[0,0,0],'#fff1d9',2.5,8);addSet('potTop',gT);
const potTop=(t,{r=0}={})=>{gT.visible=true;scene.background=new THREE.Color('#c89a40');bigRat.visible=r>0;t100.visible=r>0;bigRat.scale.setScalar(3.4*Math.max(.001,r));bigRat.children[1].rotation.x=t*5};
// ---------- 4. огромный циферблат (часы жизни)
const gK=new THREE.Group();gK.add(Object.assign(plane(200,200,lam('#1a2a4a'),0,0,0,-PI/2),{receiveShadow:true}));
const dialT=canvasTex(1024,1024,(c,w,h)=>{c.fillStyle='#f6f2e6';c.beginPath();c.arc(w/2,h/2,w*.48,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=26;c.stroke();c.fillStyle=INK;c.font='800 110px Pop';c.textAlign='center';c.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*PI*2;c.fillText(String(i),w/2+Math.sin(a)*w*.37,h/2-Math.cos(a)*w*.37)}for(let i=0;i<60;i++){const a=i/60*PI*2;c.lineWidth=i%5?6:14;c.beginPath();c.moveTo(w/2+Math.sin(a)*w*.44,h/2-Math.cos(a)*w*.44);c.lineTo(w/2+Math.sin(a)*w*.47,h/2-Math.cos(a)*w*.47);c.stroke()}});
const dial=plane(8,8,new THREE.MeshLambertMaterial({map:dialT,transparent:true}),0,.02,0,-PI/2);dial.receiveShadow=true;gK.add(dial);gK.add(cyl(4.15,.3,'#c8a040',0,-.13,0));
const hMin=new THREE.Group();hMin.add(box(.22,.16,3.2,'#15131a',0,.3,-1.4));gK.add(hMin);const hHr=new THREE.Group();hHr.add(box(.32,.2,2.1,'#e8322a',0,.45,-.9));gK.add(hHr);gK.add(cyl(.3,.6,'#ffd23f',0,.3,0));
gK.traverse(o=>{if(o.isMesh&&o!==dial)o.castShadow=true});
gK.add(new THREE.HemisphereLight('#e6f0ff','#2a2a4a',3.0));sunRig(gK,[-6,18,8],[0,0,0],'#fff1d9',2.4,12);addSet('clock',gK);
const clock=(t,sp=1)=>{gK.visible=true;scene.background=new THREE.Color('#2a3a6a');hMin.rotation.y=-t*sp*2.2;hHr.rotation.y=-t*sp*.18};
// ---------- 5. 20 часов работы: кубики-часы в три ряда (8 + 8 + 4 = 2,5 рабочих дня)
const gH=new THREE.Group();gH.add(Object.assign(plane(200,200,lam('#24304a'),0,0,0,-PI/2),{receiveShadow:true}));
const HC=[];for(let i=0;i<20;i++){const tx=new THREE.MeshLambertMaterial({map:label(200,200,'#ffffff',[{t:String(i+1),s:110,y:.55,c:'#15131a'}],{border:INK,bw:10})});const sd=lam('#ffffff');const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.8,.8),[sd,sd,tx,sd,tx,sd]);b.castShadow=true;b.position.set(-1.5+(i%4)*1.0,.4,-3+Math.floor(i/4)*1.0+Math.floor(i/8)*.45);gH.add(b);HC.push(b)}
['ДЕНЬ 1','ДЕНЬ 2','½ ДНЯ'].forEach((s,i)=>{const l=K.stand(1.8,.6,'#ffd23f',[{t:s,s:72,y:.56,c:'#15131a'}],-3.3,.05,[-2.5,-.05,1.9][i]);l.rotation.x=-PI/2;gH.add(l)});
const coin=new THREE.Group();coin.add(cyl(.45,.12,'#ffd23f',0,.06,0));const cl=K.stand(.75,.75,'#ffd23f',[{t:'5',s:150,y:.56,c:'#15131a'}],0,.13,0);cl.rotation.x=-PI/2;coin.add(cl);coin.position.set(-3.3,0,-4.2);gH.add(coin);
gH.add(new THREE.HemisphereLight('#e6f0ff','#2a2a4a',3.2));sunRig(gH,[-6,18,8],[0,0,-1],'#fff1d9',2.4,12);addSet('hours',gH);
const hours=(t,{n=0,red=0}={})=>{gH.visible=true;scene.background=new THREE.Color('#2a3a6a');HC.forEach((b,i)=>{const k=clamp(n*20-i);b.position.y=.4+k*.18;b.material.forEach(m=>m.color.set(k>0?(red?'#ff7a6a':'#ffd8a0'):'#ffffff'))})};
// ---------- 6. лавка: наушники на постаменте, ценник 100 → «20 ЧАСОВ»
const rS=K.room('rS','#5a8ac8');
rS.g.add(box(1.0,1.1,1.0,'#f6f2e6',0,.55,-1.8));const hp=mkPhones();hp.position.set(0,1.1,-1.8);hp.scale.setScalar(1.4);rS.g.add(hp);
const tagA=K.stand(1.5,.8,'#ffffff',[{t:'ЦЕНА',s:52,y:.3,c:'#15131a'},{t:'100',s:96,y:.72,c:'#15131a'}],0,.9,-1.28);rS.g.add(tagA);
const tagB=K.stand(1.5,.8,'#ff5a3a',[{t:'= 20',s:80,y:.34,c:'#ffffff'},{t:'ЧАСОВ',s:66,y:.76,c:'#ffffff'}],0,.9,-1.28);rS.g.add(tagB);
const shop=(t,{u=0,red=0}={})=>{resetRoom(rS);rS.col(u,'#c8302a');tagA.visible=!red;tagB.visible=!!red;hp.rotation.y=Math.sin(t*1.2)*.3};
// ---------- 7. правило
const tR=K.makeTable('tR','ПРАВИЛО',[['ЦЕНА ÷ ТВОЙ ЧАС','= часы твоей работы'],['ГОТОВ ОТРАБОТАТЬ?','если нет — не покупай']],'#b58a5e');
const sHp=mkPhones();sHp.scale.setScalar(2.4);sHp.rotation.x=-PI/2;sHp.position.set(3.4,.4,-1.4);tR.g.add(sHp);
const rule=(t,hl)=>{tR.g.visible=true;scene.background=new THREE.Color('#9ae0b8');tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set('#7dffb8')})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- город: билборды
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРОСТОЙ СЧЁТ',0,9,-26,16,9,'#7dffb8');K.billboard(city.g,'ДАЛЬШЕ','ЛИСА И КОЗЁЛ',0,9,24,16,9,'#ffd23f');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const ko=T('который остановит'),pr0=T('Принцесса'),sv=T('Свинопас сделал'),gr=T('горшочек'),ip=T('и попросил'),p10=T('10 поцелуев.'),tr=T('А за трещотку —'),u100=T('уже 100.'),ng=T('не глядя —'),io=T('и осталась'),nsc=T('ни с чем.'),ndg=T('не деньгами,'),ach=T('а часами'),v5=T('5 в час.'),nau=T('Наушники за 100 —'),h20=T('это 20 часов'),d25=T('2,5 рабочих'),rz=T('разделите цену'),ns=T('на свой час.'),go=T('Готовы отработать'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const shots=[
{id:'hook',t0:0,t1:pr0,out:'whipR',f(t,u){hall(t);put('pr','want',-.7,-1.9,t);camPath(u,[-.2,1.2,3.4],[.1,1.15,2.6],[.3,1.1,-2.0],[.35,1.1,-2.0],[62,58],.03);fx.draw=K.hook(['СКОЛЬКО ЧАСОВ','СТОИТ ТЕЛЕФОН?'],-1,pr0-.05)}},
{id:'name',t0:pr0,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){court(t,{pot:0});put('pr','happy',-.4,-1.2,t);const a=lerp(-.7,-.15,u);cam.position.set(Math.sin(a)*9,lerp(7,3.2,ease(u)),-1.2+Math.cos(a)*9);cam.lookAt(0,1.5,-1.4);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('СКАЗКА АНДЕРСЕНА',pr0+.05,S('s02')-.05,'#ffd23f',120,.13)}},
{id:'promise',t0:S('s02'),t1:ko,in:'whipUp',out:'zoom',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'stop',t0:ko,t1:sv,in:'zoom',out:'whipR',f(t,u){shop(t);camPath(u,[1.6,1.0,3.6],[.6,1.3,2.6],[0,1.3,-1.8],[0,1.35,-1.8],[60,54],-.03);fx.draw=K.big('СТОП!',ko+.05,sv-.05,'#ff5a3a',230,.13)}},
{id:'herd',t0:sv,t1:gr,in:'whipR',out:'whipUp',f(t,u){court(t);put('sw','sly',-.8,-1.4,t);camPath(u,[1.8,.6,3.6],[.9,.75,2.6],[-.2,1.0,-1.3],[-.25,1.0,-1.3],[58,54],-.02);fx.tags=[{txt:'СВИНОПАС',t:sv+.2,xy:[.5,.14]}]}},
{id:'pot',t0:gr,t1:ip,in:'whipUp',out:'whipR',f(t,u){potTop(t);topv(u,-.6,.5,10,8.2,0,1,0,58);fx.draw=K.big('ГОРШОЧЕК',gr+.1,ip-.05,'#ffffff',170,.13)}},
{id:'ask10',t0:ip,t1:tr,in:'whipR',out:'whipUp',f(t,u){court(t);put('sw','happy',.9,-1.6,t);put('pr','want',-.9,-1.1,t);showHearts(Math.floor(ss(p10-.1,tr-.2,t)*10),t,-.9,1.6,-1.1);camPath(u,[-.4,.9,4.6],[0,1.0,3.6],[0,1.3,-1.3],[0,1.35,-1.3],[60,56],.02);fx.draw=K.big('10 ПОЦЕЛУЕВ',p10-.05,tr-.05,'#ff7ab0',140,.13)}},
{id:'rattle',t0:tr,t1:S('s04'),in:'whipUp',out:'whipL',f(t,u){potTop(t,{r:ss(tr,tr+.4,t)});topv(u,.4,-.3,11.5,10,1.5,.5,1,60);fx.draw=K.big(t<u100?'ТРЕЩОТКА':'100 ПОЦЕЛУЕВ',tr+.05,S('s04')-.05,t<u100?'#ffffff':'#ff7ab0',t<u100?170:140,.13)}},
{id:'pays',t0:S('s04'),t1:io,in:'whipL',out:'whipR',f(t,u){court(t,{pot:0,rat:1});put('sw','happy',.9,-1.6,t);put('pr','want',-.9,-1.1,t);showHearts(Math.floor(lerp(12,40,u)),t,-.9,1.6,-1.1);linPath(u,[-3.0,.8,3.6],[-1.4,.9,3.9],[-.4,1.3,-1.3],[.2,1.3,-1.3],[56,52],.02);fx.tags=[{txt:'НЕ ГЛЯДЯ',t:ng,xy:[.5,.14]}]}},
{id:'alone',t0:io,t1:S('s05'),in:'whipR',out:'zoom',f(t,u){court(t,{pot:0,rat:0,grey:ss(io,nsc,t)});put('pr','shock',-.3,-1.1,t,0,0);camPath(u,[0,.7,3.6],[0,1.8,5.6],[-.3,1.3,-1.1],[-.3,1.2,-1.1],[54,58],0);fx.draw=K.big('НИ С ЧЕМ',nsc-.05,S('s05')-.05,'#ffffff',180,.13)}},
{id:'clock',t0:S('s05'),t1:ach,in:'zoom',out:'whipUp',f(t,u){clock(t,1);topv(u,-.5,.4,11,9,0,0,0,60);fx.draw=K.big('НЕ ДЕНЬГАМИ',ndg,ach-.05,'#ffffff',150,.13)}},
{id:'clock2',t0:ach,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){clock(t,2.5);const a=lerp(.9,1.6,u);cam.position.set(Math.sin(a)*7,lerp(2.2,3.2,u),Math.cos(a)*7);cam.lookAt(0,0,0);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('ЧАСАМИ ЖИЗНИ',ach+.05,S('s06')-.05,'#ffd23f',140,.13)}},
{id:'wage',t0:S('s06'),t1:nau,in:'whipL',out:'whipR',f(t,u){hours(t,{n:0});coin.position.y=Math.abs(Math.sin(t*3))*.15;const a=lerp(-.3,.2,u);cam.position.set(-3.0+Math.sin(a)*2.5,lerp(6.5,4.5,ease(u)),-1.6+Math.cos(a)*2.5);cam.lookAt(-3.0,0,-3.8);cam.fov=56;cam.updateProjectionMatrix();fx.draw=K.big('5 В ЧАС',v5-.1,nau-.05,'#ffd23f',190,.13)}},
{id:'shop',t0:nau,t1:h20,in:'whipR',out:'whipUp',f(t,u){shop(t);camPath(u,[-1.8,1.5,3.2],[-.5,1.5,2.4],[0,1.3,-1.8],[0,1.3,-1.8],[58,54],.02);fx.draw=K.big('ЦЕНА 100',nau+.1,h20-.05,'#ffffff',160,.13)}},
{id:'boom',t0:h20,t1:d25,in:'whipUp',out:'whipL',f(t,u){const h=t-(h20+.15);shop(t,{u:ss(h20,h20+.4,t),red:t>h20+.1});camPath(u,[1.0,1.5,3.2],[.3,1.5,2.4],[0,1.3,-1.8],[0,1.3,-1.8],[60,56],-.02);shake(t,h20+.15,.35,.8);if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[.2,2.2,-1.5],a:clamp(h*3),seed:70}}fx.draw=K.big('20 ЧАСОВ',h20+.1,d25-.05,'#ff5a3a',220,.13)}},
{id:'days',t0:d25,t1:S('s07'),in:'whipL',out:'whipUp',f(t,u){hours(t,{n:ss(d25-.1,d25+1.0,t)});topv(u,-.15,.15,13.5,12.8,-1.0,0,.6,58);fx.draw=K.big('2,5 ДНЯ РАБОТЫ',d25+.05,S('s07')-.05,'#ffd8a0',140,.13)}},
{id:'rule',t0:S('s07'),t1:go,in:'whipUp',out:'zoom',f(t,u){rule(t,[t>rz-.1,0]);topv(u,-.4,.25,10.6,9.0,.6,0,0,60);fx.draw=K.big('ЦЕНА ÷ ЧАС',rz,go-.05,'#ffffff',170,.13)}},
{id:'ask',t0:go,t1:S('s08'),in:'zoom',out:'whipUp',f(t,u){shop(t,{u:.2});put('pr','sly',-1.0,-1.5,t);camPath(u,[-1.2,1.0,4.4],[-.6,1.15,3.4],[-.4,1.3,-1.6],[-.4,1.35,-1.6],[58,54],-.02);fx.draw=K.hook(['ГОТОВЫ','ОТРАБОТАТЬ?'],go+.05,S('s08')-.05)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){court(t);put('pr','happy',-.9,-.6,t,0,2);put('sw','sly',.9,-1.0,t);camPath(u,[1.2,.9,5.2],[.3,1.05,4.2],[0,1.3,-.8],[0,1.35,-.8],[56,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>m.visible=false);hearts.forEach(m=>m.visible=false);f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
