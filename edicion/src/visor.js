import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import data from './equipos.glb'
let library
export function mount(el,i){
 let renderer;try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return software(el,i)}
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,100),canvas=renderer.domElement
 el.appendChild(canvas)
 const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),rt=env.fromScene(room,.04)
 scene.environment=rt.texture;room.dispose();env.dispose()
 let closed=false
 const light=new T.DirectionalLight(0xffefd6,2.2)
 light.position.set(4,8,6);scene.add(light)
 const orbit=new OrbitControls(camera,canvas)
 orbit.enablePan=false;orbit.enableZoom=false;orbit.enableDamping=true;orbit.autoRotate=true;orbit.autoRotateSpeed=1.3
 orbit.addEventListener('start',()=>orbit.autoRotate=false)
 orbit.maxPolarAngle=Math.PI*.54
 const group=new T.Group()
 scene.add(group)
 library??=new GLTFLoader().parseAsync(data.buffer,'')
 library.then(({scene:lib})=>{
 if(closed)return
 function part(n){let mesh=lib.getObjectByName(n).clone();group.add(mesh);return mesh}
 part(['truck','excavator','grader'][i])
 if(i===0){let bed=part('bed');bed.position.set(0,1.39,3.2);bed.rotation.x=.31}
 if(i===1)part('boom').position.set(-.32,1.65,0)
 const bounds=new T.Box3().setFromObject(group)
 group.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-1)
 size=bounds.getSize(new T.Vector3()).length();resize()
 })
 let size=12
 function resize(){
 const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(w,h);camera.aspect=w/h
 camera.position.set(-1,.44,.82).normalize().multiplyScalar(size*1.86/Math.min(1,w/h))
 camera.updateProjectionMatrix();orbit.update()
 }
 const ro=new ResizeObserver(resize);ro.observe(el);resize()
 renderer.setAnimationLoop(()=>{orbit.update();renderer.render(scene,camera)})
 return ()=>{closed=true;ro.disconnect();renderer.setAnimationLoop(null);orbit.dispose();rt.dispose();renderer.dispose();canvas.remove()}
}

// Rasterizador de respaldo. Proyecta la misma geometría GLB con z-buffer en Canvas.
function software(el,i){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 el.appendChild(canvas)
 let w,h,img,zbuf,closed=false,raf,angle=-.95,elevation=.32,pointer=null,last=0,spin=true
 const parts=[],v=new T.Vector3(),normal=new T.Vector3(),dir=new T.Vector3(-.55,.85,.38).normalize(),color=new T.Color()
 let scale=1,center=new T.Vector3()
 function resize(){
 w=canvas.width=Math.min(1080,Math.round(el.clientWidth*1.5));h=canvas.height=Math.round(w*el.clientHeight/el.clientWidth)
 canvas.style.width='100%';canvas.style.height='100%';canvas.style.touchAction='none'
 img=ctx.createImageData(w,h);zbuf=new Float32Array(w*h);paint()
 }
 function paint(){
 if(!img||!parts.length)return
 zbuf.fill(-1e5)
 let pixels=new Uint32Array(img.data.buffer);pixels.fill(0)
 const rot=new T.Matrix4().makeRotationX(elevation).multiply(new T.Matrix4().makeRotationY(-angle))
 const factor=scale*Math.min(w,h*1.42)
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
 }
 const ro=new ResizeObserver(resize);ro.observe(el)
 function tick(t){if(closed||!spin)return;if(t-last>52){angle+=.012;paint();last=t}raf=requestAnimationFrame(tick)}
 library??=new GLTFLoader().parseAsync(data.buffer,'')
 library.then(({scene:lib})=>{
 if(closed)return
 function add(name){const mesh=lib.getObjectByName(name).clone();mesh.out=new Float32Array(mesh.geometry.attributes.position.count*3);parts.push(mesh);return mesh}
 add(['truck','excavator','grader'][i])
 if(i===0){let bed=add('bed');bed.position.set(0,1.39,3.2);bed.rotation.x=.31}
 if(i===1)add('boom').position.set(-.32,1.65,0)
 let box=new T.Box3();for(let m of parts){m.updateMatrix();box.expandByObject(m)}
 center=box.getCenter(center);scale=.89/box.getSize(new T.Vector3()).length()
 resize();raf=requestAnimationFrame(tick)
 })
 canvas.onpointerdown=e=>{spin=false;pointer=e;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(pointer){angle-=(e.clientX-pointer.clientX)*.012;elevation=T.MathUtils.clamp(elevation+(e.clientY-pointer.clientY)*.01,-.1,1.3);pointer=e;cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)}}
 canvas.onlostpointercapture=()=>pointer=null
 return ()=>{closed=true;cancelAnimationFrame(raf);ro.disconnect();canvas.remove()}
}
