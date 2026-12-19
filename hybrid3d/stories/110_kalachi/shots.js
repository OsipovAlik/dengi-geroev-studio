import {kit} from '/lib_ru.js';
// 110 «Три калача и одна баранка» (Л. Н. Толстой): мужик съел три калача — всё ещё голоден; съел одну баранку — наелся;
// и решил, что калачи ел зря, надо было сразу баранку. А сытым его сделали все четыре.
// Деньги: 10% в месяц × 12 месяцев = 120% месячной зарплаты (12 × 10 = 120).
// Правило: не бросай план, если результата не видно, — считай итог за год.
// Цветовая идея: серо-голубое голодное утро → тёплое золото сытости и накоплений.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',BREAD='#d8963e';
// ---------- выпечка
const mkKalach=()=>{const g=new THREE.Group();const r=new THREE.Mesh(new THREE.TorusGeometry(.13,.065,14,36),lam(BREAD));r.rotation.x=PI/2;r.castShadow=true;r.receiveShadow=true;g.add(r);
 const h=box(.05,.05,.2,'#c07a2a',0,.02,-.2);g.add(h);const top=new THREE.Mesh(new THREE.TorusGeometry(.13,.02,8,36),lam('#f0c070'));top.rotation.x=PI/2;top.position.y=.05;g.add(top);return g};
