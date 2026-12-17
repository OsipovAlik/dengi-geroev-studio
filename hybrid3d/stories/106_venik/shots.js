import {kit} from '/lib_ru.js';
// 106 «Отец и сыновья» (Л. Н. Толстой): отец дал сыновьям веник — сломать не смогли; развязал — прутья сломали по одному.
// Деньги: 10% в кошельке — прутик, его ломает первая покупка; 10% с каждой зарплаты в одном месте — за год 12×10% = 120% зарплаты.
// Правило: в день дохода сразу отложи свою долю в одно отдельное место и не трогай.
// Цветовая идея: холодная серо-синяя изба (деньги тают) → красный удар покупки → тёплое золото связанного веника.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- веник: 12 прутьев, каждый из двух половин (чтобы ломался)
const mkBroom=()=>{const g=new THREE.Group();const tw=[];const R=rng(106);
 for(let i=0;i<12;i++){const a=i/12*PI*2+R()*.3,r=.03+R()*.06;const root=new THREE.Group();const pa=new THREE.Group(),pb=new THREE.Group();
  const col=['#b8823a','#a87030','#c8944a'][i%3];pa.add(cyl(.028,.6,col,0,.3,0));pb.add(cyl(.028,.6,col,0,-.3,0));root.add(pa,pb);
  const bx=Math.cos(a)*r,bz=Math.sin(a)*r;root.position.set(bx,0,bz);g.add(root);tw.push({root,pa,pb,bx,bz,sx:Math.cos(a)*.12,sz:Math.sin(a)*.12})}
 const tie=cyl(.13,.09,'#d8302a',0,.32,0);const tie2=cyl(.13,.09,'#d8302a',0,-.05,0);g.add(tie,tie2);scene.add(g);g.visible=false;
 return{g,tw,tie,tie2,
  // spread 0..1: развязан и разложен; brk[i] 0..1: сломан
  set(x,y,z,{lie=0,spread=0,brk=null,bend=0,ry=0}={}){g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,lie?PI/2:bend);tie.visible=tie2.visible=spread<.05;
   tw.forEach((w,i)=>{const fz=(i-5.5)*.2;w.root.position.set(lerp(w.bx,0,spread),0,lerp(w.bz,fz,spread));w.root.rotation.set(lerp(w.sz,0,spread)*.6*(-1),0,lerp(w.sx,0,spread)*.6);
    const b=brk?brk[i]:0;w.pa.rotation.set(0,0,0);w.pb.rotation.set(0,0,0);w.pa.position.set(0,0,0);w.pb.position.set(0,0,0);
    if(b>0){w.pa.rotation.x=b*.9;w.pb.rotation.x=-b*.9;w.pa.position.y=b*.04;w.pb.position.y=-b*.04}})}}};
const BR=mkBroom();
// ---------- кошелёк, ценник, монета
const wallet=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle='#7a4a2a';c.beginPath();c.roundRect(w*.05,h*.25,w*.9,h*.68,w*.08);c.fill();c.stroke();c.fillStyle='#8e5a34';c.beginPath();c.roundRect(w*.05,h*.25,w*.9,h*.22,w*.06);c.fill();c.stroke();
 c.fillStyle=GOLD;c.beginPath();c.arc(w*.8,h*.36,w*.05,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.font=`800 ${w*.2}px Pop`;c.textAlign='center';c.textBaseline='middle';c.fillText('КОШЕЛЁК',w*.5,h*.72,w*.8)};
