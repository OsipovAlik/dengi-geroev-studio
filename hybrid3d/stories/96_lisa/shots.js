import {kit} from '/lib_ru.js';
// 96 Лиса без хвоста (Эзоп): лиса потеряла хвост в капкане и уговаривает всех отрезать хвосты «для красоты»; старый лис: «советовала бы, если бы хвост был цел?»
// Деньги: схема «приведи друга» — каждый приводит двоих: 10 кругов — 2^10 = 1024 новичка, 20 кругов — 2^20 = 1 048 576; люди кончаются, теряют последние.
// Правило: спроси, сколько заработал сам советчик и откуда доход; если только с новичков — уходи.
// Цветовая идея: тёплый рыжий осенний лес → красная пирамида → зелёное правило.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa85a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// лиса (своя рисовка): сидит, большая круглая голова; tail: true/false (культя с пластырем); mood: sly | talk | calm | doubt; col: мех
const fox=(mood,tail,col='#f07a2a')=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=9;
 // хвост
 if(tail){c.fillStyle=col;c.beginPath();c.moveTo(w*.62,h*.86);c.bezierCurveTo(w*.98,h*.86,w*1.0,h*.5,w*.86,h*.42);c.bezierCurveTo(w*.84,h*.6,w*.76,h*.74,w*.6,h*.78);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(w*.86,h*.42);c.bezierCurveTo(w*.95,h*.48,w*.95,h*.54,w*.92,h*.58);c.lineTo(w*.83,h*.5);c.closePath();c.fill();c.stroke()}
 else{c.fillStyle=col;c.beginPath();c.ellipse(w*.68,h*.84,w*.06,h*.03,-.4,0,7);c.fill();c.stroke();c.fillStyle='#f4e8c8';c.save();c.translate(w*.69,h*.835);c.rotate(-.5);c.fillRect(-w*.05,-h*.012,w*.1,h*.024);c.strokeRect(-w*.05,-h*.012,w*.1,h*.024);c.restore()}
 // тело
 c.fillStyle=col;c.beginPath();c.moveTo(w*.3,h*.96);c.quadraticCurveTo(w*.26,h*.6,w*.4,h*.5);c.lineTo(w*.6,h*.5);c.quadraticCurveTo(w*.74,h*.6,w*.7,h*.96);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.42,h*.52);c.quadraticCurveTo(w*.5,h*.8,w*.58,h*.52);c.closePath();c.fill();
 c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.965,w*.07,h*.02,0,0,7);c.fill()}
 // лапа (говорит — поднята)
 c.lineWidth=14;c.strokeStyle=col;c.beginPath();c.moveTo(w*.4,h*.58);if(mood==='talk'){c.lineTo(w*.22,h*.44)}else{c.lineTo(w*.38,h*.9)}c.stroke();c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle=INK;c.beginPath();c.arc(mood==='talk'?w*.22:w*.38,mood==='talk'?h*.43:h*.9,w*.03,0,7);c.fill();
 // уши
 for(const s of[-1,1]){c.fillStyle=col;c.beginPath();c.moveTo(w*(.5+s*.08),h*.16);c.lineTo(w*(.5+s*.24),h*.02);c.lineTo(w*(.5+s*.22),h*.24);c.closePath();c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.moveTo(w*(.5+s*.14),h*.15);c.lineTo(w*(.5+s*.22),h*.07);c.lineTo(w*(.5+s*.2),h*.19);c.closePath();c.fill()}
 // голова
 c.fillStyle=col;c.beginPath();c.arc(w*.5,h*.3,w*.22,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.moveTo(w*.3,h*.33);c.quadraticCurveTo(w*.5,h*.5,w*.7,h*.33);c.quadraticCurveTo(w*.5,h*.4,w*.3,h*.33);c.fill();
 c.fillStyle=INK;c.beginPath();c.ellipse(w*.5,h*.34,w*.035,h*.014,0,0,7);c.fill();
 c.lineWidth=6;c.beginPath();if(mood==='talk'){c.fillStyle='#8a1a1a';c.ellipse(w*.5,h*.4,w*.05,h*.022,0,0,7);c.fill();c.stroke()}else if(mood==='doubt'){c.moveTo(w*.44,h*.41);c.lineTo(w*.56,h*.4);c.stroke()}else{c.moveTo(w*.42,h*.39);c.quadraticCurveTo(w*.5,h*.43,w*(mood==='sly'?.6:.58),h*(mood==='sly'?.38:.39));c.stroke()}c.lineWidth=9;
 for(const s of[-1,1]){const ex=w*(.5+s*.09),ey=h*.27;c.fillStyle='#fff';c.beginPath();c.ellipse(ex,ey,w*.045,h*(mood==='sly'&&s<0?.016:.03),0,0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(ex+(mood==='sly'?w*.015:0),ey+1,w*.018,0,7);c.fill();c.lineWidth=7;c.beginPath();
  if(mood==='doubt'&&s>0){c.moveTo(ex-w*.05,ey-h*.06);c.lineTo(ex+w*.05,ey-h*.04)}else if(mood==='sly'){c.moveTo(ex-w*.05,ey-h*.035);c.lineTo(ex+w*.05,ey-h*(s<0?.045:.03))}else{c.moveTo(ex-w*.05,ey-h*.045);c.lineTo(ex+w*.05,ey-h*.045)}c.stroke();c.lineWidth=9}
 if(mood==='doubt'){c.fillStyle='#fff';c.beginPath();c.moveTo(w*.34,h*.36);c.quadraticCurveTo(w*.5,h*.58,w*.66,h*.36);c.quadraticCurveTo(w*.5,h*.44,w*.34,h*.36);c.fill();c.stroke()}};
const FX={};for(const md of['sly','talk','calm'])FX[md]=drawn(1.2,1.5,fox(md,false));
const FT=[0,1,2,3].map(i=>drawn(1.2,1.5,fox(i===3?'doubt':'calm',true,['#f07a2a','#e8902a','#d86a2a','#9a9a9a'][i])));
const BB=[...Object.values(FX),...FT];BB.forEach(m=>{scene.add(m);m.visible=false});
const show=(m,x,y,z,s=1)=>{m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s)};
// ---------- 1. осенний лес, поляна, капкан
const gF=new THREE.Group();
const grass=plane(300,300,lam('#c8a04a'),0,0,0,-PI/2);grass.receiveShadow=true;gF.add(grass);
for(let i=0;i<46;i++){const R=rng(10+i);const a=R()*PI*2,r=7.5+R()*22;const x=Math.cos(a)*r,z=Math.sin(a)*r-4;const h=2+R()*2.5;const tr=cyl(.18+R()*.12,h,'#5a3a22',x,h/2,z);tr.castShadow=true;gF.add(tr);
 const cr=new THREE.Mesh(new THREE.ConeGeometry(1.2+R()*.8,2.6+R()*1.6,7),lam(['#e8702a','#f0a83a','#d8442a','#c8b03a'][i%4]));cr.position.set(x,h+1.1,z);cr.castShadow=true;cr.receiveShadow=true;gF.add(cr)}
