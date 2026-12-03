import {kit} from '/lib_ru.js';
// 78 Две бочки (Крылов): пустая бочка гремит громче всех; «30% в месяц» = из 100 за год > 2 300; пирамида: старым платят деньгами новых, новые кончаются — всё рушится; правило: чем громче обещание, тем внимательнее проверка
// Цветовая идея: кричащий красно-жёлтый «обещаний» → серый после обвала; правило — спокойный зелёный, полная бочка — тёплый винный
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet,blink,talk}=E;
const K=kit(E);const PI=Math.PI;
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(m.rotation.x,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),m.rotation.z)};
// ---------- бочки (своя рисовка): полная — тёмная винная с гроздью, пустая — светлая, рот-рупор
const barD=(mood,full)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;
 const L=.2,R=.8,T=.1,B=.94;const body=()=>{c.beginPath();c.moveTo(w*(L+.05),h*T);c.quadraticCurveTo(w*(L-.1),h*.52,w*(L+.05),h*B);c.lineTo(w*(R-.05),h*B);c.quadraticCurveTo(w*(R+.1),h*.52,w*(R-.05),h*T);c.closePath()};
 c.fillStyle=full?'#9a5426':'#d8a868';body();c.fill();c.save();body();c.clip();
 c.strokeStyle=full?'rgba(60,25,10,.55)':'rgba(110,70,30,.45)';c.lineWidth=6;for(const x of[.33,.43,.57,.67]){c.beginPath();c.moveTo(w*x,h*T);c.quadraticCurveTo(w*(x+(x-.5)*.35),h*.52,w*x,h*B);c.stroke()}
 c.fillStyle='#4a4650';for(const y of[.2,.84]){c.fillRect(0,h*y,w,h*.055)}c.strokeStyle=INK;c.lineWidth=6;for(const y of[.2,.84]){c.strokeRect(-10,h*y,w+20,h*.055)}c.restore();
 c.strokeStyle=INK;c.lineWidth=12;body();c.stroke();
 c.fillStyle=full?'#7a3e18':'#c8945a';c.beginPath();c.ellipse(w*.5,h*T,w*(R-L-.1)/2,h*.035,0,0,7);c.fill();c.stroke();
 // лицо
 const fy=.42,fx=.5;for(const s of[-1,1]){c.fillStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(w*(fx+s*.09),h*fy,w*.055,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(fx+s*.09+(mood==='shout'?.012*s:0)),h*(fy+.004),w*(mood==='scared'?.02:.028),0,7);c.fill()}
 c.lineWidth=9;if(mood==='shout'){for(const s of[-1,1]){c.beginPath();c.moveTo(w*(fx+s*.15),h*(fy-.075));c.lineTo(w*(fx+s*.04),h*(fy-.045));c.stroke()}
  c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*fx,h*(fy+.13),w*.1,h*.07,0,0,7);c.fill();c.stroke();c.fillStyle='#e05a6a';c.beginPath();c.ellipse(w*fx,h*(fy+.16),w*.05,h*.025,0,0,7);c.fill()}
 else if(mood==='scared'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*fx,h*(fy+.12),w*.04,h*.035,0,0,7);c.fill();c.stroke();for(const s of[-1,1]){c.beginPath();c.moveTo(w*(fx+s*.14),h*(fy-.06));c.lineTo(w*(fx+s*.05),h*(fy-.08));c.stroke()}}
 else{c.beginPath();c.arc(w*fx,h*(fy+.07),w*.07,PI*.15,PI*.85);c.stroke();c.fillStyle='rgba(255,120,120,.45)';for(const s of[-1,1]){c.beginPath();c.arc(w*(fx+s*.17),h*(fy+.07),w*.035,0,7);c.fill()}}
 if(full){c.fillStyle='#7a3aa8';c.strokeStyle=INK;c.lineWidth=6;for(const[dx,dy]of[[-.05,0],[.05,0],[0,.04],[-.1,-.04],[.1,-.04],[0,-.04]]){c.beginPath();c.arc(w*(.5+dx),h*(.7+dy),w*.035,0,7);c.fill();c.stroke()}c.fillStyle='#4aa040';c.beginPath();c.ellipse(w*.53,h*.63,w*.06,h*.02,-.4,0,7);c.fill();c.stroke()}
 if(mood==='shout'){c.fillStyle='#ffd23f';c.strokeStyle=INK;c.lineWidth=10;c.beginPath();c.moveTo(w*.58,h*.53);c.lineTo(w*.98,h*.36);c.lineTo(w*.98,h*.76);c.lineTo(w*.58,h*.6);c.closePath();c.fill();c.stroke();c.fillStyle='#c8302a';c.fillRect(w*.56,h*.52,w*.05,h*.09);c.strokeRect(w*.56,h*.52,w*.05,h*.09)}};
