import {kit} from '/lib_ru.js';
// 114 «Лев и Мышь» (Эзоп): лев поймал мышь, посмеялся и отпустил; потом попал к охотникам, а мышь перегрызла верёвки и спасла его.
// Деньги: 5% с каждой зарплаты × 12 = 60% зарплаты за год — мелкая поломка оплачивается из запаса, а не в долг.
// Правило: 5% в день зарплаты сразу на отдельный счёт; цель — 3 месяца расходов.
// Цветовая идея: золотая саванна → холодная синяя сеть (беда) → зелёный запас.
export default (E)=>{const {THREE,TM,scene,cam,fx,SKY,clamp,lerp,ss,ease,cap,seg,city,camPath,linPath,resetRoom,box,cyl,plane,lam,label,canvasTex,addSet,sunRig,rng,INK,Puppet}=E;
const K=kit(E);const PI=Math.PI;const RED='#e8402a',GREEN='#3aa85a',GOLD='#ffd23f',ROPE='#c89a5a';
const drawn=(w,h,draw)=>{const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),draw),transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.material.map,alphaTest:.5,side:THREE.DoubleSide});return m};
const face=(m)=>{const p=new THREE.Vector3();m.getWorldPosition(p);m.rotation.set(0,Math.atan2(cam.position.x-p.x,cam.position.z-p.z),0)};
// ---------- рисунки: лев (смеётся / злится / доволен) и мышь (просит / грызёт / довольна)
const lionD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=13;const col='#f0b040';
 c.beginPath();c.moveTo(w*.76,h*.78);c.quadraticCurveTo(w*.98,h*.8,w*.92,h*.58);c.stroke();c.fillStyle='#8a4a1a';c.beginPath();c.arc(w*.92,h*.56,w*.045,0,7);c.fill();c.stroke();
 c.fillStyle=col;c.beginPath();c.roundRect(w*.24,h*.58,w*.54,h*.27,w*.13);c.fill();c.stroke();[.29,.41,.6,.7].forEach(a=>{c.beginPath();c.roundRect(w*a-w*.035,h*.8,w*.09,h*.18,w*.03);c.fill();c.stroke()});
 const hx=w*.5,hy=h*.36;c.fillStyle='#b8601e';c.beginPath();for(let i=0;i<=28;i++){const a=i/28*PI*2,r=(i%2?.31:.36)*w;c[i?'lineTo':'moveTo'](hx+Math.cos(a)*r,hy+Math.sin(a)*r*.95)}c.closePath();c.fill();c.stroke();
 c.fillStyle=col;[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.17,hy-h*.16,w*.055,0,7);c.fill();c.stroke()});c.beginPath();c.arc(hx,hy,w*.225,0,7);c.fill();c.stroke();
 c.fillStyle='#ffe6b8';c.beginPath();c.ellipse(hx,hy+h*.075,w*.125,h*.07,0,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.ellipse(hx,hy+h*.03,w*.042,h*.022,0,0,7);c.fill();
 const ey=hy-h*.045;c.lineWidth=9;
 if(mood==='laugh'){[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.095,ey+8,w*.04,PI*1.1,PI*1.9);c.stroke()});c.fillStyle='#7a1a1a';c.beginPath();c.moveTo(hx-w*.09,hy+h*.075);c.quadraticCurveTo(hx,hy+h*.19,hx+w*.09,hy+h*.075);c.closePath();c.fill();c.stroke();return}
 c.fillStyle='#fff';[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.095,ey,w*.05,0,7);c.fill();c.stroke()});c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(hx+s*w*.095,ey+4,w*.022,0,7);c.fill()});c.lineWidth=11;
 if(mood==='rage'){[-1,1].forEach(s=>{c.beginPath();c.moveTo(hx+s*w*.17,ey-h*.07);c.lineTo(hx+s*w*.04,ey-h*.035);c.stroke()});c.fillStyle='#7a1a1a';c.beginPath();c.ellipse(hx,hy+h*.105,w*.085,h*.04,0,0,7);c.fill();c.stroke();c.fillStyle='#fff';[-1,1].forEach(s=>{c.beginPath();c.moveTo(hx+s*w*.055,hy+h*.075);c.lineTo(hx+s*w*.035,hy+h*.115);c.lineTo(hx+s*w*.015,hy+h*.07);c.fill()})}
 else{c.beginPath();c.arc(hx,hy+h*.065,w*.065,PI*.15,PI*.85);c.stroke()}};