const tag=(c,w,h)=>{c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.fillStyle=RED;c.beginPath();c.moveTo(w*.2,h*.05);c.lineTo(w*.95,h*.05);c.lineTo(w*.95,h*.95);c.lineTo(w*.2,h*.95);c.lineTo(w*.03,h*.5);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.arc(w*.18,h*.5,w*.05,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`800 ${h*.36}px Pop`;c.fillText('КУПИТЬ!',w*.58,h*.52,w*.68)};
const WA=drawn(1.6,1.2,wallet),TG=drawn(1.4,.6,tag);const BB=[WA,TG];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- люди: отец и три сына
const F=new Puppet('big',1.85),S1=new Puppet('man',1.62),S2=new Puppet('man',1.58),S3=new Puppet('man',1.55);const PP=[F,S1,S2,S3];PP.forEach(p=>scene.add(p.m));
const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const father=(t,x,z,o={})=>F.pose(x,z,{expr:'neutral',col:'#4a5a6a',hair:'#e0e0e0',blink:bl(t),...o});
const sons=(t,o=[{},{},{}],xs=[.2,1.1,1.95],zs=[-.6,-1.0,-.5])=>{[S1,S2,S3].forEach((s,i)=>s.pose(xs[i],zs[i],{expr:'neutral',col:['#c8502a','#3a7ac8','#4a9a4a'][i],hair:['#3a2418','#6a4a2a','#2a1a10'][i],blink:bl(t,i*.7),...o[i]}))};
// ---------- 1. изба
const rI=K.room('rI106','#4a5a7a');
const izba=(t,u,to)=>{resetRoom(rI);rI.col(u,to)};
// ---------- 2. комната с кошельком
const rW=K.room('rW106','#5a6a8a');const tbl=box(2.6,.9,1.4,'#8a6a4a',0,.45,-.6);rW.g.add(tbl);
const pct=K.stand(1.0,.55,'#fff',[{t:'10%',s:120,y:.55,c:INK}],0,0,0);scene.add(pct);pct.visible=false;
const wroom=(t,u,to)=>{resetRoom(rW);rW.col(u,to)};
// ---------- 3. площадь: башня из 12 месяцев против одной зарплаты
const gP=new THREE.Group();gP.add(Object.assign(plane(200,200,lam('#e0dccc'),0,0,0,-PI/2),{receiveShadow:true}));
for(let i=0;i<12;i++){const R=rng(70+i);const h=6+R()*9;const b=box(4,h,4,['#c8d0e0','#d0c8c0','#c0d0c8'][i%3],-26+i*5,h/2,-14);b.castShadow=true;b.receiveShadow=true;gP.add(b)}
const tw=(col,x,z,n)=>{const g=new THREE.Group();const bs=[];for(let i=0;i<n;i++){const b=box(1.1,.28,.7,col,0,.16+i*.3,0);b.visible=false;g.add(b);bs.push(b)}g.position.set(x,0,z);gP.add(g);return{g,set(k){bs.forEach((b,i)=>b.visible=i<k)}}};
const tA=tw(GOLD,-1.3,-2,12),tB=tw('#9aa8c0',1.3,-2,10);tA.g.scale.setScalar(1.2);tB.g.scale.setScalar(1.2);
const sA=K.stand(2.4,.9,'#fff',[{t:'12 × 10%',s:70,y:.3,c:INK},{t:'120%',s:120,y:.72,c:GREEN}],-1.3,5.4,-2),sB=K.stand(2.4,.9,'#fff',[{t:'ЗАРПЛАТА',s:66,y:.3,c:INK},{t:'100%',s:120,y:.72,c:'#5a6a8a'}],1.3,4.6,-2);gP.add(sA,sB);
gP.add(new THREE.HemisphereLight('#fff','#b8a890',3.0));sunRig(gP,[-10,30,14],[0,0,-2],'#fff0d0',2.4,24);addSet('plaza106',gP);
const plaza=(t,a,b,bg='#e8e0d0')=>{gP.visible=true;scene.background=new THREE.Color(bg);tA.set(a);tB.set(b);sA.visible=a>=12;sB.visible=b>0};
// ---------- 4. правило на столе
const tR=K.makeTable('tR106','КОПИЛКА',[['В ДЕНЬ ДОХОДА','сразу, а не в конце месяца'],['СВОЯ ДОЛЯ','например, 10%'],['ОДНО МЕСТО','отдельно — и не трогать']],'#c58a4e');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО КОПИЛКИ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','ПЕСНЯ САПОЖНИКА',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const otc=T('Отец из рассказа'),pe=T('показал это'),nv=T('на венике.'),vn=T('веник:'),sl=T('сломайте.'),ns=T('Никто не смог.'),rz=T('развязал его —'),kp=T('и каждый прутик'),sll=T('сломался легко.'),
 kw=T('10% в кошельке —'),pr=T('прутик.'),il=T('Их ломает'),pp=T('первая же покупка.'),a10=T('А 10%'),om=T('в одном месте —'),zg=T('за год это'),bz=T('больше целой'),
 pv=T('Правило:'),dd=T('в день дохода'),so=T('сразу отложи'),sd=T('свою долю'),vo=T('в одно'),om2=T('отдельное место —'),nt=T('и не трогай.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const brkArr=(t,t0,step)=>BR.tw.map((_,i)=>ss(t0+i*step,t0+i*step+.12,t));
const shots=[
{id:'hook',t0:0,t1:otc,out:'zoom',f(t,u){camPath(u,[.4,1.3,3.2],[.3,1.35,2.4],[-.2,1.45,-1],[-.2,1.45,-1],[64,58],.02);izba(t,0,'#4a5a7a');father(t,-.5,-1.1,{expr:'sly',aR:[.9,.5]});BR.set(.25,.62,-1.0,{});fx.draw=K.hook(['ОТКЛАДЫВАЕШЬ,','А ДЕНЕГ НЕТ?'],-1,otc-.05,['#ffffff',GOLD])}},
{id:'father',t0:otc,t1:S('s02'),in:'zoom',out:'whipUp',f(t,u){const a=lerp(.7,-.2,u);cam.position.set(-.5+Math.sin(a)*3.2,lerp(.7,1.0,u),-1.1+Math.cos(a)*3.2);look(-.3,1.2,-1.1,56);izba(t,u*.2,'#8a7a5a');father(t,-.5,-1.1,{expr:'smile',aR:[.9,.5],talk:t>pe?1:0});BR.set(.25,.62,-1.0,{});
 fx.tags=[{txt:'Л. Н. ТОЛСТОЙ · РАССКАЗ',t:otc+.1,xy:[.5,.1]}];fx.draw=K.big('ВЕНИК',nv,S('s02')-.05,GOLD,220,.2)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'give',t0:S('s03'),t1:sl,in:'whipL',out:'whipR',f(t,u){linPath(u,[-2.6,1.2,3.0],[-1.4,1.3,3.2],[-.4,1.1,-1],[.2,1.1,-1],[60,58],.02);izba(t,.2,'#8a7a5a');father(t,-1.3,-1.2,{expr:'neutral',aR:[1.2,.2],talk:1});sons(t,[{expr:'smile'},{},{}]);BR.set(-.55,.62,-.9,{})}},
{id:'try',t0:sl,t1:S('s04'),in:'whipR',out:'whipUp',f(t,u){camPath(u,[1.8,.6,2.6],[1.2,.8,2.0],[.6,.9,-.7],[.6,.95,-.7],[60,56],-.03);izba(t,.2,'#8a7a5a');const k=Math.sin(t*14);
 sons(t,[{expr:'rage',red:1,aL:[1.3,.4],aR:[1.4,.3]},{expr:t>ns?'shock':'angry',aR:[1.0,.6]},{expr:t>ns?'shock':'neutral'}],[.0,1.2,2.0],[-.7,-1.0,-.4]);BR.set(.45,.62,-.55,{bend:k*.06});shake(t,sl,.06,TM.dur);fx.draw=K.big('НИКТО НЕ СМОГ',ns,S('s04')-.05,'#ffffff',130,.16)}},
{id:'untie',t0:S('s04'),t1:kp,in:'whipUp',out:'whipR',f(t,u){topv(u,-.5,.3,3.2,2.7,0,0,0,62);izba(t,.25,'#8a7a5a');BR.set(0,.06,0,{lie:1,spread:ss(rz,rz+.6,t)})}},
{id:'snap',t0:kp,t1:S('s05'),in:'whipR',out:'zoom',f(t,u){linPath(u,[-1.4,.55,1.4],[-.6,.7,1.7],[0,.05,-.1],[0,.05,.1],[56,54],.02);izba(t,.3,'#7a8aa0');BR.set(0,.06,0,{lie:1,spread:1,brk:brkArr(t,kp+.15,.11)});
 fx.draw=K.big('ЛЕГКО',sll,S('s05')-.05,'#ffffff',200,.16)}},
{id:'wallet',t0:S('s05'),t1:il,in:'zoom',out:'whipUp',f(t,u){camPath(u,[1.2,1.7,4.2],[.5,1.6,3.6],[-.15,1.4,-.6],[-.15,1.4,-.6],[58,54],.02);wroom(t,0,'#5a6a8a');show(WA,-.45,.9,-.5,1);BR.set(-.1,2.0,-.62,{brk:BR.tw.map((_,i)=>i?1:0),ry:.3});BR.tw.forEach((w,i)=>w.root.visible=i===0);
 pct.visible=t>kw;pct.position.set(.5,2.65,-.6);face(pct);fx.draw=K.big('ПРУТИК',pr,il-.05,GOLD,180,.08)}},
{id:'buy',t0:il,t1:S('s06'),in:'whipUp',out:'whipL',f(t,u){const hit=pp+.1;const a=lerp(.35,-.25,u);cam.position.set(Math.sin(a)*3.0,lerp(1.4,1.7,u),-.5+Math.cos(a)*3.0);look(.2,1.2,-.5,60);wroom(t,ss(hit,hit+.3,t),'#c8302a');show(WA,-.45,.9,-.5,1);
 const k=ss(il,hit,t);show(TG,.0,lerp(3.9,2.1,k*k),-.4,1);BR.set(-.1,2.0,-.62,{brk:BR.tw.map((_,i)=>i===0?ss(hit,hit+.12,t):1),ry:.3});BR.tw.forEach((w,i)=>w.root.visible=i===0);
 shake(t,hit,.22,.7);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,2.2,-.45],a:clamp(h*3),seed:106};rW.debris.visible=true}fx.draw=K.big('ПЕРВАЯ ПОКУПКА',hit,S('s06')-.05,'#ffffff',120,.14)}},
{id:'months',t0:S('s06'),t1:zg,in:'whipL',out:'whipUp',f(t,u){linPath(u,[-5,1.4,7.5],[-2.4,2.0,6.8],[-1,1.6,-2],[-.4,2.2,-2],[58,58],.02);const n=Math.round(lerp(1,12,ss(a10,zg-.1,t)));plaza(t,n,0);
 fx.tags=[{txt:'МЕСЯЦ '+n,t:a10,xy:[.5,.12]}];[sA,sB].forEach(s=>{const p=new THREE.Vector3();s.getWorldPosition(p);s.lookAt(cam.position.x,p.y,cam.position.z)})}},
{id:'year',t0:zg,t1:S('s07'),in:'whipUp',out:'whipR',f(t,u){const a=lerp(-.5,.35,u);cam.position.set(Math.sin(a)*9,lerp(7.5,4.6,ease(u)),-2+Math.cos(a)*9);look(0,2.4,-2,58);plaza(t,12,t>bz-.1?10:0);
 [sA,sB].forEach(s=>{const p=new THREE.Vector3();s.getWorldPosition(p);s.lookAt(cam.position.x,p.y,cam.position.z)});fx.draw=K.big('120%',bz,S('s07')-.05,GREEN,240,.09)}},
{id:'rule',t0:S('s07'),t1:sd,in:'whipR',out:'whipL',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table(tR,[t>dd-.05?1:0,0,0],'#9ae08a','#e8f4d8');fx.draw=K.big('СРАЗУ',so,sd-.05,'#ffffff',190,.12)}},
{id:'rows',t0:sd,t1:nt,in:'whipL',out:'zoom',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table(tR,[1,1,t>vo-.05?1:0],'#9ae08a','#e8f4d8')}},
{id:'strong',t0:nt,t1:S('s08'),in:'zoom',out:'whipL',f(t,u){camPath(u,[1.2,.7,3.0],[.8,.9,2.2],[.2,1.0,-1],[.2,1.05,-1],[58,54],-.02);izba(t,1,'#d8a040');father(t,-.35,-1.2,{expr:'smile'});BR.set(.55,.62,-.9,{});fx.draw=K.big('НЕ ТРОГАЙ',nt,S('s08')-.05,GOLD,190,.14)}},
{id:'next',t0:S('s08'),t1:sub,in:'whipL',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){camPath(u,[.5,1.4,4.4],[.4,1.45,3.8],[.25,1.2,-2],[.25,1.25,-2],[60,56],-.02);izba(t,1,'#d8a040');father(t,-.9,-2.2,{expr:'smile'});sons(t,[{expr:'smile'},{expr:'smile'},{expr:'smile'}],[.35,.95,1.55],[-2.3,-2.5,-2.3]);BR.set(-.3,.62,-2.0,{})}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1);m.rotation.set(0,0,0)});PP.forEach(p=>p.hide());BR.g.visible=false;BR.tw.forEach(w=>w.root.visible=true);pct.visible=false;f.call(this,t,u);BB.forEach(m=>{if(m.visible){const rz=m.rotation.z;face(m);m.rotation.z=rz}})}});
return shots};
