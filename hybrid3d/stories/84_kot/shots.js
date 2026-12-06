import {kit} from '/lib_ru.js';
// 84 Кот и повар (Крылов): повар ушёл, кот Васька съел курчонка; повар вернулся и долго стыдил, «а Васька слушает да ест»;
// деньги: твой Васька — подписки и автосписания; 5 подписок по 10 = 50 в месяц, 600 в год, половиной не пользуешься;
// правило: не читай себе нотации — открой выписку и отключи всё, чем не пользовался за месяц
// Цветовая идея: тёплая жёлтая кухня → тревожный красный, когда деньги утекают → свежий зелёный, когда лишнее отключено
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK}=E;
const K=kit(E);const PI=Math.PI;const GOLD='#ffc21a',RED='#e8402a',GREEN='#3aa860';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- кот Васька (своя рисовка): рыжий в полоску, большая круглая голова, белая грудка
const catD=(mood,fur='#f08a2a')=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.5,hy=.36;const dark='#b8561a';
 c.fillStyle=fur;c.beginPath();c.moveTo(w*.7,h*.86);c.quadraticCurveTo(w*.98,h*.8,w*.9,h*.55);c.lineWidth=26;c.strokeStyle=INK;c.stroke();c.lineWidth=14;c.strokeStyle=fur;c.stroke();c.strokeStyle=INK;c.lineWidth=10;
 c.beginPath();c.ellipse(w*.5,h*.76,w*.25,h*.19,0,0,7);c.fill();c.stroke();
 c.fillStyle='#fff8ee';c.beginPath();c.ellipse(w*.5,h*.76,w*.12,h*.13,0,0,7);c.fill();
 c.fillStyle=fur;for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.12),h*.95,w*.08,h*.04,0,0,7);c.fill();c.stroke()}
 for(const s of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.2),h*(hy-.05));c.lineTo(w*(hx+s*.2),h*(hy-.27));c.lineTo(w*(hx+s*.06),h*(hy-.17));c.closePath();c.fill();c.stroke()}
 c.beginPath();c.arc(w*hx,h*hy,w*.24,0,7);c.fill();c.stroke();
 c.fillStyle=dark;for(const k of[-1,0,1]){c.beginPath();c.ellipse(w*(hx+k*.06),h*(hy-.17),w*.018,h*.04,0,0,7);c.fill()}
 c.fillStyle='#fff8ee';c.beginPath();c.ellipse(w*hx,h*(hy+.09),w*.13,h*.07,0,0,7);c.fill();
 c.lineWidth=7;for(const s of[-1,1]){const ex=w*(hx+s*.09),ey=h*(hy-.02);
  if(mood==='sly'||mood==='eat'){c.fillStyle='#d8f060';c.beginPath();c.ellipse(ex,ey,w*.055,h*.03,0,0,7);c.fill();c.stroke();c.lineWidth=11;c.beginPath();c.moveTo(ex-w*.06,ey-h*.012);c.lineTo(ex+w*.06,ey-h*.012);c.stroke();c.lineWidth=7;c.fillStyle=INK;c.fillRect(ex-w*.008,ey-h*.01,w*.016,h*.035)}
  else if(mood==='sleep'){c.beginPath();c.arc(ex,ey,w*.045,.2,PI-.2);c.stroke()}
  else{c.fillStyle='#d8f060';c.beginPath();c.arc(ex,ey,w*.06,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(ex,ey,w*.015,h*.03,0,0,7);c.fill()}}
 c.fillStyle='#ff8aa0';c.beginPath();c.moveTo(w*(hx-.03),h*(hy+.05));c.lineTo(w*(hx+.03),h*(hy+.05));c.lineTo(w*hx,h*(hy+.075));c.closePath();c.fill();c.stroke();
 c.lineWidth=4;for(const s of[-1,1])for(const k of[-1,1]){c.beginPath();c.moveTo(w*(hx+s*.08),h*(hy+.09+k*.012));c.lineTo(w*(hx+s*.3),h*(hy+.08+k*.04));c.stroke()}
 c.lineWidth=7;if(mood==='eat'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.12),w*.05,h*.03,0,0,7);c.fill();c.stroke();c.fillStyle='#f4c27a';c.beginPath();c.ellipse(w*(hx+.12),h*(hy+.15),w*.09,h*.045,-.4,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(w*(hx+.2),h*(hy+.12),w*.025,0,7);c.fill();c.stroke()}
 else if(mood==='happy'||mood==='sly'){c.beginPath();c.arc(w*(hx-.025),h*(hy+.09),w*.025,.2,PI-.2);c.arc(w*(hx+.025),h*(hy+.09),w*.025,.2,PI-.2);c.stroke()}
 else if(mood==='sleep'){c.fillStyle=INK;c.font=`800 ${w*.12}px Pop`;c.fillText('z',w*.78,h*.12);c.font=`800 ${w*.08}px Pop`;c.fillText('z',w*.88,h*.05)}
 else{c.beginPath();c.arc(w*hx,h*(hy+.13),w*.03,PI+.4,-.4);c.stroke()}};
