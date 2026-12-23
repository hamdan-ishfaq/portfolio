import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type ToyKind = 'laptop' | 'contract' | 'match' | 'truck' | 'envelope';

type Role = 'right' | 'marker' | 'wrong' | 'paper' | 'line';
type Paint = Record<Role, THREE.MeshStandardMaterial>;

interface Toy {
  /** The space the toy needs, open and at any angle. */
  width: number;
  height: number;
  yaw: number;
  /** The height the camera looks at; by default a little below the centre. */
  middle?: number;
  /** Where `open` starts when it first appears, if not at rest. */
  from?: number;
  /** Spring stiffness; lower is slower. */
  tension?: number;
  /** Places the parts for `open`, from 0 (at rest) to 1. The spring may pass 1 slightly. */
  pose: (open: number) => void;
}

const clamp = THREE.MathUtils.clamp;
const { lerp, smoothstep } = THREE.MathUtils;

/** The work itself: loose data is sorted into a chart on one laptop, and the bad value is left out. */
function buildLaptop(root: THREE.Group, paint: Paint): Toy {
  const add = (parent: THREE.Object3D, size: [number, number, number], r: number, role: Role) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(...size, 3, r), paint[role]);
    parent.add(mesh);
    return mesh;
  };
  add(root, [2.7, 0.1, 1.76], 0.05, 'right').position.y = 0.06;
  const key = new RoundedBoxGeometry(0.155, 0.03, 0.135, 2, 0.014);
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 13; column++) {
      const cap = new THREE.Mesh(key, paint.line);
      cap.position.set((column - 6) * 0.184, 0.118, -0.56 + row * 0.168);
      root.add(cap);
    }
  }
  add(root, [0.86, 0.02, 0.46], 0.01, 'line').position.set(0, 0.106, 0.45);

  const lid = new THREE.Group();
  lid.position.set(0, 0.12, -0.84);
  lid.rotation.x = -0.24;
  root.add(lid);
  add(lid, [2.7, 1.72, 0.07], 0.035, 'right').position.y = 0.86;
  add(lid, [2.54, 1.56, 0.02], 0.01, 'line').position.set(0, 0.86, 0.034);

  const tile = new RoundedBoxGeometry(0.22, 0.22, 0.09, 3, 0.04);
  const noise = (n: number) => {
    const value = Math.sin(n * 91.7) * 4375.85;
    return value - Math.floor(value);
  };
  const tiles = [2, 3, 3, 4, 3, 5, 4].flatMap((height, column) =>
    Array.from({ length: height }, (_, row) => ({ column, row }))
  );
  const placed = [...tiles, null].map((cell, i) => {
    const mesh = new THREE.Mesh(tile, paint[!cell ? 'wrong' : i % 5 === 3 ? 'paper' : 'marker']);
    lid.add(mesh);
    return {
      mesh,
      home: cell
        ? new THREE.Vector3((cell.column - 3) * 0.32, 0.24 + cell.row * 0.29, 0.08)
        : new THREE.Vector3(1.62, -0.55, 1.92),
      loose: new THREE.Vector3(
        noise(i + 1) * 3.4 - 1.7,
        0.35 + noise(i + 40) * 1.7,
        0.45 + noise(i + 80) * 1.25
      ),
      spin: new THREE.Vector3(noise(i + 3) - 0.5, noise(i + 9) - 0.5, noise(i + 17) - 0.5),
      delay: cell ? (cell.column / 6) * 0.45 : 0.5,
      flat: !cell,
    };
  });
  return {
    width: 4.1,
    height: 3.1,
    middle: 0.78,
    yaw: -0.42,
    from: 1,
    tension: 16,
    pose(open) {
      for (const { mesh, home, loose, spin, delay, flat } of placed) {
        // Sorting runs column by column; 1 is loose, 0 is in place.
        const t = 1 - smoothstep(1 - open, delay, delay + 0.5);
        mesh.position.lerpVectors(home, loose, t);
        mesh.position.z += Math.sin(t * Math.PI) * 0.25;
        mesh.rotation.set(spin.x * t * 4, spin.y * t * 4, spin.z * t * 4);
        // The rejected tile lies on the desk, which is tilted as seen from the lid.
        if (flat) mesh.rotation.x += (1 - t) * (0.24 - Math.PI / 2);
      }
    },
  };
}

