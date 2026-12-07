import {kit} from '/lib_ru.js';
// 86 Слон и Моська (Крылов): Моська лает на слона, слону всё равно, а собаки думают «раз лает — значит, сильная»;
// деньги: громкие «эксперты» в чатах обещают удвоить деньги за месяц, а зарабатывают на внимании и платных курсах;
// проверка: ×2 каждый месяц — из 1000 за год 1000·2^12 = 4 096 000; зачем тогда продавать курс?
// правило: громкий — не значит сильный; спроси, на чём он зарабатывает — на сделках или на тебе
// Цветовая идея: фиолетовый «шум» чата → тёплый жёлтый улицы → тревожный красный цифры → спокойный голубой правила
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',VIO='#8a5ad0';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// Моська (своя рисовка): маленькая лохматая белая собачка, огромная голова, бантик
const dog=(mood,fur,spot)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;const hx=.5,hy=.4;
 c.fillStyle=fur;c.beginPath();c.moveTo(w*.74,h*.7);c.quadraticCurveTo(w*.95,h*.55,w*.9,h*.42);c.lineTo(w*.84,h*.46);c.quadraticCurveTo(w*.86,h*.6,w*.7,h*.66);c.fill();c.stroke();
 c.beginPath();c.ellipse(w*.5,h*.74,w*.25,h*.17,0,0,7);c.fill();c.stroke();
 for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.13),h*.92,w*.07,h*.05,0,0,7);c.fill();c.stroke()}
 for(const s of[-1,1]){c.fillStyle=spot;c.beginPath();c.ellipse(w*(hx+s*.25),h*(hy+.1),w*.08,h*.2,s*.15,0,7);c.fill();c.stroke()}
 c.fillStyle=fur;c.beginPath();c.arc(w*hx,h*hy,w*.25,0,7);c.fill();c.stroke();
 const ang=mood==='bark';c.lineWidth=7;
 for(const s of[-1,1]){const ex=w*(hx+s*.1),ey=h*(hy-.04);c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.06,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex,ey+h*.005,w*(mood==='awe'?.04:mood==='sad'?.02:.028),0,7);c.fill();
  if(mood==='awe'){c.fillStyle='#fff';c.beginPath();c.arc(ex+w*.012,ey-h*.01,w*.012,0,7);c.fill()}
  if(ang){c.lineWidth=10;c.beginPath();c.moveTo(ex-s*w*.07,ey-h*.075);c.lineTo(ex+s*w*.05,ey-h*.04);c.stroke();c.lineWidth=7}
  if(mood==='sad'){c.lineWidth=9;c.beginPath();c.moveTo(ex-s*w*.06,ey-h*.04);c.lineTo(ex+s*w*.06,ey-h*.07);c.stroke();c.lineWidth=7}}
 c.fillStyle=INK;c.beginPath();c.ellipse(w*hx,h*(hy+.06),w*.045,h*.03,0,0,7);c.fill();
 if(ang){c.fillStyle='#a8202a';c.beginPath();c.ellipse(w*hx,h*(hy+.15),w*.1,h*.07,0,0,7);c.fill();c.stroke();c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.07),h*(hy+.1));c.lineTo(w*(hx+s*.05),h*(hy+.14));c.lineTo(w*(hx+s*.03),h*(hy+.1));c.fill()}}
 else{c.beginPath();c.moveTo(w*(hx-.06),h*(hy+.11));c.quadraticCurveTo(w*hx,h*(hy+(mood==='sad'?.08:.15)),w*(hx+.06),h*(hy+.11));c.stroke()}
 if(spot==='#ff6aa0'){c.fillStyle='#ff6aa0';c.beginPath();c.moveTo(w*hx,h*(hy-.22));c.lineTo(w*(hx-.1),h*(hy-.29));c.lineTo(w*(hx-.1),h*(hy-.17));c.closePath();c.moveTo(w*hx,h*(hy-.22));c.lineTo(w*(hx+.1),h*(hy-.29));c.lineTo(w*(hx+.1),h*(hy-.17));c.closePath();c.fill();c.stroke()}};
