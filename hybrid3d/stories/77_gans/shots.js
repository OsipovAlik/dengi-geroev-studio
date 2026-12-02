import {kit} from '/lib_ru.js';
// 77 Ганс в счастье (братья Гримм): слиток → лошадь → корова → свинья → гусь → точильный камень; каждая перепродажа ≈ −1/5: 100 → 80 → 64 → 51 → 41 → 33; правило: перед обменом посчитать потерю, работающую вещь не менять
// Цветовая идея: золотое утро дороги → вещи и небо постепенно сереют → серый камень; правило — спокойный зелёный
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink,talk}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
const eyes=(c,w,h,x,y,mood,r)=>{for(const s of[-1,1]){c.fillStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(w*(x+s*.09),h*y,w*r,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(x+s*.09),h*(y+.004),w*r*(mood==='shock'?.35:.5),0,7);c.fill()}};
// ---------- Ганс (своя рисовка): голубая рубаха, коричневые штаны, красный колпак, соломенные волосы, веснушки
const hans=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const hx=.5,hy=.25;
 for(const s of[-1,1]){c.lineWidth=26;c.beginPath();c.moveTo(w*(.5+s*.08),h*.7);c.lineTo(w*(.5+s*.11),h*.95);c.stroke();c.strokeStyle='#7a5230';c.lineWidth=14;c.stroke();c.strokeStyle=INK;c.fillStyle='#3a2a1a';c.lineWidth=8;c.beginPath();c.roundRect(w*(.5+s*.11)-w*.07,h*.93,w*.14,h*.05,8);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#5aa0e0';c.beginPath();c.moveTo(w*.3,h*.42);c.lineTo(w*.7,h*.42);c.lineTo(w*.73,h*.74);c.lineTo(w*.27,h*.74);c.closePath();c.fill();c.stroke();
 c.fillStyle='#7a5230';c.fillRect(w*.27,h*.66,w*.46,h*.08);c.strokeRect(w*.27,h*.66,w*.46,h*.08);
 for(const s of[-1,1]){let yy=.62,xx=.3;if(mood==='hold'){yy=.5;xx=.2}if(mood==='shock'){yy=.3;xx=.36}if(mood==='happy'&&s>0){yy=.18;xx=.32}
  c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(w*(.5+s*.18),h*.45);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle='#5aa0e0';c.lineWidth=11;c.stroke();c.fillStyle='#f2c8a0';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.045,0,7);c.fill();c.stroke()}c.lineWidth=11;
 c.fillStyle='#f2c8a0';c.beginPath();c.arc(w*hx,h*hy,w*.2,0,7);c.fill();c.stroke();
 c.fillStyle='#f0d060';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.2),h*(hy-.02));c.lineTo(w*(hx+s*.25),h*(hy+.05));c.lineTo(w*(hx+s*.17),h*(hy+.03));c.closePath();c.fill();c.stroke()}
 c.fillStyle='#d8302a';c.beginPath();c.moveTo(w*(hx-.22),h*(hy-.06));c.quadraticCurveTo(w*hx,h*(hy-.24),w*(hx+.3),h*(hy-.16));c.lineTo(w*(hx+.22),h*(hy-.06));c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd23f';c.beginPath();c.arc(w*(hx+.3),h*(hy-.16),w*.04,0,7);c.fill();c.stroke();
 c.fillStyle='#c87a4a';for(const[dx,dy]of[[-.12,.05],[-.09,.07],[.12,.05],[.09,.07]]){c.beginPath();c.arc(w*(hx+dx),h*(hy+dy),w*.012,0,7);c.fill()}
 eyes(c,w,h,hx,hy+.0,mood,.06);c.lineWidth=8;
 if(mood==='shock'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.1),w*.045,h*.03,0,0,7);c.fill();c.stroke()}
 else{c.beginPath();c.arc(w*hx,h*(hy+.06),w*.08,PI*.12,PI*.88);c.stroke()}};
