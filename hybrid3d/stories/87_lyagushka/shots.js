import {kit} from '/lib_ru.js';
// 87 Лягушка-путешественница (Гаршин): утки несут лягушку на прутике, люди внизу ахают «кто придумал?», лягушка кричит «Я!» и падает;
// деньги: траты напоказ и покупки в кредит ради чужого восхищения; телефон за 1000 в кредит под 30% годовых на 2 года:
// платёж = 1000·0,025/(1−1,025^−24) ≈ 55,9, всего ≈ 1342 — больше 1300; восхищение — неделя, платежи — 2 года
// правило: если покупка нужна, чтобы кто-то увидел, — подожди месяц и купи на свои
// Цветовая идея: солнечный зелёный «полёта» → красный долга → спокойный голубой правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GRN='#5ac04a',PINK='#ff8ab8';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// лягушка (своя рисовка): зелёная, огромная голова с глазами сверху, лапки висят
const frog=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const hx=.5,hy=.34;const G='#5ac04a',G2='#3a9a3a';
 c.fillStyle=G2;for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.5+s*.12),h*.7);c.quadraticCurveTo(w*(.5+s*.2),h*.85,w*(.5+s*.16),h*.97);c.lineTo(w*(.5+s*.26),h*.97);c.stroke();
  c.beginPath();c.moveTo(w*(.5+s*.18),h*.56);c.lineTo(w*(.5+s*(mood==='fall'?.4:.3)),h*(mood==='fall'?.42:.68));c.stroke()}
 c.fillStyle=G;c.beginPath();c.ellipse(w*.5,h*.66,w*.2,h*.17,0,0,7);c.fill();c.stroke();
 c.fillStyle='#e8f8b0';c.beginPath();c.ellipse(w*.5,h*.69,w*.11,h*.11,0,0,7);c.fill();
 c.fillStyle=G;c.beginPath();c.ellipse(w*hx,h*hy,w*.3,h*.2,0,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){const ex=w*(hx+s*.15),ey=h*(hy-.14);c.fillStyle=G;c.beginPath();c.arc(ex,ey,w*.1,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.065,0,7);c.fill();c.lineWidth=6;c.stroke();
  c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='proud'?s*.0:0),ey+(mood==='sad'?h*.015:0),w*(mood==='fall'?.016:.03),0,7);c.fill();c.lineWidth=9;
  if(mood==='sad'){c.beginPath();c.moveTo(ex-s*w*.07,ey-h*.03);c.lineTo(ex+s*w*.07,ey-h*.07);c.stroke()}}
 c.fillStyle='#ff9aa8';c.globalAlpha=.6;for(const s of[-1,1]){c.beginPath();c.arc(w*(hx+s*.2),h*(hy+.05),w*.04,0,7);c.fill()}c.globalAlpha=1;
 if(mood==='hold'){c.fillStyle='#8a5a2a';c.fillRect(w*.38,h*(hy+.03),w*.24,h*.035);c.strokeRect(w*.38,h*(hy+.03),w*.24,h*.035);c.beginPath();c.moveTo(w*(hx-.12),h*(hy+.06));c.quadraticCurveTo(w*hx,h*(hy+.09),w*(hx+.12),h*(hy+.06));c.stroke()}
 else if(mood==='shout'||mood==='fall'){c.fillStyle='#a8202a';c.beginPath();c.ellipse(w*hx,h*(hy+.07),w*.13,h*.07,0,0,7);c.fill();c.stroke();c.fillStyle='#ff7a8a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.06,h*.03,0,0,7);c.fill()}
 else{c.beginPath();c.moveTo(w*(hx-.12),h*(hy+.06));c.quadraticCurveTo(w*hx,h*(hy+(mood==='sad'?.03:.11)),w*(hx+.12),h*(hy+.06));c.stroke()}};