// слон (своя рисовка): большой серо-голубой, спокойный, хобот вниз
const elephant=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;const G='#8a9ab8',G2='#7686a6';
 c.fillStyle=G2;for(const x of[.22,.5]){c.beginPath();c.roundRect(w*x,h*.6,w*.11,h*.38,20);c.fill();c.stroke()}
 c.fillStyle=G;c.beginPath();c.ellipse(w*.42,h*.52,w*.32,h*.22,0,0,7);c.fill();c.stroke();
 for(const x of[.15,.43]){c.beginPath();c.roundRect(w*x,h*.62,w*.11,h*.36,20);c.fill();c.stroke()}
 c.beginPath();c.moveTo(w*.1,h*.48);c.quadraticCurveTo(w*.03,h*.56,w*.06,h*.66);c.stroke();
 c.fillStyle=G;c.beginPath();c.arc(w*.74,h*.36,w*.17,0,7);c.fill();c.stroke();
 c.fillStyle='#b0bcd8';c.beginPath();c.ellipse(w*.64,h*.38,w*.11,h*.17,-.2,0,7);c.fill();c.stroke();
 c.fillStyle=G;c.beginPath();c.moveTo(w*.84,h*.4);c.quadraticCurveTo(w*.96,h*.62,w*.9,h*.86);c.lineTo(w*.95,h*.88);c.quadraticCurveTo(w*.99,h*.62,w*.9,h*.34);c.fill();c.stroke();
 c.fillStyle='#fffbe8';c.beginPath();c.moveTo(w*.82,h*.46);c.quadraticCurveTo(w*.86,h*.56,w*.94,h*.56);c.lineTo(w*.9,h*.5);c.closePath();c.fill();c.stroke();
 const ex=w*.8,ey=h*.3;c.lineWidth=8;if(mood==='calm'){c.beginPath();c.arc(ex,ey,w*.025,0,PI);c.stroke()}else{c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,w*.03,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+w*.006,ey,w*.014,0,7);c.fill()}
 c.beginPath();c.moveTo(w*.76,h*.43);c.quadraticCurveTo(w*.8,h*.46,w*.84,h*.43);c.stroke()};
const MO={},EL={},D1={},D2={};
for(const md of['bark','proud','sad'])MO[md]=drawn(.8,.8,dog(md,'#fbf6ee','#ff6aa0'));
for(const md of['calm','look'])EL[md]=drawn(4.2,3.6,elephant(md));
for(const md of['look','awe'])for(const n of[0,1]){D1[md+n]=drawn(.95,.95,dog(md,'#c8884a','#8a5228'));D2[md+n]=drawn(.9,.9,dog(md,'#e8e0d0','#4a4a5a'))}
const BB=[...Object.values(MO),...Object.values(EL),...Object.values(D1),...Object.values(D2)];BB.forEach(m=>{scene.add(m);m.visible=false});
const bob=(t,k,a=.04)=>Math.abs(Math.sin(t*k))*a;
const putMo=(md,x,z,t)=>{const m=MO[md];m.visible=true;m.position.set(x,md==='bark'?bob(t,11,.12):bob(t,2,.02),z)};
const putEl=(md,x,z,t)=>{const m=EL[md];m.visible=true;m.position.set(x,bob(t,2.2,.03),z)};
const putD=(set,md,n,x,z,t)=>{const m=set[md+n];m.visible=true;m.position.set(x,bob(t,3+n,.025),z)};
// ---------- 1. чат на телефоне (вид сверху)
const gP=new THREE.Group();
gP.add(Object.assign(plane(40,40,lam('#3a2a5a'),0,0,0,-PI/2),{receiveShadow:true}));
const MSG=[['УДВОЮ ДЕНЬГИ','ЗА МЕСЯЦ!!!'],['ПИШИ «ХОЧУ»','В ЛИЧКУ!!!'],['МЕСТ','ОСТАЛОСЬ 3!!!'],['КУРС','ВСЕГО ЗА 50!!!']];
const phTex=canvasTex(700,1400,(c,w,h)=>{c.fillStyle='#1a1a24';c.beginPath();c.roundRect(0,0,w,h,70);c.fill();c.fillStyle='#f2ecff';c.beginPath();c.roundRect(30,90,w-60,h-180,30);c.fill();
 c.fillStyle=INK;c.font='800 50px Pop';c.textAlign='center';c.textBaseline='middle';c.fillText('ЧАТ «ЛЁГКИЕ ДЕНЬГИ»',w/2,160,w-80);
 MSG.forEach(([a,b],i)=>{const y=260+i*265;c.fillStyle=i%2?'#ffe1ee':'#fff';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.roundRect(55,y,w-110,225,24);c.fill();c.stroke();c.fillStyle=VIO;c.beginPath();c.arc(115,y+60,36,0,7);c.fill();c.stroke();
  c.fillStyle='#fff';c.font='800 40px Pop';c.fillText('Э',115,y+62);c.fillStyle=INK;c.textAlign='left';c.font='800 46px Pop';c.fillText(a,170,y+62,w-240);c.fillStyle=RED;c.font='800 52px Pop';c.fillText(b,85,y+158,w-150);c.textAlign='center'})});