// ---------- вещи для обмена (своя рисовка)
const goldD=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#ffc21a';c.beginPath();c.moveTo(w*.1,h*.85);c.lineTo(w*.25,h*.25);c.lineTo(w*.75,h*.25);c.lineTo(w*.9,h*.85);c.closePath();c.fill();c.stroke();c.fillStyle='#ffe680';c.beginPath();c.moveTo(w*.3,h*.32);c.lineTo(w*.45,h*.32);c.lineTo(w*.35,h*.7);c.lineTo(w*.22,h*.7);c.closePath();c.fill()};
const horseD=(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;const B='#a8642e';c.fillStyle=B;for(const x of[.22,.34,.66,.78]){c.beginPath();c.roundRect(w*x-w*.035,h*.55,w*.07,h*.42,8);c.fill();c.stroke()}
 c.beginPath();c.ellipse(w*.5,h*.5,w*.36,h*.15,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(w*.74,h*.45);c.lineTo(w*.84,h*.12);c.lineTo(w*.97,h*.2);c.lineTo(w*.9,h*.45);c.closePath();c.fill();c.stroke();
 c.fillStyle='#3a2414';c.beginPath();c.moveTo(w*.8,h*.12);c.lineTo(w*.72,h*.42);c.lineTo(w*.78,h*.42);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(w*.14,h*.45);c.quadraticCurveTo(w*.02,h*.6,w*.08,h*.75);c.lineWidth=18;c.stroke();
 c.fillStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(w*.88,h*.2,w*.02,0,7);c.fill();c.stroke()};
const cowD=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#f4f0e6';for(const x of[.24,.36,.64,.76]){c.beginPath();c.roundRect(w*x-w*.04,h*.6,w*.08,h*.37,8);c.fill();c.stroke()}
 c.beginPath();c.ellipse(w*.48,h*.52,w*.36,h*.2,0,0,7);c.fill();c.stroke();c.fillStyle=INK;for(const[x,y,r]of[[.38,.48,.08],[.58,.55,.06]]){c.beginPath();c.arc(w*x,h*y,w*r,0,7);c.fill()}
 c.fillStyle='#f4f0e6';c.beginPath();c.ellipse(w*.84,h*.36,w*.12,h*.13,0,0,7);c.fill();c.stroke();c.fillStyle='#f0a0a0';c.beginPath();c.ellipse(w*.88,h*.45,w*.07,h*.05,0,0,7);c.fill();c.stroke();
 c.fillStyle='#e8d8a0';for(const s of[-1,1]){c.beginPath();c.moveTo(w*(.84+s*.06),h*.26);c.lineTo(w*(.84+s*.12),h*.14);c.lineTo(w*(.84+s*.09),h*.27);c.fill();c.stroke()}
 c.fillStyle=INK;c.beginPath();c.arc(w*.82,h*.33,w*.015,0,7);c.fill()};
const pigD=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#f4a0b0';for(const x of[.3,.42,.6,.72]){c.beginPath();c.roundRect(w*x-w*.04,h*.62,w*.08,h*.34,8);c.fill();c.stroke()}
 c.beginPath();c.ellipse(w*.5,h*.55,w*.36,h*.24,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(w*.86,h*.52,w*.08,h*.1,0,0,7);c.fill();c.stroke();c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w*(.86+s*.025),h*.52,w*.012,0,7);c.fill()}
 c.beginPath();c.arc(w*.74,h*.42,w*.018,0,7);c.fill();c.lineWidth=8;c.beginPath();c.arc(w*.12,h*.48,w*.05,0,5);c.stroke();c.fillStyle='#f4a0b0';c.lineWidth=10;c.beginPath();c.moveTo(w*.66,h*.36);c.lineTo(w*.72,h*.22);c.lineTo(w*.78,h*.38);c.fill();c.stroke()};
const gooseD=(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;c.strokeStyle='#ff9a1a';c.lineWidth=12;for(const x of[.42,.54]){c.beginPath();c.moveTo(w*x,h*.75);c.lineTo(w*x,h*.95);c.lineTo(w*(x+.08),h*.96);c.stroke()}
 c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#ffffff';c.beginPath();c.ellipse(w*.45,h*.62,w*.32,h*.17,-.1,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(w*.66,h*.55);c.quadraticCurveTo(w*.72,h*.3,w*.7,h*.18);c.lineWidth=34;c.stroke();c.strokeStyle='#fff';c.lineWidth=20;c.stroke();c.strokeStyle=INK;c.lineWidth=12;
 c.beginPath();c.arc(w*.7,h*.16,w*.08,0,7);c.fill();c.stroke();c.fillStyle='#ff9a1a';c.beginPath();c.moveTo(w*.77,h*.13);c.lineTo(w*.94,h*.18);c.lineTo(w*.77,h*.21);c.closePath();c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*.72,h*.14,w*.015,0,7);c.fill()};