const mk=(full,moods)=>{const o={};moods.forEach(md=>{o[md]=drawn(1.6,1.5,barD(md,full));scene.add(o[md]);o[md].visible=false});return o};
const FULL=mk(true,['calm']),EMP=mk(false,['shout','scared','calm']);
const BB=[...Object.values(FULL),...Object.values(EMP)];
const putB=(o,md,x,z,y=0,tilt=0)=>{const m=o[md];m.visible=true;m.position.set(x,y,z);m.rotation.set(0,0,tilt)};
// ---------- 1. контора «обещаний»
const rO=K.room('rO','#e8c040');
const poster=K.stand(1.95,1.5,'#ffd23f',[{t:'30%',s:150,y:.34,c:'#c8302a'},{t:'В МЕСЯЦ!',s:64,y:.66,c:'#15131a'},{t:'ГАРАНТИЯ',s:42,y:.87,c:'#c8302a'}],-1.95,2.55,-3.93);rO.g.add(poster);
const poster2=K.stand(1.6,1.1,'#ffffff',[{t:'БЕЗ РИСКА',s:56,y:.36,c:'#c8302a'},{t:'ДЕНЬГИ ×2',s:56,y:.72,c:'#15131a'}],2.98,2.6,-1.2,-PI/2);rO.g.add(poster2);
rO.g.add(box(2.4,.9,.8,'#c8302a',-.8,.45,-2.4));
const client=new Puppet('woman',1.8);scene.add(client.m);
const office=(t,u)=>{resetRoom(rO);rO.col(u,'#ff7a5a')};
// ---------- 2. мостовая: дома, булыжник
const gS=new THREE.Group();
const stT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#b8b0a0';c.fillRect(0,0,w,h);const R=rng(78);c.strokeStyle=INK;c.lineWidth=4;for(let y=0;y<8;y++)for(let x=0;x<8;x++){const ox=(y%2)*32;c.fillStyle=`rgb(${170+R()*40|0},${160+R()*35|0},${140+R()*30|0})`;c.beginPath();c.roundRect(x*64+ox+4,y*64+4,56,56,14);c.fill();c.stroke()}},{wrap:true});stT.repeat.set(40,6);
const stM=lam('#fff',{map:stT});const street=plane(160,24,stM,0,0,0,-PI/2);street.receiveShadow=true;gS.add(street);
const HC=['#e8a060','#f0d070','#9ad0e0','#e88a8a','#b8e08a','#f0b8d0','#d0c0f0'];
for(let i=0;i<16;i++){const R=rng(500+i);const hw=3+R()*1.6,hh=4+R()*3;const hs=new THREE.Group();const col=HC[i%HC.length];hs.add(box(hw,hh,3,col,0,hh/2,0));const rf=box(hw+.3,.35,3.3,'#7a3a2a',0,hh+.17,0);hs.add(rf);
 const wt=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#fff6d8';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke()});
 for(let k=0;k<2;k++)for(let r=0;r<2;r++){hs.add(plane(.8,.9,new THREE.MeshBasicMaterial({map:wt}),(k-.5)*hw*.45,hh*.4+r*hh*.35,1.51))}
 hs.add(box(.9,1.7,.08,'#6a3a1a',0,.85,1.52));hs.position.set(-36+i*4.8,0,-5.5);hs.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});gS.add(hs)}