// утка (своя рисовка): белая, оранжевый клюв, крылья вверх/вниз
const duck=(up)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#f4f4ee';c.beginPath();c.ellipse(w*.45,h*.6,w*.3,h*.17,-.1,0,7);c.fill();c.stroke();
 c.beginPath();c.moveTo(w*.18,h*.58);c.lineTo(w*.06,h*.5);c.lineTo(w*.14,h*.66);c.closePath();c.fill();c.stroke();
 c.fillStyle='#dcdcd4';c.beginPath();if(up){c.moveTo(w*.35,h*.55);c.quadraticCurveTo(w*.3,h*.12,w*.6,h*.08);c.quadraticCurveTo(w*.55,h*.35,w*.58,h*.55)}else{c.moveTo(w*.35,h*.6);c.quadraticCurveTo(w*.35,h*.95,w*.62,h*.98);c.quadraticCurveTo(w*.58,h*.78,w*.58,h*.62)}c.closePath();c.fill();c.stroke();
 c.fillStyle='#f4f4ee';c.beginPath();c.arc(w*.76,h*.42,w*.13,0,7);c.fill();c.stroke();
 c.fillStyle='#f0a020';c.beginPath();c.moveTo(w*.86,h*.4);c.lineTo(w*.99,h*.46);c.lineTo(w*.86,h*.5);c.closePath();c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.arc(w*.79,h*.39,w*.022,0,7);c.fill()};
const FR={};for(const md of['hold','shout','fall','sad','proud'])FR[md]=drawn(.9,.95,frog(md));
const DU=[[drawn(1.4,1.1,duck(1)),drawn(1.4,1.1,duck(0))],[drawn(1.4,1.1,duck(1)),drawn(1.4,1.1,duck(0))]];
const BB=[...Object.values(FR),...DU.flat()];BB.forEach(m=>{scene.add(m);m.visible=false});
// ---------- 1. стол сверху: коробка телефона, «В КРЕДИТ», лайки
const gT=new THREE.Group();
gT.add(Object.assign(plane(40,40,lam('#2a6a5a'),0,0,0,-PI/2),{receiveShadow:true}));
const boxTex=canvasTex(700,1100,(c,w,h)=>{c.fillStyle='#15151c';c.fillRect(0,0,w,h);c.strokeStyle='#ffffff';c.lineWidth=10;c.strokeRect(20,20,w-40,h-40);c.fillStyle='#3a3a4a';c.beginPath();c.roundRect(170,180,360,640,50);c.fill();c.fillStyle='#8fd3ff';c.beginPath();c.roundRect(195,215,310,570,30);c.fill();
 c.fillStyle='#fff';c.font='800 70px Pop';c.textAlign='center';c.textBaseline='middle';c.fillText('НОВИНКА',w/2,950)});