for(let i=0;i<30;i++){const R=rng(300+i);const l=plane(.25,.18,lam(['#e8702a','#f0c040','#c83a2a'][i%3]),(R()-.5)*8,.02,(R()-.5)*6,-PI/2);gF.add(l)}
// капкан: две дуги-челюсти на пластине и рыжий хвост
const trap=new THREE.Group();trap.position.set(2.2,0,.8);gF.add(trap);
trap.add(box(1.2,.06,.7,'#5a5a62',0,.03,0));
const jawG=new THREE.TorusGeometry(.5,.05,8,20,PI);const j1=new THREE.Mesh(jawG,lam('#8a8a96'));j1.position.set(0,.06,0);j1.rotation.x=-PI/2+.25;j1.castShadow=true;trap.add(j1);const j2=j1.clone();j2.rotation.x=-PI/2-.25;j2.rotation.z=PI;trap.add(j2);
for(let i=0;i<9;i++){trap.add(box(.04,.12,.04,'#ddd',-.4+i*.1,.12,0))}
const tailT=canvasTex(400,200,(c,w,h)=>{c.lineWidth=10;c.strokeStyle=INK;c.fillStyle='#f07a2a';c.beginPath();c.moveTo(10,h/2);c.bezierCurveTo(w*.3,10,w*.8,0,w-10,h/2);c.bezierCurveTo(w*.8,h,w*.3,h-10,10,h/2);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(w*.8,h*.18);c.bezierCurveTo(w*.95,h*.3,w*.95,h*.7,w*.8,h*.82);c.quadraticCurveTo(w*.86,h/2,w*.8,h*.18);c.fill();c.stroke()});
const tailM=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.7),new THREE.MeshBasicMaterial({map:tailT,transparent:true,alphaTest:.05,side:THREE.DoubleSide}));tailM.rotation.x=-PI/2;tailM.position.set(.6,.08,.1);trap.add(tailM);
const trapSign=K.stand(1.6,.6,'#fff7e0',[{t:'КАПКАН',s:100,y:.56,c:RED}],-.2,.9,-.8);trap.add(trapSign);
gF.add(new THREE.HemisphereLight('#fff','#a88a5a',3.1));sunRig(gF,[-9,20,10],[0,0,-1],'#fff0d0',2.4,18);addSet('forest96',gF);
const forest=(bg='#bfe3f8',tr=false)=>{gF.visible=true;trap.visible=tr;scene.background=new THREE.Color(bg)};
// ---------- 2. пирамида «приведи друга»: 11 ступеней 1..1024 (вершина — советчик)
const gP=new THREE.Group();gP.add(Object.assign(plane(400,400,lam('#e8dcc8'),0,0,0,-PI/2),{receiveShadow:true}));
const NL=11,stepH=.55;const lv=[];
for(let i=0;i<NL;i++){const n=2**i;const w=.9+i*.95;const y=(NL-1-i)*stepH+stepH/2;const col=new THREE.Color(RED).lerp(new THREE.Color('#ffb0a0'),i/NL);
 const tex=canvasTex(512,128,(c,W_,H_)=>{c.fillStyle='#'+col.getHexString();c.fillRect(0,0,W_,H_);c.fillStyle='#fff';const R=rng(40+i);for(let k=0;k<Math.min(n,40);k++){c.beginPath();c.arc(30+R()*(W_-60),20+R()*(H_-40),7,0,7);c.fill()}c.strokeStyle=INK;c.lineWidth=8;c.strokeRect(4,4,W_-8,H_-8)});
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,stepH*.96,w*.7),[lam('#'+col.getHexString()),lam('#'+col.getHexString()),lam('#'+col.getHexString()),lam('#'+col.getHexString()),lam('#fff',{map:tex}),lam('#'+col.getHexString())]);
 m.position.set(0,y,0);m.castShadow=true;m.receiveShadow=true;gP.add(m);
 const tag=K.stand(i<3?.9:1.2,.42,'#ffffff',[{t:String(n),s:90,y:.56,c:INK}],w/2+.75,y,w*.35+.02);gP.add(tag);
 lv.push({m,tag,y,w,base:new THREE.Vector3(0,y,0),R:rng(500+i)})}