/** A contract whose pages fan out. The red line is the clause that is missing. */
function buildContract(root: THREE.Group, paint: Paint): Toy {
  const sheet = new RoundedBoxGeometry(1.5, 2, 0.035, 3, 0.017);
  const pages = Array.from({ length: 4 }, (_, i) => {
    const page = new THREE.Group();
    page.add(new THREE.Mesh(sheet, paint.paper));
    for (let row = 0; row < 8; row++) {
      const missing = i === 0 && row === 4;
      const width = row === 0 ? 0.62 : row % 3 === 0 ? 0.8 : 1.14;
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(width, row === 0 ? 0.1 : missing ? 0.12 : 0.055, 0.012),
        missing ? paint.wrong : paint.line
      );
      line.position.set(width / 2 - 0.57, 0.76 - row * 0.2, 0.022);
      page.add(line);
    }
    root.add(page);
    return page;
  });
  return {
    width: 3,
    height: 2.95,
    yaw: 0.5,
    pose(open) {
      pages.forEach((page, i) => {
        const k = i - 1.5;
        page.position.set(-k * open * 0.3, 1.06, -k * (0.06 + open * 0.36));
        page.rotation.y = -k * open * 0.07;
      });
    },
  };
}

/** An order, a receipt and an invoice. Opening lines them up, and the match gets its tick. */
function buildMatch(root: THREE.Group, paint: Paint): Toy {
  const sheet = new RoundedBoxGeometry(1.06, 1.42, 0.035, 3, 0.017);
  const papers = (['right', 'marker', 'line'] as const).map((role, i) => {
    const paper = new THREE.Group();
    paper.add(new THREE.Mesh(sheet, paint.paper));
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.17, 0.012), paint[role]);
    band.position.set(0, 0.5, 0.022);
    paper.add(band);
    for (let row = 0; row < 4; row++) {
      const width = row === 3 ? 0.42 : 0.8 - ((row + i) % 2) * 0.16;
      const line = new THREE.Mesh(new THREE.BoxGeometry(width, 0.05, 0.012), paint.line);
      line.position.set(width / 2 - 0.4, 0.24 - row * 0.18, 0.022);
      paper.add(line);
    }
    root.add(paper);
    return paper;
  });
  const tick = new THREE.Group();
  const short = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.11, 0.09, 3, 0.04), paint.marker);
  const long = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.11, 0.09, 3, 0.04), paint.marker);
  short.position.set(-0.16, -0.08, 0);
  short.rotation.z = -Math.PI / 4;
  long.position.set(0.14, 0.035, 0);
  long.rotation.z = Math.PI / 4;
  tick.add(short, long);
  root.add(tick);
  return {
    width: 3.6,
    height: 2.3,
    yaw: -0.32,
    pose(open) {
      papers.forEach((paper, i) => {
        const k = i - 1;
        const apart = 1 - open;
        paper.position.set(k * (0.1 + apart * 1.06), 0.76, k * (0.09 + apart * 0.12));
        paper.rotation.set(0, -k * apart * 0.22, -k * apart * 0.05);
      });
      const shown = smoothstep(open, 0.6, 1);
      tick.scale.setScalar(Math.max(shown, 0.001));
      tick.position.set(0.52, 0.36, 0.28);
    },
  };
}