const phone=plane(3.5,7,lam('#fff',{map:phTex,transparent:true}),0,.04,0,-PI/2);phone.receiveShadow=true;gP.add(phone);
const megas=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.35,.7,16,1,true),lam(i%2?GOLD:RED,{side:THREE.DoubleSide}));m.castShadow=true;gP.add(m);megas.push(m)}
const lampP=new THREE.PointLight('#e8d8ff',30,12);lampP.position.set(0,4,1);gP.add(lampP);
gP.add(new THREE.HemisphereLight('#fff','#6a5a8a',2.6));sunRig(gP,[-5,24,6],[.5,0,0],'#f4e8ff',2.0,10);addSet('phone',gP);
const chat=(t,bg='#2a1a4a')=>{gP.visible=true;scene.background=new THREE.Color(bg);megas.forEach((m,i)=>{const a=i*PI/2+.6+t*.3;m.position.set(Math.cos(a)*2.6,.9+Math.sin(t*5+i)*.15,Math.sin(a)*4.2);m.rotation.set(PI/2,0,-a+PI/2);m.scale.setScalar(1+Math.abs(Math.sin(t*9+i))*.15)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 2. улица: дома, слон идёт, Моська лает, собаки смотрят
const gS=new THREE.Group();
gS.add(Object.assign(plane(200,200,lam('#e8d6a0'),0,0,0,-PI/2),{receiveShadow:true}));
gS.add(Object.assign(plane(60,3.4,lam('#c8b080'),0,.01,-.6,-PI/2),{receiveShadow:true}));
const HC=['#e86a4a','#4a9ad0','#f0c040','#6ac08a','#c86ab0','#f09a50'];
for(let i=0;i<14;i++){const R=rng(300+i);const w=2.4+R()*1.4,hh=3+R()*3.5;const hs=new THREE.Group();hs.add(box(w,hh,2.4,HC[i%6],0,hh/2,0));
 const rf=new THREE.Mesh(new THREE.ConeGeometry(w*.78,1.4,4),lam('#7a3a2a'));rf.rotation.y=PI/4;rf.position.y=hh+.7;hs.add(rf);
 for(let k=0;k<Math.floor(hh/1.3);k++)hs.add(box(.6,.7,.05,'#fff4c8',-.5,1+k*1.3,1.22),box(.6,.7,.05,'#fff4c8',.5,1+k*1.3,1.22));
 hs.position.set(-24+i*3.6,0,-5.6-R()*.8);hs.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});gS.add(hs)}
for(let i=0;i<10;i++){const R=rng(400+i);const tr=new THREE.Group();tr.add(cyl(.15,1.2,'#6a4a2a',0,.6,0));const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(.9+R()*.3,1),lam('#4aa060',{flatShading:true}));cr.position.y=1.8;tr.add(cr);tr.position.set(-20+i*4.4+R(),0,-3.6);tr.traverse(m=>{if(m.isMesh)m.castShadow=true});gS.add(tr)}
const crowd=[];for(let i=0;i<5;i++){const p=new Puppet(i%2?'woman':'man',1.7);scene.add(p.m);p.hide();crowd.push(p)}
const gav=[];const gT=canvasTex(256,128,(c,w,h)=>{c.font='800 84px Pop';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=14;c.strokeText('ГАВ!',w/2,h/2);c.fillStyle='#fff';c.fillText('ГАВ!',w/2,h/2)},{transparent:true});
for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,.45),new THREE.MeshBasicMaterial({map:gT,transparent:true,depthWrite:false}));m.visible=false;gS.add(m);gav.push(m)}
gS.add(new THREE.HemisphereLight('#fff','#9a8a5a',3.0));sunRig(gS,[-8,16,10],[0,0,0],'#fff0c8',2.5,16);addSet('street',gS);
const elX=(t)=>-2.2+t*.12;
const street=(t,{bark=1,ppl=0,bg='#ffe6a8',sad=0}={})=>{gS.visible=true;scene.background=new THREE.Color(bg);const ex=elX(t);
 putEl(t%3<1.5?'calm':'look',ex,-1.0,t);const mx=ex+3.0;putMo(sad?'sad':bark?'bark':'proud',mx,.7,t);
 putD(D1,bark&&!sad?'awe':'look',0,mx-.4+1.6,2.0,t);putD(D2,bark&&!sad?'awe':'look',0,mx+2.4,1.3,t);
 gav.forEach((m,i)=>{const ph=(t*1.6+i/6)%1;m.visible=bark>0&&!sad;m.position.set(mx-.2-ph*1.4+Math.sin(i)*.3,.6+ph*.9+(i%3)*.15,.6);m.scale.setScalar(.4+ph*.9);m.material.opacity=1-ph;m.lookAt(cam.position)});
 crowd.forEach((p,i)=>{if(i>=ppl)return;p.pose(ex-6+i*1.2,3.0+(i%2)*.6,{expr:'shock',col:['#3a7ac8','#e8a020','#6a4fa3','#3aa860','#c8402a'][i],aL:[.4,.3],aR:[i%2?2.0:.5,.4],blink:blink(t,i*.3)})})};