const CT={};for(const md of['sly','eat','happy'])for(const n of[0,1]){const m=drawn(1.0,1.15,catD(md));scene.add(m);m.visible=false;CT[md+n]=m}
const SUBC=[];for(let i=0;i<5;i++){const e=drawn(1.0,1.15,catD('eat',['#f08a2a','#8a8aa0','#3a3a3a','#e8c090','#c8602a'][i]));const z=drawn(1.0,1.15,catD('sleep',['#f08a2a','#8a8aa0','#3a3a3a','#e8c090','#c8602a'][i]));scene.add(e,z);e.visible=z.visible=false;SUBC.push({e,z})}
// повар (своя рисовка): высокий белый колпак, усы, белый фартук; angry — грозит пальцем
const cook=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const hx=.5,hy=.3;
 c.fillStyle='#2a2a3a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(.5+s*.1),h*.965,w*.09,h*.025,0,0,7);c.fill();c.stroke()}
 c.fillStyle='#3a5a9a';c.beginPath();c.moveTo(w*.33,h*.5);c.lineTo(w*.67,h*.5);c.lineTo(w*.7,h*.95);c.lineTo(w*.3,h*.95);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fffdf6';c.beginPath();c.roundRect(w*.37,h*.56,w*.26,h*.37,10);c.fill();c.stroke();
 for(const s of[-1,1]){let xx=.27,yy=.74;if(mood==='angry'&&s>0){xx=.4;yy=.36}if(mood==='calm'&&s>0){xx=.3,yy=.62}
  c.strokeStyle=INK;c.lineWidth=26;c.beginPath();c.moveTo(w*(.5+s*.15),h*.54);c.lineTo(w*(.5+s*xx),h*yy);c.stroke();c.strokeStyle='#3a5a9a';c.lineWidth=15;c.stroke();
  c.fillStyle='#ffd0a8';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(w*(.5+s*xx),h*yy,w*.05,0,7);c.fill();c.stroke();
  if(mood==='angry'&&s>0){c.lineWidth=14;c.beginPath();c.moveTo(w*(.5+xx),h*yy);c.lineTo(w*(.5+xx),h*(yy-.06));c.stroke();c.strokeStyle='#ffd0a8';c.lineWidth=7;c.stroke();c.strokeStyle=INK}}
 c.lineWidth=10;c.fillStyle='#ffd0a8';c.beginPath();c.arc(w*hx,h*hy,w*.24,0,7);c.fill();c.stroke();
 c.fillStyle='#fffdf6';c.beginPath();c.moveTo(w*(hx-.2),h*(hy-.14));c.lineTo(w*(hx-.22),h*(hy-.3));c.quadraticCurveTo(w*(hx-.3),h*(hy-.4),w*(hx-.12),h*(hy-.42));c.quadraticCurveTo(w*hx,h*(hy-.5),w*(hx+.12),h*(hy-.42));c.quadraticCurveTo(w*(hx+.3),h*(hy-.4),w*(hx+.22),h*(hy-.3));c.lineTo(w*(hx+.2),h*(hy-.14));c.closePath();c.fill();c.stroke();
 c.lineWidth=7;for(const s of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(w*(hx+s*.085),h*(hy-.02),w*.05,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(w*(hx+s*.085),h*(hy-.017),w*.024,0,7);c.fill();
  c.lineWidth=10;c.beginPath();if(mood==='angry'){c.moveTo(w*(hx+s*.03),h*(hy-.055));c.lineTo(w*(hx+s*.14),h*(hy-.085))}else{c.moveTo(w*(hx+s*.04),h*(hy-.075));c.lineTo(w*(hx+s*.14),h*(hy-.075))}c.stroke();c.lineWidth=7}
 c.fillStyle='#ff9a7a';c.beginPath();c.arc(w*hx,h*(hy+.03),w*.04,0,7);c.fill();c.stroke();
 c.fillStyle='#3a2a1a';for(const s of[-1,1]){c.beginPath();c.ellipse(w*(hx+s*.075),h*(hy+.065),w*.075,h*.016,s*.35,0,7);c.fill()}
 c.lineWidth=8;if(mood==='angry'){c.fillStyle='#7a1a2a';c.beginPath();c.ellipse(w*hx,h*(hy+.12),w*.06,h*.03,0,0,7);c.fill();c.stroke()}else{c.beginPath();c.arc(w*hx,h*(hy+.09),w*.05,.3,PI-.3);c.stroke()}};