const pbox=box(2.8,.5,4.4,'#15151c',0,.25,0);pbox.castShadow=true;gT.add(pbox);const ptop=plane(2.8,4.4,lam('#fff',{map:boxTex}),0,.51,0,-PI/2);gT.add(ptop);
const kred=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.8),new THREE.MeshBasicMaterial({map:label(660,200,RED,[{t:'В КРЕДИТ',s:110,y:.55,c:'#ffffff'}],{border:INK,bw:12}),transparent:true}));kred.rotation.set(-PI/2,0,.2);kred.position.set(.9,.56,1.6);gT.add(kred);
const likeT=canvasTex(128,128,(c,w,h)=>{c.fillStyle=PINK;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.moveTo(64,110);c.bezierCurveTo(-10,60,30,0,64,36);c.bezierCurveTo(98,0,138,60,64,110);c.fill();c.stroke()},{transparent:true});
const likes=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.6,.6),new THREE.MeshBasicMaterial({map:likeT,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;gT.add(m);likes.push(m)}
gT.add(new THREE.HemisphereLight('#fff','#4a6a5a',2.8));sunRig(gT,[-5,24,6],[.5,0,0],'#fff4e0',2.2,10);addSet('tbl',gT);
const tbl=(t,bg='#1a4a3a')=>{gT.visible=true;scene.background=new THREE.Color(bg);likes.forEach((m,i)=>{const R=rng(40+i);const a=i/10*PI*2+t*.4;const r=2.6+R()*.8;m.position.set(Math.cos(a)*r*.8,.6+Math.sin(t*4+i)*.05,Math.sin(a)*r*1.1);m.scale.setScalar(.8+Math.abs(Math.sin(t*3+i))*.4)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 2. небо над деревней и прудом: утки несут лягушку
const gK=new THREE.Group();
gK.add(Object.assign(plane(300,300,lam('#8ad06a'),0,0,0,-PI/2),{receiveShadow:true}));
const FC=['#c8e070','#e8d070','#6ab04a','#a8d880'];for(let i=0;i<30;i++){const R=rng(200+i);const p=plane(6+R()*6,4+R()*5,lam(FC[i%4]),-60+R()*120,.02,-40+R()*60,-PI/2);p.receiveShadow=true;gK.add(p)}
const pond=new THREE.Group();const pw=new THREE.Mesh(new THREE.CircleGeometry(3.2,40),lam('#3a9ad8'));pw.rotation.x=-PI/2;pw.position.y=.04;pw.receiveShadow=true;pond.add(pw);
const rimm=new THREE.Mesh(new THREE.RingGeometry(3.2,3.6,40),lam('#b89a60'));rimm.rotation.x=-PI/2;rimm.position.y=.03;pond.add(rimm);
const pad=new THREE.Mesh(new THREE.CircleGeometry(.7,24,.3,PI*2-.6),lam('#2a8a3a'));pad.rotation.x=-PI/2;pad.position.set(.6,.06,.6);pond.add(pad);gK.add(pond);
const splash=[];for(let i=0;i<16;i++){const R=rng(600+i);const s=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),lam('#bfe8ff'));s.userData={v:[(R()-.5)*5,3+R()*4,(R()-.5)*5]};s.visible=false;gK.add(s);splash.push(s)}
for(let i=0;i<12;i++){const R=rng(300+i);const hh=1.6+R()*1.2;const hs=new THREE.Group();hs.add(box(2.4,hh,2.2,['#f0c040','#e86a4a','#4a9ad0','#f4f0e0'][i%4],0,hh/2,0));const rf=new THREE.Mesh(new THREE.ConeGeometry(1.9,1.2,4),lam('#8a3a2a'));rf.rotation.y=PI/4;rf.position.y=hh+.6;hs.add(rf);hs.position.set(-14+(i%6)*4.2+R(),0,-7-Math.floor(i/6)*4.5);hs.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gK.add(hs)}
for(let i=0;i<16;i++){const R=rng(700+i);const tr=new THREE.Group();tr.add(cyl(.15,1.2,'#6a4a2a',0,.6,0));const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(.8+R()*.4,1),lam('#3a9a4a',{flatShading:true}));cr.position.y=1.7;tr.add(cr);tr.position.set(-24+R()*48,0,4+R()*8);tr.traverse(m=>{if(m.isMesh)m.castShadow=true});gK.add(tr)}
const twig=cyl(.04,2.4,'#7a4a20',0,0,0);twig.rotation.z=PI/2;twig.castShadow=true;gK.add(twig);
const folk=[];for(let i=0;i<4;i++){const p=new Puppet(i%2?'woman':'man',1.7);scene.add(p.m);p.hide();folk.push(p)}
gK.add(new THREE.HemisphereLight('#fff','#7a9a5a',3.0));sunRig(gK,[-10,30,12],[0,0,0],'#fff0d0',2.5,30);addSet('sky',gK);
const FY=7.5;const flx=(t)=>-8+t*.75;
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const tf=T('и падает.');const PX=flx(tf)+.2;
const sky=(t,{mood='hold',ppl=0,bg='#9ad8ff',fallT=1e9,sat=0}={})=>{gK.visible=true;scene.background=new THREE.Color(bg);pond.position.set(PX,0,0);
 const x=flx(t),fl=Math.sin(t*9)>0?0:1;const by=FY+Math.sin(t*2)*.15;
 DU[0][fl].visible=true;DU[0][fl].position.set(x-1.1,by,0);DU[1][1-fl].visible=true;DU[1][1-fl].position.set(x+1.1,by+.1,0);
 twig.visible=true;twig.position.set(x,by+.55,.05);
 const h=t-fallT;if(sat){const m=FR.sad;m.visible=true;m.position.set(PX+.6,.06,.6)}
 else if(h<0){const m=FR[mood];m.visible=true;m.position.set(x+Math.sin(t*3)*.04,by+.55-.62,.08)}
 else if(h<1.0){const m=FR.fall;m.visible=true;const x0=flx(fallT);m.position.set(lerp(x0,PX,h),Math.max(0,by+.55-.62-4.9*h*h*1.6),.08)}
 splash.forEach(s=>{const k=h-.85;s.visible=!sat&&k>0&&k<1.2;if(!s.visible)return;const v=s.userData.v;s.position.set(PX+v[0]*k*.4,Math.max(.05,v[1]*k-4.9*k*k),v[2]*k*.4)});
 folk.forEach((p,i)=>{if(i>=ppl)return;p.pose(PX-3.2+i*1.9,4.2+(i%2)*.5,{expr:h>0?'shock':'smile',col:['#3a7ac8','#e8a020','#c8402a','#6a4fa3'][i],look:.4,aL:[i%2?2.3:.4,.3],aR:[i%2?.4:2.3,.3],blink:blink(t,i*.2)})})};
// ---------- 3. комната «напоказ»: новый телефон, лайки, потом пусто
const rS=K.room('rS87','#8ad06a');
const sgS=K.stand(3.2,.8,'#fff8e8',[{t:'СМОТРИТЕ ВСЕ!',s:84,y:.55,c:RED}],0,3.4,-3.92);rS.g.add(sgS);
const hearts=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map:likeT,transparent:true,depthWrite:false}));m.visible=false;rS.g.add(m);hearts.push(m)}
const hero=new Puppet('man',1.75);const fans=[new Puppet('woman',1.65),new Puppet('man',1.7),new Puppet('woman',1.7)];[hero,...fans].forEach(p=>{scene.add(p.m);p.hide()});
const show=(t,{fan=1,red=0,blue=0}={})=>{resetRoom(rS);rS.col(red,RED);if(blue>0)rS.col(blue,'#9ab8d8');
 hero.pose(0,-1.8,{expr:fan>.5?'smile':'shock',col:'#e8a020',aR:[fan>.5?2.3:1.0,.4],propR:'phone',aL:[.5,.3],blink:blink(t),talk:fan>.5?Math.abs(Math.sin(t*8))*.6:0});
 fans.forEach((p,i)=>{if(fan<=0)return;p.pose([-2.0,-1.1,2.0][i],.4,{expr:'smile',col:['#3aa860','#c86ab0','#2aa0b0'][i],aL:[1.8,.6],aR:[1.8,.6],blink:blink(t,i*.3)})});
 hearts.forEach((m,i)=>{const R=rng(90+i);const ph=(t*.5+R())%1;m.visible=fan>0;const k=i%3;m.position.set(lerp([-2.0,-1.1,2.0][k],0,ph)+Math.sin(t*3+i)*.2,1.7+ph*1.6,lerp(.4,-1.6,ph));m.scale.setScalar(Math.sin(ph*PI)+.01);m.lookAt(cam.position)})};
