import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import data from './equipos.glb'
import extras from './equipos.js'
const logo=new Image()
logo.src='./assets/logo.webp'
let library
const names=['truck','dozer','grader','backhoe','paver','roller']
const badges=[[1.156,1.61,-2.48,.78],[.99,1.58,-.93,.89],[.84,1.92,2,.73],[.91,1.49,-.67,.68],[1.59,1.14,-2.56,.93],[1.05,1.78,1.54,.74]]
async function prepare(){
 const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
 const glb=await new Response(stream).arrayBuffer()
 const {scene}=await new GLTFLoader().parseAsync(glb,'')
 for(const child of [...extras.children])scene.add(child)
 return scene
}
export async function mount(el,i){
 const lib=await (library??=prepare())
 const group=new T.Group()
 const add=name=>{const mesh=lib.getObjectByName(name).clone();group.add(mesh);return mesh}
 add(names[i])
 const bed=i===0?add('bed'):null
 if(bed){bed.position.set(0,1.39,3.2);bed.rotation.x=.31}
 const box=new T.Box3().setFromObject(group),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()).length()
 group.position.copy(center).negate()
 let renderer,render,release
 const canvas=document.createElement('canvas')
 el.appendChild(canvas)
 const [x,y,z,width]=badges[i]
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(context){
 renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,130)
 const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),rt=env.fromScene(room,.04)
 scene.environment=rt.texture;room.dispose();env.dispose()
 const light=new T.DirectionalLight(0xffefd6,2.2)
 light.position.set(4,8,6);scene.add(light,group)
 const decal=new T.Texture(logo);decal.colorSpace=T.SRGBColorSpace
 logo.decode().then(()=>decal.needsUpdate=true).catch(()=>{})
 const plane=new T.PlaneGeometry(width,width*.67),ink=new T.MeshBasicMaterial({map:decal,transparent:true})
 for(const d of [-1,1]){const badge=new T.Mesh(plane,ink);badge.position.set(x*d,y,z);badge.rotation.y=d*Math.PI/2;group.add(badge)}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
 let w,h
 render=(angle,elevation)=>{
 if(w!==el.clientWidth||h!==el.clientHeight){
 w=el.clientWidth;h=el.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}
 camera.position.setFromSphericalCoords(size*1.72/Math.min(1,camera.aspect),Math.PI/2-elevation,angle)
 camera.lookAt(0,0,0);renderer.render(scene,camera)
 }
 release=()=>{plane.dispose();ink.dispose();decal.dispose();rt.dispose();renderer.dispose();renderer.forceContextLoss()}
 }else{
 render=software(canvas,el,group.children,center,size,badges[i])
 }
 let scroll=0,yaw=0,tilt=0,pointer,frame=0
 function draw(){frame=0;if(!el.clientWidth||!el.clientHeight)return
 if(bed)bed.rotation.x=.08+.43*Math.sin(scroll*Math.PI)
 render(-2.16+scroll*2*Math.PI+yaw,.24+.17*Math.sin(scroll*Math.PI)+tilt)}
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 const ro=new ResizeObserver(schedule);ro.observe(el)
 canvas.onpointerdown=e=>{pointer=e;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(pointer){yaw-=(e.clientX-pointer.clientX)*.012;if(e.pointerType==='mouse')tilt=T.MathUtils.clamp(tilt+(e.clientY-pointer.clientY)*.008,-.26,.86);pointer=e;schedule()}}
 canvas.onlostpointercapture=()=>pointer=null
 draw()
 return {set(v){if(v!==scroll){scroll=v;schedule()}},dispose(){ro.disconnect();cancelAnimationFrame(frame);release?.();canvas.remove()}}
}
function software(canvas,el,parts,center,size,[x0,y0,z0,wide]){
 const ctx=canvas.getContext('2d')
 let w,h,img,zbuf
 const v=new T.Vector3(),normal=new T.Vector3(),dir=new T.Vector3(-.55,.85,.38).normalize(),color=new T.Color()
 for(const part of parts)part.out=new Float32Array(part.geometry.attributes.position.count*3)
 return (angle,elevation)=>{
 const W=Math.min(1060,Math.round(el.clientWidth*1.6)),H=Math.round(W*el.clientHeight/el.clientWidth)
 if(w!==W||h!==H){canvas.width=w=W;canvas.height=h=H;img=ctx.createImageData(w,h);zbuf=new Float32Array(w*h)}
 const scale=.93/size
 for(const part of parts)part.updateMatrix()
 zbuf.fill(-1e5)
 let pixels=new Uint32Array(img.data.buffer);pixels.fill(0)
 const rot=new T.Matrix4().makeRotationX(elevation).multiply(new T.Matrix4().makeRotationY(-angle))
 const factor=scale*Math.min(w,h*1.07)
 for(const part of parts){
 const {position:p,color:c,normal:n}=part.geometry.attributes,idx=part.geometry.index.array,A=part.out
 for(let j=0;j<p.count;j++){
 v.fromBufferAttribute(p,j).applyMatrix4(part.matrix).sub(center).applyMatrix4(rot)
 A[j*3]=w*.5+v.x*factor;A[j*3+1]=h*.5-v.y*factor;A[j*3+2]=v.z
 }
 for(let j=0;j<idx.length;j+=3){
 const a=3*idx[j],b=3*idx[j+1],d=3*idx[j+2],x=A[a],y=A[a+1],x1=A[b],y1=A[b+1],x2=A[d],y2=A[d+1]
 const u=x1-x,v1=y1-y,r=x2-x,s=y2-y,det=u*s-v1*r
 if(det>=-.01)continue
 let lo=Math.max(0,Math.floor(Math.min(x,x1,x2))),hi=Math.min(w-1,Math.ceil(Math.max(x,x1,x2))),bottom=Math.min(h-1,Math.ceil(Math.max(y,y1,y2)))
 normal.fromBufferAttribute(n,idx[j]).transformDirection(part.matrix).transformDirection(rot)
 const intensity=.51+.79*Math.max(0,normal.dot(dir))+.22*normal.y
 color.fromBufferAttribute(c,idx[j]).multiplyScalar(intensity).convertLinearToSRGB()
 const rgba=0xff000000|Math.min(255,255*color.r)|(Math.min(255,255*color.g)<<8)|(Math.min(255,255*color.b)<<16)
 for(let yy=Math.max(0,Math.floor(Math.min(y,y1,y2)));yy<=bottom;yy++)for(let xx=lo;xx<=hi;xx++){
 const m=((xx-x)*s-(yy-y)*r)/det,l=((yy-y)*u-(xx-x)*v1)/det
 if(m<0||l<0||m+l>1)continue
 let z=A[a+2]*(1-m-l)+m*A[b+2]+l*A[d+2],k=yy*w+xx
 if(z>zbuf[k]){zbuf[k]=z;pixels[k]=rgba}
 }
 }
 }
 ctx.putImageData(img,0,0)
 const d=Math.sign(Math.sin(angle))
 if(logo.naturalWidth&&Math.abs(Math.sin(angle))>.27){
 v.set(x0*d,y0,z0).sub(center).applyMatrix4(rot)
 const ex=new T.Vector3(0,0,-d).applyMatrix4(rot),ey=new T.Vector3(0,-1,0).applyMatrix4(rot)
 ctx.save();ctx.setTransform(ex.x,-ex.y,ey.x,-ey.y,w/2+v.x*factor,h/2-v.y*factor)
 const l=wide*factor;ctx.drawImage(logo,-l/2,-l*.335,l,l*.67);ctx.restore()
 }
 }
}