const CK={};for(const md of['calm','angry']){const m=drawn(1.3,2.4,cook(md));scene.add(m);m.visible=false;CK[md]=m}
const BB=[...Object.values(CT),...Object.values(CK),...SUBC.flatMap(s=>[s.e,s.z])];
const putC=(md,x,z,t,y=0,n=0,walk=0)=>{const m=CT[md+n];m.visible=true;m.position.set(x,y+Math.abs(Math.sin(t*(walk?9:md==='eat'?7:2.4)))*(md==='eat'?.03:.02),z)};
const putK=(md,x,z,t,walk=0)=>{const m=CK[md];m.visible=true;m.position.set(x,Math.abs(Math.sin(t*(walk?8:md==='angry'?6:2.2)))*(walk?.06:.025),z)};
// ---------- 1. кухня: бочка, тарелка с курчонком, полка с горшками
const rK=K.room('rK','#e8b04a');
const barrel=new THREE.Group();barrel.add(cyl(.45,1.0,'#9a5a2a',0,.5,0));barrel.add(cyl(.47,.08,'#3a3a3a',0,.2,0));barrel.add(cyl(.47,.08,'#3a3a3a',0,.8,0));barrel.position.set(2.1,0,-2.2);
const plate=new THREE.Group();plate.add(cyl(.42,.05,'#f4f4f4',0,.03,0));plate.add(cyl(.32,.06,'#d8e8f8',0,.04,0));
const bird=new THREE.Group();const b1=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),lam('#e8a050'));b1.scale.set(1.2,.75,.9);b1.position.y=.17;bird.add(b1);for(const s of[-1,1]){const l=cyl(.05,.22,'#e8a050',s*.12,.15,.12);l.rotation.x=1.1;bird.add(l);bird.add(cyl(.045,.06,'#fff',s*.12,.2,.24))}plate.add(bird);
const bones=new THREE.Group();for(let i=0;i<4;i++){const b=cyl(.025,.28,'#fffbe8',(i-1.5)*.09,.08,0);b.rotation.z=PI/2;b.rotation.y=i*.7;bones.add(b)}plate.add(bones);
plate.position.set(1.4,0,-1.6);
const shelf=new THREE.Group();shelf.add(box(2.2,.08,.4,'#8a5a2a',0,2.2,0));[['#c8402a',-.7],['#3a7ac8',0],['#e8c040',.7]].forEach(([c,x])=>shelf.add(cyl(.18,.32,c,x,2.4,0)));shelf.position.set(-1.6,0,-3.75);
const kSign=K.stand(1.6,.5,'#fff8e8',[{t:'КУХНЯ',s:84,y:.52}],1.4,2.75,-3.95);
[barrel,plate,shelf].forEach(g=>g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}}));rK.g.add(barrel,plate,shelf,kSign);
const kitchen=(t,red=0,green=0,eaten=0)=>{resetRoom(rK);rK.col(red,RED);if(green>0)rK.col(green,'#7ad08a');bird.visible=eaten<1;bird.scale.setScalar(Math.max(.01,1-eaten*.9));bones.visible=eaten>.5};
// ---------- 2. стол с выпиской (вид сверху)
const gS=new THREE.Group();
const wood=canvasTex(1024,1024,(c,w,h)=>{const R=rng(12);for(let i=0;i<8;i++){const x=i*w/8,v=R()*26;c.fillStyle=`rgb(${150+v},${100+v*.7},${60+v*.4})`;c.fillRect(x,0,w/8,h);c.strokeStyle='rgba(50,25,10,.75)';c.lineWidth=4;c.strokeRect(x,-5,w/8,h+10)}},{wrap:true});wood.repeat.set(6,6);
gS.add(Object.assign(plane(40,40,lam('#fff',{map:wood}),0,0,0,-PI/2),{receiveShadow:true}));
const ROWS=['КИНО','МУЗЫКА','ИГРА','ОБЛАКО','ФИТНЕС'];
const stTex=canvasTex(920,1200,(c,w,h)=>{c.fillStyle='#f6f2e6';c.fillRect(0,0,w,h);c.fillStyle=INK;c.font='800 84px Pop';c.textAlign='center';c.textBaseline='middle';c.fillText('ВЫПИСКА',w/2,100);c.fillStyle='#c9c3b2';c.fillRect(70,160,w-140,12);
 ROWS.forEach((r,i)=>{const y=280+i*165;c.strokeStyle=INK;c.lineWidth=5;c.fillStyle='#fff';c.fillRect(50,y-60,w-100,120);c.strokeRect(50,y-60,w-100,120);c.fillStyle=INK;c.textAlign='left';c.font='800 58px Pop';c.fillText('ПОДПИСКА · '+r,80,y+3);c.textAlign='right';c.fillStyle=RED;c.font='800 64px Pop';c.fillText('−10',w-80,y+3)});
 c.textAlign='center';c.fillStyle=INK;c.font='800 80px Pop';c.fillText('ИТОГО: −50 В МЕСЯЦ',w/2,1125,w-80)});