// ---------- 4. календарь 24 платежей (вид сверху)
const gC=new THREE.Group();
gC.add(Object.assign(plane(40,40,lam('#6a3a3a'),0,0,0,-PI/2),{receiveShadow:true}));
const calTex=canvasTex(900,1200,(c,w,h)=>{c.fillStyle='#f6f2e6';c.fillRect(0,0,w,h);c.fillStyle=INK;c.font='800 70px Pop';c.textAlign='center';c.textBaseline='middle';c.fillText('ПЛАТЕЖИ: 24 МЕСЯЦА',w/2,80,w-60);
 for(let i=0;i<24;i++){const cx=60+(i%4)*200,cy=160+Math.floor(i/4)*170;c.strokeStyle=INK;c.lineWidth=5;c.strokeRect(cx,cy,180,150);c.fillStyle='#8a8070';c.font='800 34px Pop';c.fillText('МЕС '+(i+1),cx+90,cy+30)}});
const cal=plane(4.5,6,lam('#fff',{map:calTex}),0,.03,0,-PI/2);cal.receiveShadow=true;gC.add(cal);
const stT=label(256,200,RED,[{t:'56',s:110,y:.55,c:'#ffffff'}],{border:INK,bw:10});
const stamps=[];for(let i=0;i<24;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.78,.6),new THREE.MeshBasicMaterial({map:stT,transparent:true}));m.rotation.set(-PI/2,0,(rng(30+i)()-.5)*.4);m.position.set((60+(i%4)*200+90-450)/200,.05,(160+Math.floor(i/4)*170+85-600)/200);m.visible=false;gC.add(m);stamps.push(m)}
gC.add(new THREE.HemisphereLight('#fff','#8a6a6a',2.8));sunRig(gC,[-5,24,6],[.5,0,0],'#fff1d9',2.2,10);addSet('cal',gC);
const calend=(t,k,bg='#4a1a1a')=>{gC.visible=true;scene.background=new THREE.Color(bg);stamps.forEach((m,i)=>{const on=clamp(k*24-i);m.visible=on>0;m.scale.setScalar(Math.max(.01,1+(1-on)*1.5))})};
// ---------- 5. цена 1000 и «отдашь 1342»
const gG=new THREE.Group();
gG.add(Object.assign(plane(140,140,lam('#ffe0d0'),0,0,0,-PI/2),{receiveShadow:true}));
const b1=box(1.6,1,1.6,GOLD,-1.6,.5,0),b2=box(1.6,1,1.6,RED,1.6,.5,0);[b1,b2].forEach(b=>{b.castShadow=true;gG.add(b)});
const l1=K.stand(2.4,.7,'#fff8e8',[{t:'ЦЕНА 1000',s:80,y:.55}],-1.6,.4,1.3);const l2=K.stand(2.6,.7,'#fff8e8',[{t:'ОТДАШЬ 1342',s:76,y:.55,c:RED}],1.6,.4,1.3);gG.add(l1,l2);
const ov=K.stand(3.2,1.2,RED,[{t:'+342',s:220,y:.55,c:'#ffffff'}],1.6,6.4,0);gG.add(ov);
const deb=[];for(let i=0;i<20;i++){const R=rng(870+i);const c=box(.2,.2,.2,R()<.5?RED:GOLD,0,0,0);c.userData={v:[(R()-.5)*6,3+R()*5,(R()-.5)*6],r:R()*9};c.visible=false;gG.add(c);deb.push(c)}
gG.add(new THREE.HemisphereLight('#fff','#9a8a6a',3.0));sunRig(gG,[-8,18,10],[0,0,0],'#ffe0b0',2.4,12);addSet('grow',gG);
const grow=(t,{k=0,big=0,boom=-1,bg='#ffd0c0'}={})=>{gG.visible=true;scene.background=new THREE.Color(bg);const h1=4,h2=4*1.342*clamp(k)+.01;b1.scale.y=h1;b1.position.y=h1/2;b2.scale.y=h2;b2.position.y=h2/2;
 ov.visible=big>0;ov.scale.setScalar(Math.max(.01,big));deb.forEach(c=>{const h=t-boom;c.visible=boom>0&&h>0&&h<1.6;if(!c.visible)return;const v=c.userData.v;c.position.set(1.6+v[2]*h*.3,Math.max(.1,5.4+v[1]*h-4.9*h*h),v[0]*h);c.rotation.set(h*c.userData.r,h*3,0)})};