const krSign=K.stand(3.2,1.1,'#fff6e8',[{t:'КРЫЛОВ',s:70,y:.36,c:'#15131a'},{t:'«ДВЕ БОЧКИ»',s:58,y:.74,c:'#8a3a1a'}],-2.2,3.2,-3.9);gS.add(krSign);gS.add(box(.12,2.7,.12,'#5a3a1a',-2.2,1.35,-3.95));
const dust=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.25,0),lam('#e8dcc4',{flatShading:true,transparent:true,opacity:.85}));m.visible=false;gS.add(m);dust.push(m)}
gS.add(new THREE.HemisphereLight('#fff','#8a7a6a',3.1));const stSun=sunRig(gS,[-8,14,9],[0,0,0],'#fff0d0',2.5,14);addSet('street',gS);
const streetSet=(t,grey=0,sign=true)=>{gS.visible=true;krSign.visible=sign;scene.background=new THREE.Color().lerpColors(new THREE.Color('#9ad8ff'),new THREE.Color('#b8bcc4'),grey)};
// пустая бочка скачет: x(t), прыжок, пыль
const hop=(t,sp=7)=>Math.abs(Math.sin(t*sp))*.45;
const dustAt=(t,x0,dir=-1)=>{dust.forEach((m,i)=>{const R=rng(90+i);const ph=((t*1.7+i/14)%1);m.visible=true;m.position.set(x0+dir*(.3+ph*2.2)+(R()-.5)*.5,.15+ph*1.2+R()*.3,(R()-.5)*1.2);m.scale.setScalar(.5+ph*1.6);m.material.opacity=.85*(1-ph)})};
// ---------- 3. рост «30% в месяц»: 13 столбиков 100 → 2 330
const gG=new THREE.Group();
const flT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#fff0c8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(80,40,20,.35)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.stroke();c.beginPath();c.moveTo(0,i*h/8);c.lineTo(w,i*h/8);c.stroke()}},{wrap:true});flT.repeat.set(20,20);
gG.add(Object.assign(plane(80,80,lam('#fff',{map:flT}),0,0,0,-PI/2),{receiveShadow:true}));
const VAL=[...Array(13)].map((_,m)=>100*Math.pow(1.3,m));const HMAX=7;
const BARS=VAL.map((v,i)=>{const col=new THREE.Color('#ffc21a').lerp(new THREE.Color('#ff4a3a'),i/12);const b=box(.55,1,.55,'#'+col.getHexString(),-4.2+i*.7,.5,0);b.castShadow=true;gG.add(b);return b});
const lb100=K.stand(1.3,.6,'#fff6e8',[{t:'100',s:110,y:.52,c:'#15131a'}],-4.2,VAL[0]/2330*HMAX+.6,.4);gG.add(lb100);
const lb2330=K.stand(2.2,.8,'#ff4a3a',[{t:'2 330',s:130,y:.52,c:'#ffffff'}],4.2-.4,HMAX+.7,.4);gG.add(lb2330);
const mthT=canvasTex(1400,120,(c,w,h)=>{c.fillStyle=INK;c.font='800 60px Pop';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<13;i++)c.fillText(String(i),70+i*(w-140)/12,h/2)});
gG.add(plane(8.9,.75,new THREE.MeshBasicMaterial({map:mthT,transparent:true}),0,.02,.75,-PI/2));
gG.add(new THREE.HemisphereLight('#fff','#8a7a6a',3.0));sunRig(gG,[-6,16,8],[0,2,0],'#fff1d9',2.4,12);addSet('grow',gG);
const grow=(t,t0,t1)=>{gG.visible=true;scene.background=new THREE.Color('#ffe0a0');const n=clamp((t-t0)/(t1-t0))*13;BARS.forEach((b,i)=>{const k=clamp(n-i);const hgt=Math.max(.02,VAL[i]/2330*HMAX*ease(k));b.scale.y=hgt;b.position.y=hgt/2;b.visible=k>0});lb100.visible=n>.5;lb2330.visible=n>12.6};
// ---------- 4. пирамида: внизу новые, наверху старые
const gP=new THREE.Group();
gP.add(Object.assign(plane(80,80,lam('#f0d8b8'),0,0,0,-PI/2),{receiveShadow:true}));
const fT=(col,lab)=>canvasTex(256,256,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);c.fillStyle='#f2c8a0';c.beginPath();c.arc(w/2,h*.42,w*.24,0,7);c.fill();c.stroke();c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.arc(w/2+s*w*.09,h*.4,w*.03,0,7);c.fill()}c.lineWidth=8;c.beginPath();c.arc(w/2,h*.47,w*.08,lab?PI*.15:PI*1.15,lab?PI*.85:PI*1.85);c.stroke()});
const PB=[];const SZ=.9;for(let r=0;r<5;r++){const n=5-r;for(let k=0;k<n;k++){const top=r>=3;const col=top?'#ffc21a':'#5aa0e0';const mat=lam('#fff',{map:fT(col,top)});const b=new THREE.Mesh(new THREE.BoxGeometry(SZ,SZ,SZ),mat);const x=(k-(n-1)/2)*(SZ+.06),y=SZ/2+r*(SZ+.04);b.position.set(x,y,0);b.castShadow=b.receiveShadow=true;gP.add(b);PB.push({b,x,y,r,k})}}
const pNew=K.stand(1.9,.6,'#5aa0e0',[{t:'НОВЫЕ',s:80,y:.54,c:'#ffffff'}],-3.4,1.2,0);gP.add(pNew);
const pOld=K.stand(2.2,.6,'#ffc21a',[{t:'СТАРЫЕ',s:80,y:.54,c:'#15131a'}],0,5.2,0);gP.add(pOld);
const coins=[];for(let i=0;i<10;i++){const m=cyl(.16,.06,'#ffd23f',0,0,0);m.rotation.x=PI/2;m.visible=false;gP.add(m);coins.push(m)}
gP.add(new THREE.HemisphereLight('#fff','#8a7a6a',3.0));sunRig(gP,[-6,16,9],[0,2,0],'#fff1d9',2.4,10);addSet('pyr',gP);
const pyr=(t,{flow=0,boom=-1,grey=0}={})=>{gP.visible=true;scene.background=new THREE.Color().lerpColors(new THREE.Color('#ffd0a0'),new THREE.Color('#a8acb4'),grey);const h=boom>=0?t-boom:-1;
 PB.forEach((o,i)=>{const R=rng(300+i);if(h>0){const k=h;o.b.position.set(o.x+(o.x>=0?1:-1)*(.4+R()*1.4)*k*2.2+(R()-.5)*k,Math.max(SZ/2,o.y+(1+R()*2)*k-4.9*k*k),(R()-.5)*k*3);o.b.rotation.set(k*R()*4,k*(R()-.5)*3,k*(R()-.5)*5)}else{o.b.position.set(o.x,o.y,0);o.b.rotation.set(0,0,0)}});
 pOld.visible=h<=0;pNew.visible=h<=0;coins.forEach((m,i)=>{m.visible=flow>0&&h<=0;if(!m.visible)return;const ph=((t*.6+i/10)%1);const side=i%2?1:-1;m.position.set(side*lerp(1.9,.3,ph),lerp(.5,4.6,ph),.62);m.rotation.z=t*6+i})};
