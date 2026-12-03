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
    grad.addColorStop(0,i===3?'#5b4031':'#cdbfb3');grad.addColorStop(.49,i===2?'#fcf6f0':'#ece5dd');grad.addColorStop(.54,'#8b786a');grad.addColorStop(1,'#2b231f');
    g.fillStyle=grad;g.fillRect(0,0,128,128);
    if(i===0||i===4){g.fillStyle='#fcf6f0';g.fillRect(12,18,36,71);g.fillRect(52,18,11,71)}
    faces.push(c);
  }
  const map=new T.CubeTexture(faces);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;return map;
}
function signMap(word,front){
  return texture((ctx,w,h)=>{
    const fg=front?'#fcf6f0':'#5b4031',bg=front?'#5b4031':'#eeebe5';
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.strokeStyle=fg;ctx.globalAlpha=.65;ctx.lineWidth=3;ctx.strokeRect(17,16,w-34,h-32);
    ctx.globalAlpha=1;ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='400 32px "Google Sans Flex", Arial, sans-serif';ctx.fillText(front?'Sorry, we’re':'Come in, we’re',w/2,69);
    ctx.font='500 88px "Google Sans Flex", Arial, sans-serif';ctx.fillText(word,w/2,150);
    for(const x of [24,w-24]){ctx.beginPath();ctx.arc(x,26,4.5,0,2*PI);ctx.fillStyle='#cdbfb3';ctx.fill()}
  },540,222);
}
function chalkMap(){
  return texture((ctx,w,h)=>{
    ctx.textAlign='center';ctx.fillStyle='#fcf6f0';ctx.font='500 50px "Google Sans Flex", Arial, sans-serif';ctx.fillText('Today’s menu',w/2,106);
    ctx.fillRect(116,137,w-232,2);ctx.font='400 42px "Google Sans Flex", Arial, sans-serif';
    ['Sandwich','Canapé','Fruit Skewer','S’mores'].forEach((s,i)=>ctx.fillText(s,w/2,218+i*73));
    ctx.fillRect(174,496,w-348,2);ctx.font='500 32px "Google Sans Flex", Arial, sans-serif';ctx.fillText('To do',w/2,561);ctx.font='400 40px "Google Sans Flex", Arial, sans-serif';ctx.fillText('Cleanup',w/2,621)
  },512,780);
}
const basic=(map,extra={})=>new T.MeshBasicMaterial({map,side:T.DoubleSide,...extra});
// The measured opening and the glazed cut-out both have rounded upper corners.
// Use elevation coordinates for the outline and for its photographic UVs.
function roundTop(left,top,right,bottom,radius) {
  const path=new T.Shape();
  path.moveTo(left,-bottom);path.lineTo(left,-top-radius);
  path.absarc(left+radius,-top-radius,radius,PI,PI/2,true);
  path.lineTo(right-radius,-top);
  path.absarc(right-radius,-top-radius,radius,PI/2,0,true);
  path.lineTo(right,-bottom);path.closePath();
  return path;
}
function elevationShape(shape,z,material,parent,origin,depth=0){
  const geometry=depth
    ?new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:20})
    :new T.ShapeGeometry(shape,20);
  const positions=geometry.getAttribute('position'),uv=geometry.getAttribute('uv');
  for(let i=0;i<positions.count;i++){
    const u=positions.getX(i),y=-positions.getY(i),localZ=positions.getZ(i);
    const point=project(u,y,z);point.z+=localZ-depth;
    if(origin)point.sub(origin);
    positions.setXYZ(i,point.x,point.y,point.z);uv.setXY(i,u/W,1-y/H);
  }
  geometry.computeVertexNormals();const mesh=new T.Mesh(geometry,material);parent.add(mesh);return mesh;
}
function headCorners(left,top,right,r,photo,scene){
  const a=new T.Shape();
  a.moveTo(left,-top);a.lineTo(left+r,-top);
  a.absarc(left+r,-top-r,r,PI/2,PI,false);a.closePath();
  elevationShape(a,0,photo,scene);
  const b=new T.Shape();
  b.moveTo(right,-top);b.lineTo(right,-top-r);
  b.absarc(right-r,-top-r,r,0,PI/2,false);b.closePath();
  elevationShape(b,0,photo,scene);
}
function glowMap(){
  return texture((g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(252,246,240,.98)');gr.addColorStop(.2,'rgba(235,232,226,.63)');gr.addColorStop(1,'rgba(217,215,210,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)},128,128);
}
// opts.span / opts.dpr: a fixed vertical span in photo pixels and pixel ratio (used once to render the loading still).
export async function createEntrance(canvas, assets={},signal,opts={}){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  let disposed=false;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,18,9000);
  // Site: the project page itself lies behind the door, so the canvas is cleared to transparent.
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
  try{[exterior]=await Promise.all(['facade'].map(k=>loader.loadAsync(assets[k]||new URL(TILE+k+'.webp?v=20261203m',import.meta.url).href /* site: version so a changed facade is not served from cache */).then(m=>{if(disposed){m.dispose();throw new DOMException('Aborted','AbortError')}textures.add(m);return m})))}catch(e){release();throw e}
  for(const map of [exterior]){map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy())}
  if(document.fonts){
    await Promise.allSettled([400,500].map(weight=>document.fonts.load(weight+' 32px "Google Sans Flex"')));
    if(disposed)throw new DOMException('Aborted','AbortError');
  }
  scene.environment=environment();scene.environmentIntensity=.7;
  const sun=new T.DirectionalLight(0xfcf6f0,1.25);sun.position.set(-450,830,850);scene.add(sun,new T.HemisphereLight(0xfcf6f0,0x8b786a,1.7));
  const photo=basic(exterior), wood=surfaceColor(0x9a3420,.52),brass=surfaceColor(0x8b786a,.42,.52),cord=surfaceColor(0x8b786a,.95);
  // Calibrated photograph in pixel units. The elevation has an actual opening.
  const left=585, right=942, top=228, bottom=945,radius=47,floorLine=953;
  rect(0,0,W,top,0,photo,scene);rect(0,top,left,bottom,0,photo,scene);
  rect(right,top,W,bottom,0,photo,scene);rect(0,bottom,W,floorLine,0,photo,scene);
  headCorners(left,top,right,radius,photo,scene);
  function floorDepth(y){return eye*(1-(floorLine-H/2)/(y-H/2))}
  // Site (12-03, user: "the floor shimmers"): 2 px strips instead of 12 px; each strip's texture is mapped linearly, so
  // narrower strips keep the paving from drifting inside a strip while the camera moves.
  for(let y=floorLine;y<H;y+=2){const end=Math.min(y+2,H);photoQuad([[0,y,floorDepth(y)],[0,end,floorDepth(end)],[W,end,floorDepth(end)],[W,y,floorDepth(y)]],photo,scene)}
  // Mirror a clean strip from either edge at its native scale. This keeps the
  // plaster grain and grout spacing consistent where a wide viewport sees past the photo.
  const surround=basic(exterior),strip=72;
  for(const side of [-1,1]){
    const edge=side<0?0:W,positions=[],uv=[],indices=[];
    for(let i=0;i<Math.ceil(W/strip);i++){
      const x=edge+side*i*strip,next=x+side*strip;
      const u=(edge-(i%2)*side*strip)/W,end=(edge-((i+1)%2)*side*strip)/W;
      const corners=[[x,0,u],[x,H,u],[next,H,end],[next,0,end]];
      for(const [px,py,tx] of corners){
        positions.push(...project(px,py).toArray());uv.push(tx,1-py/H);
      }
      const j=4*i;indices.push(j,j+1,j+2,j,j+2,j+3);
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geometry.setIndex(indices);scene.add(new T.Mesh(geometry,surround));
  }
  // Shallow projecting canopy and the sloped writing surface preserve native parallax.
  photoQuad([[540,49,3],[504,136,94],[1032,136,94],[999,49,3]],photo,scene);
  const scallops=7,segments=scallops*12;
  const hem=t=>167+38*Math.pow(Math.abs(Math.sin(t*scallops*PI)),.57);
  for(let i=0;i<segments;i++){
    const a=i/segments,b=(i+1)/segments;
    photoQuad([[mix(504,1032,a),136,94],[mix(509,1033,a),hem(a),104],[mix(509,1033,b),hem(b),104],[mix(504,1032,b),136,94]],photo,scene);
  }
  // Site: the whole sandwich board, frame and front legs included, stands as one leaning plane from its top rail (z 60)
  // to its feet on the paving (z 120.6, the floor depth there), so the frame and feet do not shear across the wall and
  // the floor strips as the camera moves. A mask keeps the wall and paving around it on their own planes.
  const boardZ=y=>60+60.6*(y-678)/310;
  const standMask=texture((g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();
    [[1110,677],[1315,677],[1334,989],[1310,989],[1309,951],[1142,951],[1142,989],[1115,989]].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x*w/W,y*h/H));
    g.closePath();g.fill()},768,512);
  standMask.colorSpace=T.NoColorSpace;
  const stand=new T.MeshBasicMaterial({map:exterior,alphaMap:standMask,alphaTest:.5,side:T.DoubleSide});
  photoQuad([[1100,672,boardZ(672)],[1100,994,boardZ(994)],[1340,994,boardZ(994)],[1340,672,boardZ(672)]],stand,scene);
  const board=[[1128,697],[1136,926],[1311,925],[1298,697]].map(([x,y])=>[x,y,boardZ(y)]);
  quad(board.map(([x,y,z])=>project(x,y,z+.7)),flatUV,basic(chalkMap(),{transparent:true,depthWrite:false}),scene);
  // Interior jamb and shadowed vestibule. The final photograph sits at its far end.
  const jamb=surfaceColor(0x5b4031,.77),stone=surfaceColor(0xece5dd,.85);
  const doorCenter=(left+right)/2-W/2, sill=H/2-bottom;
  for(const x of [left-W/2-5,right-W/2+5])shape(10,bottom-top,128,jamb,scene,x,H/2-(top+bottom)/2,-69);
  shape(right-left+8,12,131,jamb,scene,doorCenter,H/2-top+6,-72);
  quad([v(left-W/2,sill,-10),v(left-W/2,-333,-148),v(right-W/2,-333,-148),v(right-W/2,sill,-10)],flatUV,stone,scene);
  // Site: no photographed room behind the door; the doorway opens onto the project page.
  const hinge=project(left,bottom,2);
  const door=new T.Group();door.name='Door hinge';door.position.copy(hinge);scene.add(door);
  const front=3.2,glass=3.6;
  const paint=basic(exterior);
  const slab=roundTop(left,top,right,bottom,radius),windowShape=roundTop(624,266,903,672,32);
  slab.holes.push(windowShape);
  elevationShape(slab,front,[paint,wood],door,hinge,13);
  // Site: the glass is a light tint, not the photographed interior, so the project page shows through it.
  const glassMaterial=new T.MeshBasicMaterial({color:0x3b3a31,side:T.DoubleSide,transparent:true,opacity:.3,depthWrite:false});
  const pane=elevationShape(windowShape,glass,glassMaterial,door,hinge);pane.renderOrder=1;
  const glintMaterial=new T.MeshPhysicalMaterial({color:0xfcf6f0,metalness:.14,roughness:.1,transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false,envMapIntensity:1});
  const glint=elevationShape(windowShape,glass+.3,glintMaterial,door,hinge);glint.renderOrder=2;
  // Handle escutcheon, two retaining screws, spindle and lever.
  const handle=new T.Group();handle.position.copy(project(922,657,10)).sub(hinge);door.add(handle);
  shape(13,42,4,brass,handle,0,0,1);for(const y of [-16,16])rod(v(0,y,2),v(0,y,4),1.7,brass,handle);
  const lever=new T.Group();lever.position.set(0,4,0);handle.add(lever);
  rod(v(0,0,2),v(0,0,18),4,brass,lever,28);rod(v(0,0,16),v(-35,0,16),3.8,brass,lever,28);
  // Hanging enamel sign has opposite printed faces and enough clearance during its flip.
  const nail=project(763,321,10).sub(hinge);
  rod(nail.clone().add(v(0,0,-5)),nail.clone().add(v(0,0,8)),3.1,brass,door,24);
  const hanger=new T.Group();hanger.position.copy(nail).add(v(0,0,8));door.add(hanger);
  const swivel=new T.Group();hanger.add(swivel);
  for(const dir of [-1,1])rod(v(0,0,0),v(dir*53,-42,0),.85,cord,swivel);
  const plate=new T.Group();plate.position.y=-66;swivel.add(plate);
  const edgeMat=surfaceColor(0x5b4031,.5,.3);shape(137,56.6,3.2,edgeMat,plate,0,0,0);
  for(const [idx,word] of ['CLOSED','OPEN'].entries()){const face=basic(signMap(word,idx===0),{side:T.FrontSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3});const mesh=new T.Mesh(new T.PlaneGeometry(136,56),face);mesh.position.z=idx?-2.3:2.3;mesh.rotation.y=idx?PI:0;plate.add(mesh)}
  // Site (12-03, user: "the bell suddenly appears"): the bell hangs lower, on a rod from the head of the opening, so it is
  // seen through the glass from the first frame instead of popping out from behind the door's rounded top.
  const bellAnchor=new T.Group();bellAnchor.position.set(112,H/2-top-53,-30);scene.add(bellAnchor);
  rod(v(0,53,0),v(0,-6,0),1.1,brass,bellAnchor);
  const profile=[[2,-5],[4,-7],[5,-11],[6,-16],[8,-18],[9,-19],[8,-20],[6,-19],[4,-15],[3,-10],[2,-8]].map(([x,y])=>new T.Vector2(x,y));
  bellAnchor.add(new T.Mesh(new T.LatheGeometry(profile,32),brass));
  const clapper=new T.Mesh(new T.SphereGeometry(2.6,12,8),brass);clapper.position.y=-20;bellAnchor.add(clapper);
  const glow=glowMap();const lightPlane=basic(glow,{transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  const sconce=new T.Mesh(new T.PlaneGeometry(98,110),lightPlane);sconce.position.copy(project(1049,332,3));scene.add(sconce);
  const spillMat=basic(glow,{transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  const spill=new T.Mesh(new T.PlaneGeometry(425,710),spillMat);spill.rotation.x=-PI/2;spill.position.set(28,H/2-floorLine+3,219);scene.add(spill);
  const shadowMat=new T.MeshBasicMaterial({color:0x2b231f,transparent:true,opacity:.23,side:T.DoubleSide,depthWrite:false});
  const shadow=rect(697,361,833,417,6,shadowMat,door,hinge);shadow.renderOrder=3;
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
    const exteriorZoom=opts.span?1:clamp(1536/camera.aspect,900,974)/1000;
    const zoom=mix(exteriorZoom,1,smooth(3.4,7.5,time));
    if(camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix()}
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
    // Site (12-03, user: "shake a little, as if walking in"; kept on the new scene): footsteps at about two a second of
    // real time (the film runs at 2.5x), a vertical bob per step and a side sway and roll per stride, scaled by the
    // camera's forward speed.
    const zAt=t=>mix(eye-smooth(.15,5.1,t)*275,finalZ,smooth(4.65,9.5,t));
    const gait=clamp(Math.abs(zAt(time-.05)-zAt(time+.05))*10/420);
    const steps=time*.8;
    camera.position.y+=gait*5.5*Math.sin(2*PI*steps);camera.position.x+=gait*3.5*Math.sin(PI*steps);
    camera.rotateZ(gait*.009*Math.sin(PI*steps+.6));
    camera.updateMatrixWorld();renderer.render(scene,camera);
  }
  return {render,dispose:release};
}