// ---------- 6. правило
const tR=K.makeTable('tR87','ПРАВИЛО',[['НУЖНО, ЧТОБЫ ВИДЕЛИ?','подожди месяц'],['КУПИ НА СВОИ','без кредита']],'#b58a5e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ЦЕНА «ВИДЕЛИ»',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','СКУПОЙ РЫЦАРЬ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const lg=T('Лягушка'),ln=T('Люди внизу ахают:'),kd=T('кто же'),lk=T('Лягушка кричит:'),ya=T('«Я!» —'),
 rt=T('рот открыл'),vs=T('восхищения —'),pv=T('и полетел вниз.'),
 p30=T('под 30%'),ot=T('отдашь'),b13=T('больше 1300.'),vh=T('Восхищение'),cn=T('через неделю,'),ap=T('а платежи —'),
 pm=T('подожди месяц'),ns=T('на свои.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:lg,out:'whipR',f(t,u){tbl(t);topv(u,-.3,.15,9.0,7.6,0,0,.3,60);fx.draw=K.hook(['ТЕЛЕФОН В КРЕДИТ,','ЧТОБЫ ВИДЕЛИ?'],-1,lg-.05,['#ffffff','#ffd23f'])}},
{id:'fable',t0:lg,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){sky(t);const x=flx(t);camPath(u,[x+3,FY+.6,6.4],[x+1.6,FY+.4,4.8],[x,FY+.2,0],[x,FY+.1,0],[56,52],-.03);fx.draw=K.big('СКАЗКА ГАРШИНА',lg,S('s02')-.05,'#ffd23f',130,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'carry',t0:S('s03'),t1:ln,in:'whipL',out:'whipUp',f(t,u){sky(t);const x=flx(t);const a=lerp(-.9,.4,u);cam.position.set(x+Math.sin(a)*5.5,FY+lerp(2.2,.6,ease(u)),Math.cos(a)*5.5);look(x,FY,0,54);fx.tags=[{txt:'НА ПРУТИКЕ',t:S('s03')+.4,xy:[.5,.12]}]}},
{id:'people',t0:ln,t1:lk,in:'whipUp',out:'whipR',f(t,u){sky(t,{ppl:4});camPath(u,[PX-1.4,.6,9.5],[PX-.8,.8,9.0],[PX-1,2.2,0],[PX-.9,2.5,0],[75,73],0);fx.draw=K.hook(['КТО ЖЕ','ЭТО ПРИДУМАЛ?'],kd,lk-.05,['#ffffff','#ffd23f'])}},
{id:'shout',t0:lk,t1:tf,in:'whipR',out:'whipL',f(t,u){sky(t,{mood:t<ya?'proud':'shout',bg:'#b8e4ff'});const x=flx(t);camPath(u,[x+.8,FY-.2,3.4],[x+.3,FY-.1,2.4],[x,FY-.2,0],[x,FY-.15,0],[54,50],.03);shake(t,ya,.06,.4);fx.draw=K.big('«Я!»',ya,tf-.05,'#ffffff',280,.18)}},
{id:'fall',t0:tf,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){sky(t,{ppl:4,fallT:tf});const a=lerp(0,.9,u);cam.position.set(PX+Math.sin(a)*.3,lerp(12,7,ease(u)),Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(PX,0,0);cam.up.set(0,1,0);cam.fov=60;cam.updateProjectionMatrix();shake(t,tf+.85,.2,.6);const h=t-tf-.85;if(h>0)fx.flash=Math.max(0,1-h/.2)*.6;fx.draw=K.big('ПЛЮХ!',tf+.85,S('s04')-.05,'#ffffff',200,.15)}},
{id:'show',t0:S('s04'),t1:pv,in:'zoom',out:'whipUp',f(t,u){show(t);camPath(u,[-.6,1.9,3.6],[0,1.9,2.6],[0,1.3,-1.6],[0,1.35,-1.8],[60,56],-.02);fx.draw=K.big('ТРАТЫ НАПОКАЗ',S('s04')+.05,rt-.05,'#ffffff',130,.13);if(t>=rt)fx.tags=[{txt:'РАДИ ЛАЙКОВ',t:vs,xy:[.5,.12]}]}},
{id:'drop',t0:pv,t1:S('s05'),in:'whipUp',out:'whipR',f(t,u){show(t,{fan:0,red:ss(pv,pv+.4,t)*.7});camPath(u,[0,3.9,1.6],[0,1.3,2.6],[0,.4,-1.6],[0,1.4,-1.8],[62,56],.04);shake(t,pv+.1,.1,.5);fx.draw=K.big('ВНИЗ',pv+.05,S('s05')-.05,'#ffffff',220,.15)}},
{id:'credit',t0:S('s05'),t1:ot,in:'whipR',out:'whipL',f(t,u){calend(t,ss(S('s05'),ot,t)*.5);topv(u,-.3,.25,9.6,8.0,0,0,.1,60);fx.draw=K.big(t<p30?'ТЕЛЕФОН ЗА 1000':'30% НА 2 ГОДА',S('s05')+.05,ot-.05,'#ffffff',120,.12)}},
{id:'boom',t0:ot,t1:vh,in:'whipL',out:'whipR',f(t,u){const big=ss(b13-.1,b13+.15,t);grow(t,{k:ss(ot,b13,t),big,boom:b13+.05});linPath(u,[-4,3,10],[2.6,4.6,8],[0,2,0],[1.6,4.4,0],[56,56],.03);shake(t,b13+.05,.22,.7);const h=t-b13-.05;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.6,.02,1],a:clamp(h*3),seed:87}}fx.draw=K.big('БОЛЬШЕ 1300',b13,vh-.05,'#ffffff',150,.12)}},
{id:'fade',t0:vh,t1:ap,in:'whipR',out:'zoom',f(t,u){show(t,{fan:1-ss(cn-.1,cn+.3,t),blue:ss(cn,cn+.4,t)});linPath(u,[1.6,1.8,3.2],[.9,1.9,2.4],[0,1.3,-1.6],[0,1.35,-1.8],[58,54],.02);fx.draw=K.hook(['ВОСХИЩЕНИЕ —','НЕДЕЛЯ'],vh+.05,ap-.05,['#ffffff','#8ad0ff'])}},
{id:'pay',t0:ap,t1:S('s06'),in:'zoom',out:'whipL',f(t,u){calend(t,.5+ss(ap,S('s06')-.3,t)*.5,'#5a1a1a');topv(u,.2,-.25,7.4,9.2,0,0,0,60);fx.draw=K.hook(['ПЛАТЕЖИ —','2 ГОДА'],ap+.05,S('s06')-.05,['#ffffff','#ff5a3a'])}},
{id:'rule',t0:S('s06'),t1:S('s07'),in:'whipL',out:'whipR',f(t,u){table([t>pm-.1?1:0,t>ns-.2?1:0],'#8ad0ff','#cfe8ff');topv(u,-.3,.25,10.6,9.0,.6,0,-.2,60);shake(t,ns,.05,.3);fx.draw=K.hook(['ПОДОЖДИ МЕСЯЦ','И КУПИ НА СВОИ'],pm,S('s07')-.05,['#ffffff','#8ad0ff'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){sky(t,{sat:1,bg:'#cfe8ff'});camPath(u,[PX+.6,1.2,3.6],[PX+.6,.9,2.8],[PX+.6,.4,.6],[PX+.6,.4,.6],[54,50],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});twig.visible=false;[hero,...fans,...folk].forEach(p=>p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
