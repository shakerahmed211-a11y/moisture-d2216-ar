import * as T from './vendor/three.module.min.js';

export function createLab(host, onStrike) {
  const renderer = new T.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  host.append(renderer.domElement);
  const canvas = renderer.domElement;
  const scene = new T.Scene();
  scene.background = new T.Color(0x211438);
  const camera = new T.PerspectiveCamera(39, 1, .1, 70);
  const target = new T.Vector3(0, .9, 0);
  const light = new T.DirectionalLight(0xffe4b6, 3);
  light.position.set(3, 7, 4);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  scene.add(light, new T.HemisphereLight(0xe2ccff, 0x513e65, 2));
  const material = color => new T.MeshStandardMaterial({color, roughness:.64});
  const steel = material(0x8399b3);
  const gold = material(0xe5b851);
  const dirt = material(0xa3643d);
  const dark = material(0x30394d);
  const plum = material(0x644c79);
  function mesh(geometry, mat, x, y, z, parent = scene) {
    const obj = new T.Mesh(geometry, mat);
    obj.position.set(x,y,z);
    obj.castShadow = true;
    obj.receiveShadow = true;
    parent.add(obj);
    return obj;
  }
  const box = (x,y,z,w,h,d,mat,parent) => mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,parent);
  const cylinder = (x,y,z,r,h,mat,parent) => mesh(new T.CylinderGeometry(r,r,h,48),mat,x,y,z,parent);
  box(0,-.13,0,7,.25,4.7,plum);
  for (const x of [-2.85,2.85]) for (const z of [-1.8,1.8]) box(x,-.8,z,.24,1.25,.24,dark);
  box(0,-1.47,0,26,.1,26,dark);
  const mold = new T.Group();
  scene.add(mold);
  function sleeve(radius, y, height, mat) {
    const shape = new T.Shape();
    shape.absarc(0,0,radius,0,Math.PI*2,false);
    const hole = new T.Path();
    hole.absarc(0,0,radius-.085,0,Math.PI*2,true);
    shape.holes.push(hole);
    const ring = mesh(new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false,curveSegments:40}),mat,0,y,0,mold);
    ring.rotation.x = -Math.PI/2;
    return ring;
  }
  cylinder(0,.1,0,1,.2,dark,mold);
  sleeve(.8,.15,1.08,steel);
  const collar = sleeve(.84,1.21,.23,gold);
  const surface = cylinder(0,.25,0,.707,1,dirt,mold);
  const balance = box(2,.18,.35,1.45,.35,1.05,dark);
  box(2,.4,.3,1.75,.1,1.6,steel);
  box(2,.21,.897,.86,.14,.02,material(0x9bdf9a));
  const tray = box(-2,.12,.1,1.55,.22,1.4,steel);
  box(-2,.25,.1,1.32,.12,1.18,dirt);
  const beaker = cylinder(-2.38,.45,-.94,.22,.89,material(0x6ecbde));
  cylinder(-2.38,.92,-.94,.225,.08,steel);
  const rammer = new T.Group();
  scene.add(rammer);
  cylinder(0,.15,0,.24,.3,gold,rammer);
  cylinder(0,.9,0,.075,1.35,steel,rammer);
  cylinder(0,1.56,0,.15,.25,dark,rammer);
  const guide = new T.Group();
  mold.add(guide);
  const positions = [[0,0],[0,-.45],[.45,0],[0,.45],[-.45,0]];
  const spots = positions.map(([x,z], index) => {
    const mat = new T.MeshBasicMaterial({color:0xffdc73,transparent:true,opacity:.82});
    const spot = mesh(new T.CircleGeometry(.128,32),mat,x,0,z,guide);
    spot.rotation.x = -Math.PI/2;
    spot.userData.zone = index;
    return spot;
  });
  const ruler = box(0,1.27,0,1.94,.07,.19,gold,mold);
  ruler.rotation.y = -.31;
  let state = {height:0, zone:0, blows:[0,0,0,0,0], phase:'idle'};
  let yaw = .56, altitude = .47, release = 0;
  let pointer;
  let dirty = true;
  let motionUntil = 0;
  const mouse = new T.Vector2();
  const ray = new T.Raycaster();
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    pointer = {x:e.clientX,y:e.clientY,yaw,altitude};
  });
  canvas.addEventListener('pointermove', e => {
    if (!pointer) return;
    dirty = true;
    yaw = pointer.yaw - (e.clientX-pointer.x)*.009;
    altitude = T.MathUtils.clamp(pointer.altitude+(e.clientY-pointer.y)*.008,.18,1.49);
  });
  canvas.addEventListener('pointercancel', () => {pointer = null;});
  canvas.addEventListener('pointerup', e => {
    if (!pointer) return;
    if (state.phase === 'hammer' && Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)<8) {
      const rect = canvas.getBoundingClientRect();
      mouse.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);
      ray.setFromCamera(mouse,camera);
      const hit = ray.intersectObjects(spots)[0];
      if (hit) onStrike(hit.object.userData.zone);
    }
    pointer = null;
  });
  new ResizeObserver(() => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    renderer.setSize(width,height,false);
    dirty = true;
    camera.aspect = width/Math.max(height,1);
    camera.updateProjectionMatrix();
  }).observe(host);
  renderer.setAnimationLoop(time => {
    if (!dirty && time > motionUntil && time > release + 270) return;
    dirty = false;
    const distance = camera.aspect < 1.1 ? 8.6 : 7.2;
    camera.position.set(distance*Math.sin(yaw)*Math.cos(altitude),target.y+distance*Math.sin(altitude),distance*Math.cos(yaw)*Math.cos(altitude));
    camera.lookAt(target);
    const [x,z]=positions[state.zone];
    const onScale = ['weigh','moisture','density'].includes(state.phase);
    mold.position.x = T.MathUtils.lerp(mold.position.x,onScale?2:0,.25);
    mold.position.y = T.MathUtils.lerp(mold.position.y,onScale ? .45 : 0,.25);
    mold.position.z = T.MathUtils.lerp(mold.position.z,onScale ? .3 : 0,.25);
    const hit = Math.max(0,1-(time-release)/260);
    const down = release ? Math.sin(hit*Math.PI)*.69 : 0;
    rammer.position.set(state.phase==='hammer'?x:1.35,state.phase==='hammer'?state.height+.74-down:.15,state.phase==='hammer'?z:-1.21);
    renderer.render(scene,camera);
  });
  return {
    update(next) {
      const movesToScale = phase => ['weigh','moisture','density'].includes(phase);
      if (movesToScale(state.phase) !== movesToScale(next.phase)) motionUntil = performance.now()+550;
      state = next;
      dirty = true;
      surface.visible = state.height > .15;
      surface.scale.y = Math.max(.02,state.height-.15);
      surface.position.y = (state.height+.15)/2;
      collar.visible = !['level','weigh','moisture','density','report'].includes(state.phase);
      guide.visible = state.phase === 'hammer';
      guide.position.y = state.height+.02;
      ruler.visible = state.phase === 'level';
      spots.forEach((spot,i) => spot.material.color.setHex(state.blows[i]>=5?0x9fe7a5:i===state.zone?0xffe49b:0xd5acff));
      balance.scale.y = state.phase==='weigh'?1.12:1;
      tray.scale.y = state.phase==='fill'?1.15:1;
      beaker.scale.y = state.phase==='prep'?1.08:1;
    },
    strike() {release = performance.now();},
    orbit() {yaw += Math.PI/4; dirty = true;},
    top() {altitude = altitude > 1.3 ? .47 : 1.49; dirty = true;}
  };
}