/** A flatbed with the best pair of loads. Opening it swaps them over. */
function buildTruck(root: THREE.Group, paint: Paint): Toy {
  const box = (w: number, h: number, d: number, role: Role, x: number, y: number, r = 0.05) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), paint[role]);
    mesh.position.set(x, y, 0);
    root.add(mesh);
    return mesh;
  };
  box(2.5, 0.12, 0.86, 'right', -0.45, 0.5);
  box(3.3, 0.1, 0.4, 'line', -0.05, 0.38, 0.04);
  box(0.72, 1, 0.86, 'right', 1.35, 0.86, 0.14);
  box(0.06, 0.34, 0.68, 'paper', 1.7, 1.06, 0.02);
  box(0.34, 0.28, 0.88, 'paper', 1.42, 1.09, 0.02);
  box(0.08, 0.12, 0.8, 'marker', 1.71, 0.52, 0.03);

  const tyre = new THREE.CylinderGeometry(0.24, 0.24, 0.16, 28).rotateX(Math.PI / 2);
  const hub = new THREE.CylinderGeometry(0.1, 0.1, 0.18, 6).rotateX(Math.PI / 2);
  const wheels = [-1.4, -0.86, 0.72, 1.36].flatMap((x) =>
    [-0.38, 0.38].map((z) => {
      const wheel = new THREE.Group();
      wheel.add(new THREE.Mesh(tyre, paint.line), new THREE.Mesh(hub, paint.paper));
      wheel.position.set(x, 0.24, z);
      root.add(wheel);
      return wheel;
    })
  );
  const back = box(1.05, 0.72, 0.74, 'marker', 0, 0, 0.07);
  const front = box(1.05, 0.72, 0.74, 'paper', 0, 0, 0.07);
  for (const load of [back, front]) {
    for (const x of [-0.26, 0.26]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.735, 0.755), paint.line);
      strap.position.x = x;
      load.add(strap);
    }
  }
  return {
    width: 3.7,
    height: 2.5,
    yaw: -0.55,
    pose(open) {
      const t = clamp(open, 0, 1);
      const lift = Math.sin(t * Math.PI);
      back.position.set(lerp(-1.04, 0.1, t), 0.92 + lift * 0.92, 0);
      front.position.set(lerp(0.1, -1.04, t), 0.92 + lift * 0.08, 0);
      for (const wheel of wheels) wheel.rotation.z = -open * 4;
    },
  };
}

/** An envelope that opens and lifts its letter. */
function buildEnvelope(root: THREE.Group, paint: Paint): Toy {
  const panel = new RoundedBoxGeometry(2.2, 1.4, 0.03, 3, 0.015);
  for (const z of [-0.05, 0.05]) {
    const mesh = new THREE.Mesh(panel, paint.marker);
    mesh.position.set(0, 0.72, z);
    root.add(mesh);
  }
  const letter = new THREE.Group();
  letter.add(new THREE.Mesh(new RoundedBoxGeometry(1.96, 1.24, 0.03, 3, 0.015), paint.paper));
  [0.9, 1.5, 1.3].forEach((width, i) => {
    const line = new THREE.Mesh(new THREE.BoxGeometry(width, 0.07, 0.012), paint.line);
    line.position.set(width / 2 - 0.78, 0.42 - i * 0.2, 0.02);
    letter.add(line);
  });
  root.add(letter);

  const shape = new THREE.Shape();
  shape.moveTo(-1.08, 0);
  shape.lineTo(1.08, 0);
  shape.lineTo(0, -0.84);
  shape.closePath();
  const flap = new THREE.Group();
  const flapPanel = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false }),
    paint.right
  );
  flap.add(flapPanel);
  root.add(flap);
  return {
    width: 2.9,
    height: 2.7,
    yaw: 0.42,
    pose(open) {
      const t = clamp(open, 0, 1);
      const swing = smoothstep(t, 0, 0.6);
      flap.position.set(0, 1.41, lerp(0.07, -0.09, swing));
      flap.rotation.x = -swing * Math.PI * 0.97;
      letter.position.y = 0.72 + smoothstep(t, 0.4, 1) * 0.72;
    },
  };
}

const BUILD = {
  laptop: buildLaptop,
  contract: buildContract,
  match: buildMatch,
  truck: buildTruck,
  envelope: buildEnvelope,
} satisfies Record<ToyKind, (root: THREE.Group, paint: Paint) => Toy>;

const FRICTION = 3.2;
const PITCH = 0.3;