const mouseD=(mood)=>(c,w,h)=>{c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;c.lineWidth=10;const col='#b4b8c8';
 c.beginPath();c.moveTo(w*.68,h*.88);c.bezierCurveTo(w*.98,h*.95,w*.8,h*.6,w*.97,h*.6);c.stroke();
 c.fillStyle=col;c.beginPath();c.ellipse(w*.5,h*.76,w*.2,h*.18,0,0,7);c.fill();c.stroke();c.fillStyle='#eceef4';c.beginPath();c.ellipse(w*.5,h*.79,w*.11,h*.12,0,0,7);c.fill();
 [-1,1].forEach(s=>{c.fillStyle=col;c.beginPath();c.arc(w*(.5+s*.25),h*.2,w*.155,0,7);c.fill();c.stroke();c.fillStyle='#f4a8b8';c.beginPath();c.arc(w*(.5+s*.25),h*.2,w*.085,0,7);c.fill()});
 c.fillStyle=col;c.beginPath();c.arc(w*.5,h*.4,w*.25,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.lineWidth=8;const ey=h*.36;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey,w*.062,0,7);c.fill();c.stroke()});c.fillStyle=INK;[-1,1].forEach(s=>{c.beginPath();c.arc(w*(.5+s*.1),ey+3,w*.03,0,7);c.fill()});
 c.fillStyle='#e8607a';c.beginPath();c.ellipse(w*.5,h*.47,w*.04,h*.025,0,0,7);c.fill();c.stroke();c.lineWidth=6;[-1,1].forEach(s=>[-.02,.03].forEach(d=>{c.beginPath();c.moveTo(w*(.5+s*.12),h*(.48+d*.4));c.lineTo(w*(.5+s*.33),h*(.47+d));c.stroke()}));
 c.lineWidth=8;if(mood==='beg'){c.beginPath();c.arc(w*.5,h*.58,w*.05,PI*1.15,PI*1.85);c.stroke();[-1,1].forEach(s=>{c.beginPath();c.moveTo(w*(.5+s*.17),ey-h*.06);c.lineTo(w*(.5+s*.05),ey-h*.095);c.stroke()});c.fillStyle=col;c.beginPath();c.ellipse(w*.46,h*.7,w*.05,h*.05,0,0,7);c.ellipse(w*.54,h*.7,w*.05,h*.05,0,0,7);c.fill();c.stroke()}
 else{c.beginPath();c.arc(w*.5,h*.5,w*.07,PI*.12,PI*.88);c.stroke();c.fillStyle='#fff';c.fillRect(w*.47,h*.525,w*.06,h*.05);c.strokeRect(w*.47,h*.525,w*.06,h*.05);[-1,1].forEach(s=>{c.fillStyle=col;c.beginPath();c.ellipse(w*(.5+s*(mood==='happy'?.24:.14)),h*(mood==='happy'?.62:.7),w*.05,h*.045,0,0,7);c.fill();c.stroke()})}};
