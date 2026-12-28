const { createCanvas } = require('/home/claude/nea/node_modules/@napi-rs/canvas'); const fs=require('fs'); const {drawAxel}=require('/home/claude/nea/rig');
const P={haut:{d:0,m:.2,eye:'happy',mouth:'grin',arms:'hips'},debout:{d:0,m:0,eye:'tired',mouth:'wobble',arms:'down'},d30:{d:.32,m:.1,eye:'wide',mouth:'wobble'},d55:{d:.55,m:.1,eye:'angry',mouth:'grit'},d100:{d:1,m:.3,eye:'angry',mouth:'smirk'},cri:{d:.85,m:.6,eye:'angry',mouth:'yell',burn:.9},muscle:{d:0,m:1,eye:'happy',mouth:'grin',arms:'hips'},victoire:{d:0,m:.8,eye:'happy',mouth:'grin',arms:'up'},penche:{d:.8,m:.1,lean:62,eye:'tired',mouth:'grit'},droit:{d:.8,m:.1,lean:28,eye:'angry',mouth:'smirk'}};
const S={};
for(const [k,p] of Object.entries(P)){const c=createCanvas(900,1150),x=c.getContext('2d');x.save();x.translate(430,1080);const J=drawAxel(x,{...p,t:1});x.restore();
 const g=(q)=>[Math.round(q.x+430),Math.round(q.y+1080)];S[k]={sN:g(J.sN),eN:g(J.eN),wN:g(J.wN),hN:g(J.hN),kN:g(J.kN),aN:g(J.aN)};fs.writeFileSync('rig/'+k+'.png',c.toBuffer('image/png'))}
fs.writeFileSync('rig/j.json',JSON.stringify(S));