const mkBaranka=()=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.1,.03,12,36),lam('#b8702a'));r.rotation.x=PI/2;r.castShadow=true;const g=new THREE.Group();g.add(r);return g};
// ---------- 1. ярмарка: прилавок с калачами
const gM=new THREE.Group();const gr=plane(200,200,lam('#c8b89a'),0,0,0,-PI/2);gr.receiveShadow=true;gM.add(gr);
const counter=box(3.2,.9,.8,'#9a6a3a',0,.45,-2.2);gM.add(counter);
const stripes=canvasTex(512,128,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#e8402a';c.fillRect(i*w/8,0,w/8,h)}c.strokeStyle=INK;c.lineWidth=8;c.strokeRect(0,0,w,h)});
const awn=plane(3.6,1.0,lam('#fff',{map:stripes,side:THREE.DoubleSide}),0,2.6,-1.9,-.5);awn.castShadow=true;gM.add(awn);
[-1.6,1.6].forEach(x=>gM.add(box(.1,2.6,.1,'#6a4a2a',x,1.3,-1.85)));
const sign=K.stand(2.2,.6,'#fff7d8',[{t:'КАЛАЧИ · БАРАНКИ',s:70,y:.5,c:INK}],0,3.3,-2.0);gM.add(sign);
const stallK=[];for(let i=0;i<6;i++){const k=mkKalach();k.position.set(-1.2+i*.48,.93,-2.15+(i%2)*.15);gM.add(k);stallK.push(k)}
for(let i=0;i<5;i++){const b=mkBaranka();b.position.set(-1+i*.5,.93,-1.9);gM.add(b)}
{const R=rng(110);for(let i=0;i<7;i++){const x=-12+i*4,w=2.6+R()*.8,h=2.6+R()*1.4;gM.add(box(w,h,2,['#e8d0a0','#b8d0e0','#e0b0a0','#c8d8a8'][i%4],x,h/2,-7-R()*1.5));const roof=new THREE.Mesh(new THREE.ConeGeometry(w*.8,1.2,4),lam('#8a4a3a'));roof.rotation.y=PI/4;roof.position.set(x,h+.6,-7.5);roof.castShadow=true;gM.add(roof)}}
const mHemi=new THREE.HemisphereLight('#fff','#a8a090',3.0);gM.add(mHemi);sunRig(gM,[-7,14,9],[0,0,-1.5],'#fff2d8',2.6,12);addSet('market110',gM);
const market=(bg,hemi=3)=>{gM.visible=true;scene.background=new THREE.Color(bg);mHemi.intensity=hemi};
// люди
const man=new Puppet('man',1.7),seller=new Puppet('big',1.85);const PP=[man,seller];PP.forEach(p=>scene.add(p.m));
const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const manM=(t,x,z,o={})=>man.pose(x,z,{expr:'neutral',col:'#c8402a',hair:'#7a4a22',blink:bl(t),...o});
const sellM=(t,o={})=>seller.pose(.6,-2.75,{expr:'smile',col:'#3a6aa8',hair:'#2a1a1a',blink:bl(t,.5),...o});
// ---------- 2. тарелка сверху
const gP=new THREE.Group();const tex=canvasTex(512,512,(c,w,h)=>{const R=rng(5);for(let i=0;i<6;i++){const v=R()*24;c.fillStyle=`rgb(${170+v},${120+v*.7},${72+v*.4})`;c.fillRect(i*w/6,0,w/6,h);c.strokeStyle='rgba(50,25,10,.7)';c.lineWidth=4;c.strokeRect(i*w/6,-4,w/6,h+8)}},{wrap:true});tex.repeat.set(5,5);
const tt=plane(30,30,lam('#fff',{map:tex}),0,0,0,-PI/2);tt.receiveShadow=true;gP.add(tt);
const plate=cyl(1.35,.06,'#f6f2e6',0,.03,0);gP.add(plate);const rim=new THREE.Mesh(new THREE.TorusGeometry(1.35,.05,8,60),lam('#3a6aa8'));rim.rotation.x=PI/2;rim.position.y=.06;gP.add(rim);
const pK=[[-.55,-.45],[.55,-.45],[-.55,.5]].map(([x,z])=>{const k=mkKalach();k.scale.setScalar(2.4);k.position.set(x,.06,z);gP.add(k);return k});
const pB=mkBaranka();pB.scale.setScalar(2.4);pB.position.set(.55,.06,.5);gP.add(pB);
const nums=['1','2','3','4'].map((n,i)=>{const s=K.stand(.5,.5,i<3?'#fff7d8':GOLD,[{t:n,s:170,y:.55,c:INK}],0,0,0);s.rotation.x=-PI/2;gP.add(s);return s});
const pHemi=new THREE.HemisphereLight('#fff','#a89a8f',3.0);gP.add(pHemi);sunRig(gP,[-5,20,6],[0,0,0],'#fff1d9',2.4,8);addSet('plate110',gP);
const platePos=[[-.55,-.45],[.55,-.45],[-.55,.5],[.55,.5]];
const plateSet=(bg,vis,numsOn=0)=>{gP.visible=true;scene.background=new THREE.Color(bg);pK.forEach((k,i)=>k.visible=vis[i]);pB.visible=vis[3];
 nums.forEach((s,i)=>{s.visible=numsOn>i;s.position.set(platePos[i][0],.5,platePos[i][1])})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 3. комната: зарплата 100% (10 пачек) против отложенного за год (12 пачек по 10%)
const rM=K.room('rM110','#8aa0b8');
const mkT=(col,x,n)=>{const g=new THREE.Group();const bs=[];for(let i=0;i<n;i++){const b=box(1.1,.24,.7,col,0,.13+i*.26,0);b.visible=false;g.add(b);bs.push(b)}g.position.set(x,0,-1.9);rM.g.add(g);return{g,set(k){bs.forEach((b,i)=>b.visible=i<k)}}};
const tS=mkT('#b8c0c8',-1.1,10),tA=mkT(GOLD,1.1,12);
const lS=K.stand(1.5,.62,'#fff',[{t:'ЗАРПЛАТА',s:58,y:.33,c:INK},{t:'100%',s:78,y:.75,c:'#555'}],-1.1,0,-1.5),lA=K.stand(1.5,.62,'#fff',[{t:'ОТЛОЖЕНО',s:58,y:.33,c:INK},{t:'120%',s:78,y:.75,c:'#2a7a2a'}],1.1,0,-1.5);rM.g.add(lS,lA);
const roomM=(u,to,nS,nA)=>{resetRoom(rM);rM.col(u,to);tS.set(nS);tA.set(nA);lS.position.y=nS*.26+.5;lA.position.y=Math.max(nA,1)*.26+.5;lS.visible=nS>0;lA.visible=nA>=12};
// ---------- 4. правило на столе
const tR=K.makeTable('tR110','ПЛАН НА ГОД',[['НЕ БРОСАЙ','даже если пока не видно'],['СЧИТАЙ ЗА ГОД','12 × 10% = 120%'],['КАЖДЫЙ МЕСЯЦ','каждая пачка важна']],'#c58a4e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПОЧЕМУ БРОСАТЬ РАНО',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','СОБАКА НА СЕНЕ',0,9,24,16,9,'#ffb07a');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const hb=T('Хочется бросить?'),mt=T('Мужик у Толстого'),k3=T('три калача —'),gol=T('и всё ещё голодный.'),ob=T('Съел одну баранку —'),nae=T('и наелся.'),
 zk=T('зря калачи ел,'),nb=T('надо было'),sb=T('сразу баранку!'),vse=T('от всех четырёх.'),tak=T('Так и с деньгами:'),pm=T('первые месяцы'),nm=T('не меняется.'),
 m10=T('А 10% в месяц'),zg=T('за год —'),p120=T('это 120%'),pv=T('Правило:'),nbp=T('не бросай план,'),si=T('Считай итог'),zag=T('за год.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:hb,out:'whipR',f(t,u){camPath(u,[.9,.9,3.4],[.5,1.0,2.7],[0,1.15,-1.2],[0,1.2,-1.2],[60,56],.02);market('#c8d4e0',2.7);manM(t,-.4,-.9,{expr:'neutral',aR:[.9,.6],propR:'cash'});sellM(t);
 fx.draw=K.hook(['ОТКЛАДЫВАЕШЬ,','А ТОЛКУ НЕТ?'],-1,hb-.05,['#ffffff',GOLD])}},
{id:'quit',t0:hb,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){const a=lerp(-.5,.2,u);cam.position.set(-.4+Math.sin(a)*2.6,lerp(1.1,1.3,u),-.9+Math.cos(a)*2.6);look(-.4,1.3,-.9,54);market('#c8d4e0',2.7);manM(t,-.4,-.9,{expr:'angry',aR:[.3,.2],aL:[.3,.2]});sellM(t,{expr:'neutral'});
 fx.draw=K.big('БРОСИТЬ?',hb,S('s02')-.05,RED,200,.2)}},
{id:'promise',t0:S('s02'),t1:mt,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'tolstoy',t0:mt,t1:S('s03'),in:'whipL',out:'whipR',f(t,u){linPath(u,[-3.6,1.3,2.2],[-1.2,1.25,2.8],[-.8,1.2,-1.6],[0,1.2,-1.6],[56,54],.02);market('#d0dce8',2.9);manM(t,-.6,-1.3,{expr:'sly',aR:[1.4,.4]});sellM(t);
 fx.tags=[{txt:'Л. Н. ТОЛСТОЙ',t:mt+.1,xy:[.5,.1]}];fx.draw=K.big('ОШИБСЯ',T('ошибся так же.'),S('s03')-.05,RED,170,.2)}},
{id:'eat3',t0:S('s03'),t1:ob,in:'whipR',out:'whipL',f(t,u){topv(u,-.4,.3,6.4,5.6,0,0,.9,56);const k=ss(k3,gol+.3,t);plateSet('#c8d4e0',[k<.25,k<.6,k<.95,true],t>k3?3:0);
 fx.draw=t<gol?K.big('3 КАЛАЧА',k3,gol,'#ffffff',190,.12):K.big('ВСЁ ЕЩЁ ГОЛОДЕН',gol,ob-.05,RED,110,.12)}},
{id:'baranka',t0:ob,t1:S('s04'),in:'whipL',out:'whipUp',f(t,u){camPath(u,[.3,1.3,2.6],[.15,1.4,2.0],[-.3,1.35,-1.1],[-.3,1.4,-1.1],[54,48],0);market('#f2dca0',3.2);manM(t,-.3,-1.1,{expr:t>nae?'smile':'neutral',aR:[1.7,1.2],propR:null,talk:t<nae?1:0});
 fx.draw=K.big('СЫТ!',nae,S('s04')-.05,GOLD,240,.2)}},
{id:'slap',t0:S('s04'),t1:S('s05'),in:'whipUp',out:'zoom',f(t,u){const a=lerp(.7,.1,u);cam.position.set(-.3+Math.sin(a)*3,lerp(1.6,1.3,u),-1.1+Math.cos(a)*3);look(-.3,1.3,-1.1,54);market('#f2dca0',3.2);
 manM(t,-.3,-1.1,{expr:t>zk?'angry':'shock',aR:t>zk-.2?[2.3,1.5]:[.5,.4],talk:1});sellM(t,{expr:'sly'});shake(t,zk,.14,.4);if(t>zk&&t<zk+.2)fx.flash=.35*(1-(t-zk)/.2);
 fx.draw=t<nb?K.big('ЗРЯ?!',zk,nb,RED,240,.2):K.big('НАДО БАРАНКУ!',nb,S('s05')-.05,'#ffffff',120,.2)}},
{id:'four',t0:S('s05'),t1:tak,in:'zoom',out:'whipR',f(t,u){topv(u,.3,-.4,5.4,6.4,0,0,.9,58);plateSet('#f4e4b0',[true,true,true,true],1+ss(S('s05'),vse,t)*3.2);
 fx.draw=K.big('1 + 1 + 1 + 1',vse-.1,tak-.05,GOLD,150,.12)}},
{id:'months',t0:tak,t1:S('s06'),in:'whipR',out:'whipL',f(t,u){camPath(u,[-.2,1.3,3.6],[.6,1.5,3.2],[1.1,1.2,-1.9],[1.1,1.3,-1.9],[64,62],-.02);const n=1+Math.floor(ss(pm,nm,t)*2.99);roomM(0,'#c8a04a',0,n);
 fx.draw=K.big(t<nm?'МЕСЯЦ '+n:'НИЧЕГО?',t<nm?pm:nm,t<nm?nm:S('s06')-.05,t<nm?'#ffffff':RED,t<nm?170:200,.14)}},
{id:'year',t0:S('s06'),t1:p120,in:'whipL',out:'whipUp',f(t,u){const a=lerp(-.6,.5,u);cam.position.set(Math.sin(a)*5.6,lerp(2.0,2.6,u),-1.9+Math.cos(a)*5.6);look(0,1.7,-1.9,74);const n=Math.round(lerp(3,12,ss(m10,p120,t)));roomM(ss(S('s06'),p120,t)*.5,'#e8c06a',10,n);
 fx.draw=K.big(n+' × 10%',zg,p120-.05,'#ffffff',170,.12)}},
{id:'impact',t0:p120,t1:S('s07'),in:'whipUp',out:'whipL',f(t,u){const hit=p120+.1;camPath(u,[0,1.5,3.9],[0,1.8,3.4],[0,1.9,-1.9],[0,2.0,-1.9],[72,68],0);roomM(1,'#e8c06a',10,12);rM.hemi.intensity=3.8;
 shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[1.1,3.3,-2.3],a:clamp(h*3),seed:110};rM.debris.visible=true}
 fx.draw=K.big('120%',hit,S('s07')-.05,GOLD,280,.12)}},
{id:'rule',t0:S('s07'),t1:si,in:'whipL',out:'whipR',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table([t>nbp?1:0,0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('НЕ БРОСАЙ',nbp,si-.05,GREEN,170,.1)}},
{id:'count',t0:si,t1:S('s08'),in:'whipR',out:'whipL',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table([1,t>zag?1:0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('ЗА ГОД',zag,S('s08')-.05,GOLD,220,.12)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[1.0,1.0,3.3],[.5,1.1,2.7],[0,1.2,-1.2],[0,1.25,-1.2],[58,54],-.02);market('#f2dca0',3.2);manM(t,-.4,-1.0,{expr:'smile',talk:1,aR:[1.6,.4]});sellM(t)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){PP.forEach(p=>p.hide());f.call(this,t,u)}});
return shots};
