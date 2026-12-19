import {kit} from '/lib_ru.js';
// 111 «Собака на сене» (Эзоп): собака улеглась в ясли на сено; сама его не ест, а голодного вола не подпускает.
// Деньги: вещь за 1000 дешевеет, например, на 20% в год: 1000 × 0,8³ = 512 ≈ 500 через 3 года — половина цены пролежала.
// Правило: раз в полгода продавай то, чем не пользовался целый год, и верни деньги в работу.
// Цветовая идея: тёплый золотой хлев → пыльный серый шкаф (деньги тают) → зелёный план.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',HAY='#e8c04a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- рисунки: собака (злая / довольная) и вол (грустный / жуёт)
const dogD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=11;const col='#b8bcc4';
 c.fillStyle=col;c.beginPath();c.ellipse(w*.5,h*.76,w*.26,h*.15,0,0,7);c.fill();c.stroke();
 c.beginPath();c.moveTo(w*.74,h*.7);c.quadraticCurveTo(w*.95,h*(mood==='happy'?.5:.66),w*.9,h*(mood==='happy'?.46:.7));c.stroke();
 c.fillStyle='#fff';c.beginPath();c.ellipse(w*.5,h*.8,w*.12,h*.09,0,0,7);c.fill();
 c.fillStyle=INK;[.34,.44,.56,.66].forEach(a=>c.fillRect(w*a-w*.025,h*.86,w*.05,h*.12));
 c.fillStyle='#4a4a52';[[-1],[1]].forEach(([s])=>{c.beginPath();c.moveTo(w*(.5+s*.12),h*.2);c.lineTo(w*(.5+s*.27),h*.02);c.lineTo(w*(.5+s*.27),h*.26);c.closePath();c.fill();c.stroke()});
 c.fillStyle=col;c.beginPath();c.arc(w*.5,h*.34,w*.25,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.ellipse(w*.5,h*.43,w*.14,h*.08,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.39,w*.05,h*.025,0,0,7);c.fill();
 const ey=h*.29;c.fillStyle='#fff';c.lineWidth=8;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey,w*.05,0,7);c.fill();c.stroke()});c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey+3,w*.022,0,7);c.fill()});
 c.lineWidth=10;if(mood==='angry'){[-1,1].forEach(s=>{c.beginPath();c.moveTo(w*(.5+s*.17),ey-h*.06);c.lineTo(w*(.5+s*.04),ey-h*.03);c.stroke()});
  c.fillStyle='#7a1a1a';c.beginPath();c.ellipse(w*.5,h*.47,w*.08,h*.03,0,0,7);c.fill();c.stroke();c.fillStyle='#fff';[-1,1].forEach(s=>{c.beginPath();c.moveTo(w*(.5+s*.05),h*.445);c.lineTo(w*(.5+s*.035),h*.475);c.lineTo(w*(.5+s*.065),h*.445);c.fill()})}
 else{c.beginPath();c.arc(w*.5,h*.44,w*.06,PI*.15,PI*.85);c.stroke()}};