// ---------- 3. студия «эксперта»: мегафон, табличка, зрители платят
const rE=K.room('rE86','#b08ae0');
const sgn=K.stand(3.4,.8,RED,[{t:'ЛЁГКИЕ ДЕНЬГИ!!!',s:80,y:.55,c:'#ffffff'}],0,3.5,-3.92);
const price=K.stand(1.8,1.0,'#fff8e8',[{t:'КУРС',s:70,y:.32},{t:'50',s:120,y:.72,c:RED}],1.9,1.9,-3.9);
const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.06,8,32),lam('#fff4c8'));ring.position.set(-.9,2.0,-2.6);
const mega=new THREE.Mesh(new THREE.ConeGeometry(.22,.55,16,1,true),lam(GOLD,{side:THREE.DoubleSide}));mega.castShadow=true;
const coinsE=[];for(let i=0;i<10;i++){const c=cyl(.12,.04,GOLD,0,0,0);c.rotation.x=PI/2;c.castShadow=true;c.visible=false;rE.g.add(c);coinsE.push(c)}
rE.g.add(sgn,price,ring,mega);
const exp=new Puppet('big',1.85);const aud=[new Puppet('man',1.7),new Puppet('woman',1.65),new Puppet('man',1.75)];[exp,...aud].forEach(p=>{scene.add(p.m);p.hide()});
const studio=(t,{flow=0,red=0,price1=0}={})=>{resetRoom(rE);rE.col(red,RED);price.visible=price1>0;price.scale.setScalar(Math.max(.01,price1));
 exp.pose(0,-2.4,{expr:'sly',tag:'ЭКСПЕРТ',col:'#c8302a',talk:Math.abs(Math.sin(t*9)),aR:[1.6+Math.sin(t*6)*.15,.9],aL:[.5+Math.sin(t*4)*.6,.6],propL:'phone',blink:blink(t)});
 mega.position.set(.62,1.62,-2.2);mega.rotation.set(0,0,PI/2+.2+Math.sin(t*6)*.05);
 aud.forEach((p,i)=>p.pose(-1.8+i*1.8,2.3,{expr:flow>.5?'smile':'neutral',col:['#3aa860','#e8a020','#2aa0b0'][i],aR:[.9,1.2],propR:'phone',blink:blink(t,i*.2)}));
 coinsE.forEach((c,i)=>{const ph=(t*.8+i/10)%1;const k=i%3;c.visible=flow>0;const x0=-1.8+k*1.8;c.position.set(lerp(x0,0,ph),1.3+Math.sin(ph*PI)*1.2,lerp(2.3,-2.2,ph));c.rotation.y=t*6})};