const L_={laugh:drawn(2.0,2.1,lionD('laugh')),rage:drawn(2.0,2.1,lionD('rage')),happy:drawn(2.0,2.1,lionD('happy'))},M_={beg:drawn(.8,.8,mouseD('beg')),gnaw:drawn(.8,.8,mouseD('gnaw')),happy:drawn(.8,.8,mouseD('happy'))};
const ALL=[...Object.values(L_),...Object.values(M_)];ALL.forEach(m=>{scene.add(m);m.visible=false});
const put=(o,mood,x,y,z,t,bob=0,sp=5,sc=1)=>{Object.entries(o).forEach(([k,m])=>{m.visible=k===mood;if(k===mood){m.scale.setScalar(sc);m.position.set(x,y+Math.abs(Math.sin(t*sp))*bob,z);face(m);m.rotation.z=bob>0?Math.sin(t*sp*2)*bob*.5:0}})};
const man=new Puppet('man',1.75);scene.add(man.m);man.hide();const bl=(t,s=0)=>((t*.6+s)%3)<.1?1:0;
const manM=(t,x,z,o={})=>man.pose(x,z,{expr:'neutral',col:'#3a6ac8',hair:'#5a3018',blink:bl(t),...o});
// ---------- 1. саванна: земля, холмы, акации, камни
const gS=new THREE.Group();const grd=plane(160,160,lam('#e0a848'),0,0,0,-PI/2);grd.receiveShadow=true;gS.add(grd);
{const R=rng(114);const tree=(x,z,s)=>{const tr=cyl(.16*s,2.6*s,'#6a4028',x,1.3*s,z);gS.add(tr);[[0,2.7,1.7],[-.7,2.45,1.1],[.8,2.5,1.2]].forEach(([dx,y,r])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r*s,18,10),lam('#6a9a3a'));m.scale.y=.28;m.position.set(x+dx*s,y*s,z);m.castShadow=true;gS.add(m)})};
 tree(-4.2,-5,1.5);tree(5,-8,1.9);tree(-9,-14,2.2);tree(11,-18,2.4);tree(-6,7,1.6);tree(8,5,1.5);
 for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(7+R()*6,20,10),lam(i%2?'#c8843a':'#d89a48'));m.scale.y=.35;m.position.set(-50+i*14,-.3,-42-R()*10);gS.add(m)}
 for(let i=0;i<70;i++){const a=R()*PI*2,r=2.6+R()*14;const b=new THREE.Mesh(new THREE.ConeGeometry(.07,.4+R()*.5,4),lam(R()>.5?'#c88a28':'#b8a03a'));b.position.set(Math.cos(a)*r,.2,-1+Math.sin(a)*r);b.rotation.z=(R()-.5)*.5;b.castShadow=true;gS.add(b)}
 [[-2.4,-3,.7],[2.9,-2.6,.55],[3.4,-3.4,.9]].forEach(([x,z,s])=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s),lam('#a88a78'));m.position.set(x,s*.5,z);m.castShadow=true;gS.add(m)})}
const sHemi=new THREE.HemisphereLight('#fff','#c89a6a',3.0);gS.add(sHemi);const sSun=sunRig(gS,[-6,11,5],[0,0,-1],'#fff0c8',2.6,11);
// сеть: сетка из настоящих верёвок полусферой поверх льва
const net=new THREE.Group();const ropeM=lam(ROPE);const strands=[];
const dome=(a,b)=>{const y=Math.cos(b)*2.35,r=Math.sin(b)*1.45;return new THREE.Vector3(Math.cos(a)*r,Math.max(.03,y),Math.sin(a)*r)};
for(let i=0;i<16;i++){const a=i/16*PI*2;const c=new THREE.CatmullRomCurve3([...Array(8)].map((_,j)=>dome(a,j/7*PI/2)));strands.push(new THREE.Mesh(new THREE.TubeGeometry(c,18,.022,6),ropeM))}
for(let j=1;j<9;j++){const c=new THREE.CatmullRomCurve3([...Array(20)].map((_,i)=>dome(i/20*PI*2,j/9*PI/2)),true);strands.push(new THREE.Mesh(new THREE.TubeGeometry(c,50,.022,6),ropeM))}
strands.forEach((s,i)=>{s.castShadow=true;s.userData.d=i;net.add(s)});net.position.set(0,0,-1.6);gS.add(net);addSet('sav114',gS);
const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.5),lam('#a88a78'));rock.scale.set(1.15,1.1,.9);rock.castShadow=rock.receiveShadow=true;gS.add(rock);const onRock=(mood,x,z,t,bob,sp)=>{rock.visible=true;rock.position.set(x,.12,z-.05);put(M_,mood,x,.6,z,t,bob,sp)};
const savanna=(to='#ffd890',u=0,netY=null,burst=0)=>{gS.visible=true;const c=new THREE.Color('#ffd890').lerp(new THREE.Color(to),u);scene.background=c;sHemi.intensity=lerp(3.0,2.2,u);sSun.intensity=lerp(2.6,1.6,u);sHemi.color.set('#fff').lerp(c,.35*u);
 net.visible=netY!==null;if(netY!==null){net.position.y=netY;strands.forEach((s,i)=>{const a=i*2.4;s.position.set(Math.cos(a)*burst*3.5,burst*2.4-burst*burst*2.2,Math.sin(a)*burst*3.5);s.rotation.set(burst*a*.3,burst*1.2,burst*.8)})}};