const oxD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;const col='#a8643a';
 c.fillStyle=col;c.beginPath();c.roundRect(w*.14,h*.5,w*.72,h*.32,w*.14);c.fill();c.stroke();c.fillStyle=INK;[.22,.34,.66,.78].forEach(a=>c.fillRect(w*a-w*.03,h*.8,w*.06,h*.19));
 c.fillStyle='#f6ecd8';[-1,1].forEach(s=>{c.beginPath();c.moveTo(w*(.5+s*.16),h*.14);c.quadraticCurveTo(w*(.5+s*.36),h*.12,w*(.5+s*.38),h*.0);c.quadraticCurveTo(w*(.5+s*.28),h*.2,w*(.5+s*.14),h*.22);c.closePath();c.fill();c.stroke()});
 c.fillStyle=col;[-1,1].forEach(s=>{c.beginPath();c.ellipse(w*(.5+s*.27),h*.24,w*.09,h*.04,s*.3,0,7);c.fill();c.stroke()});
 c.beginPath();c.arc(w*.5,h*.3,w*.22,0,7);c.fill();c.stroke();
 c.fillStyle='#f0c8b0';c.beginPath();c.ellipse(w*.5,h*.41,w*.16,h*.08,0,0,7);c.fill();c.stroke();c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.06),h*.41,w*.02,0,7);c.fill()});
 const ey=h*.26;c.fillStyle='#fff';c.lineWidth=8;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.09),ey,w*.045,0,7);c.fill();c.stroke()});c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.09),ey+4,w*.02,0,7);c.fill()});
 c.lineWidth=9;if(mood==='sad'){[-1,1].forEach(s=>{c.beginPath();c.moveTo(w*(.5+s*.15),ey-h*.035);c.lineTo(w*(.5+s*.04),ey-h*.06);c.stroke()})}
 else{c.fillStyle=HAY;c.beginPath();c.moveTo(w*.42,h*.47);c.lineTo(w*.28,h*.52);c.moveTo(w*.5,h*.48);c.lineTo(w*.5,h*.56);c.moveTo(w*.58,h*.47);c.lineTo(w*.72,h*.52);c.strokeStyle='#c8a02a';c.lineWidth=8;c.stroke()}};