const paper=plane(4.6,6,lam('#fff',{map:stTex}),0,.03,0,-PI/2);paper.receiveShadow=true;gS.add(paper);
const rowZ=i=>(280+i*165-600)/200;
const redHL=ROWS.map((_,i)=>{const m=plane(4.2,.62,new THREE.MeshBasicMaterial({color:RED,transparent:true,opacity:0,depthWrite:false}),0,.045,rowZ(i),-PI/2);gS.add(m);return m});
const stamps=ROWS.map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.62),new THREE.MeshBasicMaterial({map:label(660,160,GREEN,[{t:'ОТКЛЮЧЕНО',s:96,y:.55,c:'#ffffff'}],{border:INK,bw:12}),transparent:true}));m.rotation.set(-PI/2,0,.12);m.position.set(.2,.06,rowZ(i));m.visible=false;gS.add(m);return m});
const pen=new THREE.Group();pen.add(cyl(.06,1.6,'#2a4a9a',0,0,0));pen.children[0].rotation.z=PI/2;pen.position.set(2.9,.08,1.6);pen.rotation.y=.5;gS.add(pen);
const coinsS=[];for(let i=0;i<6;i++){const R=rng(40+i);const c=cyl(.25,.06,GOLD,-3+R()*1.2,.04+i*.0,2+R()*1.5);c.castShadow=true;gS.add(c);coinsS.push(c)}
gS.add(new THREE.HemisphereLight('#fff','#a89a8f',3.0));sunRig(gS,[-5,24,6],[.5,0,0],'#fff1d9',2.4,10);addSet('stmt',gS);
const CUT=[1,3,4];
const stmt=(t,{red=[],cut=0,bg='#ffe0a8'}={})=>{gS.visible=true;scene.background=new THREE.Color(bg);redHL.forEach((m,i)=>m.material.opacity=red[i]?.45*red[i]:0);stamps.forEach((m,i)=>{const k=CUT.indexOf(i);m.visible=k>=0&&k<cut})};
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- 3. поле монет: 5 котов-подписок едят стопки; 12 месяцев по 50
const gF=new THREE.Group();
gF.add(Object.assign(plane(140,140,lam('#f0d8c0'),0,0,0,-PI/2),{receiveShadow:true}));
const mT=canvasTex(2048,256,(c,w,h)=>{c.fillStyle='#fff8e8';c.fillRect(0,0,w,h);c.fillStyle=INK;c.font='800 70px Pop';c.textAlign='center';c.textBaseline='middle';['ЯНВ','ФЕВ','МАР','АПР','МАЙ','ИЮН','ИЮЛ','АВГ','СЕН','ОКТ','НОЯ','ДЕК'].forEach((m,i)=>{const x=90+i*(w-180)/11;c.fillRect(x-3,0,6,50);c.fillText(m,x,150)})});
const strip=Object.assign(plane(22,2.6,lam('#fff',{map:mT}),0,.012,3.2,-PI/2),{receiveShadow:true});gF.add(strip);
const mStacks=[];for(let i=0;i<12;i++){const g=new THREE.Group();for(let k=0;k<10;k++){const c=cyl(.42,.11,k%2?GOLD:'#ffd85a',0,.06+k*.12,0);c.castShadow=true;g.add(c)}g.position.set(-10+i*20/11,0,1.6);g.visible=false;gF.add(g);mStacks.push(g)}
const sStacks=[];for(let i=0;i<5;i++){const g=new THREE.Group();for(let k=0;k<5;k++){const c=cyl(.28,.1,k%2?GOLD:'#ffd85a',0,.05+k*.11,0);c.castShadow=true;g.add(c)}g.position.set(-4+i*2+.62,0,-1.35);gF.add(g);sStacks.push(g)}
const tags=[];for(let i=0;i<5;i++){const m=K.stand(1.1,.5,RED,[{t:'−10',s:110,y:.55,c:'#ffffff'}],-4+i*2,2.6,-2.0);m.visible=false;gF.add(m);tags.push(m)}
const big600=K.stand(4.6,2.0,RED,[{t:'600',s:420,y:.55,c:'#ffffff'}],12.6,1.6,1.6,-PI/2);big600.castShadow=true;gF.add(big600);
const deb=[];for(let i=0;i<24;i++){const R=rng(900+i);const c=cyl(.12,.05,GOLD,0,0,0);c.userData={v:[(R()-.5)*7,3+R()*5,(R()-.5)*6],r:R()*9};c.visible=false;gF.add(c);deb.push(c)}
gF.add(new THREE.HemisphereLight('#fff','#9a8a6a',3.1));sunRig(gF,[-8,18,10],[0,0,0],'#ffe0b0',2.4,18);addSet('field',gF);
const field=(t,{m=0,cats=1,eat=0,tg=0,sleep=0,bg='#ffe0c8',big=0,boom=-1}={})=>{gF.visible=true;scene.background=new THREE.Color(bg);mStacks.forEach((g,i)=>g.visible=i<m);
 sStacks.forEach((g,i)=>{const k=clamp(eat-i*.08);g.children.forEach((c,j)=>c.visible=j<Math.round(5*(1-k)))});strip.visible=m>0;tags.forEach((g,i)=>g.visible=i<tg);
 SUBC.forEach((s,i)=>{const z=cats&&i<5&&CUT.includes(i)&&sleep>0;const m=z?s.z:s.e;if(!cats)return;m.visible=true;m.position.set(-4+i*2,Math.abs(Math.sin(t*7+i))*(z?0:.03),-1.7)});
 big600.visible=big>0;big600.scale.setScalar(Math.max(.01,big));
 deb.forEach(c=>{const h=t-boom;c.visible=boom>0&&h>0&&h<1.6;if(!c.visible)return;const v=c.userData.v;c.position.set(12.6+v[2]*h*.3,Math.max(.03,1.6+v[1]*h-4.9*h*h),1.6+v[0]*h);c.rotation.set(h*c.userData.r,h*3,0)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПРОТИВ УТЕЧЕК',0,9,-26,16,9,'#ffd23f');K.billboard(city.g,'ДАЛЬШЕ','КУКУШКА И ПЕТУХ',0,9,24,16,9,'#8ad0ff');
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const up=T('У повара'),kv=T('а кот Васька'),sk=T('съел курчонка.'),pv=T('Повар вернулся'),av=T('А Васька'),de=T('да ест.'),
 ts=T('Ты ругаешь себя'),sp=T('списываются'),p10=T('по 10'),n50=T('это 50.'),zg=T('За год —'),n600=T('600.'),ph=T('А половиной'),
 nn=T('не читай себе'),ov=T('открой выписку'),ot=T('и отключи всё,'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const grow=(t,t0,t1,n)=>Math.floor(clamp((t-t0)/(t1-t0))*n+.001);
const shots=[
{id:'hook',t0:0,t1:up,out:'whipR',f(t,u){kitchen(t,.35);putC('sly',1.0,-1.1,t);putK('calm',-1.0,-1.6,t);camPath(u,[1.8,.5,3.2],[1.2,.7,2.3],[.6,1.0,-1.4],[.7,.95,-1.3],[60,55],-.03);fx.draw=K.hook(['ДЕНЬГИ УТЕКАЮТ','НЕПОНЯТНО КУДА?'],-1,up-.05,['#ffffff','#ffd23f'])}},
{id:'fable',t0:up,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){kitchen(t,0);putK('calm',-.6,-1.4,t);putC('sly',.9,-1.0,t);const a=lerp(-.7,.5,u);cam.position.set(.1+Math.sin(a)*3.4,lerp(1.9,1.3,ease(u)),-1.2+Math.cos(a)*3.4);look(.1,1.15,-1.2,56);fx.draw=K.big('БАСНЯ КРЫЛОВА',up,S('s02')-.05,'#ffd23f',130,.13)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'leave',t0:S('s03'),t1:sk,in:'whipL',out:'zoom',f(t,u){kitchen(t,0);putK('calm',lerp(-.8,-3.4,clamp((t-S('s03'))/1.2)),-1.0,t,1);const cx=lerp(-.4,1.0,ss(kv-.2,sk,t));putC(t>kv?'sly':'happy',cx,-1.1,t,0,0,t>kv&&t<sk);linPath(u,[-1.6,1.0,3.2],[.6,.8,2.4],[-1.2,1.1,-1.2],[1.1,.6,-1.4],[56,54],.02);fx.tags=[{txt:'ПОВАР УШЁЛ',t:S('s03')+.15,xy:[.5,.14]}]}},
{id:'plate',t0:sk,t1:pv,in:'zoom',out:'whipR',f(t,u){kitchen(t,0,0,ss(sk,pv-.2,t));topv(u,-.6,.5,2.6,1.9,1.4,.05,-1.6,60);fx.draw=K.big('КУРЧОНОК',sk+.05,pv-.05,'#ffffff',160,.13)}},
{id:'lecture',t0:pv,t1:av,in:'whipR',out:'whipL',f(t,u){kitchen(t,ss(pv,av,t)*.5,0,1);putK('angry',-.5,-1.3,t);putC('eat',1.0,-1.1,t);camPath(u,[-.2,.45,3.4],[.2,.7,2.5],[.2,1.2,-1.2],[.3,1.25,-1.3],[62,57],0);fx.tags=[{txt:'СТЫДИТ',t:pv+.3,xy:[.3,.14]},{txt:'СТЫДИТ',t:pv+.9,xy:[.68,.2]}]}},
{id:'eats',t0:av,t1:S('s04'),in:'whipL',out:'zoom',f(t,u){kitchen(t,.5,0,1);putC('eat',1.0,-1.1,t);putK('angry',-.5,-1.3,t);camPath(u,[1.6,.7,.9],[1.25,.75,.3],[1.0,.6,-1.1],[1.0,.62,-1.1],[52,48],.02);fx.draw=K.hook(['А ВАСЬКА','СЛУШАЕТ ДА ЕСТ'],av+.05,S('s04')-.05,['#ffffff','#ffd23f'])}},
{id:'vaska',t0:S('s04'),t1:ts,in:'zoom',out:'whipR',f(t,u){stmt(t,{red:ROWS.map((_,i)=>ss(S('s04')+.3+i*.2,S('s04')+.5+i*.2,t)),bg:'#ffc8b0'});topv(u,-.35,.2,11,9.2,0,0,-.2,60);fx.draw=K.big('ТВОЙ ВАСЬКА',S('s04'),ts-.05,'#ffffff',170,.12)}},
{id:'scold',t0:ts,t1:S('s05'),in:'whipR',out:'whipL',f(t,u){field(t,{eat:ss(ts,S('s05')+.3,t)*.6,bg:'#ffc0b0'});linPath(u,[-5,1.0,1.6],[2.6,1.2,1.8],[-3,.6,-1.6],[3.2,.7,-1.6],[54,54],.02);if(t>sp)fx.draw=K.big('СПИСЫВАЮТСЯ!',sp,S('s05')-.05,RED,140,.13)}},
{id:'five',t0:S('s05'),t1:n50,in:'whipL',out:'whipUp',f(t,u){field(t,{eat:.6+ss(S('s05'),n50,t)*.3,tg:grow(t,p10-.1,n50-.2,5),bg:'#ffc0b0'});camPath(u,[0,5.2,6.2],[0,3.2,4.6],[0,1.2,-1.6],[0,1.4,-1.6],[60,58],0);fx.draw=K.big('5 × 10',S('s05')+.05,n50-.05,'#ffffff',200,.13)}},
{id:'fifty',t0:n50,t1:zg,in:'whipUp',out:'whipR',f(t,u){field(t,{eat:.95,tg:5,bg:'#ffc0b0'});camPath(u,[-1.5,3.4,9],[0,2.4,8],[0,1.2,-1.7],[0,1.0,-1.7],[60,58],.02);fx.draw=K.big('−50 В МЕСЯЦ',n50-.05,zg-.05,'#ffffff',150,.12)}},
{id:'year',t0:zg,t1:ph,in:'whipR',out:'whipL',f(t,u){const big=ss(n600-.15,n600+.1,t);field(t,{m:grow(t,zg,n600,12),cats:0,big,boom:n600,bg:'#ffb0a0'});linPath(u,[-12,8,12],[4.0,2.4,4.6],[-6,0,1],[12.6,1.5,1.6],[56,56],.04);shake(t,n600,.22,.7);const h=t-n600;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[11.8,.02,1.6],a:clamp(h*3),seed:84}}fx.draw=K.big('600 ЗА ГОД',n600-.05,ph-.05,'#ffffff',170,.12)}},
{id:'half',t0:ph,t1:S('s06'),in:'whipL',out:'whipR',f(t,u){field(t,{eat:.95,sleep:1,bg:'#d8d0e0'});const a=lerp(-.4,.3,u);cam.position.set(1+Math.sin(a)*9,lerp(2.2,1.7,ease(u)),-1.7+Math.cos(a)*9);look(1,.8,-1.7,56);fx.draw=K.hook(['ПОЛОВИНОЙ','НЕ ПОЛЬЗУЕШЬСЯ'],ph+.2,S('s06')-.05,['#ffffff','#c8d8f0'])}},
{id:'rule1',t0:S('s06'),t1:ov,in:'whipR',out:'zoom',f(t,u){kitchen(t,0,ss(S('s06'),ov,t)*.6,1);putK('calm',-.5,-1.3,t);putC('sly',1.0,-1.1,t);camPath(u,[-1.4,1.6,3.2],[-.9,1.3,2.2],[-.4,1.4,-1.3],[-.4,1.45,-1.3],[56,52],.02);fx.draw=K.hook(['НЕ ЧИТАЙ','СЕБЕ НОТАЦИИ'],nn,ov-.05,['#ffffff','#ffd23f'])}},
{id:'rule2',t0:ov,t1:S('s07'),in:'zoom',out:'whipR',f(t,u){stmt(t,{cut:grow(t,ot,ot+1.4,3)+(t>ot+1.4?0:0),red:ROWS.map(()=>.4),bg:'#c8f0c8'});topv(u,.25,-.25,10.8,9.0,0,0,-.2,60);shake(t,ot+.47,.05,.25);fx.draw=K.big('ОТКЛЮЧИ ЛИШНЕЕ',ov,S('s07')-.05,'#ffffff',140,.12)}},
{id:'next',t0:S('s07'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){kitchen(t,0,.6,1);putC('happy',.9,-1.0,t);putK('calm',-.6,-1.4,t);camPath(u,[.4,1.0,3.4],[.3,1.1,2.6],[.2,1.1,-1.2],[.2,1.15,-1.2],[56,52],-.02)}},
];
shots.forEach(s=>{const f=s.f;s.f=function(t,u){BB.forEach(m=>{m.visible=false});f.call(this,t,u);BB.forEach(m=>{if(m.visible)face(m)})}});
return shots};