const stoneD=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#9a948a';c.beginPath();c.ellipse(w*.5,h*.55,w*.42,h*.4,0,0,7);c.fill();c.stroke();c.fillStyle='#b8b2a6';c.beginPath();c.ellipse(w*.5,h*.55,w*.3,h*.28,0,0,7);c.fill();c.stroke();c.fillStyle='#5a544a';c.beginPath();c.arc(w*.5,h*.55,w*.08,0,7);c.fill();c.stroke()};
const mk=(fn,moods,w,h)=>{const o={};moods.forEach(md=>{o[md]=drawn(w,h,fn(md));scene.add(o[md]);o[md].visible=false});return o};
const HN=mk(hans,['calm','hold','happy','shock'],1.05,1.95);
const one=(d,w,h)=>{const m=drawn(w,h,d);scene.add(m);m.visible=false;return m};
const IT={gold:one(goldD,.6,.45),horse:one(horseD,1.9,1.7),cow:one(cowD,1.6,1.25),pig:one(pigD,1.0,.7),goose:one(gooseD,.7,.75),stone:one(stoneD,.55,.5)};
const BB=[...Object.values(HN),...Object.values(IT)];
const putH=(md,x,z,t,y=0)=>{const m=HN[md];m.visible=true;m.position.set(x,y+Math.abs(Math.sin(t*3.3))*.03,z)};
// предмет рядом с Гансом: слиток и камень — в руках, животные — рядом на дороге
const putItem=(k,x,z,t)=>{const m=IT[k];m.visible=true;if(k==='gold')m.position.set(x,.82,z+.12);else if(k==='stone')m.position.set(x,.72,z+.12);else m.position.set(x+({horse:1.35,cow:1.2,pig:.9,goose:.75})[k],Math.abs(Math.sin(t*4))*.03,z-.1)};
// ---------- 1. дорога: золотое утро, которое сереет
const gR=new THREE.Group();
const grassT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#8ac850';c.fillRect(0,0,w,h);const R=rng(77);for(let i=0;i<300;i++){c.strokeStyle=`rgba(${40+R()*40},${110+R()*40},30,.6)`;c.lineWidth=3;const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(R()-.5)*8,y-10-R()*8);c.stroke()}},{wrap:true});grassT.repeat.set(30,30);
const grassM=lam('#fff',{map:grassT});gR.add(Object.assign(plane(300,300,grassM,0,0,0,-PI/2),{receiveShadow:true}));
const roadT=canvasTex(256,512,(c,w,h)=>{c.fillStyle='#d8b878';c.fillRect(0,0,w,h);const R=rng(5);for(let i=0;i<120;i++){c.fillStyle=`rgba(120,80,40,${.2+R()*.3})`;c.beginPath();c.arc(R()*w,R()*h,2+R()*5,0,7);c.fill()}c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.moveTo(4,0);c.lineTo(4,h);c.moveTo(w-4,0);c.lineTo(w-4,h);c.stroke()},{wrap:true});roadT.repeat.set(1,20);
const road=plane(2.6,200,lam('#fff',{map:roadT}),0,.01,0,-PI/2);road.rotation.z=PI/2;road.receiveShadow=true;gR.add(road);
for(let i=0;i<14;i++){const R=rng(300+i);const tr=new THREE.Group();tr.add(cyl(.15,1.4,'#6a4a2a',0,.7,0));const cr=new THREE.Mesh(new THREE.SphereGeometry(.9+R()*.4,10,8),lam(i%2?'#3a9a4a':'#4aae3a',{flatShading:true}));cr.position.y=1.9;cr.castShadow=true;tr.add(cr);tr.position.set(-20+i*3.2+R(),0,-4-R()*6);tr.traverse(o=>{if(o.isMesh)o.castShadow=true});gR.add(tr)}
for(let i=0;i<6;i++){const R=rng(60+i);const hl=new THREE.Mesh(new THREE.SphereGeometry(8+R()*6,16,10),lam('#6ab048',{flatShading:true}));hl.scale.y=.35;hl.position.set(-30+i*12,-.5,-24-R()*10);gR.add(hl)}
const post=new THREE.Group();post.add(box(.15,2.2,.15,'#6a4a2a',0,1.1,0));post.add(K.stand(1.6,.55,'#fff6e8',[{t:'ДОМОЙ →',s:70,y:.55,c:'#15131a'}],.3,1.9,.1));post.position.set(7,0,-1.6);gR.add(post);
const roadHemi=new THREE.HemisphereLight('#fff','#7a9a5a',3.2);gR.add(roadHemi);const roadSun=sunRig(gR,[-6,14,8],[0,0,0],'#fff0c0',2.6,12);addSet('road',gR);
const roadSet=(t,grey=0)=>{gR.visible=true;scene.background=new THREE.Color().lerpColors(new THREE.Color('#ffd89a'),new THREE.Color('#a8b0b8'),grey);grassM.color.setRGB(1-grey*.35,1-grey*.3,1-grey*.4);roadSun.intensity=lerp(2.6,1.6,grey)};
// ---------- 2. лестница стоимости: шесть башен 100 → 33
const gS=new THREE.Group();
const flT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#f0e0c0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,40,20,.35)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.stroke();c.beginPath();c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}},{wrap:true});flT.repeat.set(20,20);
gS.add(Object.assign(plane(80,80,lam('#fff',{map:flT}),0,0,0,-PI/2),{receiveShadow:true}));
const VAL=[100,80,64,51,41,33],COLS=['#ffc21a','#e8b83a','#c8a850','#b0a068','#a09a80','#9a948a'],NAMES=['СЛИТОК','ЛОШАДЬ','КОРОВА','СВИНЬЯ','ГУСЬ','КАМЕНЬ'];
const TW=VAL.map((v,i)=>{const tw=K.tower(COLS[i],-3.75+i*1.5,0);tw.g.traverse(o=>{if(o.isMesh)o.castShadow=true});gS.add(tw.g);const lb=K.stand(1.35,.8,'#fff6e8',[{t:String(v),s:96,y:.4,c:i?'#15131a':'#b8860b'},{t:NAMES[i],s:38,y:.82,c:'#555'}],-3.75+i*1.5,.16+Math.round(v/10)*.3+.55,0);gS.add(lb);return{tw,lb}});
const sdeb=[];for(let i=0;i<22;i++){const m=box(.3,.2,.25,'#ffc21a',0,0,0);m.visible=false;gS.add(m);sdeb.push(m)}
gS.add(new THREE.HemisphereLight('#fff','#8a7a6a',3.0));sunRig(gS,[-6,16,8],[0,1,0],'#fff1d9',2.4,12);addSet('stairs',gS);
// n — сколько башен видно; boom — время удара: от первой башни отлетают 2/3
const stairs=(t,{n=6,grow=1,boom=-1,bg='#ffe0a8'}={})=>{gS.visible=true;scene.background=new THREE.Color(bg);const ex=boom>=0&&t>boom;TW.forEach((o,i)=>{const vis=i<n;o.tw.g.visible=vis;o.lb.visible=vis;const full=Math.round(VAL[i]/10);o.tw.set(i===0&&ex?3:Math.round(full*(i===n-1?grow:1)))});
 sdeb.forEach((m,i)=>{const R=rng(770+i);const k=ex?t-boom:-1;m.visible=k>0&&k<1.6;if(m.visible){m.position.set(-3.75+(R()-.5)*k*7,1.0+(i%7)*.3+k*(1+R()*3)-6*k*k,(R()-.5)*k*5+k);m.rotation.set(k*8*R(),k*6,0)}})};
