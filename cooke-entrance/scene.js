import * as T from './assets/three.module.min.js';

const W=1536, H=1024, eye=1640;
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
const smooth=(a,b,n)=>{const x=clamp((n-a)/(b-a));return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
const v=(x,y,z)=>new T.Vector3(x,y,z);
const project=(u,w,z=0)=>v((u-W/2)*(1-z/eye),(H/2-w)*(1-z/eye),z);
const PI=Math.PI;
const TILE='./assets/';

function texture(draw,w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');draw(ctx,w,h);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
function quad(points,uv,mat,parent,origin){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(p=>origin?p.clone().sub(origin).toArray():p.toArray()),3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
  const m=new T.Mesh(g,mat);parent.add(m);return m;
}
const flatUV=[[0,1],[0,0],[1,0],[1,1]];
function photoQuad(coords,mat,parent,origin){
  return quad(coords.map(([x,y,z=0])=>project(x,y,z)),coords.map(([x,y])=>[x/W,1-y/H]),mat,parent,origin);
}
function rect(x1,y1,x2,y2,z,mat,parent,origin){
  return photoQuad([[x1,y1,z],[x1,y2,z],[x2,y2,z],[x2,y1,z]],mat,parent,origin);
}
function shape(w,h,d,mat,parent,x,y,z){
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh;
}
function rod(start,end,radius,mat,parent,segments=16){
  const delta=end.clone().sub(start);
  const m=new T.Mesh(new T.CylinderGeometry(radius,radius,delta.length(),segments),mat);
  m.position.copy(start).add(end).multiplyScalar(.5);m.quaternion.setFromUnitVectors(v(0,1,0),delta.normalize());parent.add(m);return m;
}
function surfaceColor(hex,roughness,metalness=0){return new T.MeshStandardMaterial({color:hex,roughness,metalness})}
function environment(){
  const faces=[];
  for(let i=0;i<6;i++){
    const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
    const grad=g.createLinearGradient(0,0,0,128);
    grad.addColorStop(0,i===3?'#594a3d':'#cfc4a9');grad.addColorStop(.49,i===2?'#f4e6d4':'#e8ddce');grad.addColorStop(.54,'#756452');grad.addColorStop(1,'#3c3028');
    g.fillStyle=grad;g.fillRect(0,0,128,128);
    if(i===0||i===4){g.fillStyle='#fff8de';g.fillRect(12,18,36,71);g.fillRect(52,18,11,71)}
    faces.push(c);
  }
  const map=new T.CubeTexture(faces);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;return map;
}
function signMap(word,front){
  return texture((ctx,w,h)=>{
    const fg=front?'#f4e5cc':'#6a292a',bg=front?'#383a32':'#e8dac0';
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.strokeStyle=fg;ctx.globalAlpha=.65;ctx.lineWidth=3;ctx.strokeRect(17,16,w-34,h-32);
    ctx.globalAlpha=1;ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='italic 32px Georgia';ctx.fillText(front?'Sorry, we’re':'Come in, we’re',w/2,69);
    ctx.font='normal 95px Georgia';ctx.fillText(word,w/2,151);
    for(const x of [24,w-24]){ctx.beginPath();ctx.arc(x,26,4.5,0,2*PI);ctx.fillStyle='#aa8755';ctx.fill()}
  },540,222);
}
function chalkMap(){
  return texture((ctx,w,h)=>{
    ctx.textAlign='center';ctx.fillStyle='#e7dfc9';ctx.font='italic 55px Georgia';ctx.fillText('Today’s menu',w/2,106);
    ctx.fillRect(116,137,w-232,2);ctx.font='42px Georgia';
    ['Sandwich','Canapé','Fruit Skewer','S’mores'].forEach((s,i)=>ctx.fillText(s,w/2,218+i*73));
    ctx.fillRect(174,496,w-348,2);ctx.font='italic 28px Georgia';ctx.fillText('To do',w/2,561);ctx.font='40px Georgia';ctx.fillText('Cleanup',w/2,621)
  },512,780);
}
const basic=(map,extra={})=>new T.MeshBasicMaterial({map,side:T.DoubleSide,...extra});
function glowMap(){
  return texture((g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(255,238,192,.98)');gr.addColorStop(.2,'rgba(255,216,145,.63)');gr.addColorStop(1,'rgba(255,186,105,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)},128,128);
}
// opts.span / opts.dpr: a fixed vertical span in photo pixels and pixel ratio (used once to render the loading still).
export async function createEntrance(canvas, assets={},signal,opts={}){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  let disposed=false;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,18,9000);
  // 12-03 (user): the project page itself is what lies behind the door, so the canvas is cleared to transparent.
  scene.background=null;renderer.setClearColor(0x000000,0);renderer.outputColorSpace=T.SRGBColorSpace;
  const textures=new Set(),materials=new Set();
  function release(){
    if(disposed)return;disposed=true;scene.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m)});
    for(const m of materials){if(m.map)textures.add(m.map);m.dispose()}
    if(scene.environment)textures.add(scene.environment);for(const t of textures)t.dispose();
    renderer.dispose();renderer.forceContextLoss();
  }
  if(signal?.aborted){release();throw new DOMException('Aborted','AbortError')}
  signal?.addEventListener('abort',release,{once:true});
  const loader=new T.TextureLoader();
  let exterior;
  try{[exterior]=await Promise.all(['facade'].map(k=>loader.loadAsync(assets[k]||new URL(TILE+k+'.webp',import.meta.url).href).then(m=>{if(disposed){m.dispose();throw new DOMException('Aborted','AbortError')}textures.add(m);return m})))}catch(e){release();throw e}
  for(const map of [exterior]){map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy())}
  scene.environment=environment();scene.environmentIntensity=.7;
  const sun=new T.DirectionalLight(0xffe6bd,2.25);sun.position.set(-650,830,850);scene.add(sun,new T.HemisphereLight(0xffecd3,0x775d48,1.28));
  const photo=basic(exterior), wood=surfaceColor(0x572a28,.5),brass=surfaceColor(0xa77e44,.34,.86),cord=surfaceColor(0x877864,.95);
  // Calibrated photograph in pixel units. The elevation has an actual opening.
  const left=619, right=918, top=150, bottom=845;
  rect(0,0,W,top,0,photo,scene);rect(0,top,left,bottom,0,photo,scene);
  rect(right,top,W,bottom,0,photo,scene);rect(0,bottom,W,885,0,photo,scene);
  function floorDepth(y){return eye*(1-(885-H/2)/(y-H/2))}
  for(let y=885;y<1024;y+=12){const end=Math.min(y+12,1024);photoQuad([[0,y,floorDepth(y)],[0,end,floorDepth(end)],[W,end,floorDepth(end)],[W,y,floorDepth(y)]],photo,scene)}
  // Mirrored edge strips keep wide monitors filled while preserving the center framing.
  const surround=basic(exterior);for(const side of [-1,1]){
    const edge=side<0?0:W,other=side<0?-W:W*2;
    const points=[[edge,0],[edge,H],[other,H],[other,0]];
    const u=side<0?0:1, u2=1-u;quad(points.map(([x,y])=>project(x,y)),[[u,1],[u,0],[u2,0],[u2,1]],surround,scene);
  }
  // Shallow projecting canopy and the sloped writing surface preserve native parallax.
  photoQuad([[521,84,116],[522,96,115],[1024,96,115],[1024,84,116]],photo,scene);
  photoQuad([[522,96,115],[543,140,5],[997,140,5],[1024,96,115]],photo,scene);
  // 12-03 (user: "the floor goes wobbly"): the whole sandwich board, frame and front legs included, stands as one leaning
  // plane from its top rail (z 70) to its feet on the paving (z 110, the floor depth there). Before, only the slate was
  // lifted; the frame sat on the wall and the feet on the floor strips, so they sheared apart as the camera moved.
  // A mask keeps the wall and paving around the board on their own planes.
  const boardZ=y=>70+40*(y-615)/297;
  const standMask=texture((g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();
    [[1048,613],[1223,613],[1230,911],[1215,913],[1212,854],[1079,854],[1078,915],[1063,915]].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x*w/W,y*h/H));
    g.closePath();g.fill()},768,512);
  standMask.colorSpace=T.NoColorSpace;
  const stand=new T.MeshBasicMaterial({map:exterior,alphaMap:standMask,alphaTest:.5,side:T.DoubleSide});
  photoQuad([[1040,610,boardZ(610)],[1040,918,boardZ(918)],[1236,918,boardZ(918)],[1236,610,boardZ(610)]],stand,scene);
  const board=[[1061,628],[1077,847],[1214,846],[1199,628]].map(([x,y])=>[x,y,boardZ(y)]);
  quad(board.map(([x,y,z])=>project(x,y,z+.7)),flatUV,basic(chalkMap(),{transparent:true,depthWrite:false}),scene);
  // Interior jamb and shadowed vestibule. The final photograph sits at its far end.
  const jamb=surfaceColor(0x4c332a,.77),plaster=surfaceColor(0xaca08b,.94),stone=surfaceColor(0xa3927a,.85);
  for(const x of [left-768-5,right-768+5])shape(10,696,128,jamb,scene,x,14,-69);
  shape(307,12,131,jamb,scene,.5,368,-72);shape(304,9,150,stone,scene,.5,-336,-84);
  // 12-03 (user): no photographed room behind the door; the doorway opens onto the project page.
  const hinge=project(left,bottom,2);
  const door=new T.Group();door.name='Door hinge';door.position.copy(hinge);scene.add(door);
  const front=3.2,glass=3.6,bl=638,br=899,bt=172,bb=623;
  const paint=basic(exterior);
  function rail(x1,y1,x2,y2){
    const a=project(x1,y1,front).sub(hinge),b=project(x2,y2,front).sub(hinge);
    shape(b.x-a.x,a.y-b.y,13,wood,door,(a.x+b.x)/2,(a.y+b.y)/2,a.z-7);
    rect(x1,y1,x2,y2,front,paint,door,hinge);
  }
  rail(left,top,bl,bottom);rail(br,top,right,bottom);rail(bl,top,br,bt);rail(bl,bb,br,bottom);
  // 12-03 (user): the glass is a light tint, not the photographed kitchen, so the project page shows through it.
  const glassMaterial=new T.MeshBasicMaterial({color:0x3b3a31,side:T.DoubleSide,transparent:true,opacity:.3,depthWrite:false});
  const pane=rect(bl,bt,br,bb,glass,glassMaterial,door,hinge);pane.renderOrder=1;
  const glintMaterial=new T.MeshPhysicalMaterial({color:0xbbd0be,metalness:.22,roughness:.055,transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false,envMapIntensity:1.4});
  const glint=rect(bl,bt,br,bb,glass+.3,glintMaterial,door,hinge);glint.renderOrder=2;
  // Handle escutcheon, two retaining screws, spindle and lever.
  const handle=new T.Group();handle.position.copy(project(906,609,10)).sub(hinge);door.add(handle);
  shape(13,42,4,brass,handle,0,0,1);for(const y of [-16,16])rod(v(0,y,2),v(0,y,4),1.7,brass,handle);
  const lever=new T.Group();lever.position.set(0,4,0);handle.add(lever);
  rod(v(0,0,2),v(0,0,18),4,brass,lever,28);rod(v(0,0,16),v(-35,0,16),3.8,brass,lever,28);
  // Hanging enamel sign has opposite printed faces and enough clearance during its flip.
  const nail=project(768,285,10).sub(hinge);
  rod(nail.clone().add(v(0,0,-5)),nail.clone().add(v(0,0,8)),3.1,brass,door,24);
  const hanger=new T.Group();hanger.position.copy(nail).add(v(0,0,8));door.add(hanger);
  const swivel=new T.Group();hanger.add(swivel);
  for(const dir of [-1,1])rod(v(0,0,0),v(dir*53,-42,0),.85,cord,swivel);
  const plate=new T.Group();plate.position.y=-66;swivel.add(plate);
  const edgeMat=surfaceColor(0x6f5541,.5,.3);shape(137,56.6,3.2,edgeMat,plate,0,0,0);
  for(const [idx,word] of ['CLOSED','OPEN'].entries()){const face=basic(signMap(word,idx===0),{side:T.FrontSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3});const mesh=new T.Mesh(new T.PlaneGeometry(136,56),face);mesh.position.z=idx?-2.3:2.3;mesh.rotation.y=idx?PI:0;plate.add(mesh)}
  const bellAnchor=new T.Group();bellAnchor.position.set(121,354,-30);scene.add(bellAnchor);
  rod(v(0,4,0),v(0,-6,0),1.4,brass,bellAnchor);
  const profile=[[2,-5],[4,-7],[5,-11],[6,-16],[8,-18],[9,-19],[8,-20],[6,-19],[4,-15],[3,-10],[2,-8]].map(([x,y])=>new T.Vector2(x,y));
  bellAnchor.add(new T.Mesh(new T.LatheGeometry(profile,32),brass));
  const clapper=new T.Mesh(new T.SphereGeometry(2.6,12,8),brass);clapper.position.y=-20;bellAnchor.add(clapper);
  const glow=glowMap();const lightPlane=basic(glow,{transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  const sconce=new T.Mesh(new T.PlaneGeometry(96,124),lightPlane);sconce.position.copy(project(1043,258,3));scene.add(sconce);
  const spillMat=basic(glow,{transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  const spill=new T.Mesh(new T.PlaneGeometry(425,710),spillMat);spill.rotation.x=-PI/2;spill.position.set(28,-369,219);scene.add(spill);
  const shadowMat=new T.MeshBasicMaterial({color:0x201810,transparent:true,opacity:.23,side:T.DoubleSide,depthWrite:false});
  const shadow=rect(705,332,843,390,6,shadowMat,door,hinge);shadow.renderOrder=3;
  let w=0,h=0,dpr=0;
  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight;if(!width||!height)return;
    const density=opts.dpr||Math.min(window.devicePixelRatio||1,1.8,Math.sqrt(2800000/(width*height)));
    if(width===w&&height===h&&dpr===density)return;w=width;h=height;dpr=density;
    renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);camera.aspect=w/h;
    camera.fov=2*Math.atan((opts.span||clamp(1536/camera.aspect,900,974))/(2*eye))*180/PI;camera.updateProjectionMatrix();
  }
  function render(time,pointer={x:0,y:0}){
    if(disposed)return;resize();
    const flip=smooth(1.55,2.8,time),swing=smooth(3.92,6.42,time),walk=smooth(4.65,9.5,time);
    const aim=smooth(.3,4.4,time),approach=smooth(.15,5.1,time);
    door.rotation.y=1.50*swing;
    lever.rotation.z=.43*(smooth(3.46,3.9,time)-smooth(4.18,4.68,time));
    swivel.rotation.y=PI*flip;swivel.rotation.x=-.72*Math.sin(PI*flip);
    hanger.position.z=nail.z+8+55*Math.sin(PI*flip);
    const age=Math.max(0,time-1.48);
    hanger.rotation.z=.038*Math.sin(age*9)*Math.exp(-age*1.32)+.045*Math.sin((time-4.22)*6)*Math.exp(-Math.max(0,time-4.22)*1.2)*smooth(4.2,4.45,time);
    bellAnchor.rotation.z=Math.sin(Math.max(0,time-4.3)*14)*Math.exp(-Math.max(0,time-4.3)*2.1)*.34*smooth(4.3,4.46,time);
    const light=smooth(1.93,3.27,time);lightPlane.opacity=.24*light;spillMat.opacity=.21*light*swing;
    glassMaterial.opacity=clamp(.3-.06*light-.2*swing,.06,1);glintMaterial.opacity=.035+.105*swing;
    shadowMat.opacity=.17*(1-Math.sin(PI*flip))*(1-swing);shadow.visible=shadowMat.opacity>.005;
    const anchorX=67,anchorY=20,finalZ=-180;
    const sway=(1-walk)*smooth(0,.8,time),pan=pointer.x*sway;
    const cz=mix(eye-approach*275,finalZ,walk);
    camera.position.set(mix(aim*22,anchorX,walk)+pan*13,mix(aim*9,anchorY,walk)+pointer.y*7*sway,cz);
    camera.lookAt(mix(aim*7,anchorX,walk)+pan*2,mix(aim*3,anchorY,walk),-1150);
    // 12-03 (user: "shake a little, as if walking in"): footsteps at about two a second of real time (the film runs at
    // 2.5x), a vertical bob per step and a side sway and roll per stride, scaled by the camera's forward speed.
    const zAt=t=>mix(eye-smooth(.15,5.1,t)*275,finalZ,smooth(4.65,9.5,t));
    const gait=clamp(Math.abs(zAt(time-.05)-zAt(time+.05))*10/420);
    const steps=time*.8;
    camera.position.y+=gait*5.5*Math.sin(2*PI*steps);camera.position.x+=gait*3.5*Math.sin(PI*steps);
    camera.rotateZ(gait*.009*Math.sin(PI*steps+.6));
    camera.updateMatrixWorld();renderer.render(scene,camera);
  }
  return {render,dispose:release};
}
