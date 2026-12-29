const canvas=document.querySelector('canvas'),btn=document.querySelector('#pause')
try{build()}catch(e){canvas.style.background='center/contain no-repeat url("island.png")';console.warn(e)}
function build(){
const T=THREE,scene=new T.Scene(),camera=new T.OrthographicCamera(-10,10,10,-10,.1,100),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
camera.position.set(11,12,17);camera.lookAt(0,1,0)
const sun=new T.DirectionalLight(0xfff4db,2.7);sun.position.set(-7,12,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});sun.shadow.bias=-.0003;sun.shadow.normalBias=.02
scene.add(sun,new T.HemisphereLight(0xfffaff,0xe1dddc,1.82))
let world=new T.Group();scene.add(world)
const mats={},white=0xfff8dc,dark=0x233535,red=0xff4811,green=0x357664,glass=0x467887
function mesh(g,c,x,y,z,p=world){let a=new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.72}));a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p.add(a);return a}
function box(w,h,d,c,x,y,z,p){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p)}
function disc(r,h,c,x,y,z,p){return mesh(new T.CylinderGeometry(r,r,h,96),c,x,y,z,p)}
function group(x,y,z,p=world){let o=new T.Group();o.position.set(x,y,z);p.add(o);return o}
disc(6.5,.55,0xc4b39a,0,-.5,0);disc(6.51,.27,0x9bd1be,0,-.1,0);disc(5.94,.14,0xb9d08b,0,.08,0);disc(5.39,.08,0x49565a,0,.16,0);disc(4.12,.09,0xc2d997,0,.19,0)
for(let i=0;i<50;i++){let t=i*Math.PI/25;box(.32,.014,.055,white,4.75*Math.sin(t),.206,4.75*Math.cos(t)).rotation.y=t}
let car=group(0,.49,0)
box(1.42,.37,.73,red,0,0,0,car);box(.84,.32,.64,dark,-.07,.29,0,car);box(.78,.07,.67,red,-.07,.47,0,car);box(.05,.11,.65,white,.71,.03,0,car)
for(let x of [-.46,.46])for(let z of [-.38,.38]){disc(.178,.1,dark,x,-.12,z,car).rotation.x=1.57;disc(.089,.11,white,x,-.12,z,car).rotation.x=1.57}
for(let i=0;i<17;i++){let t=i*2.4,r=i%2?3.6:5.68,x=r*Math.sin(t),z=r*Math.cos(t),s=.65+(i%5)*.13;if(z>2&&Math.abs(x)<2)continue;box(.12,.64,.12,0x7c5235,x,.5,z);mesh(new T.ConeGeometry(.41*s,1.6*s,7),i%2?green:0x598d54,x,.7+s*.46,z)}
let center=group(0,.24,0),rotors=[],bots=[],lift
function turbine(x,z,h){let hub=group(x,h,z,center);mesh(new T.CylinderGeometry(.07,.16,h,16),white,x,h/2,z,center);rotors.push(hub);for(let a=0;a<3;a++){let arm=group(0,0,.18,hub);arm.rotation.z=a*2.094;box(.15,1.55,.07,white,0,.87,0,arm);box(.15,.26,.07,red,0,1.52,0,arm)}disc(.18,.25,red,0,0,.22,hub).rotation.x=1.57}
function block(x,z,c){box(.83,1.5,.7,c,x,.75,z,center);box(.66,.52,.1,dark,x,1,z+.35,center);box(.42,.08,.11,0x79ffdd,x,1,z+.4,center)}
let t=0,start=0,angle=0,drag=false,mx=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
change=i=>{center.clear();rotors=[];bots=[];lift=null;start=t
if(!i){turbine(-2,-1,3.25);turbine(.9,-2,4.35);box(5,.16,2.1,white,.45,.08,1,center);for(let x of [-1,1.8]){box(.15,2.2,.18,dark,x,1.1,.6,center);block(x,1,red)}box(5,.17,1.94,red,.45,2.25,.8,center);for(let j=0;j<6;j++)box(.73,.08,1.72,glass,-1.52+j*.79,2.38,.8,center)}
else if(i===1){for(let j=0;j<5;j++){box(5.9,.18,2.4,white,0,j*1.03,-.68,center);if(j<4)for(let x of [-2.2,-1.17,1.17,2.2]){box(.95,.94,1.66,glass,x,.52+j*1.03,-.9,center);box(.44,.75,.09,dark,x,.46+j*1.03,-.04,center)}}lift=box(1,.87,1,red,0,.56,.28,center);for(let j=0;j<5;j++){let a=group(0,.1,1.52,center);disc(.34,.72,white,0,.36,0,a);disc(.35,.18,dark,0,.52,0,a);disc(.28,.08,red,0,.77,0,a);bots.push(a)}}
else{for(let j=0;j<4;j++){let a=group(-.38*j,.18+j*.14,1-j*.84,center);a.rotation.x=-.18;box(3.75,2.8,.14,j===3?green:white,0,1.4,0,a);box(1.14,.34,.09,red,-.97,2.32,.1,a);for(let n=0;n<5;n++)box(2.6-n*.22,.093,.06,glass,-.2-n*.11,1.83-.27*n,.1,a)}let badge=group(2,1.53,1.4,center);disc(1,.29,i===2?red:green,0,0,0,badge).rotation.x=1.57;box(.2,.85,.15,white,0,.18,.18,badge);box(.2,.2,.15,white,0,-.5,.18,badge);if(i===3)box(.85,.2,.15,white,0,.18,.18,badge)}
render()}
function resize(){let w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);let r=Math.max(6.1,7.6*h/w);Object.assign(camera,{left:-r*w/h,right:r*w/h,top:r,bottom:-r});camera.updateProjectionMatrix();render()}
function render(){let a=t*.33-.55;car.position.set(5*Math.sin(a),.5,5*Math.cos(a));car.rotation.y=a;world.rotation.y=angle+.135*Math.sin(t*.3);rotors.forEach(o=>o.rotation.z=t*.8);if(lift)lift.position.y=2.05+1.48*Math.cos(t*1.45);bots.forEach((o,i)=>o.position.x=(i-2)*1.05+.33*Math.sin(t+i));center.scale.setScalar(paused?1:Math.min(1,.8+(t-start)*.5));camera.zoom=1+.037*Math.sin(t*.43);camera.updateProjectionMatrix();renderer.render(scene,camera)}
canvas.onpointerdown=e=>{drag=true;mx=e.clientX;canvas.setPointerCapture(e.pointerId)};canvas.onpointermove=e=>{if(drag){angle+=(e.clientX-mx)*.012;mx=e.clientX;render()}};canvas.onpointerup=canvas.onpointercancel=()=>drag=false;canvas.ondblclick=()=>{angle=0;render()};btn.onclick=()=>{paused=!paused;btn.textContent=paused?'▷':'Ⅱ';render()};if(paused)btn.textContent='▷'
let last=0;function loop(now){if(!paused&&now-last>32){t+=Math.min(.07,(now-last)/1000);last=now;render()}requestAnimationFrame(loop)}change(0);onresize=resize;resize();requestAnimationFrame(loop)
}
