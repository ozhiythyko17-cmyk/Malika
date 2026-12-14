const {chromium}=require('playwright');
const files=process.argv.slice(2);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
for(const f of files){
 const ctx=await b.newContext({viewport:{width:700,height:600},hasTouch:true});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+f);await p.waitForTimeout(6000);
 const ok=await p.evaluate(()=>{if(!window.THREE)return false;const o=THREE.PerspectiveCamera.prototype.lookAt;THREE.PerspectiveCamera.prototype.lookAt=function(x,y,z){window.__lc={pos:this.position.clone(),tgt:(x&&x.isVector3)?x.clone():new THREE.Vector3(x,y,z)};return o.apply(this,arguments);};return true;});
 if(!ok){console.log(f.split('/').pop(),'THREE tidak ditemukan');continue;}
 const st=async()=>{await p.waitForTimeout(500);return p.evaluate(()=>{const l=window.__lc;if(!l)return null;const d=l.pos.clone().sub(l.tgt);return {az:Math.atan2(d.x,d.z),dist:d.length(),tgt:[l.tgt.x,l.tgt.y,l.tgt.z]};});};
 const cdp=await ctx.newCDPSession(p);
 const touch=async(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map((q,i)=>({x:q[0],y:q[1],id:i}))});
 const diff=(a,b)=>({daz:+(b.az-a.az).toFixed(3),ddist:+(b.dist-a.dist).toFixed(3),dtgt:+Math.hypot(b.tgt[0]-a.tgt[0],b.tgt[1]-a.tgt[1],b.tgt[2]-a.tgt[2]).toFixed(3)});
 const R={};
 const cx=350,cy=330;
 await p.mouse.move(cx,cy);await p.mouse.wheel(0,1);await p.waitForTimeout(600);
 let a=await st();if(!a){console.log(f.split('/').pop(),'kamera tidak terbaca');continue;}
 // 1 jari
 await touch('touchStart',[[cx,cy]]);for(let i=1;i<=12;i++)await touch('touchMove',[[cx+i*10,cy]]);await touch('touchEnd',[]);let b2=await st();R.satuJari=diff(a,b2);a=b2;
 // 2 jari geser
 await touch('touchStart',[[cx-60,cy],[cx+60,cy]]);for(let i=1;i<=12;i++)await touch('touchMove',[[cx-60+i*8,cy],[cx+60+i*8,cy]]);await touch('touchEnd',[]);b2=await st();R.duaJariGeser=diff(a,b2);a=b2;
 // cubit
 await touch('touchStart',[[cx-40,cy],[cx+40,cy]]);for(let i=1;i<=12;i++)await touch('touchMove',[[cx-40-i*8,cy],[cx+40+i*8,cy]]);await touch('touchEnd',[]);b2=await st();R.cubit=diff(a,b2);a=b2;
 // mouse
 await p.mouse.move(cx,cy);await p.mouse.down();for(let i=1;i<=10;i++)await p.mouse.move(cx+i*10,cy);await p.mouse.up();b2=await st();R.mouseKiri=diff(a,b2);a=b2;
 await p.keyboard.down('Shift');await p.mouse.move(cx,cy);await p.mouse.down();for(let i=1;i<=10;i++)await p.mouse.move(cx+i*10,cy);await p.mouse.up();await p.keyboard.up('Shift');b2=await st();R.mouseShift=diff(a,b2);a=b2;
 await p.mouse.move(cx,cy);await p.mouse.wheel(0,300);b2=await st();R.roda=diff(a,b2);
 const flag=(k,cond)=>cond?'OK':'BEDA';
 const r=R;const v=[
  ['1jari putar',Math.abs(r.satuJari.daz)>0.05&&r.satuJari.dtgt<0.02&&Math.abs(r.satuJari.ddist)<0.05],
  ['2jari geser',r.duaJariGeser.dtgt>0.05&&Math.abs(r.duaJariGeser.ddist)<0.1&&Math.abs(r.duaJariGeser.daz)<0.05],
  ['cubit zoom',Math.abs(r.cubit.ddist)>0.1&&r.cubit.dtgt<0.05*Math.max(1,Math.abs(r.cubit.ddist))&&Math.abs(r.cubit.daz)<0.05],
  ['mouse putar',Math.abs(r.mouseKiri.daz)>0.05&&r.mouseKiri.dtgt<0.02],
  ['shift geser',r.mouseShift.dtgt>0.05&&Math.abs(r.mouseShift.daz)<0.05],
  ['roda zoom',Math.abs(r.roda.ddist)>0.1&&r.roda.dtgt<0.05]];
 console.log(f.split('/').pop().slice(0,60).padEnd(60),v.map(([k,c])=>k+':'+(c?'OK':'BEDA')).join(' '),errs.length?'ERR '+errs[0].slice(0,60):'');
 if(process.env.V)console.log(JSON.stringify(R));
 await ctx.close();}
await b.close();})();