// ---------- 2. верёвка крупно сверху: толстый канат расходится под зубами
const gR=new THREE.Group();const rf=plane(30,30,lam('#4a8a6a'),0,0,0,-PI/2);rf.receiveShadow=true;gR.add(rf);const halves=[-1,1].map(s=>{const p=new THREE.Group();for(let k=0;k<3;k++){const c=new THREE.CatmullRomCurve3([...Array(26)].map((_,i)=>{const x=s*i*.18,a=i*.62+k*PI*2/3;return new THREE.Vector3(x,.34+Math.sin(a)*.17,Math.cos(a)*.17)}));const m=new THREE.Mesh(new THREE.TubeGeometry(c,110,.17,8),lam(['#d8aa68','#c89250','#b88240'][k]));m.castShadow=true;p.add(m)}
 const R=rng(40+s);for(let i=0;i<9;i++){const f=cyl(.018,.5,'#f0d09a',0,.34+(R()-.5)*.3,(R()-.5)*.4);f.rotation.z=PI/2+(R()-.5)*.9;f.position.x=-s*.12;p.add(f)}gR.add(p);return p});
const chips=[];{const R=rng(9);for(let i=0;i<22;i++){const m=box(.13,.04,.04,'#f0d09a',0,0,0);m.userData={a:R()*PI*2,r:.5+R()*1.5,d:R()};gR.add(m);chips.push(m)}}
gR.add(new THREE.HemisphereLight('#fff','#b88a5a',3.0));sunRig(gR,[-5,14,5],[0,0,0],'#fff1d0',2.5,7);addSet('rope114',gR);
const rope=(k)=>{gR.visible=true;scene.background=new THREE.Color('#4a8a6a');halves.forEach((p,i)=>{const s=i?1:-1;const g=ss(.75,1,k);p.position.x=s*g*.75;p.rotation.y=s*g*.22});chips.forEach(m=>{const q=clamp((k-m.userData.d*.7)*3);m.visible=q>0;m.position.set(Math.cos(m.userData.a)*m.userData.r*q,.06+Math.sin(q*PI)*.7,Math.sin(m.userData.a)*m.userData.r*q);m.rotation.y=m.userData.a*3})};
// ---------- 3. двенадцать жетонов «5%» по месяцам
const gC=new THREE.Group();const cfl=plane(40,40,lam('#2f8a5a'),0,0,0,-PI/2);cfl.receiveShadow=true;gC.add(cfl);const MON=['ЯНВ','ФЕВ','МАР','АПР','МАЙ','ИЮН','ИЮЛ','АВГ','СЕН','ОКТ','НОЯ','ДЕК'];
const toks=MON.map((mn,i)=>{const p=new THREE.Group();const b=cyl(.62,.16,'#e8a820',0,.08,0);b.receiveShadow=true;p.add(b);const f=new THREE.Mesh(new THREE.CircleGeometry(.56,40),new THREE.MeshBasicMaterial({map:label(256,256,GOLD,[{t:'5%',s:104,y:.44,c:INK},{t:mn,s:48,y:.75,c:'#8a5a10'}],{border:GOLD,bw:1})}));f.rotation.x=-PI/2;f.position.y=.17;p.add(f);p.position.set((i%3-1)*1.4,0,(Math.floor(i/3)-1.5)*1.4);gC.add(p);return p});
gC.add(new THREE.HemisphereLight('#fff','#8aa89a',3.0));sunRig(gC,[-5,16,6],[0,0,0],'#fff1d9',2.5,9);addSet('tok114',gC);
const tokens=(n)=>{gC.visible=true;scene.background=new THREE.Color('#2f8a5a');toks.forEach((p,i)=>{const q=clamp(n-i);p.visible=q>0;p.position.y=(1-q)*2.5;p.rotation.x=(1-q)*2})};
// ---------- 4. дом: стол, разбитый телефон, банка-запас
const rH=K.room('home114','#d8c8b0');const hg=new THREE.Group();rH.g.add(hg);hg.add(box(2.6,.1,1.0,'#8a5a3a',.5,.9,-2.3));[[-.7,-2.7],[1.7,-2.7],[-.7,-1.9],[1.7,-1.9]].forEach(([x,z])=>hg.add(box(.1,.9,.1,'#6a4028',x,.45,z)));
const phone=new THREE.Group();phone.add(box(.5,.9,.06,'#22222c',0,0,0));phone.add(new THREE.Mesh(new THREE.PlaneGeometry(.42,.8),new THREE.MeshBasicMaterial({map:canvasTex(210,400,(c,w,h)=>{c.fillStyle='#5ac0e8';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=5;const R=rng(3);for(let i=0;i<11;i++){const a=i/11*PI*2;c.beginPath();c.moveTo(w*.6,h*.35);let x=w*.6,y=h*.35;for(let j=0;j<4;j++){x+=Math.cos(a+R()-.5)*60;y+=Math.sin(a+R()-.5)*60;c.lineTo(x,y)}c.stroke()}})})));phone.children[1].position.z=.035;phone.position.set(.15,1.42,-2.2);phone.rotation.x=-.15;hg.add(phone);
const jar=new THREE.Group();const glass=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.85,28,1,true),new THREE.MeshLambertMaterial({color:'#d8f4ff',transparent:true,opacity:.35,side:THREE.DoubleSide}));glass.position.y=.43;jar.add(glass);const jc=[];for(let i=0;i<9;i++){const m=cyl(.31,.07,i%2?'#ffd23f':'#e8b020',0,.05+i*.08,0);jar.add(m);jc.push(m)}const jl=K.stand(.62,.28,'#fff',[{t:'ЗАПАС',s:44,y:.55,c:GREEN}],0,.42,.39);jar.add(jl);jar.position.set(1.15,.95,-2.2);hg.add(jar);
const home=(u,to,full)=>{resetRoom(rH);phone.visible=true;rH.col(u,to);jar.visible=full>=0;jc.forEach((m,i)=>m.visible=i<full)};
// ---------- 5. три банки месяцев: цель
const gJ=new THREE.Group();const jf=plane(60,60,lam('#a8dc98'),0,0,0,-PI/2);jf.receiveShadow=true;gJ.add(jf);
const jars3=[0,1,2].map(i=>{const p=new THREE.Group();const gl2=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,1.7,30,1,true),new THREE.MeshLambertMaterial({color:'#e8fbff',transparent:true,opacity:.35,side:THREE.DoubleSide}));gl2.position.y=.85;p.add(gl2);p.userData.c=[...Array(10)].map((_,j)=>{const m=cyl(.53,.13,j%2?'#ffd23f':'#e8b020',0,.09+j*.15,0);p.add(m);return m});const l=K.stand(1.05,.5,'#fff',[{t:(i+1)+' МЕС.',s:76,y:.55,c:GREEN}],0,.8,.66);p.add(l);p.position.set((i-1)*1.45,0,0);gJ.add(p);return p});
gJ.add(new THREE.HemisphereLight('#fff','#9ac89a',3.0));sunRig(gJ,[-5,10,6],[0,0,0],'#fff1d9',2.5,8);addSet('jars114',gJ);
const jars=(k)=>{gJ.visible=true;scene.background=new THREE.Color('#d8f4c8');jars3.forEach((p,i)=>p.userData.c.forEach((m,j)=>m.visible=(i*10+j)<k*30))};
// ---------- 6. правило и билборды
const tR=K.makeTable('tR114','ПЕРВАЯ ПОДУШКА',[['5% ОТ ЗАРПЛАТЫ','в тот же день'],['ОТДЕЛЬНЫЙ СЧЁТ','не рядом с картой'],['ЦЕЛЬ — 3 МЕСЯЦА','ваших расходов']],'#c58a4e');
const table=(hl,col,bg)=>{tR.g.visible=true;scene.background=new THREE.Color(bg);tR.hl.forEach((h,i)=>{h.material.opacity=hl[i]?.34:0;h.material.color.set(col)})};
K.billboard(city.g,'ЧЕРЕЗ 30 СЕКУНД','ПРАВИЛО ПОДУШКИ',0,9,-26,16,9,GOLD);K.billboard(city.g,'ДАЛЬШЕ','КОТ И МЫШЬ',0,9,24,16,9,'#ffb07a');
const topv=(u,a0,a1,h0,h1,cx=0,cy=0,cz=0,fov=58)=>{const a=lerp(a0,a1,u);cam.position.set(cx+Math.sin(a)*.3,cy+lerp(h0,h1,ease(u)),cz+Math.cos(a)*.3);cam.up.set(Math.sin(a),0,-Math.cos(a));cam.lookAt(cx,cy,cz);cam.up.set(0,1,0);cam.fov=fov;cam.updateProjectionMatrix()};
// ---------- время
const T=(c)=>cap(c).t,S=(id)=>seg(id).t;const dur=TM.dur;
const lt=T('Лев тоже'),lp=T('лев поймал мышь'),io=T('и отпустил.'),ap=T('А потом'),vs=T('в сеть охотников.'),np=T('не помогла.'),am=T('А мышь'),isp=T('и спасла его.'),o5=T('Откладывай 5%'),zg=T('За год это'),p60=T('60% зарплаты.'),
 zz=T('заболел зуб —'),pl=T('платишь'),iz=T('из запаса,'),lm=T('любая мелочь —'),us=T('уже сеть.'),pr=T('Правило:'),p5=T('5%'),sr=T('сразу'),cel=T('Цель —'),m3=T('3 месяца'),sub=T('Подпишись,');
