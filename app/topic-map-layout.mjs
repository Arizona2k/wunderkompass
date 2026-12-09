// Equal-Earth-Projektion (Šavrič, Patterson, Jenny 2018) mit denselben Werten wie
// geoEqualEarth().fitExtent([[48,48],[752,370]],{type:'Sphere'}) aus d3-geo, passend zum Hintergrund
// public/maps/world-context.svg. Eigene Formel statt d3-geo: So kommt die Ortskarte ohne 37 kB mit der
// Startseite (docs/entwurf/2026-12-08-startseite-ruhig-laden.md); tests/topic-map.test.mjs vergleicht mit d3-geo.
const A1=1.340264,A2=-0.081106,A3=0.000893,A4=0.003796,M=Math.sqrt(3)/2,SCALE=122.2138692481149,X0=400,Y0=209,RAD=Math.PI/180;
/** @param {[number,number]} lonLat @returns {[number,number]} */
function projection([lon,lat]){
 const l=Math.asin(M*Math.sin(lat*RAD)),l2=l*l,l6=l2*l2*l2;
 const x=lon*RAD*Math.cos(l)/(M*(A1+3*A2*l2+l6*(7*A3+9*A4*l2))),y=l*(A1+A2*l2+l6*(A3+A4*l2));
 return [X0+SCALE*x,Y0-SCALE*y];
}
/**
 * @typedef {{x:number,y:number,index:number,label:string}} ProjectedLocation
 * @param {{lat:number,lon:number,label:string}[]} locations
 * @returns {{x:number,y:number,members:ProjectedLocation[],label:string}[]}
 */
export function topicMapGroups(locations){
 const points=locations.map((location,index)=>{
  if(!Number.isFinite(location.lat)||!Number.isFinite(location.lon)||Math.abs(location.lat)>90||Math.abs(location.lon)>180)throw new RangeError('Invalid map location');
  const [x,y]=projection([location.lon,location.lat]);return {x,y,index,label:location.label};
 });
 const parents=points.map((_p,i)=>i),find=i=>parents[i]===i?i:parents[i]=find(parents[i]);
 for(let i=0;i<points.length;i++)for(let j=0;j<i;j++)if(Math.hypot(points[i].x-points[j].x,points[i].y-points[j].y)<70)parents[find(i)]=find(j);
 /** @type {Map<number,ProjectedLocation[]>} */
 const groups=new Map();
 for(const point of points){const key=find(point.index);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(point);}
 return [...groups.values()].map(members=>({x:members.reduce((sum,p)=>sum+p.x,0)/members.length,y:members.reduce((sum,p)=>sum+p.y,0)/members.length,members,label:members.map(p=>p.index+1).join('&')}));
}