/**
 * Draws one toy into `canvas`. It renders only while something moves, so a toy at rest costs
 * nothing. Throws where WebGL is missing; the caller then leaves the space out.
 */
export function mountToy(canvas: HTMLCanvasElement, kind: ToyKind, still: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.62;
  room.dispose();
  pmrem.dispose();

  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(-2.4, 5, 3.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 12 });
  sun.shadow.normalBias = 0.03;
  scene.add(sun);

  const material = () => new THREE.MeshStandardMaterial({ roughness: 0.34 });
  const paint: Paint = {
    right: material(),
    marker: material(),
    wrong: material(),
    paper: material(),
    line: material(),
  };
  const root = new THREE.Group();
  const toy = BUILD[kind](root, paint);
  root.traverse((part) => {
    part.castShadow = true;
    part.receiveShadow = true;
  });
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14).rotateX(-Math.PI / 2),
    new THREE.ShadowMaterial({ opacity: 0.2 })
  );
  floor.receiveShadow = true;
  scene.add(root, floor);

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  let yaw = toy.yaw;
  let pitch = PITCH;
  let spin = 0;
  const tension = toy.tension ?? 90;
  const damping = toy.tension ? 2 * Math.sqrt(tension) : 13;
  let open = still ? 0 : (toy.from ?? 0);
  let speed = 0;
  let target = 0;
  let held = false;
  let frame = 0;
  let last = 0;

  const draw = () => {
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const distance = Math.max(toy.height / 2 / tan, toy.width / 2 / (tan * camera.aspect)) + 0.9;
    const middle = toy.middle ?? toy.height * 0.4;
    camera.position.set(0, middle + Math.sin(pitch) * distance, Math.cos(pitch) * distance);
    camera.lookAt(0, middle, 0);
    root.rotation.y = yaw;
    toy.pose(open);
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    // A frame's timestamp can predate the wake-up that asked for it, so time never runs backwards.
    const dt = clamp((now - last) / 1000, 0, 0.1);
    last = now;
    for (let i = 0; i < 6; i++) {
      speed += ((target - open) * tension - speed * damping) * (dt / 6);
      open += speed * (dt / 6);
    }
    if (!held) {
      const slowed = spin * Math.exp(-FRICTION * dt);
      yaw += (spin - slowed) / FRICTION;
      spin = slowed;
    }
    const settled = Math.abs(target - open) < 0.001 && Math.abs(speed) < 0.01;
    if (settled) open = target;
    draw();
    frame = settled && !held && Math.abs(spin) < 0.01 ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const recolour = () => {
    const style = getComputedStyle(document.documentElement);
    const read = (name: string) => style.getPropertyValue(name).trim();
    paint.right.color.set(read('--right'));
    paint.marker.color.set(read('--marker'));
    paint.wrong.color.set(read('--wrong'));
    paint.paper.color.set(read('--toy-paper'));
    paint.line.color.set(read('--toy-line'));
    if (!frame) draw();
  };
  const theme = new MutationObserver(recolour);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (!frame) draw();
  };
  const size = new ResizeObserver(resize);
  size.observe(canvas);

  recolour();
  resize();
  if (!still) {
    // It turns into place once, which shows that it can be turned.
    yaw = toy.yaw - 1.5;
    spin = 1.5 * FRICTION;
    wake();
  }

  return {
    toggle() {
      target = target ? 0 : 1;
      if (still) {
        open = target;
        draw();
      } else wake();
      return target === 1;
    },
    hold() {
      held = true;
      spin = 0;
      wake();
    },
    turn(dx: number, dy: number) {
      yaw += dx;
      pitch = clamp(pitch + dy, 0.02, 0.95);
      if (!frame) draw();
    },
    release(velocity = 0) {
      held = false;
      spin = still ? 0 : clamp(velocity, -6, 6);
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      theme.disconnect();
      size.disconnect();
      scene.traverse((part) => {
        if (part instanceof THREE.Mesh) part.geometry.dispose();
      });
      Object.values(paint).forEach((each) => each.dispose());
      floor.material.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

export type MountedToy = ReturnType<typeof mountToy>;