const DOG={angry:drawn(1.0,1.1,dogD('angry')),happy:drawn(1.0,1.1,dogD('happy'))},OX={sad:drawn(1.9,1.8,oxD('sad')),eat:drawn(1.9,1.8,oxD('eat'))};
const ALL=[...Object.values(DOG),...Object.values(OX)];ALL.forEach(m=>{scene.add(m);m.visible=false});
const put=(o,mood,x,y,z,t,bob=0)=>{Object.entries(o).forEach(([k,m])=>{m.visible=k===mood;if(k===mood){m.position.set(x,y+Math.abs(Math.sin(t*5))*bob,z);face(m)}})};
// ---------- 1. хлев: комната + ясли с сеном
const rB=K.room('barn111','#b8865a');const hayG=new THREE.Group();rB.g.add(hayG);
const manger=box(2.4,.6,1.2,'#7a4a2a',0,.3,-2.3);hayG.add(manger);const heap=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,PI*2,0,PI/2),lam(HAY));heap.scale.set(1.2,.55,.6);heap.position.set(0,.58,-2.3);heap.castShadow=true;heap.receiveShadow=true;hayG.add(heap);
{const R=rng(111);for(let i=0;i<4;i++){const b=box(.9,.5,.6,'#d8b040',-2.3+(i%2)*.95,.25+Math.floor(i/2)*.5,-3.3);hayG.add(b)}for(let i=0;i<30;i++){const s=box(.4+R()*.3,.02,.03,'#c8a02a',-1.1+R()*2.2,.9+R()*.1,-2.3+R()*.5-.25);s.rotation.y=R()*PI;hayG.add(s)}}
const barn=(u,to)=>{resetRoom(rB);rB.col(u,to);heap.material.color.set(HAY)};
// ---------- 2. шкаф спереди
const gW=new THREE.Group();const fl=plane(40,40,lam('#a89a8a'),0,0,0,-PI/2);fl.receiveShadow=true;gW.add(fl);gW.add(plane(40,12,lam('#c8c0d0'),0,6,-2.4));
gW.add(box(2.4,3.2,.06,'#4a3428',0,1.6,-2.32),box(.08,3.2,.9,'#6a4a3a',-1.16,1.6,-1.9),box(.08,3.2,.9,'#6a4a3a',1.16,1.6,-1.9),box(2.4,.08,.9,'#6a4a3a',0,3.16,-1.9),box(2.4,.1,.9,'#6a4a3a',0,.05,-1.9));
const doors=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*1.2,0,-1.4);const d=box(1.2,3.1,.06,'#8a5a3a',-s*.6,1.6,0);p.add(d);const k=cyl(.05,.08,GOLD,-s*1.05,1.6,.06);k.rotation.x=PI/2;p.add(k);gW.add(p);return p});
const shelf=box(2.2,.06,.8,'#5a3a2a',0,1.0,-1.85);gW.add(shelf);const carton=box(.9,.6,.6,'#c89a5a',-.45,1.33,-1.8);gW.add(carton);
const wheel=new THREE.Mesh(new THREE.TorusGeometry(.4,.05,8,30),lam('#3a3a44'));wheel.position.set(.5,1.45,-1.75);gW.add(wheel);
const dust=[];{const R=rng(7);for(let i=0;i<20;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.02,6,4),new THREE.MeshBasicMaterial({color:'#fff'}));m.position.set(-1+R()*2,.5+R()*2.6,-1.2+R()*.6);gW.add(m);dust.push(m)}}
const wHemi=new THREE.HemisphereLight('#fff','#a89a8f',3.0);gW.add(wHemi);sunRig(gW,[-5,9,8],[0,1,-2],'#fff2e0',2.4,8);addSet('ward111',gW);
const wardrobe=(t,bg,open)=>{gW.visible=true;scene.background=new THREE.Color(bg);doors.forEach((p,i)=>p.rotation.y=(i?-1:1)*open*1.9);dust.forEach((m,i)=>m.position.y=.5+((t*.12+i*.13)%2.6))};
// ---------- 3. коробка с ценником сверху
const gT=new THREE.Group();const tex=canvasTex(512,512,(c,w,h)=>{for(let i=0;i<6;i++){c.fillStyle=i%2?'#b8a898':'#a89888';c.fillRect(i*w/6,0,w/6,h);c.strokeStyle='rgba(40,30,20,.6)';c.lineWidth=4;c.strokeRect(i*w/6,-4,w/6,h+8)}},{wrap:true});tex.repeat.set(5,5);
const tfl=plane(30,30,lam('#fff',{map:tex}),0,0,0,-PI/2);tfl.receiveShadow=true;gT.add(tfl);gT.add(box(2.4,.5,1.8,'#c89a5a',0,.25,0));gT.add(plane(2.2,1.6,lam('#5a3a22'),0,.51,0,-PI/2));
[-1,1].forEach(s=>{const f=box(2.4,.04,.7,'#d8aa6a',0,.5,s*1.25);f.rotation.x=s*.5;gT.add(f)});
const prices=[['1000','#fff7d8'],['800','#fff0c0'],['640','#ffd8b0'],['≈500','#ffb8a0']].map(([p,bg])=>{const s=K.stand(1.6,1.0,bg,[{t:'ЦЕНА',s:60,y:.25,c:'#666'},{t:p,s:140,y:.66,c:INK}],0,.56,0);s.rotation.x=-PI/2;gT.add(s);return s});
const tHemi=new THREE.HemisphereLight('#fff','#a89a8f',3.0);gT.add(tHemi);sunRig(gT,[-5,20,6],[0,0,0],'#fff1d9',2.4,8);addSet('tag111',gT);
const tagSet=(bg,k)=>{gT.visible=true;scene.background=new THREE.Color(bg);prices.forEach((s,i)=>s.visible=i===k)};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 4. комната: башня цены 1000 (10 пачек) → ≈500 (5 пачек)
const rM=K.room('rM111','#a8a0b0');const tw=K.tower('#7ab8e8',-1.1,-1.9),tw2=K.tower('#e8a07a',1.1,-1.9);rM.g.add(tw.g,tw2.g);
const lA=K.stand(1.5,.62,'#fff',[{t:'КУПИЛ',s:58,y:.33,c:INK},{t:'1000',s:78,y:.75,c:'#2a5a8a'}],-1.1,0,-1.5),lB=K.stand(1.5,.62,'#fff',[{t:'ЧЕРЕЗ 3 ГОДА',s:52,y:.33,c:INK},{t:'≈500',s:78,y:.75,c:'#a83a2a'}],1.1,0,-1.5);rM.g.add(lA,lB);
const roomM=(u,to,nB)=>{resetRoom(rM);rM.col(u,to);tw.set(10);tw2.set(nB);lA.position.y=10*.3+.5;lB.position.y=Math.max(nB,1)*.3+.5;lB.visible=nB>0};
// ---------- 5. правило
const tR=K.makeTable('tR111','РАЗБОР ШКАФА',[['РАЗ В ПОЛГОДА','открой шкаф и кладовку'],['НЕ БРАЛ ГОД?','продай, пока стоит денег'],['ДЕНЬГИ — В РАБОТУ','в запас или на цель']],'#c58a4e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ЧТО ДЕЛАТЬ С ВЕЩАМИ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','МЕШОК КРЫЛОВА',0,9,24,16,9,'#ffb07a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const kg=T('Каждый год'),od=T('они дешевеют.'),sns=T('собака на сене'),ez=T('из басни Эзопа.'),sne=T('Сама его не ест,'),gv=T('а голодного вола'),np=T('не подпускает.'),
 ip=T('и пользы'),nik=T('от него никому.'),vs=T('в шкафу.'),k1000=T('Купил за 1000,'),dsh=T('а она дешевеет,'),p20=T('на 20% в год.'),c3=T('Через 3 года'),p500=T('около 500.'),
 pd=T('Половина денег'),pr=T('Правило:'),rp=T('раз в полгода'),prd=T('продавай то,'),cnp=T('чем не пользовался'),vd=T('И верни деньги'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:kg,out:'whipR',f(t,u){camPath(u,[.8,.9,3.4],[.4,1.0,2.6],[0,1.0,-2.0],[0,1.05,-2.0],[60,56],.02);barn(0,'#d8a860');put(DOG,'angry',0,.75,-2.2,t);put(OX,'sad',1.9,0,-1.6,t);
 fx.draw=K.hook(['ВЕЩИ ЛЕЖАТ —','ДЕНЬГИ ТАЮТ?'],-1,kg-.05,['#ffffff',GOLD])}},
{id:'cheaper',t0:kg,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){topv(u,-.3,.3,5.6,4.8,0,0,.7,56);tagSet('#c8c4cc',Math.min(3,Math.floor(ss(kg,S('s02')-.3,t)*3.99)));
 fx.draw=K.big('ДЕШЕВЕЮТ',od,S('s02')-.05,RED,190,.12)}},
{id:'promise',t0:S('s02'),t1:sns,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'aesop',t0:sns,t1:S('s03'),in:'whipL',out:'whipR',f(t,u){const a=lerp(.7,-.3,u);cam.position.set(Math.sin(a)*3.8,lerp(1.4,1.7,u),-2.2+Math.cos(a)*3.8);look(0,1.1,-2.2,56);barn(.2,'#e8b860');put(DOG,'angry',0,.75,-2.2,t);
 fx.tags=[{txt:'ЭЗОП',t:ez,xy:[.5,.1]}];fx.draw=K.big('СОБАКА НА СЕНЕ',sns,S('s03')-.05,GOLD,130,.2)}},
{id:'lie',t0:S('s03'),t1:sne,in:'whipR',out:'whipL',f(t,u){camPath(u,[-.4,3.6,1.2],[.2,2.6,.4],[0,.8,-2.3],[0,.9,-2.3],[58,54],-.03);barn(.2,'#e8b860');put(DOG,'happy',0,.75,-2.2,t);fx.draw=K.big('НА СЕНО',T('на сено.'),sne-.05,'#ffffff',170,.16)}},
{id:'ox',t0:sne,t1:S('s04'),in:'whipL',out:'whipUp',f(t,u){linPath(u,[2.6,1.2,2.6],[1.4,1.2,2.9],[.6,1.0,-2.0],[.4,1.0,-2.0],[60,56],.02);barn(.3,'#e8b860');const x=lerp(3.2,1.5,ss(gv-.3,np,t));put(OX,'sad',x,0,-1.6,t,.04);put(DOG,'angry',0,.75,-2.2,t);shake(t,np,.1,.4);
 fx.draw=t<np?K.big('САМА НЕ ЕСТ',sne,np,'#ffffff',150,.16):K.big('НЕ ДАМ!',np,S('s04')-.05,RED,220,.16)}},
{id:'waste',t0:S('s04'),t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){const a=lerp(-.8,.6,u);cam.position.set(Math.sin(a)*5.2,lerp(3.4,2.6,u),-2.0+Math.cos(a)*5.2);look(.5,.8,-2.0,58);barn(ss(S('s04'),S('s05'),t),'#8a8a94');heap.material.color.set(new THREE.Color(HAY).lerp(new THREE.Color('#9a9070'),ss(S('s04'),S('s05'),t)));
 put(DOG,'angry',0,.75,-2.2,t);put(OX,'sad',1.6,0,-1.6,t);fx.draw=K.big('НИКОМУ',nik,S('s05')-.05,'#ffffff',200,.16)}},
{id:'ward',t0:S('s05'),t1:k1000,in:'zoom',out:'whipR',f(t,u){camPath(u,[0,1.6,4.6],[0,1.5,1.4],[0,1.5,-1.9],[0,1.4,-1.9],[60,54],0);wardrobe(t,'#b8b4c0',ss(S('s05'),vs,t));fx.draw=K.big('В ШКАФУ',vs,k1000-.05,'#ffffff',180,.14)}},
{id:'tag',t0:k1000,t1:c3,in:'whipR',out:'whipL',f(t,u){topv(u,.3,-.3,4.6,5.4,0,0,.7,56);const k=t<p20?0:Math.min(2,1+Math.floor((t-p20)/.7));tagSet('#c8c4cc',k);
 fx.draw=t<dsh?K.big('1000',k1000,dsh,'#ffffff',240,.12):K.big('−20% В ГОД',dsh,c3-.05,RED,150,.12)}},
{id:'towers',t0:c3,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){camPath(u,[-.6,1.6,3.8],[0,1.8,3.4],[0,1.9,-1.9],[0,2.0,-1.9],[72,70],-.02);const n=Math.round(lerp(10,5,ss(c3,p500+.3,t)));roomM(ss(c3,S('s06'),t)*.4,'#c8a0a0',n);
 fx.draw=K.big('≈500',p500,S('s06')-.05,RED,240,.12)}},
{id:'impact',t0:S('s06'),t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){const hit=pd+.1;const a=lerp(.4,-.2,u);cam.position.set(Math.sin(a)*5.4,lerp(2.2,1.8,u),-1.9+Math.cos(a)*5.4);look(0,1.9,-1.9,74);roomM(1,'#c84a3a',5);rM.hemi.intensity=2.8;
 shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.1,2.6,-3.9],a:clamp(h*3),seed:111};rM.debris.visible=true}
 fx.draw=K.big('−50%',hit,S('s07')-.05,RED,260,.12)}},
{id:'rule',t0:S('s07'),t1:cnp,in:'whipL',out:'whipR',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table([t>rp?1:0,t>prd?1:0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('РАЗ В ПОЛГОДА',rp,cnp-.05,GREEN,130,.1)}},
{id:'sell',t0:cnp,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table([1,1,t>vd?1:0],'#9ae08a','#e8f4d8');
 fx.draw=t<vd?K.big('ПРОДАЙ',cnp+.1,vd,GOLD,220,.12):K.big('В РАБОТУ',vd,S('s08')-.05,GREEN,200,.12)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[1.0,1.0,3.4],[.5,1.1,2.8],[.3,1.0,-2.0],[.3,1.05,-2.0],[58,54],-.02);barn(1,'#b8d890');put(OX,'eat',.4,0,-1.3,t);put(DOG,'happy',-1.8,0,-1.2,t)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){ALL.forEach(m=>m.visible=false);f.call(this,t,u)}});
return shots};
