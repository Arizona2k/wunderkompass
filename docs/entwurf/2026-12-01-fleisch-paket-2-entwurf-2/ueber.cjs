// Fälle über der Grenze je Tier aus der Ausgabe von je-tier.cjs: Entdecker > 33,4 %, Profi (nur gespielt) > 25 %.
const fs=require('fs');const z=fs.readFileSync(process.argv[2],'utf8').split('\n');let tier='',pvn=false;const aus=[];
for(const l of z){const m=l.match(/^(\S+)( \[PVN\])? „/);if(m){tier=m[1];pvn=!!m[2];continue;}
 const s=l.match(/^\s+(entdecker|profi): L (\d+)% K (\d+)% Form-einzig (\d+)% gleiche Art (\d+)\/(\d+)/);if(!s)continue;
 const [_,st,L,K,Fo]=s;if(st==='profi'&&pvn)continue;const g=st==='profi'?25:34;
 for(const [n,v] of [['L',+L],['K',+K],['Form',+Fo]])if(v>g)aus.push(`${tier} ${st[0].toUpperCase()} ${n}${v}`);}
console.log(aus.length+' Fälle: '+aus.join(', '));