// ---------- 4. ×2 каждый месяц: 12 столбиков → 4 миллиона
const gG=new THREE.Group();
gG.add(Object.assign(plane(140,140,lam('#e8b8a8'),0,0,0,-PI/2),{receiveShadow:true}));
const bars=[];for(let i=0;i<12;i++){const v=Math.pow(2,i+1);const b=box(.8,1,.8,i<9?GOLD:RED,-9+i*1.65,.5,0);b.userData.v=v;b.castShadow=true;gG.add(b);bars.push(b)}
const vl={};[[8,'512 000'],[9,'1 МЛН'],[10,'2 МЛН']].forEach(([i,tx])=>{const m=K.stand(1.6,.6,'#fff8e8',[{t:tx,s:80,y:.55}],-9+i*1.65,1,.5);gG.add(m);vl[i]=m});
const base1=K.stand(1.8,.6,'#fff8e8',[{t:'БЫЛО 1000',s:80,y:.55}],-10.6,.4,1.0);gG.add(base1);
const mln=K.stand(5.2,2.0,RED,[{t:'4 000 000',s:230,y:.55,c:'#ffffff'}],13.6,4.2,.6,0);gG.add(mln);
const deb=[];for(let i=0;i<20;i++){const R=rng(860+i);const c=box(.2,.2,.2,R()<.5?RED:GOLD,0,0,0);c.userData={v:[(R()-.5)*6,3+R()*5,(R()-.5)*6],r:R()*9};c.visible=false;gG.add(c);deb.push(c)}
gG.add(new THREE.HemisphereLight('#fff','#9a8a6a',3.0));sunRig(gG,[-8,18,10],[0,0,0],'#ffe0b0',2.4,18);addSet('grow',gG);
const grow=(t,{k=0,big=0,boom=-1,bg='#ffd8c8'}={})=>{gG.visible=true;scene.background=new THREE.Color(bg);bars.forEach((b,i)=>{const on=clamp(k*12-i);const hgt=(.3+b.userData.v/4096*7.5)*on+.01;if(vl[i])vl[i].position.y=hgt+.6,vl[i].visible=on>.9;b.scale.y=hgt;b.position.y=hgt/2;b.visible=on>0});
 mln.visible=big>0;mln.scale.setScalar(Math.max(.01,big));deb.forEach(c=>{const h=t-boom;c.visible=boom>0&&h>0&&h<1.6;if(!c.visible)return;const v=c.userData.v;c.position.set(13.6+v[2]*h*.3,Math.max(.1,4.2+v[1]*h-4.9*h*h),.6+v[0]*h);c.rotation.set(h*c.userData.r,h*3,0)})};