// ---------- 5. стол сверху: проверка
const tR=K.makeTable('tR78','ПРОВЕРКА',[['ГАРАНТИРУЮТ ДОХОД?','честный доход не гарантируют'],['30% В МЕСЯЦ?','бизнес столько не даёт']],'#b58a5e');
const table=(tb,hl,col,bg)=>{tb.g.visible=true;scene.background=new THREE.Color(bg);tb.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРОСТАЯ ПРОВЕРКА',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','ЛАРЧИК',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const kr=T('Крылов'),y200=T('200 лет назад'),ed=T('едут две бочки.'),od=T('Одна, с вином,'),ti=T('катится тихо.'),pu=T('Пустая'),gr=T('гремит'),
 p30=T('30% в месяц —'),i100=T('это из 100'),b23=T('больше 2 300.'),ni=T('ни один'),st=T('Старым платят'),dn=T('деньгами новых,'),ko=T('кончаются —'),vr=T('всё рушится.'),
 ch=T('чем громче'),tv=T('тем внимательнее'),gar=T('Гарантию'),pb=T('пустые бочки.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:kr,out:'whipR',f(t,u){office(t,.2);putB(EMP,'shout',-.7,-1.6,Math.abs(Math.sin(t*8))*.06);client.pose(.75,-1.2,{col:'#2a9a6a',hair:'#3a2a1a',expr:t>.9?'shock':'neutral',aL:[.4,.3],aR:t>.9?[2.0,.8]:[.4,.3],blink:blink(t),look:-1});camPath(u,[.6,1.0,3.4],[.3,1.2,2.6],[-.4,1.4,-2.4],[-.5,1.5,-2.6],[60,56],-.03);fx.draw=K.hook(['30% В МЕСЯЦ?','ЛОВУШКА'],-1,kr-.05,['#ffffff','#ff5a3a'])}},
{id:'krylov',t0:kr,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){streetSet(t);putB(FULL,'calm',-3.2,-1.6);putB(EMP,'calm',-1.2,-1.6);const a=lerp(.5,-.25,u);cam.position.set(-2.2+Math.sin(a)*5.4,lerp(1.0,1.8,ease(u)),-1.6+Math.cos(a)*5.4);look(-2.2,1.6,-2,56);fx.draw=K.big('200 ЛЕТ НАЗАД',y200,S('s02')-.05,'#ffd23f',150,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'two',t0:S('s03'),t1:od,in:'whipL',out:'whipR',f(t,u){streetSet(t);const xf=lerp(-8,-6.5,u),xe=lerp(-7,-3,u);putB(FULL,'calm',xf,-.4);putB(EMP,'shout',xe,.6,hop(t),Math.sin(t*14)*.12);dustAt(t,xe);camPath(u,[-11,.5,6],[-9,.9,4.6],[-6,.8,0],[-5,.9,0],[58,54],.04);fx.draw=K.big('ДВЕ БОЧКИ',ed,od-.05,'#ffffff',190,.13)}},
{id:'full',t0:od,t1:pu,in:'whipR',out:'whipL',f(t,u){streetSet(t);const x=lerp(-1,.2,u);putB(FULL,'calm',x,0,Math.abs(Math.sin(t*2))*.02);linPath(u,[x-1.6,.9,3.6],[x-.6,1.0,3.2],[x,.8,0],[x+.1,.8,0],[52,50],0);fx.draw=K.big('ТИХО',ti,pu-.05,'#9ae070',240,.13)}},
{id:'empty',t0:pu,t1:S('s04'),in:'whipL',out:'whipUp',f(t,u){streetSet(t);const x=lerp(1,4.5,u);putB(EMP,'shout',x,0,hop(t,9),Math.sin(t*18)*.15);dustAt(t,x);linPath(u,[x-3.2,.5,4.4],[x-1.2,.9,3.6],[x,.9,0],[x+.4,1,0],[56,52],-.03);shake(t,gr,.12,1.4);if(t>gr)fx.tags=[{txt:'ГРОХ!',t:gr,xy:[.28,.22]},{txt:'БУМ!',t:gr+.45,xy:[.7,.3]}];fx.draw=K.big('ГРЕМИТ',gr,S('s04')-.05,'#ff5a3a',230,.13)}},
{id:'poster',t0:S('s04'),t1:p30,in:'whipUp',out:'zoom',f(t,u){office(t,.5);putB(EMP,'shout',.4,-2.2,Math.abs(Math.sin(t*8))*.06);camPath(u,[1.4,1.4,2.6],[-1.7,2.5,-1.6],[-1.2,2.0,-3.9],[-1.95,2.55,-3.95],[58,52],.02)}},
{id:'grow',t0:p30,t1:S('s05'),in:'zoom',out:'whipR',f(t,u){grow(t,i100,b23);camPath(u,[-5.5,.8,4.2],[0,4.0,17.5],[-3.5,.8,0],[0,3.3,0],[58,56],.03);shake(t,b23,.15,.6);fx.draw=t<b23?K.big('30% × 12',p30,b23-.02,'#ffd23f',200,.13):K.big('2 330',b23,S('s05')-.05,'#ff4a3a',300,.13)}},
{id:'honest',t0:S('s05'),t1:st,in:'whipR',out:'whipL',f(t,u){pyr(t);topv(u,-.6,.4,11,8.5,0,0,0,60);fx.draw=K.big('НИ ОДИН БИЗНЕС',ni,st-.05,'#ffffff',140,.13)}},
{id:'flow',t0:st,t1:ko,in:'whipL',out:'whipR',f(t,u){pyr(t,{flow:1});const a=lerp(-.35,.3,u);cam.position.set(Math.sin(a)*9,lerp(1.6,3.2,ease(u)),Math.cos(a)*9);look(0,1.6,0,56);fx.tags=[{txt:'→ СТАРЫМ',t:st+.2,xy:[.5,.09]},{txt:'ОТ НОВЫХ',t:dn,xy:[.5,.6]}]}},
{id:'boom',t0:ko,t1:S('s06'),in:'whipR',out:'zoom',f(t,u){const b=vr+.1;pyr(t,{boom:b,grey:ss(b,b+.4,t)});const a=lerp(.2,-.15,u);cam.position.set(Math.sin(a)*11,lerp(2.6,3.4,ease(u)),Math.cos(a)*11);look(0,1.9,0,58);shake(t,b,.35,.8);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,2.2,.5],a:clamp(h*3),seed:78}}fx.draw=t<b?K.big('НОВЫХ НЕТ',ko,b,'#ffffff',170,.13):K.big('ВСЁ РУХНУЛО',b,S('s06')-.05,'#ff5a3a',170,.13)}},
{id:'rule1',t0:S('s06'),t1:gar,in:'zoom',out:'whipR',f(t,u){table(tR,[t>ch-.1?1:0,t>tv-.1?1:0],'#7dffb8','#9ae0b8');topv(u,-.4,.25,10.6,9.0,.6,0,-.2,60);fx.draw=K.hook(['ГРОМЧЕ —','ПРОВЕРЯЙ'],ch,gar-.05,['#ffffff','#7dffb8'])}},
{id:'rule2',t0:gar,t1:S('s07'),in:'whipR',out:'whipUp',f(t,u){streetSet(t,.25,false);putB(EMP,'scared',0,0,0,0);putB(FULL,'calm',-2.2,-.8);camPath(u,[1.4,1.0,3.6],[.6,1.2,2.6],[0,.9,0],[0,.95,0],[56,50],-.02);fx.draw=K.big('ПУСТЫЕ БОЧКИ',pb-.3,S('s07')-.05,'#ffffff',150,.13)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){streetSet(t);putB(FULL,'calm',0,0);camPath(u,[-1.4,.9,3.4],[-.6,1.0,2.7],[0,.85,0],[0,.9,0],[54,50],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});dust.forEach(m=>m.visible=false);client.hide();f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