const top1=K.stand(2.2,.6,'#ffd23f',[{t:'СОВЕТЧИК',s:84,y:.56,c:INK}],0,NL*stepH+.5,0);gP.add(top1);
const kr10=K.stand(4.2,1.1,'#ffffff',[{t:'10 КРУГОВ = 1024',s:110,y:.55,c:RED}],0,NL*stepH+1.7,0);gP.add(kr10);
// поле «миллион»: огромная площадь точек
const millT=canvasTex(1024,1024,(c,w,h)=>{c.fillStyle='#f4d0c4';c.fillRect(0,0,w,h);c.fillStyle=RED;for(let y=6;y<h;y+=12)for(let x=6;x<w;x+=12){c.beginPath();c.arc(x+(y%24?6:0),y,3.2,0,7);c.fill()}},{wrap:true});millT.repeat.set(10,10);
const mill=plane(160,160,lam('#fff',{map:millT}),0,.02,-90,-PI/2);mill.receiveShadow=true;gP.add(mill);
const millS=K.stand(6,1.6,'#ffffff',[{t:'1 048 576',s:250,y:.55,c:RED}],0,9,-34);millS.scale.setScalar(4.8);gP.add(millS);
gP.add(new THREE.HemisphereLight('#fff','#b8a090',3.1));sunRig(gP,[-8,24,14],[0,0,-2],'#fff0d0',2.4,24);addSet('pyr96',gP);
const deb=[];{const geo=new THREE.BoxGeometry(.3,.3,.3);for(let i=0;i<30;i++){const R=rng(800+i);const m=new THREE.Mesh(geo,lam(i%2?RED:'#ffb0a0'));m.castShadow=true;m.userData={v:[(R()-.5)*9,2+R()*5,(R()-.5)*6+1.5],r:R()*12};m.visible=false;gP.add(m);deb.push(m)}}
const pyr=(t,{n=NL,k10=0,ms=0,boom=-1,bg='#bfe3f8'}={})=>{gP.visible=true;scene.background=new THREE.Color(bg);mill.visible=millS.visible=ms>0;if(ms>0)millS.scale.setScalar(4.8);top1.visible=n>0;kr10.visible=k10>0;kr10.scale.setScalar(Math.max(.01,k10));
 lv.forEach((L,i)=>{const on=i<n;L.m.visible=L.tag.visible=on;L.m.position.copy(L.base);L.m.rotation.set(0,0,0);L.tag.position.y=L.y;
  if(boom>0&&t>boom){const k=t-boom;const d=(NL-1-i)*.05;const kk=Math.max(0,k-d);const R=L.R;L.m.position.y=Math.max(stepH*.4,L.y-4.9*kk*kk*(.4+i*.06));L.m.position.x=(i%2?1:-1)*kk*(.6+i*.08);L.m.rotation.z=(i%2?-1:1)*Math.min(.5,kk*(.3+i*.03));L.tag.visible=false;if(i===0){top1.visible=false}}});
 deb.forEach(m=>{const k=t-boom;m.visible=boom>0&&k>0&&k<2.2;if(!m.visible)return;const v=m.userData.v;m.position.set(v[0]*k*.6,Math.max(.15,1+v[1]*k-4.9*k*k),v[2]*k*.5);m.rotation.set(k*m.userData.r,k*4,0)})};
