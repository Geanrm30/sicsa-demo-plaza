import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const scene=new T.Scene(),mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.68}),pi=Math.PI,H=pi/2;
const {sin,cos}=Math;const gold=0xd48b19,sun=0xeeb638,K=0x24272b,R=0x171819,G=0x56595c,S=0xb4b6af,W=0xf4eee1,red=0xe63418,glass=0x28404a,blue=0x14334c;
let rolling=0,list=[],group=new T.Group()
function add(g,c,x,y,z,rx=0,ry=0,rz=0){
 g.setAttribute('uv',new T.Float32BufferAttribute(Array.from({length:g.attributes.position.count},()=>[rolling,0]).flat(),2));g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
 const col=new T.Color(c),a=[];for(let i=0;i<g.attributes.position.count;i++)a.push(col.r,col.g,col.b)
 g.setAttribute('color',new T.Float32BufferAttribute(a,3));list.push(g.index?g:mergeVertices(g))
}
function box(c,x,y,z,w,h,l,rx=0,r=0,ry=0,rz=0){add(r?new RoundedBoxGeometry(w,h,l,1,r):new T.BoxGeometry(w,h,l),c,x,y,z,rx,ry,rz)}
function cyl(c,x,y,z,r,h,axis=0,n=12){add(new T.CylinderGeometry(r,r,h,n),c,x,y,z,axis===2?H:0,0,axis===1?H:0)}
function rod(c,a,b,r=.024){
 let p=new T.Vector3(...a),d=new T.Vector3(...b).sub(p),g=new T.CylinderGeometry(r,r,d.length(),6)
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()));add(g,c,...p.addScaledVector(d,.5).toArray())
}
function end(name){
 const g=mergeGeometries(list),m=new T.Mesh(g,mat);m.name=name;scene.add(m);list=[]
}
function lights(x,y,z){box(R,x,y,z,.37,.15,.09);for(let j=-1;j<=1;j++)box([red,0xffab16,W][j+1],x+j*.11,y,z+.05,.095,.10,.02)}
function worker(x,y,z,f=1,seated=false){
 const b=(c,X,Y,Z,w,h,l)=>box(c,x+f*X,y+Y,z+f*Z,w,h,l,0,.02)
 function suit(c,rings,X=0){
 const g=new T.LatheGeometry(rings.map(([h,r])=>new T.Vector2(r,h)),12)
 g.scale(1,1,.705)
 const a=g.attributes.position
 for(let j=0;j<a.count;j++)a.setZ(j,a.getZ(j)-f*Math.max(0,a.getY(j)-.86)*.19)
 add(g,c,x+X,y,z)
 }
 const skin=0x9d5737,tee=0x54647a,orange=0xf45b0b
 for(let i of [-1,1]){
 let X=x+i*.105,A=[X,y+.89,z],B=[X,y+(seated?.84:.49),z+f*(seated?-.43:i*.08)],C=[X,y+(seated?.45:.1),z+f*(seated?-.43:i*.155)]
 rod(blue,A,B,.101);rod(blue,B,C,.083);add(new T.SphereGeometry(.094,8,5),blue,...B)
 box(0x38251c,X,C[1],C[2]-.04*f,.149,.154,.278,0,.047);box(R,X,C[1]-.062,C[2]-.05*f,.15,.034,.282)
 let elbow=[X+i*.181,y+1.109,z-.129*f],palm=[x+f*(seated?i*.15:.19),y+(seated?1.18:i>0?1.28:.974),z-f*(seated?.41:i>0?.087:.35)]
 rod(tee,[X+i*.08,y+1.34,z-.1*f],elbow,.078)
 add(new T.SphereGeometry(.083,8,5),tee,X+i*.08,y+1.335,z-.1*f)
 rod(skin,elbow,palm,.052);add(new T.SphereGeometry(.059,8,5),K,...palm)
 for(let d of [-1,1])rod(0xfbf2bb,[X,y+1.065,z+f*(d*.143-.04)],[X,y+1.401,z+f*(d*.143-.107)],.022)
 }
 suit(blue,[[.772,.089],[.835,.208],[.94,.195]])
 suit(orange,[[.828,.214],[.911,.206],[.972,.212],[1.06,.20],[1.19,.224],[1.32,.238],[1.404,.213],[1.463,.085]])
 suit(0xebeebf,[[.938,.214],[.988,.215],[1.035,.211],[1.084,.211]])
 cyl(skin,x,y+1.44,z-.126*f,.075,.161)
 add(new T.SphereGeometry(1,10,7).scale(.099,.144,.113),skin,x,y+1.56,z-.146*f)
 add(new T.SphereGeometry(1,10,6).scale(.102,.117,.085),R,x,y+1.603,z-.101*f)
 cyl(sun,x,y+1.639,z-.166*f,.15,.017,0,16)
 add(new T.SphereGeometry(.13,14,5,0,2*pi,0,H),sun,x,y+1.64,z-.14*f)
 if(!seated){rod(S,[x+.2*f,y+1.37,z],[x+.2*f,y+.04,z-1.16*f]);b(K,.2,.035,-1.16,.63,.06,.11)}
}
function cabin(y,z,w,l){
 box(K,0,y,z,w,.24,l,0,.06)
 for(let a of [-1,1]){
 for(let i of [-1,1])box(K,i*(w/2-.07),y+.84,z+a*(l/2-.07),.085,1.72,.09)
 box(K,a*(w/2-.05),y+.42,z,.055,.052,l)
 box(S,a*(w/2-.05),y+.26,z,.042,.05,l)
 box(R,a*.45,y+.34,z+.15,.49,.16,.54)
 box(K,a*.45,y+.67,z+.41,.48,.64,.12,-.1)
 box(G,a*.46,y+.57,z-.56,.48,.2,.25)
 }
 box(K,0,y+1.69,z,w+.22,.09,l+.32);box(sun,0,y+1.77,z,w+.26,.12,l+.34,0,.05)
 cyl(K,.63,y+1.89,z,.1,.09);cyl(0xff7114,.63,y+1.99,z,.085,.14)
 worker(.44,y-.06,z+.09,1,true)
}
function tread(x,y,z,r,w,c){
 rolling=z;cyl(R,x,y,z,r,w,1,20)
 for(let i=0;i<18;i++){let t=pi*i/9;box(K,x,y+r*Math.cos(t),z+r*Math.sin(t),w+.02,.044,r*.24,t)}
 const d=Math.sign(x),X=x+d*w*.5
 cyl(c,X,y,z,r*.66,.046,1);cyl(G,X+d*.036,y,z,r*.47,.06,1);cyl(S,X+d*.07,y,z,r*.23,.1,1);rolling=0
}
function cab(x,y,z,w,l){
 box(glass,x,y+.8,z,w,1.49,l,0,.115)
 for(let d of [-1,1]){
  for(let e of [-1,1])box(K,x+d*w*.48,y+.84,z+e*l*.475,.078,1.57,.085)
  box(K,x+d*w*.503,y+.79,z+.21,.04,1.49,.042)
  box(K,x+d*w*.51,y+.46,z,.04,.08,l)
  rod(R,[x+d*w*.44,y+1.42,z-l*.47],[x+d*(w*.5+.31),y+1.37,z-l*.54])
  box(K,x+d*(w*.5+.31),y+1.21,z-l*.54,.16,.28,.058)
  box(W,x+d*w*.34,y+1.57,z-l*.55,.24,.106,.052)
 }
 box(K,x,y+1.57,z,w+.17,.11,l+.16)
 box(sun,x,y+1.66,z,w+.2,.13,l+.21,0,.044)
 cyl(0xfc6c0d,x+w*.39,y+1.81,z+.42,.078,.16)
}
for(let i of [-1,1]){
 let z=i*1.65
 rolling=z;cyl(G,0,.66,z,.66,2.12,1,32);rolling=0
 for(let a of [-1,1]){
 cyl(K,a*1.07,.66,z,.56,.05,1,22);cyl(gold,a*1.12,.66,z,.38,.12,1)
 box(gold,a*1.13,.81,z-i*.27,.18,.46,1.34,0,.07)
 cyl(G,a*1.24,.68,z,.175,.06,1)
 box(K,a*.89,1.3,z+i*.15,.14,.1,.86)
 box(sun,a*1.12,1.02,z,.08,.08,.84)
 }
 box(gold,0,1.38,z,2.34,.22,1.55,0,.06)
 box(K,0,.58,z+i*.73,2.15,.13,.08)
}
box(K,0,.95,0,1.7,.7,2)
box(gold,0,1.76,1.61,2.06,.69,1.63,0,.13)
box(R,0,1.76,2.423,1.54,.45,.02)
for(let i=0;i<7;i++)box(G,0,1.57+i*.061,2.44,1.48,.013,.027)
for(let a of [-1,1]){
 lights(a*.83,1.33,2.45)
 for(let j=0;j<3;j++)box(G,a*1.06,.59+j*.21,.0,.26,.052,.71)
 rod(K,[a*1.06,1.24,.54],[a*1.06,2.18,.54],.04)
}
box(gold,0,1.67,-1.6,2.1,.43,1.53,0,.095);cabin(1.44,-.22,1.91,1.77);cyl(R,-.76,2.36,1.41,.065,.94)
end('roller')
for(let a of [-1,1]){
 box(R,a*1.04,.41,.06,.51,.81,3.74,0,.24)
 for(let j=0;j<19;j++)box(G,a*1.04,.81,-1.61+j*.19,.52,.07,.135)
 for(let j=0;j<7;j++)cyl(G,a*1.294,.37,-1.35+j*.45,.27,.062,1,10)
 box(gold,a*1.29,.54,0,.11,.4,3.48)
 box(sun,a*1.31,.98,0,.15,.27,3.85)
 box(gold,a*1.37,1.12,-2.47,.1,1.1,1.95,0,0,0,-a*.33)
 box(sun,a*1.52,1.65,-2.47,.12,.1,2.04)
 for(let i=0;i<5;i++)box(K,a*1.27,1.41,-1.44+i*.14,.05,.47,.06)
 box(gold,a*1.54,.52,1.21,.155,.22,2.31,-.21)
 rod(S,[a*1.41,1.33,1.23],[a*1.5,.38,2.07],.055)
 rod(K,[a*1.41,1.33,1.23],[a*1.46,.77,1.73],.092)
 box(gold,a*1.85,.32,2.66,.09,.61,1.48)
 box(K,a*1.63,1.3,2.86,.39,.21,.29)
 rod(K,[a*1.63,.44,2.86],[a*1.63,1.26,2.86])
 for(let j=0;j<3;j++)rod(K,[a*(1.32-j*.11),1.76,1.28],[a*(1.56-j*.11),.66,2.54],.038)
 lights(a*.92,1.38,1.68)
}
box(K,0,.58,0,2,.76,3.68);box(gold,0,1.4,-.03,2.53,.99,3.36,0,.14)
box(R,0,1.08,-2.58,2.54,.42,1.8);box(K,0,1.66,-1.59,2,.57,.37)
box(K,0,.16,2.46,3.71,.28,1.47);box(gold,0,.43,2.55,3.6,.32,.71)
box(G,0,.38,3.18,3.58,.09,.56)
for(let i=0;i<13;i++)box(K,-1.68+i*.28,.45,3.22,.038,.05,.48)
for(let i of [-1,1]){rod(S,[.88*i,1.73,1.74],[.88*i,.52,2.83],.05);cyl(K,i*.96,2.55,-1.44,.09,1.66)}
box(R,0,1.48,1.66,1.29,.58,.08)
for(let i=0;i<11;i++)box(G,0,1.23+.045*i,1.71,1.22,.014,.025)
cabin(1.98,.28,2.43,2.12);
for(let a of [-1,1]){
 box(K,a*1.274,1.48,.33,.04,.33,1.75)
 for(let i=0;i<18;i++)box(G,a*1.302,1.48,-.48+i*.09,.024,.28,.022)
 for(let j=0;j<3;j++)box(G,a*1.46,1.1+.24*j,1.1,.35,.044,.46)
 for(let j=0;j<3;j++)rod(K,[a*1.344,1.02,.24+j*.06],[a*1.51,.42,2.24+j*.16],.021)
 rod(gold,[a*1.34,1.82,-1.13],[a*1.34,2.58,-1.13])
 rod(gold,[a*1.34,2.58,-1.13],[a*1.34,2.58,.44])
 rod(gold,[a*1.34,2.58,.44],[a*1.34,1.82,.44])
}
end('paver')
// Tractor sobre orugas, bastidor, hoja, tren de rodaje y elevadores.
for(const d of [-1,1]){
 box(R,d*1.06,.55,0,.63,1.06,3.89,0,.47)
 for(let j=0;j<22;j++)for(let y of [.071,1.04])box(G,d*1.06,y,-1.58+j*.15,.69,.105,.117)
 for(let j=0;j<7;j++){
 const z=-1.52+j*.51,rad=j===0||j===6?.485:.224
 cyl(gold,1.392*d,rad+.105,z,rad,.072,1,20)
 cyl(K,1.44*d,rad+.105,z,rad*.76,.05,1,20)
 cyl(gold,1.48*d,rad+.105,z,rad*.52,.07,1,16)
 }
 box(gold,d*1.45,.69,0,.14,.31,2.62,0,.07)
 box(gold,d*1.51,.49,-1.64,.16,.29,2.88,-.035,.055)
 rod(gold,[d*.7,1.85,-1.43],[d*1.32,.88,-2.06],.127)
 rod(S,[d*1.3,.93,-2.02],[d*1.48,.5,-2.27],.083)
 rod(K,[d*.81,1.6,1.59],[d*.81,3.26,1.46],.06)
 lights(d*.76,1.86,-1.98)
}
box(G,0,1.04,0,1.91,.72,3.85)
box(gold,0,1.57,0,1.95,.96,3.93,0,.14)
box(K,0,1.58,-1.976,1.52,.81,.04)
for(let j=0;j<13;j++)box(G,0,1.24+j*.055,-2.01,1.45,.017,.05)
cab(0,1.64,.57,1.73,1.77);cyl(K,-.66,2.45,-1.15,.091,1.04)
for(let j=0;j<9;j++)box(j===0?S:0x837566,0,.13+j*.162,-2.55-.023*(j-5)**2,3.97,.197,.13,(5-j)*.054)
for(let d of [-1,1])box(gold,d*1.97,.77,-2.62,.11,1.4,.43,.13)
end('dozer')
// Retroexcavadora de ruedas con pala frontal y brazo plegado.
box(K,0,.91,0,1.65,.57,3.95)
box(gold,0,1.43,0,1.8,.76,4.16,0,.13)
cab(0,1.54,.47,1.7,1.78);cyl(K,.54,2.16,-1.16,.082,.98)
for(let d of [-1,1]){
 tread(1.07*d,.77,1.18,.742,.55,sun);tread(1.02*d,.544,-1.44,.524,.423,sun)
 box(gold,d*1.11,1.59,1.19,.6,.1,1.67)
 box(gold,d*.97,1.22,-1.57,.17,.22,3.36,-.46,.042)
 rod(K,[d*.84,.92,-.31],[d*.94,1.43,-1.63],.103)
 rod(S,[d*.94,1.43,-1.63],[d*.95,1.61,-1.91],.064)
 rod(gold,[d*.62,1.42,1.92],[d*1.17,.46,2.31],.127)
 box(G,d*1.19,.38,2.31,.54,.14,.43)
}
box(G,0,.5,-3.03,2.54,.93,.12,-.28)
box(G,0,.126,-3.45,2.55,.12,1.13)
for(let d of [-1,1])box(G,d*1.25,.41,-3.37,.098,.67,.84,.36)
for(let j=0;j<9;j++)box(S,-1.08+j*.27,.092,-4.09,.107,.092,.28)
box(gold,0,2.27,2.78,.49,3.22,.43,.46,.078)
box(sun,0,2.55,3.85,.34,2.87,.35,-.31,.05)
rod(K,[0,1.46,2.94],[0,3.66,3.58],.108)
rod(S,[0,2.56,3.34],[0,3.72,3.59],.071)
cyl(K,0,3.67,3.48,.21,.61,1)
box(0x54493b,0,1.06,4.03,.93,.96,.87,-.45,.18)
for(let j=-2;j<=2;j++)box(S,.174*j,.81,3.54,.09,.08,.37)
end('backhoe')
export default scene
