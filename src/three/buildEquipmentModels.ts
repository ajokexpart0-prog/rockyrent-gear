import * as THREE from 'three';
import { Model3DKey } from '../types/rental';

export interface ProceduralModelResult {
  group: THREE.Group;
  parts: Array<{
    obj: THREE.Object3D;
    basePos: THREE.Vector3;
    explodeOffset: THREE.Vector3;
  }>;
  recommendedCamera: {
    position: THREE.Vector3;
    target: THREE.Vector3;
  };
  title: string;
  dimensionsNote: string;
  dispose: () => void;
}

function createSpeakerGrilleTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#09090b';
  for (let y = 8; y < 256; y += 12) {
    const offset = (Math.floor(y / 12) % 2) * 6;
    for (let x = 6 + offset; x < 256; x += 12) {
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.anisotropy = anisotropy;
  return tex;
}

function createLedMatrixTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, 0, 256, 192);

  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 16; col++) {
      const isWarm = (row + col) % 2 === 0;
      ctx.fillStyle = isWarm ? '#fbbf24' : '#fef3c7';
      ctx.beginPath();
      ctx.arc(12 + col * 15, 12 + row * 15, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createGeneratorPanelTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#F97316';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 236);

  // Analog voltmeter dial
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(42, 64, 110, 96);
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(97, 134, 42, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.strokeStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(97, 134);
  ctx.lineTo(122, 96);
  ctx.stroke();

  // AC sockets
  for (let i = 0; i < 2; i++) {
    const cx = 235 + i * 95;
    const cy = 118;
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(cx - 14, cy - 10, 7, 14);
    ctx.fillRect(cx + 7, cy - 10, 7, 14);
    ctx.fillRect(cx - 4, cy + 10, 8, 8);
  }

  // Breaker switch
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(415, 92, 46, 52);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function registerPart(
  parts: ProceduralModelResult['parts'],
  obj: THREE.Object3D,
  explodeOffset: THREE.Vector3
) {
  parts.push({
    obj,
    basePos: obj.position.clone(),
    explodeOffset,
  });
}

export function buildProceduralEquipmentModel(
  key: Model3DKey,
  maxAnisotropy: number
): ProceduralModelResult {
  const group = new THREE.Group();
  const parts: ProceduralModelResult['parts'] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  if (key === 'pa_speaker') {
    const mattePolymer = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1d1e22, roughness: 0.72, metalness: 0.08 })
    );
    const brushedAluminum = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.32, metalness: 0.85 })
    );
    const orangeAccent = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35, metalness: 0.2 })
    );
    const grilleTex = createSpeakerGrilleTexture(maxAnisotropy);
    textures.push(grilleTex);
    const grilleMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: grilleTex,
        color: 0xffffff,
        roughness: 0.45,
        metalness: 0.65,
      })
    );
    const wooferConeMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x111216, roughness: 0.82, metalness: 0.05 })
    );

    // Tripod Base Group (pivot flush on Y = 0)
    const tripodGroup = new THREE.Group();
    const poleGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 1.35, 20));
    const poleMesh = new THREE.Mesh(poleGeo, brushedAluminum);
    poleMesh.position.y = 0.82;
    poleMesh.castShadow = true;
    tripodGroup.add(poleMesh);

    const collarGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.11, 20));
    const collarMesh = new THREE.Mesh(collarGeo, orangeAccent);
    collarMesh.position.y = 0.72;
    collarMesh.castShadow = true;
    tripodGroup.add(collarMesh);

    const legGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.018, 0.96, 16));
    const footGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.035, 0.04, 16));
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3;
      const legPivot = new THREE.Group();
      legPivot.position.set(0, 0.72, 0);
      legPivot.rotation.y = angle;
      const leg = new THREE.Mesh(legGeo, brushedAluminum);
      leg.position.set(0, -0.35, 0.28);
      leg.rotation.x = 0.65;
      leg.castShadow = true;
      legPivot.add(leg);

      const foot = new THREE.Mesh(footGeo, mattePolymer);
      foot.position.set(0, -0.7, 0.56);
      foot.castShadow = true;
      legPivot.add(foot);
      tripodGroup.add(legPivot);
    }
    group.add(tripodGroup);
    registerPart(parts, tripodGroup, new THREE.Vector3(0, -0.22, 0));

    // Beveled Speaker Cabinet using ExtrudeGeometry
    const cabShape = new THREE.Shape();
    const w = 0.34;
    const d = 0.3;
    cabShape.moveTo(-w, -d);
    cabShape.lineTo(w, -d);
    cabShape.lineTo(w * 0.82, d);
    cabShape.lineTo(-w * 0.82, d);
    cabShape.closePath();

    const cabGeo = trackGeo(
      new THREE.ExtrudeGeometry(cabShape, {
        depth: 0.92,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.035,
        bevelSegments: 3,
      })
    );
    cabGeo.rotateX(-Math.PI / 2);
    const cabinet = new THREE.Mesh(cabGeo, mattePolymer);
    cabinet.position.set(0, 1.48, 0);
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    group.add(cabinet);
    registerPart(parts, cabinet, new THREE.Vector3(0, 0.2, 0));

    // Woofer & Horn Tweeter Assembly
    const driversGroup = new THREE.Group();
    driversGroup.position.set(0, 1.94, 0.31);
    const wooferGeo = trackGeo(
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.01, 0.01),
          new THREE.Vector2(0.055, 0.025),
          new THREE.Vector2(0.06, 0.0),
          new THREE.Vector2(0.21, -0.055),
          new THREE.Vector2(0.24, -0.045),
        ],
        28
      )
    );
    wooferGeo.rotateX(Math.PI / 2);
    const woofer = new THREE.Mesh(wooferGeo, wooferConeMat);
    woofer.position.set(0, -0.16, 0);
    driversGroup.add(woofer);

    const hornGeo = trackGeo(new THREE.BoxGeometry(0.36, 0.2, 0.06));
    const horn = new THREE.Mesh(hornGeo, brushedAluminum);
    horn.position.set(0, 0.24, -0.01);
    driversGroup.add(horn);

    const logoPlate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.11, 0.045, 0.02)),
      orangeAccent
    );
    logoPlate.position.set(0, -0.4, 0.035);
    driversGroup.add(logoPlate);
    group.add(driversGroup);
    registerPart(parts, driversGroup, new THREE.Vector3(0, 0.2, 0.28));

    // Front Perforated Acoustic Grille
    const grille = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.62, 0.88, 0.025)),
      grilleMat
    );
    grille.position.set(0, 1.94, 0.34);
    grille.castShadow = true;
    group.add(grille);
    registerPart(parts, grille, new THREE.Vector3(0, 0.2, 0.56));

    // Side Recessed Handles
    const handleGeo = trackGeo(new THREE.BoxGeometry(0.04, 0.22, 0.09));
    const leftHandle = new THREE.Mesh(handleGeo, brushedAluminum);
    leftHandle.position.set(-0.34, 1.94, 0);
    group.add(leftHandle);
    registerPart(parts, leftHandle, new THREE.Vector3(-0.22, 0.2, 0));

    const rightHandle = new THREE.Mesh(handleGeo, brushedAluminum);
    rightHandle.position.set(0.34, 1.94, 0);
    group.add(rightHandle);
    registerPart(parts, rightHandle, new THREE.Vector3(0.22, 0.2, 0));

    return {
      group,
      parts,
      recommendedCamera: {
        position: new THREE.Vector3(2.4, 2.0, 2.7),
        target: new THREE.Vector3(0, 1.25, 0),
      },
      title: 'Professional 15" Active PA Speaker & Tripod',
      dimensionsNote: 'Height: ~2.1m mounted · 35mm pole socket · Dual handles',
      dispose: () => {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
      },
    };
  }

  if (key === 'generator') {
    const cageMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.82 })
    );
    const orangeTankMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.28, metalness: 0.35 })
    );
    const engineMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.32, metalness: 0.88 })
    );
    const rubberMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.88, metalness: 0.04 })
    );
    const panelTex = createGeneratorPanelTexture(maxAnisotropy);
    textures.push(panelTex);
    const panelMat = trackMat(
      new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.45, metalness: 0.4 })
    );

    // Tubular Roll Cage
    const cageGroup = new THREE.Group();
    const frameCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.55, 0.2, -0.36),
      new THREE.Vector3(-0.55, 0.92, -0.36),
      new THREE.Vector3(0.55, 0.92, -0.36),
      new THREE.Vector3(0.55, 0.2, -0.36),
      new THREE.Vector3(-0.55, 0.2, -0.36),
    ]);
    const frameCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.55, 0.2, 0.36),
      new THREE.Vector3(-0.55, 0.92, 0.36),
      new THREE.Vector3(0.55, 0.92, 0.36),
      new THREE.Vector3(0.55, 0.2, 0.36),
      new THREE.Vector3(-0.55, 0.2, 0.36),
    ]);
    const tube1 = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(frameCurve1, 40, 0.025, 10, true)), cageMat);
    const tube2 = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(frameCurve2, 40, 0.025, 10, true)), cageMat);
    tube1.castShadow = true;
    tube2.castShadow = true;
    cageGroup.add(tube1, tube2);

    const railGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.72, 12));
    railGeo.rotateX(Math.PI / 2);
    for (const [rx, ry] of [
      [-0.55, 0.92],
      [0.55, 0.92],
      [-0.55, 0.2],
      [0.55, 0.2],
    ]) {
      const rail = new THREE.Mesh(railGeo, cageMat);
      rail.position.set(rx, ry, 0);
      rail.castShadow = true;
      cageGroup.add(rail);
    }
    group.add(cageGroup);
    registerPart(parts, cageGroup, new THREE.Vector3(0, 0.25, 0));

    // Fuel Tank
    const tankGroup = new THREE.Group();
    const tankBody = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.94, 0.19, 0.62)),
      orangeTankMat
    );
    tankBody.position.set(0, 0.79, 0);
    tankBody.castShadow = true;
    tankGroup.add(tankBody);

    const tankCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.05, 0.055, 0.04, 18)),
      engineMat
    );
    tankCap.position.set(-0.28, 0.9, 0.14);
    tankGroup.add(tankCap);
    group.add(tankGroup);
    registerPart(parts, tankGroup, new THREE.Vector3(0, 0.48, 0));

    // Engine & Alternator Core
    const engineGroup = new THREE.Group();
    const alternator = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 24)),
      engineMat
    );
    alternator.rotation.z = Math.PI / 2;
    alternator.position.set(0.16, 0.44, 0);
    alternator.castShadow = true;
    engineGroup.add(alternator);

    const engineBlock = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.34, 0.32, 0.34)),
      cageMat
    );
    engineBlock.position.set(-0.22, 0.45, 0);
    engineBlock.castShadow = true;
    engineGroup.add(engineBlock);
    group.add(engineGroup);
    registerPart(parts, engineGroup, new THREE.Vector3(0, 0, -0.15));

    // Front Control Panel
    const controlPanel = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.66, 0.28, 0.04)),
      panelMat
    );
    controlPanel.position.set(0.04, 0.56, 0.34);
    controlPanel.castShadow = true;
    group.add(controlPanel);
    registerPart(parts, controlPanel, new THREE.Vector3(0, 0.05, 0.38));

    // Twin Wheels & Support Feet
    const wheelsGroup = new THREE.Group();
    const tireGeo = trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.075, 24));
    tireGeo.rotateX(Math.PI / 2);
    const hubGeo = trackGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.085, 18));
    hubGeo.rotateX(Math.PI / 2);

    for (const wz of [-0.41, 0.41]) {
      const tire = new THREE.Mesh(tireGeo, rubberMat);
      tire.position.set(-0.42, 0.16, wz);
      tire.castShadow = true;
      const hub = new THREE.Mesh(hubGeo, orangeTankMat);
      hub.position.set(-0.42, 0.16, wz);
      wheelsGroup.add(tire, hub);
    }

    const footGeo = trackGeo(new THREE.BoxGeometry(0.1, 0.18, 0.08));
    for (const fz of [-0.32, 0.32]) {
      const foot = new THREE.Mesh(footGeo, rubberMat);
      foot.position.set(0.46, 0.09, fz);
      foot.castShadow = true;
      wheelsGroup.add(foot);
    }
    group.add(wheelsGroup);
    registerPart(parts, wheelsGroup, new THREE.Vector3(-0.2, -0.15, 0));

    return {
      group,
      parts,
      recommendedCamera: {
        position: new THREE.Vector3(1.85, 1.35, 1.95),
        target: new THREE.Vector3(0, 0.5, 0),
      },
      title: 'Portable Frame Generator with Wheel Kit',
      dimensionsNote: 'Steel roll cage · Electric/recoil start · Twin transport wheels',
      dispose: () => {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
      },
    };
  }

  if (key === 'led_kit') {
    const blackMetal = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.45, metalness: 0.7 })
    );
    const standMetal = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.35, metalness: 0.85 })
    );
    const orangeKnob = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35, metalness: 0.2 })
    );
    const ledTex = createLedMatrixTexture(maxAnisotropy);
    textures.push(ledTex);
    const ledFaceMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: ledTex,
        emissive: new THREE.Color(0xfbbf24),
        emissiveMap: ledTex,
        emissiveIntensity: 0.9,
        roughness: 0.25,
      })
    );

    // Light Stand
    const standGroup = new THREE.Group();
    const mast = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.025, 0.03, 1.55, 16)),
      standMetal
    );
    mast.position.y = 0.85;
    mast.castShadow = true;
    standGroup.add(mast);

    const legGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.014, 0.78, 12));
    for (let i = 0; i < 3; i++) {
      const legWrap = new THREE.Group();
      legWrap.position.y = 0.48;
      legWrap.rotation.y = (i * Math.PI * 2) / 3;
      const leg = new THREE.Mesh(legGeo, standMetal);
      leg.position.set(0, -0.24, 0.26);
      leg.rotation.x = 0.8;
      leg.castShadow = true;
      legWrap.add(leg);
      standGroup.add(legWrap);
    }
    group.add(standGroup);
    registerPart(parts, standGroup, new THREE.Vector3(0, -0.25, 0));

    // U-Yoke Bracket
    const yokeGroup = new THREE.Group();
    yokeGroup.position.set(0, 1.72, 0);
    const yokeBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.7, 0.04, 0.06)), standMetal);
    yokeBase.position.y = -0.18;
    const yokeL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.38, 0.06)), standMetal);
    yokeL.position.set(-0.33, 0, 0);
    const yokeR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.38, 0.06)), standMetal);
    yokeR.position.set(0.33, 0, 0);
    const knobL = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 14)), orangeKnob);
    knobL.rotation.z = Math.PI / 2;
    knobL.position.set(-0.37, 0.12, 0);
    const knobR = knobL.clone();
    knobR.position.set(0.37, 0.12, 0);
    yokeGroup.add(yokeBase, yokeL, yokeR, knobL, knobR);
    group.add(yokeGroup);
    registerPart(parts, yokeGroup, new THREE.Vector3(0, 0.1, 0));

    // LED Panel Housing & Face
    const panelGroup = new THREE.Group();
    panelGroup.position.set(0, 1.84, 0);
    const housing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.58, 0.42, 0.09)),
      blackMetal
    );
    housing.castShadow = true;
    const ledFace = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.52, 0.36)),
      ledFaceMat
    );
    ledFace.position.z = 0.047;
    panelGroup.add(housing, ledFace);
    group.add(panelGroup);
    registerPart(parts, panelGroup, new THREE.Vector3(0, 0.25, 0));

    // 4 Hinged Barn Doors
    const barnDoors = new THREE.Group();
    barnDoors.position.set(0, 1.84, 0.05);
    const topDoor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.2, 0.015)), blackMetal);
    topDoor.position.set(0, 0.29, 0.08);
    topDoor.rotation.x = -0.45;
    const botDoor = topDoor.clone();
    botDoor.position.set(0, -0.29, 0.08);
    botDoor.rotation.x = 0.45;
    const leftDoor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.4, 0.015)), blackMetal);
    leftDoor.position.set(-0.37, 0, 0.08);
    leftDoor.rotation.y = 0.45;
    const rightDoor = leftDoor.clone();
    rightDoor.position.set(0.37, 0, 0.08);
    rightDoor.rotation.y = -0.45;
    barnDoors.add(topDoor, botDoor, leftDoor, rightDoor);
    group.add(barnDoors);
    registerPart(parts, barnDoors, new THREE.Vector3(0, 0.25, 0.42));

    return {
      group,
      parts,
      recommendedCamera: {
        position: new THREE.Vector3(2.1, 1.85, 2.5),
        target: new THREE.Vector3(0, 1.25, 0),
      },
      title: 'Bi-Color Studio LED Panel & Barn Doors',
      dimensionsNote: '600-LED array · Adjustable yoke · Telescoping stand',
      dispose: () => {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
      },
    };
  }

  // canopy_setup
  const pvcWhite = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.65,
      metalness: 0.02,
      side: THREE.DoubleSide,
    })
  );
  const valanceOrange = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.62, metalness: 0.05 })
  );
  const steelPoleMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.85 })
  );
  const tableClothMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.78, metalness: 0.02 })
  );
  const chairMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.05 })
  );

  // 4 Steel Corner Poles & Frame
  const frameGroup = new THREE.Group();
  const poleGeo = trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 2.1, 12));
  for (const [px, pz] of [
    [-1.4, -1.4],
    [1.4, -1.4],
    [-1.4, 1.4],
    [1.4, 1.4],
  ]) {
    const pole = new THREE.Mesh(poleGeo, steelPoleMat);
    pole.position.set(px, 1.05, pz);
    pole.castShadow = true;
    frameGroup.add(pole);
  }
  const barGeo = trackGeo(new THREE.BoxGeometry(2.8, 0.05, 0.05));
  for (const bz of [-1.4, 1.4]) {
    const bar = new THREE.Mesh(barGeo, steelPoleMat);
    bar.position.set(0, 2.08, bz);
    frameGroup.add(bar);
  }
  group.add(frameGroup);
  registerPart(parts, frameGroup, new THREE.Vector3(0, 0.1, 0));

  // Pagoda Canopy Roof
  const roofGroup = new THREE.Group();
  const roofGeo = trackGeo(new THREE.ConeGeometry(2.05, 1.15, 4));
  roofGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(roofGeo, pvcWhite);
  roof.position.y = 2.68;
  roof.castShadow = true;
  roof.receiveShadow = true;
  roofGroup.add(roof);

  const valanceGeo = trackGeo(new THREE.BoxGeometry(2.86, 0.16, 2.86));
  const valance = new THREE.Mesh(valanceGeo, valanceOrange);
  valance.position.y = 2.05;
  roofGroup.add(valance);
  group.add(roofGroup);
  registerPart(parts, roofGroup, new THREE.Vector3(0, 0.55, 0));

  // Event Table & Chairs underneath
  const furnitureGroup = new THREE.Group();
  const tableTop = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.5, 0.08, 0.78)),
    tableClothMat
  );
  tableTop.position.y = 0.74;
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  furnitureGroup.add(tableTop);

  const tableSkirt = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.42, 0.7, 0.7)),
    tableClothMat
  );
  tableSkirt.position.y = 0.35;
  tableSkirt.castShadow = true;
  furnitureGroup.add(tableSkirt);

  const seatGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.06, 0.38));
  const backGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.44, 0.06));
  const legChairGeo = trackGeo(new THREE.BoxGeometry(0.05, 0.42, 0.05));

  const chairCoords: Array<[number, number, number]> = [
    [-0.42, -0.68, 0],
    [0.42, -0.68, 0],
    [-0.42, 0.68, Math.PI],
    [0.42, 0.68, Math.PI],
  ];

  for (const [cx, cz, rotY] of chairCoords) {
    const chair = new THREE.Group();
    chair.position.set(cx, 0, cz);
    chair.rotation.y = rotY;
    const seat = new THREE.Mesh(seatGeo, chairMat);
    seat.position.y = 0.44;
    seat.castShadow = true;
    const back = new THREE.Mesh(backGeo, chairMat);
    back.position.set(0, 0.66, -0.16);
    back.castShadow = true;
    chair.add(seat, back);
    for (const [lx, lz] of [
      [-0.15, -0.15],
      [0.15, -0.15],
      [-0.15, 0.15],
      [0.15, 0.15],
    ]) {
      const cleg = new THREE.Mesh(legChairGeo, chairMat);
      cleg.position.set(lx, 0.21, lz);
      chair.add(cleg);
    }
    furnitureGroup.add(chair);
  }
  group.add(furnitureGroup);
  registerPart(parts, furnitureGroup, new THREE.Vector3(0, -0.15, 0));

  return {
    group,
    parts,
    recommendedCamera: {
      position: new THREE.Vector3(3.6, 2.5, 4.1),
      target: new THREE.Vector3(0, 1.25, 0),
    },
    title: 'High-Peak Canopy Tent, Event Table & Chairs',
    dimensionsNote: 'Pagoda steel frame · Weatherproof PVC top · Banquet layout',
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