// ---------- 5. правило на столе
const tR=K.makeTable('tR86','ПРАВИЛО',[['ГРОМКИЙ ≠ СИЛЬНЫЙ','шум — не доказательство'],['НА ЧЁМ ЗАРАБАТЫВАЕТ?','на сделках или на тебе']],'#b58a5e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРОВЕРКА ЗА МИНУТУ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЛЯГУШКА-ХВАСТУНЬЯ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const em=T('Это Моська'),sl=T('Слону'),av=T('а собаки вокруг'),rl=T('раз лает —'),
 sm=T('шума много,'),sn=T('а силы нет.'),zr=T('Зарабатывает'),vn=T('на твоём внимании'),pk=T('и платных курсах.'),
 x2=T('×2 каждый месяц —'),m4=T('4 миллиона!'),zm=T('Зачем ему'),
 gr=T('громкий —'),sp=T('Спроси,'),ns=T('на сделках'),nt=T('или на тебе.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:em,out:'whipR',f(t,u){chat(t);topv(u,-.25,.15,8.8,7.6,0,0,.4,62);fx.draw=K.hook(['×2 ЗА МЕСЯЦ?','ВЕРИТЬ ИЛИ НЕТ'],-1,em-.05,['#ffffff','#ffd23f'])}},
{id:'fable',t0:em,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){street(t);const ex=elX(t);camPath(u,[ex+2.6,1.0,8.2],[ex+1.8,1.2,7.4],[ex+1.4,1.0,0],[ex+1.5,1.1,0],[58,56],-.03);fx.draw=K.big('БАСНЯ КРЫЛОВА',em,S('s02')-.05,'#ffd23f',130,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'bark',t0:S('s03'),t1:sl,in:'whipL',out:'whipR',f(t,u){street(t);const mx=elX(t)+3;camPath(u,[mx+1.6,.35,3.2],[mx+.9,.4,2.4],[mx-.2,.6,.4],[mx-.4,.65,.4],[56,52],.04);fx.tags=[{txt:'ЛАЕТ НА СЛОНА',t:S('s03')+.3,xy:[.5,.12]}]}},
{id:'elephant',t0:sl,t1:av,in:'whipR',out:'whipL',f(t,u){street(t);const ex=elX(t);camPath(u,[ex+3.6,.8,5.0],[ex+3.0,3.4,6.4],[ex+.8,2.0,-1],[ex+.6,2.2,-1],[56,58],0);fx.draw=K.big('СЛОНУ ВСЁ РАВНО',sl+.1,av-.05,'#ffffff',130,.13)}},
{id:'dogs',t0:av,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){street(t);const mx=elX(t)+3;const a=lerp(.9,.3,u);cam.position.set(mx+1+Math.sin(a)*4.8,lerp(1.0,1.4,ease(u)),1.4+Math.cos(a)*4.8);look(mx+.8,.6,1.2,54);fx.draw=K.hook(['РАЗ ЛАЕТ —','ЗНАЧИТ, СИЛЬНАЯ?'],rl,S('s04')-.05,['#ffffff','#ffd23f'])}},
{id:'loud',t0:S('s04'),t1:zr,in:'zoom',out:'whipR',f(t,u){studio(t,{red:ss(sn-.1,sn+.2,t)*.5});camPath(u,[.9,1.1,1.4],[.4,1.3,.2],[0,1.15,-2.6],[0,1.25,-2.6],[60,56],-.02);shake(t,sn,.08,.4);fx.draw=K.big(t<sn?'ШУМА МНОГО':'А СИЛЫ НЕТ',sm,zr-.05,'#ffffff',150,.13)}},
{id:'money',t0:zr,t1:pk,in:'whipR',out:'whipL',f(t,u){studio(t,{flow:ss(vn-.3,vn,t)});const a=lerp(-.9,-.4,u);cam.position.set(Math.sin(a)*3.6,lerp(2.6,2.0,ease(u)),.2+Math.cos(a)*3.6);look(0,1.2,-.6,58);fx.tags=[{txt:'ЕМУ ПЛАТЯТ ВНИМАНИЕМ',t:vn,xy:[.5,.12]}]}},
{id:'price',t0:pk,t1:S('s05'),in:'whipL',out:'whipUp',f(t,u){studio(t,{flow:1,price1:ss(pk,pk+.3,t)});camPath(u,[2.6,1.4,.6],[2.1,1.8,-1.4],[1.9,1.8,-3.9],[1.9,1.9,-3.9],[56,52],.02);fx.draw=K.big('ПЛАТНЫЕ КУРСЫ',pk,S('s05')-.05,'#ffd23f',130,.13)}},
{id:'check',t0:S('s05'),t1:m4,in:'whipUp',out:'whipR',f(t,u){const kk=.08+ss(x2,m4,t)*.84;grow(t,{k:kk});const bx=-9+kk*12*1.65;linPath(u,[-12,2.6,9],[bx-4,4.2,12],[-8,1.2,0],[bx-1,2.6,0],[56,56],.03);fx.draw=K.big(t<x2?'ПРОВЕРЬ ЦИФРУ':'×2 КАЖДЫЙ МЕСЯЦ',S('s05')+.05,m4-.05,'#ffffff',120,.13)}},
{id:'boom',t0:m4,t1:zm,in:'whipR',out:'whipL',f(t,u){const big=ss(m4-.1,m4+.15,t);grow(t,{k:.92+ss(m4,m4+.4,t)*.08,big,boom:m4+.05,bg:'#ffb8a8'});linPath(u,[2,5,18],[8.5,4.8,15.5],[5,3.2,0],[11.5,4,0],[56,56],.03);shake(t,m4+.05,.22,.7);const h=t-m4-.05;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[13.6,3.2,.7],a:clamp(h*3),seed:86}}fx.draw=K.big('ИЗ 1000 ЗА ГОД',m4,zm-.05,'#ffffff',140,.12)}},
{id:'why',t0:zm,t1:S('s06'),in:'whipL',out:'whipR',f(t,u){studio(t,{flow:0,price1:1,red:.3});linPath(u,[-2.4,1.2,2.2],[-1.6,1.3,1.0],[0,1.0,-2.4],[.2,1.05,-2.4],[56,54],.02);fx.draw=K.hook(['ЗАЧЕМ ЕМУ','ПРОДАВАТЬ КУРС?'],zm,S('s06')-.05,['#ffffff','#ffd23f'])}},
{id:'rule1',t0:S('s06'),t1:sp,in:'whipR',out:'zoom',f(t,u){street(t,{bark:1,ppl:0,bg:'#cfe8ff'});const ex=elX(t);linPath(u,[ex-8,9,12],[ex-3,6.5,10],[ex+1,1,0],[ex+1.4,1.4,0],[52,50],.03);fx.draw=K.big('ГРОМКИЙ ≠ СИЛЬНЫЙ',gr,sp-.05,'#ffffff',130,.13)}},
{id:'rule2',t0:sp,t1:S('s07'),in:'zoom',out:'whipL',f(t,u){table([t>ns-.1?1:0,t>sp+.2?1:0],'#8ad0ff','#cfe8ff');topv(u,-.3,.25,10.6,9.0,.6,0,-.2,60);shake(t,nt,.05,.3);fx.draw=K.hook(['НА СДЕЛКАХ?','ИЛИ НА ТЕБЕ?'],ns,S('s07')-.05,['#ffffff','#ff5a3a'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){street(t,{bark:0,sad:1,bg:'#cfe8ff'});const mx=elX(t)+3;camPath(u,[mx+1.6,1.4,6.6],[mx+1.4,1.2,5.8],[mx+1.0,.5,1.0],[mx+1.0,.5,1.0],[58,56],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});[exp,...aud,...crowd].forEach(p=>p.hide());f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
