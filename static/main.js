import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const view=document.querySelector('#view');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x091321);
scene.fog=new THREE.Fog(0x091321,18,55);
const camera=new THREE.PerspectiveCamera(50,1,.1,100);camera.position.set(10,9,13);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;view.append(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
scene.add(new THREE.HemisphereLight(0xaaddff,0x334455,2));
const sun=new THREE.DirectionalLight(0xffffff,3);sun.position.set(5,10,6);sun.castShadow=true;scene.add(sun);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({color:0x142638,roughness:.8}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor,new THREE.GridHelper(40,40,0x367a9b,0x20394d));
const metal=new THREE.MeshStandardMaterial({color:0x718da5,metalness:.65,roughness:.3});
const glow=new THREE.MeshStandardMaterial({color:0x22d3ee,emissive:0x0891b2,emissiveIntensity:2});
function box(w,h,d,mat=metal){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.castShadow=true;return m;}
const robot=new THREE.Group();scene.add(robot);const body=box(1.5,.45,2);body.position.y=.9;robot.add(body);const eye=box(.8,.18,.15,glow);eye.position.set(0,1,1.05);robot.add(eye);
const legs=[];for(const side of [-1,1])for(let i=0;i<3;i++){const pivot=new THREE.Group();pivot.position.set(side*.7,.85,(i-1)*.7);robot.add(pivot);const upper=box(.85,.14,.18);upper.position.x=side*.4;pivot.add(upper);const lower=box(.16,.8,.18);lower.position.set(side*.8,-.38,0);lower.rotation.z=side*.25;pivot.add(lower);legs.push(pivot);}
const paths=new THREE.Group();scene.add(paths);for(const [points,color] of [[[[ -4,0,-4],[4,0,4]],0xf97316],[[[-4,0,-4],[-4,0,4],[4,0,4]],0x22c55e]]){const geo=new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(p[0],.08,p[2])));paths.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color})));}
const arcade=new THREE.Group();scene.add(arcade);for(let i=0;i<15;i++){const ship=box(.65,.3,.6,glow);ship.position.set(i%5*1.3-2.6,1+Math.floor(i/5)*.8,-2);arcade.add(ship);}
const materials=new THREE.Group();scene.add(materials);for(let i=0;i<5;i++){const mesh=new THREE.Mesh(new THREE.SphereGeometry(.65,40,24),new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(i/5,.7,.5),metalness:i/4,roughness:1-i*.22}));mesh.position.set((i-2)*1.6,1,0);materials.add(mesh);}
function mode(name){robot.visible=paths.visible=name==='robot';arcade.visible=name==='space';materials.visible=name==='materials';}
for(const name of ['robot','space','materials'])document.getElementById(name).onclick=()=>mode(name);mode('robot');
let target=null,busy=false;
async function poll(){if(busy)return;busy=true;try{const res=await fetch('/api/robot',{cache:'no-store'});if(!res.ok)throw Error(res.status);target=await res.json();document.querySelector('#status').textContent='Connected • simulated';document.querySelector('#data').textContent=JSON.stringify({x:target.x.toFixed(2),z:target.z.toFixed(2),battery:target.battery.toFixed(1)+'%'},null,2);document.querySelector('#routes').textContent=target.routes.map(r=>r.name+': '+r.energy+' J / risk '+r.risk).join(' | ');}catch(e){document.querySelector('#status').textContent='Disconnected — last known state';}finally{busy=false;}}
setInterval(poll,200);poll();
new ResizeObserver(()=>{const w=view.clientWidth,h=view.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}).observe(view);
renderer.setAnimationLoop(()=>{if(target){robot.position.lerp(new THREE.Vector3(target.x,0,target.z),.12);robot.rotation.y=target.rotation;legs.forEach((leg,i)=>leg.rotation.z=THREE.MathUtils.degToRad(target.joints[i]));}arcade.position.x=Math.sin(performance.now()/900)*2;materials.rotation.y+=.005;controls.update();renderer.render(scene,camera);});