// ---------- 3. стол сверху: почему теряем и правило
const tW=K.makeTable('tW77','ОБМЕН',[['ПРОДАЁТЕ ДЕШЕВЛЕ','старую вещь берут со скидкой'],['ПОКУПАЕТЕ ДОРОЖЕ','новая — с наценкой']],'#c58a4e');
const tR=K.makeTable('tR77','ПРАВИЛО',[['ПОСЧИТАЙТЕ ПОТЕРЮ','до обмена, а не после'],['ВЕЩЬ РАБОТАЕТ —','не меняйте']],'#b58a5e');
const table=(tb,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 4. лавка телефонов (хук и итог)
const rP=K.room('rP','#5ab0e8');
const shopSign=K.stand(2.6,1.2,'#ffd23f',[{t:'ОБМЕН',s:84,y:.34,c:'#15131a'},{t:'С ДОПЛАТОЙ',s:62,y:.74,c:'#c8302a'}],0,2.75,-3.93);rP.g.add(shopSign);
const counter=box(3.2,1.0,.9,'#e8e0d0',0,.5,-2.6);rP.g.add(counter);
const phD=(col)=>(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=14;c.fillStyle='#2a2a34';c.beginPath();c.roundRect(w*.1,h*.04,w*.8,h*.92,30);c.fill();c.stroke();c.fillStyle=col;c.fillRect(w*.18,h*.12,w*.64,h*.72);c.fillStyle='#fff';c.beginPath();c.arc(w*.5,h*.9,w*.05,0,7);c.fill()};
const PH=['#8ad0ff','#ffd23f','#ff8ab0'].map((cl,i)=>{const m=drawn(.42,.75,phD(cl));m.position.set(-1+i,1.0,-2.5);rP.g.add(m);return m});
const shop=(t,red=0)=>{resetRoom(rP);rP.col(red,'#e0584a')};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','СКОЛЬКО СЪЕДАЕТ ОБМЕН',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ДВЕ БОЧКИ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const gz=T('Ганс из сказки'),sl=T('целый слиток'),y7=T('За 7 лет работы'),se=T('Сменял его'),lo=T('на лошадь,'),ko=T('на корову,'),kk=T('корову'),sv=T('на свинью,'),gu=T('на гуся,'),gg=T('гуся'),ka=T('на точильный камень.'),
 pt=T('пятая часть:'),pd=T('продаёте дешевле,'),pk=T('покупаете дороже.'),b100=T('Было 100.'),p5=T('После 5 обменов —'),o33=T('около 33.'),dt=T('Две трети'),rs=T('растаяли'),
 ps=T('посчитайте,'),vr=T('Вещь работает —'),sub=T('Подпишись,');
const itemAt=(t)=>t<lo?'gold':t<ko?'horse':t<sv?'cow':t<gu?'pig':t<ka?'goose':'stone';
const greyAt=(t)=>({gold:0,horse:.15,cow:.3,pig:.5,goose:.7,stone:.9})[itemAt(t)];
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
// Ганс идёт по дороге вдоль x
const hx=(t)=>lerp(-6,6,clamp((t-y7)/(S('s04')-y7)));
const walker=(t,md)=>{const x=hx(t);const k=itemAt(t);putH(k==='gold'||k==='stone'?'hold':md,x,0,t);putItem(k,x,0,t);return x};
const shots=[
{id:'hook',t0:0,t1:gz,out:'whipR',f(t,u){shop(t);PH.forEach((m,i)=>{m.visible=true});putH('calm',.9,-1.2,t);camPath(u,[-.6,1.1,3.6],[-.2,1.3,2.6],[.3,1.3,-2.4],[.4,1.4,-2.6],[60,56],-.03);fx.draw=K.hook(['ТЕЛЕФОН','КАЖДЫЙ ГОД?'],-1,gz-.05)}},
{id:'gold',t0:gz,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){roadSet(t,0);putH('hold',-6,0,t);putItem('gold',-6,0,t);const a=lerp(.6,-.2,u);cam.position.set(-6+Math.sin(a)*3.2,lerp(.7,1.4,ease(u)),Math.cos(a)*3.2);cam.lookAt(-6,1.1,0);cam.fov=54;cam.updateProjectionMatrix();fx.draw=K.big('СЛИТОК',sl,S('s02')-.05,'#ffd23f',220,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'years',t0:S('s03'),t1:se,in:'whipL',out:'whipR',f(t,u){roadSet(t,0);putH('hold',-6,0,t);putItem('gold',-6,0,t);camPath(u,[-5.2,5.2,2.6],[-5.6,1.5,3.2],[-6,.6,0],[-6,1.1,0],[60,54],.05);fx.draw=K.big('7 ЛЕТ',y7,se-.05,'#ffd23f',260,.13)}},
{id:'trade1',t0:se,t1:kk,in:'whipR',out:'whipL',f(t,u){roadSet(t,greyAt(t));const x=walker(t,'calm');linPath(u,[x-1.0,1.2,5.4],[x+.2,1.4,5.0],[x+.4,1.0,0],[x+.6,1.0,0],[58,58],0);fx.tags=[{txt:'−⅕',t:lo+.15,xy:[.72,.24]}]}},
{id:'trade2',t0:kk,t1:gg,in:'whipL',out:'whipUp',f(t,u){roadSet(t,greyAt(t));const x=walker(t,'calm');const a=lerp(.7,.1,u);cam.position.set(x+Math.sin(a)*4.2,lerp(2.4,1.3,ease(u)),Math.cos(a)*4.2);cam.lookAt(x+.5,.9,0);cam.fov=56;cam.updateProjectionMatrix();fx.tags=[{txt:'−⅕',t:sv+.15,xy:[.3,.24]}]}},
{id:'trade3',t0:gg,t1:S('s04'),in:'whipUp',out:'zoom',f(t,u){roadSet(t,greyAt(t));const x=walker(t,t>ka+.3?'shock':'calm');camPath(u,[x-.6,1.5,4.6],[x+.1,1.1,2.8],[x+.3,1.0,0],[x+.1,1.0,0],[56,50],.02);fx.draw=K.big('КАМЕНЬ',ka+.2,S('s04')-.05,'#ffffff',200,.13);fx.tags=[{txt:'−⅕',t:gu+.15,xy:[.7,.26]}]}},
{id:'fifth',t0:S('s04'),t1:pd,in:'zoom',out:'whipR',f(t,u){stairs(t,{n:2,grow:ss(S('s04'),pt,t)});const a=lerp(-.6,-.2,u);cam.position.set(-3+Math.sin(a)*5.5,lerp(2.0,3.0,ease(u)),Math.cos(a)*5.5);cam.lookAt(-3,2.2,0);cam.fov=58;cam.updateProjectionMatrix();fx.draw=K.big('−⅕',pt,pd-.05,'#ff5a3a',320,.13)}},
{id:'why',t0:pd,t1:S('s05'),in:'whipR',out:'whipUp',f(t,u){table(tW,[t>=pd-.05?1:0,t>=pk-.05?1:0],'#ff8a7a','#ffcf9a');topv(u,-.5,.3,10.6,8.8,.6,0,0,60)}},
{id:'stairs',t0:S('s05'),t1:o33,in:'whipUp',out:'whipL',f(t,u){const n=t<p5?1:1+Math.min(5,Math.floor((t-p5)/((o33-p5)/5))+1);stairs(t,{n,grow:1});linPath(u,[-6,2.8,11.5],[2,3.6,13],[-2,2.0,0],[.5,1.8,0],[60,58],.04);fx.draw=K.big(t<p5?'100':'5 ОБМЕНОВ',b100,o33-.05,t<p5?'#ffd23f':'#ffffff',t<p5?300:160,.13)}},
{id:'boom',t0:o33,t1:rs,in:'whipL',out:'whipR',f(t,u){const b=o33+.25;stairs(t,{n:6,boom:b,bg:t>b?'#c8ccd0':'#ffe0a8'});const a=lerp(-.2,.3,u);cam.position.set(Math.sin(a)*14,lerp(3.8,4.6,ease(u)),Math.cos(a)*14);cam.lookAt(0,1.9,0);cam.fov=58;cam.updateProjectionMatrix();shake(t,b,.35,.7);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[-3.75,1.6,0],a:clamp(h*3),seed:77}}fx.draw=K.big(t<dt?'33':'−⅔',o33+.05,rs-.05,'#ff5a3a',300,.13)}},
{id:'melt',t0:rs,t1:S('s06'),in:'whipR',out:'zoom',f(t,u){roadSet(t,.9);putH('shock',6,0,t);putItem('stone',6,0,t);camPath(u,[4.4,1.0,3.4],[5.4,1.3,2.4],[6,1.1,0],[6,1.25,0],[56,52],-.02);fx.draw=K.big('ПО ДОРОГЕ',T('по дороге.'),S('s06')-.05,'#ffffff',170,.13)}},
{id:'rule1',t0:S('s06'),t1:vr,in:'zoom',out:'whipR',f(t,u){table(tR,[t>T('перед обменом')-.1?1:0,0],'#7dffb8','#9ae0b8');topv(u,-.4,.25,10.6,9.0,.6,0,-.4,60);fx.draw=K.big('ПОСЧИТАЙТЕ',ps,vr-.05,'#ffffff',160,.13)}},
{id:'rule2',t0:vr,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){table(tR,[0,1],'#7dffb8','#9ae0b8');topv(u,.25,-.2,9.4,8.2,.6,0,.9,58);fx.draw=K.hook(['РАБОТАЕТ?','НЕ МЕНЯЙТЕ'],vr+.05,S('s07')-.05,['#ffffff','#7dffb8'])}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){roadSet(t,0);putH('happy',-6,0,t);putItem('gold',-6,0,t);camPath(u,[-5.4,1.2,3.6],[-5.9,1.3,2.8],[-6,1.0,0],[-6,1.05,0],[56,54],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});PH.forEach(m=>m.visible=false);f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)});PH.forEach(m=>{if(m.visible)face(m)})}});
return shots};