const shake=(t,t0,amp=.12,len=.5)=>{const h=t-t0;const q=h>0?Math.max(0,1-h/len):0;cam.position.x+=Math.sin(t*53)*amp*q;cam.position.y+=Math.sin(t*41)*amp*.5*q};
const look=(x,y,z,fov)=>{cam.lookAt(x,y,z);cam.fov=fov;cam.updateProjectionMatrix()};
const shots=[
{id:'hook',t0:0,t1:lt,out:'whipR',f(t,u){camPath(u,[-.7,.9,3.9],[.2,1.0,3.3],[.1,1.15,-1.6],[.1,1.15,-1.6],[60,56],.02);savanna();put(L_,'happy',-.4,0,-1.6,t);onRock('beg',.95,-.9,t,.04,4);
 fx.draw=K.hook(['КОПИТЬ ПО ЧУТЬ-ЧУТЬ','БЕСПОЛЕЗНО?'],-1,lt-.05,['#ffffff',GOLD])}},
{id:'laugh',t0:lt,t1:S('s02'),in:'whipR',out:'whipUp',f(t,u){const a=lerp(-.7,.3,u);cam.position.set(Math.sin(a)*3.0,lerp(.5,1.0,u),-1.6+Math.cos(a)*3.0);look(0,1.05,-1.6,64);savanna();put(L_,'laugh',0,0,-1.6,t,.07,9);fx.draw=K.big('ХА-ХА-ХА!',lt+.2,S('s02')-.05,GOLD,200,.14)}},
{id:'promise',t0:S('s02'),t1:S('s03'),in:'whipUp',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-12,6,12],[0,8.5,6],[0,9,-26],[0,9,-26],[62,52],.08*(1-u))}},
{id:'catch',t0:S('s03'),t1:io,in:'whipL',out:'whipR',f(t,u){camPath(u,[2.4,2.6,2.8],[1.4,1.8,2.7],[.15,.95,-1.4],[.15,.95,-1.4],[60,56],-.03);savanna();put(L_,'rage',-.4,0,-1.8,t);onRock('beg',.9,-.9,t,.04,8);
 fx.tags=[{txt:'БАСНЯ ЭЗОПА',t:S('s03')+.1,xy:[.5,.07]}];fx.draw=K.big('ПОЙМАЛ',lp,io-.05,'#ffffff',180,.15)}},
{id:'free',t0:io,t1:ap,in:'whipR',out:'whipL',f(t,u){linPath(u,[-.8,1.0,3.6],[.5,1.0,3.4],[.1,.85,-1.5],[.5,.75,-1.5],[60,58],.02);savanna();put(L_,'laugh',-.7,0,-2.0,t,.03,7);put(M_,'happy',lerp(.5,1.5,u),.25,-1.0,t,.35,8);fx.draw=K.big('ОТПУСТИЛ',io,ap-.05,'#ffffff',170,.16)}},
{id:'net',t0:ap,t1:S('s04'),in:'whipL',out:'whipR',f(t,u){camPath(u,[.2,.7,3.0],[-.2,.9,2.4],[0,1.35,-1.6],[0,1.35,-1.6],[64,60],.04);const hit=vs;const y=4*(1-ss(hit-.35,hit,t));savanna('#5a78a8',ss(ap,hit,t),y);put(L_,t<hit?'happy':'rage',0,0,-1.6,t,t<hit?.02:.06,12);shake(t,hit,.18,.6);
 fx.draw=K.big('СЕТЬ!',hit,S('s04')-.05,RED,260,.14)}},
{id:'power',t0:S('s04'),t1:am,in:'whipR',out:'whipUp',f(t,u){const a=lerp(.9,-.1,u);cam.position.set(Math.sin(a)*3.4,lerp(3.0,1.8,u),-1.6+Math.cos(a)*3.4);look(0,1.15,-1.6,60);savanna('#5a78a8',1,0);net.rotation.z=Math.sin(t*22)*.03;put(L_,'rage',0,0,-1.6,t,.09,13);fx.draw=K.big('СИЛА НЕ ПОМОГЛА',S('s04')+.1,am-.05,'#ffffff',140,.14)}},
{id:'gnaw',t0:am,t1:isp,in:'whipUp',out:'whipL',f(t,u){topv(u,-.5,.35,5.0,4.1,0,.2,.75,56);const k=ss(am+.1,isp-.1,t);rope(k);const m=M_.gnaw;m.visible=true;m.scale.setScalar(1.5);m.position.set(Math.sin(t*30)*.03,.45,1.45);m.rotation.set(-PI/2,0,Math.sin(t*26)*.05);
 fx.draw=K.big('ПЕРЕГРЫЗЛА',T('перегрызла'),isp-.05,GOLD,170,.13)}},
{id:'saved',t0:isp,t1:S('s05'),in:'whipL',out:'zoom',f(t,u){camPath(u,[-.6,1.0,3.7],[.1,1.1,3.2],[.1,1.1,-1.5],[.1,1.15,-1.5],[62,58],0);const h=clamp((t-isp-.05)/.8);savanna('#5a78a8',1-ss(isp,isp+.5,t),h<1?0:null,h);put(L_,'happy',-.35,0,-1.7,t,.03,4);onRock('happy',.95,-.9,t,.1,7);if(h>0)fx.flash=Math.max(0,.5-h*2);
 fx.draw=K.big('СВОБОДЕН!',isp,S('s05')-.05,GREEN,190,.14)}},
{id:'same',t0:S('s05'),t1:o5,in:'zoom',out:'whipUp',f(t,u){const a=lerp(.5,-.1,u);cam.position.set(.2+Math.sin(a)*4.8,lerp(1.3,1.7,u),-2.0+Math.cos(a)*4.8);look(.2,1.15,-2.2,58);home(.3,'#f0d890',Math.round(1+u*2));phone.visible=false;manM(t,-.6,-1.7,{expr:'sly',aR:[1.9,.3],propR:'cash'});fx.draw=K.big('С ДЕНЬГАМИ ТАК ЖЕ',S('s05')+.05,o5-.05,'#ffffff',120,.13)}},
{id:'tokens',t0:o5,t1:zg,in:'whipUp',out:'whipR',f(t,u){topv(u,-.35,.2,10.2,9.6,0,0,.75,58);tokens(1+clamp((t-o5)/(zg-o5))*7);fx.draw=K.big('5% В МЕСЯЦ',o5,zg-.05,GOLD,170,.085)}},
{id:'sixty',t0:zg,t1:S('s06'),in:'whipR',out:'whipL',f(t,u){const a=lerp(.7,-.2,u);cam.position.set(Math.sin(a)*6.4,lerp(5.0,5.8,u),.9+Math.cos(a)*6.4);look(0,0,1.5,58);tokens(lerp(8,12,ss(zg,p60,t)));fx.draw=K.big('5% × 12 = 60%',p60-.15,S('s06')-.05,'#ffffff',150,.15)}},
{id:'broken',t0:S('s06'),t1:zz,in:'whipL',out:'whipR',f(t,u){camPath(u,[.9,1.7,.2],[.4,1.6,-.6],[.15,1.35,-2.2],[.15,1.3,-2.2],[58,54],.03);home(.4,'#c8b8d8',9);shake(t,S('s06')+.15,.08,.4);fx.draw=K.big('СЛОМАЛСЯ',S('s06')+.1,zz-.05,RED,180,.14)}},
{id:'tooth',t0:zz,t1:pl,in:'whipR',out:'whipUp',f(t,u){camPath(u,[-2.0,1.5,1.0],[-1.3,1.6,.4],[-.9,1.45,-2.2],[-.9,1.5,-2.2],[56,52],-.02);home(.5,'#c8b8d8',9);manM(t,-1.1,-1.9,{expr:'shock',aL:[2.5,1.6],tilt:.08});fx.draw=K.big('ЗУБ!',zz,pl-.05,RED,230,.14)}},
{id:'pay',t0:pl,t1:S('s07'),in:'whipUp',out:'zoom',f(t,u){const a=lerp(-.5,.35,u);cam.position.set(.2+Math.sin(a)*5,lerp(1.5,1.7,u),-2.0+Math.cos(a)*5);look(.2,1.15,-2.2,58);home(.6,'#a8e0a8',Math.round(lerp(9,5,ss(pl,iz+.4,t))));manM(t,-.75,-1.7,{expr:'smile',aR:[1.7,.3],propR:'cash'});fx.draw=t<T('а не в долг.')?K.big('ИЗ ЗАПАСА',iz,T('а не в долг.'),GREEN,190,.14):K.big('БЕЗ ДОЛГА',T('а не в долг.'),S('s07')-.05,GREEN,190,.14)}},
{id:'impact',t0:S('s07'),t1:pr,in:'zoom',out:'whipL',f(t,u){const hit=us;const a=lerp(.35,-.15,u);cam.position.set(-.3+Math.sin(a)*4.3,lerp(1.7,1.45,u),-1.7+Math.cos(a)*4.3);look(-.3,1.5,-2.2,62);home(ss(S('s07'),hit,t),'#5a78a8',0);rH.hemi.intensity=2.8;
 manM(t,-.6,-1.6,{expr:t<hit?'neutral':'shock',aR:t<hit?[.4,.2]:[2.3,1.2],aL:t<hit?[.4,.2]:[2.3,1.2]});netH.visible=true;netH.position.set(-.6,3.8*(1-ss(hit-.3,hit,t)),-1.6);shake(t,hit,.25,.8);const h=t-hit;if(h>0){fx.flash=Math.max(0,1-h/.25);fx.crack={p:[.7,2.8,-3.95],a:clamp(h*3),seed:114};rH.debris.visible=true}
 fx.draw=t<hit?K.big('БЕЗ ЗАПАСА',S('s07')+.05,hit,'#ffffff',170,.13):K.big('УЖЕ СЕТЬ',hit,pr-.05,RED,210,.13)}},
{id:'rule',t0:pr,t1:sr,in:'whipL',out:'whipR',f(t,u){topv(u,-.3,.25,10.6,9.4,0,0,.6,60);table([t>p5?1:0,0,0],'#9ae08a','#e8f4d8');fx.draw=t<p5?K.big('ПРАВИЛО',pr,p5,GREEN,200,.1):K.big('5% СРАЗУ',p5,sr-.05,GREEN,210,.1)}},
{id:'acct',t0:sr,t1:cel,in:'whipR',out:'whipL',f(t,u){const a=lerp(.5,-.2,u);cam.position.set(Math.sin(a)*6,lerp(5.2,4.6,u),.6+Math.cos(a)*6);look(0,0,.3,56);table([1,1,0],'#9ae08a','#e8f4d8');fx.draw=K.big('ОТДЕЛЬНЫЙ СЧЁТ',sr+.1,cel-.05,GREEN,140,.12)}},
{id:'goal',t0:cel,t1:S('s09'),in:'whipL',out:'whipR',f(t,u){camPath(u,[-2.2,1.8,8.2],[0,2.3,7.6],[0,.35,0],[0,.4,0],[58,54],.02);jars(ss(cel,S('s09')-.4,t));fx.draw=K.big('3 МЕСЯЦА',m3,S('s09')-.05,GREEN,210,.15)}},
{id:'next',t0:S('s09'),t1:sub,in:'whipR',out:'whipL',f(t,u){city.g.visible=true;scene.background=SKY;linPath(u,[-26,14,62],[14,11,60],[0,8,24],[0,8.5,24],[58,50],.06*(1-u))}},
{id:'sub',t0:sub,t1:dur,in:'whipL',out:null,f(t,u){camPath(u,[.9,1.0,3.8],[.3,1.05,3.4],[.1,1.1,-1.5],[.1,1.1,-1.5],[58,55],-.02);savanna();put(L_,'happy',-.4,0,-1.6,t,.01,3);onRock('happy',.95,-.9,t,.05,5)}},
];
const netH=new THREE.Group();net.children.forEach(s=>{const m=s.clone();netH.add(m)});netH.scale.set(.75,.92,.75);scene.add(netH);netH.visible=false;
shots.forEach(s=>{const f=s.f;s.f=function(t,u){ALL.forEach(m=>{m.visible=false;m.scale.setScalar(1)});net.rotation.z=0;netH.visible=false;rock.visible=false;man.hide();f.call(this,t,u)}});
return shots};