// ---------- 3. правило
const tR=K.makeTable('tR96','ПРАВИЛО',[['СКОЛЬКО ЗАРАБОТАЛ?','сам советчик'],['ОТКУДА ДОХОД?','товар или новички'],['ТОЛЬКО С НОВИЧКОВ?','уходи']],'#a8c58a');
const table=(T_,hl,col,bg)=>{T_.g.visible=true;scene.background=new THREE.Color(bg);T_.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.7:0;h.material.color.set(col)})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ВОПРОС, ЧТО СБЕРЕЖЁТ ДЕНЬГИ',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','АКАКИЙ АКАКИЕВИЧ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const ty=T('Так уговаривала'),lb=T('лиса без хвоста.'),lp=T('лиса потеряла хвост'),kp=T('в капкане'),uv=T('и стала уговаривать всех:'),rh=T('режьте хвосты,'),kr=T('так красивее.'),
 sl=T('Старый лис спросил:'),eb=T('если бы твой хвост'),bc=T('был цел?'),
 pd=T('каждый приводит двоих.'),k10=T('Через 10 кругов'),bt=T('нужно больше тысячи'),k20=T('через 20 —'),bm=T('больше миллиона.'),lk=T('Люди кончаются,'),tp=T('и теряют последние.'),
 sz=T('сколько заработал'),od=T('и откуда его доход.'),et=T('Если только'),uh=T('уходи.'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:ty,out:'whipR',f(t,u){forest();show(FX.sly,-.2,0,0);camPath(u,[-.1,1.2,4.4],[-.2,1.0,3.3],[-.1,1.0,-.4],[-.2,.95,-.4],[58,52],.02);fx.draw=K.hook(['«ПРИВЕДИ ДВОИХ —','И РАЗБОГАТЕЕШЬ»?'],-1,ty-.05,['#ffffff','#ffd23f'])}},
{id:'fox',t0:ty,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){forest();show(FX.talk,-.2,0,0);const a=lerp(-.7,.35,u);cam.position.set(-.2+Math.sin(a)*3.0,lerp(.8,1.2,u),Math.cos(a)*3.0);look(-.2,1.0,0,52);fx.tags=[{txt:'ЛИСА БЕЗ ХВОСТА',t:lb,xy:[.5,.12]}]}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'drone',t0:S('s03'),t1:lp,in:'whipL',out:'whipR',f(t,u){forest(undefined,true);show(FX.calm,.4,0,.4);linPath(u,[-8,10,18],[-2,4,7],[0,0,-6],[1,.6,.4],[58,56],.03);fx.tags=[{txt:'БАСНЯ ЭЗОПА',t:S('s03')+.2,xy:[.5,.12]}]}},
{id:'trap',t0:lp,t1:uv,in:'whipR',out:'whipL',f(t,u){forest(undefined,true);topv(u,-.5,.5,5.2,4.2,2.2,0,.6,62);const h=t-kp-.15;if(h>0&&h<.5){shake(t,kp+.15,.06,.4)}fx.draw=K.big('ХВОСТ ОСТАЛСЯ ТУТ',kp+.05,uv-.05,'#ffffff',120,.12)}},
{id:'persuade',t0:uv,t1:kr,in:'whipL',out:'whipUp',f(t,u){forest('#ffd8b0');show(FX.talk,-1.2,0,.2,1.15);show(FT[0],.6,0,-.8);show(FT[1],1.6,0,-.3);show(FT[2],1.1,0,.8,.9);camPath(u,[-3.2,1.3,4.6],[-2.4,1.5,4.0],[.2,1.0,0],[.4,1.0,0],[58,56],.02);fx.draw=K.big('РЕЖЬТЕ ХВОСТЫ!',rh,kr-.02,'#ffd23f',118,.12)}},
{id:'pretty',t0:kr,t1:S('s04'),in:'whipUp',out:'whipR',f(t,u){forest('#ffd8b0');show(FX.sly,-.2,0,0,1.1);camPath(u,[-.2,.7,2.6],[-.2,.8,2.1],[-.2,1.2,0],[-.2,1.25,0],[54,50],-.03);fx.tags=[{txt:'ТАК КРАСИВЕЕ!',t:kr+.05,xy:[.5,.12]}]}},
{id:'oldfox',t0:S('s04'),t1:eb,in:'whipR',out:'whipL',f(t,u){forest('#d8e8f0');show(FT[3],.9,0,-.4,1.15);show(FX.calm,-1.0,0,.4);const a=lerp(.6,.1,u);cam.position.set(Math.sin(a)*4.2,lerp(1.4,1.25,u),Math.cos(a)*4.2);look(0,1.1,0,54);fx.tags=[{txt:'СТАРЫЙ ЛИС',t:sl+.05,xy:[.5,.12]}]}},
{id:'question',t0:eb,t1:S('s05'),in:'whipL',out:'zoom',f(t,u){forest('#d8e8f0');show(FT[3],.0,0,0,1.15);camPath(u,[.0,1.0,3.2],[.0,1.05,2.7],[0,1.35,0],[0,1.4,0],[50,46],.0);fx.draw=K.big('ХВОСТ ЦЕЛ?',bc-.1,S('s05')-.05,'#ffd23f',190,.12)}},
{id:'levels',t0:S('s05'),t1:k10,in:'zoom',out:'whipUp',f(t,u){const n=Math.round(clamp(ss(S('s05')+.3,k10-.1,t))*4)+1;pyr(t,{n});camPath(u,[0,4.2,7],[2,3.6,9],[0,4.6,0],[0,4.2,0],[58,60],.02);fx.tags=[{txt:'ПРИВЕДИ ДВОИХ',t:pd,xy:[.5,.12]}]}},
{id:'crane',t0:k10,t1:k20,in:'whipUp',out:'whipR',f(t,u){const n=Math.round(clamp(ss(k10-.1,bt+.3,t))*6)+5;pyr(t,{n,k10:ss(bt,bt+.35,t)});camPath(u,[9,1.2,14],[5,6.5,16],[0,2.4,0],[0,4.4,0],[60,62],.03);fx.draw=K.big('1024',bt+.1,k20-.05,'#ff3a2a',260,.14)}},
{id:'million',t0:k20,t1:lk,in:'whipR',out:'whipL',f(t,u){pyr(t,{ms:1});linPath(u,[0,10,20],[0,16,4],[0,2,-20],[0,6,-34],[62,60],.04*(1-u));fx.draw=K.big('БОЛЬШЕ МИЛЛИОНА',bm,lk-.05,'#ffffff',130,.12)}},
{id:'collapse',t0:lk,t1:S('s06'),in:'whipL',out:'whipUp',f(t,u){const b=tp+.05;const hit=t>b;pyr(t,{boom:b,bg:hit?'#f4c0b8':'#bfe3f8'});const a=lerp(.45,-.15,u);cam.position.set(Math.sin(a)*15,lerp(3,5.5,ease(u)),Math.cos(a)*15);look(0,2.6,0,58);shake(t,b,.3,.8);const h=t-b;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[0,.02,2],a:clamp(h*3),seed:96}}fx.draw=K.big('ТЕРЯЮТ ПОСЛЕДНИЕ',b,S('s06')-.05,'#ff3a2a',120,.13)}},
{id:'rule',t0:S('s06'),t1:od,in:'whipUp',out:'whipR',f(t,u){table(tR,[t>sz-.1?1:0,0,0],'#9ae08a','#e8f4d8');topv(u,-.3,.25,10.6,9.4,.3,0,.6,60);fx.draw=K.big('СКОЛЬКО ЗАРАБОТАЛ?',sz,od-.05,'#ffffff',110,.1)}},
{id:'income',t0:od,t1:uh,in:'whipR',out:'whipL',f(t,u){table(tR,[1,1,t>et-.1?1:0],'#9ae08a','#e8f4d8');const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(4.6,3.8,u),.6+Math.cos(a)*6);look(0,0,.4,56)}},
{id:'leave',t0:uh,t1:S('s07'),in:'whipL',out:'whipUp',f(t,u){forest('#c8f0c8');show(FT[3],-.8,0,-.4);show(FT[0],.4,0,-.2);show(FT[1],1.4,0,-.6);camPath(u,[0,1.2,3.6],[0,3.2,6.5],[.2,1.0,-.4],[.2,.8,-.4],[56,60],.02);fx.draw=K.big('УХОДИ',uh,S('s07')-.05,'#3aa85a',220,.12)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipUp',out:'whipR',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipR',out:null,f(t,u){forest('#ffd8b0');show(FX.sly,-.2,0,0);camPath(u,[.4,1.0,3.2],[.0,1.0,2.5],[-.2,1.05,0],[-.2,1.05,0],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false;m.scale.setScalar(1)});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
