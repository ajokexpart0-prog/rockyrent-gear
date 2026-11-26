import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Sun, Moon } from 'lucide-react';
import { buildProceduralEquipmentModel, ProceduralModelResult } from '../three/buildEquipmentModels';
import { Model3DKey } from '../types/rental';

interface ThreeGearInspectorProps {
  initialModel?: Model3DKey;
  compact?: boolean;
}

const _camTargetPos = new THREE.Vector3();
const _orbitTarget = new THREE.Vector3();

const MODEL_OPTIONS: Array<{ key: Model3DKey; label: string }> = [
  { key: 'pa_speaker', label: 'PA Speaker' },
  { key: 'generator', label: 'Generator' },
  { key: 'led_kit', label: 'LED Light' },
  { key: 'canopy_setup', label: 'Canopy & Chairs' },
];

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createRadialContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.52)');
  grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.22)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const ThreeGearInspector: React.FC<ThreeGearInspectorProps> = ({
  initialModel = 'pa_speaker',
  compact = false,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedModel, setSelectedModel] = useState<Model3DKey>(initialModel);
  const [explodeAmount, setExplodeAmount] = useState<number>(0);
  const [lightingMode, setLightingMode] = useState<'daylight' | 'stage'>('daylight');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [modelMeta, setModelMeta] = useState<{ title: string; note: string }>({
    title: 'Professional 15" Active PA Speaker & Tripod',
    note: 'Drag to orbit · Scroll to zoom · Use dock to inspect parts',
  });

  // Refs synced to Three.js without re-creating renderer
  const targetExplodeRef = useRef<number>(0);
  const currentExplodeRef = useRef<number>(0);
  const selectedModelRef = useRef<Model3DKey>(initialModel);
  const lightingModeRef = useRef<'daylight' | 'stage'>('daylight');
  const cameraResetTriggerRef = useRef<number>(0);

  const sceneActionsRef = useRef<{
    loadModel: (key: Model3DKey) => void;
    applyLighting: (mode: 'daylight' | 'stage') => void;
    resetCamera: () => void;
    requestRender: () => void;
  } | null>(null);

  useEffect(() => {
    setSelectedModel(initialModel);
    selectedModelRef.current = initialModel;
    sceneActionsRef.current?.loadModel(initialModel);
  }, [initialModel]);

  useEffect(() => {
    targetExplodeRef.current = explodeAmount;
    sceneActionsRef.current?.requestRender();
  }, [explodeAmount]);

  useEffect(() => {
    lightingModeRef.current = lightingMode;
    sceneActionsRef.current?.applyLighting(lightingMode);
    sceneActionsRef.current?.requestRender();
  }, [lightingMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const daylightBg = new THREE.Color(0xf1f3f5);
    const stageBg = new THREE.Color(0x18181b);
    scene.background = daylightBg.clone();
    scene.fog = new THREE.Fog(daylightBg.getHex(), 9, 24);

    // Procedural RoomEnvironment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(2.4, 2.0, 2.7);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.4;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(0, 1.15, 0);

    // Three-point studio lighting + cool HemisphereLight fill
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x78716c, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.1);
    keyLight.position.set(4.5, 6.5, 4.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    const d = 4.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.85);
    rimLight.position.set(-4, 3.5, -4);
    scene.add(rimLight);

    // Subtle warehouse floor + radial contact shadow plane
    const floorGeo = new THREE.PlaneGeometry(32, 32);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      roughness: 0.86,
      metalness: 0.04,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const shadowTex = createRadialContactShadowTexture();
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const contactShadowGeo = new THREE.PlaneGeometry(3.4, 3.4);
    const contactShadowPlane = new THREE.Mesh(contactShadowGeo, contactShadowMat);
    contactShadowPlane.rotation.x = -Math.PI / 2;
    contactShadowPlane.position.y = 0.015;
    scene.add(contactShadowPlane);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    let activeModel: ProceduralModelResult | null = null;
    let cameraAnimating = false;
    const clock = new THREE.Clock();

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function loadModel(key: Model3DKey) {
      if (activeModel) {
        scene.remove(activeModel.group);
        activeModel.dispose();
        activeModel = null;
      }
      activeModel = buildProceduralEquipmentModel(key, maxAnisotropy);
      scene.add(activeModel.group);

      _camTargetPos.copy(activeModel.recommendedCamera.position);
      _orbitTarget.copy(activeModel.recommendedCamera.target);
      cameraAnimating = true;

      setModelMeta({
        title: activeModel.title,
        note: activeModel.dimensionsNote,
      });

      contactShadowPlane.scale.setScalar(key === 'canopy_setup' ? 1.55 : 0.95);
      requestRender();
    }

    function applyLighting(mode: 'daylight' | 'stage') {
      if (mode === 'daylight') {
        scene.background = daylightBg.clone();
        if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(daylightBg);
        floorMat.color.setHex(0xe5e7eb);
        hemiLight.intensity = 0.72;
        keyLight.color.setHex(0xfff1e0);
        keyLight.intensity = 2.1;
        rimLight.color.setHex(0x93c5fd);
        rimLight.intensity = 0.85;
      } else {
        scene.background = stageBg.clone();
        if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(stageBg);
        floorMat.color.setHex(0x27272a);
        hemiLight.intensity = 0.35;
        keyLight.color.setHex(0xfdba74);
        keyLight.intensity = 2.3;
        rimLight.color.setHex(0x60a5fa);
        rimLight.intensity = 1.45;
      }
    }

    function resetCamera() {
      if (!activeModel) return;
      _camTargetPos.copy(activeModel.recommendedCamera.position);
      _orbitTarget.copy(activeModel.recommendedCamera.target);
      cameraAnimating = true;
      requestRender();
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const delta = Math.min(clock.getDelta(), 0.08);

        let needsMoreFrames = false;

        // Smooth exploded assembly transition
        const diffExplode = Math.abs(targetExplodeRef.current - currentExplodeRef.current);
        if (diffExplode > 0.002) {
          currentExplodeRef.current = isSoftwareGl
            ? targetExplodeRef.current
            : THREE.MathUtils.damp(currentExplodeRef.current, targetExplodeRef.current, 9, delta);
          if (!isSoftwareGl && Math.abs(targetExplodeRef.current - currentExplodeRef.current) > 0.002) {
            needsMoreFrames = true;
          } else {
            currentExplodeRef.current = targetExplodeRef.current;
          }
        }

        if (activeModel) {
          for (const part of activeModel.parts) {
            part.obj.position
              .copy(part.basePos)
              .addScaledVector(part.explodeOffset, currentExplodeRef.current);
          }
        }

        // Smooth camera preset transition
        if (cameraAnimating) {
          if (isSoftwareGl) {
            camera.position.copy(_camTargetPos);
            controls.target.copy(_orbitTarget);
            cameraAnimating = false;
          } else {
            camera.position.x = THREE.MathUtils.damp(camera.position.x, _camTargetPos.x, 7, delta);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, _camTargetPos.y, 7, delta);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, _camTargetPos.z, 7, delta);
            controls.target.x = THREE.MathUtils.damp(controls.target.x, _orbitTarget.x, 7, delta);
            controls.target.y = THREE.MathUtils.damp(controls.target.y, _orbitTarget.y, 7, delta);
            controls.target.z = THREE.MathUtils.damp(controls.target.z, _orbitTarget.z, 7, delta);
            if (
              camera.position.distanceTo(_camTargetPos) < 0.02 &&
              controls.target.distanceTo(_orbitTarget) < 0.02
            ) {
              camera.position.copy(_camTargetPos);
              controls.target.copy(_orbitTarget);
              cameraAnimating = false;
            } else {
              needsMoreFrames = true;
            }
          }
        }

        const controlsChanged = controls.update();
        if (controlsChanged && controls.enableDamping) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const onControlsStart = () => {
      cameraAnimating = false;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    sceneActionsRef.current = {
      loadModel,
      applyLighting,
      resetCamera,
      requestRender,
    };

    loadModel(selectedModelRef.current);
    applyLighting(lightingModeRef.current);
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!mountRef.current || disposed) return;
      const w = Math.max(mountRef.current.clientWidth, 300);
      const h = Math.max(mountRef.current.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      if (activeModel) activeModel.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      contactShadowGeo.dispose();
      contactShadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  const handleModelSelect = (key: Model3DKey) => {
    setSelectedModel(key);
    selectedModelRef.current = key;
    setExplodeAmount(0);
    targetExplodeRef.current = 0;
    sceneActionsRef.current?.loadModel(key);
  };

  const handleReset = () => {
    cameraResetTriggerRef.current += 1;
    setExplodeAmount(0);
    targetExplodeRef.current = 0;
    sceneActionsRef.current?.resetCamera();
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F1F3F5] ${
        compact ? 'h-[420px] sm:h-[480px]' : 'h-[480px] sm:h-[560px]'
      }`}
    >
      {/* Isolated WebGL Mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D view of ${modelMeta.title}`}
      />

      {contextLost && (
        <div className="absolute inset-0 bg-[#222222] text-white flex flex-col items-center justify-center p-6 text-center z-20">
          <p className="font-display font-bold text-lg mb-1">3D Preview Paused</p>
          <p className="text-sm text-gray-300">
            WebGL context was interrupted. Reload the page to restore the 3D inspector.
          </p>
        </div>
      )}

      {/* Minimal Top-Left Info Overlay (solid rgba, no backdrop-filter over WebGL) */}
      <div
        className="absolute top-3 left-3 z-10 pointer-events-none px-3.5 py-2 rounded-lg border border-white/15 text-white max-w-[85%]"
        style={{ backgroundColor: 'rgba(24, 24, 27, 0.86)' }}
      >
        <p className="font-display text-sm font-semibold leading-tight">{modelMeta.title}</p>
        <p className="text-[11px] text-gray-300 mt-0.5">{modelMeta.note}</p>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-[820px] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          className="px-3 py-1 rounded-t-lg text-[11px] font-medium text-white border border-b-0 border-white/15 inline-flex items-center gap-1 cursor-pointer"
          style={{ backgroundColor: 'rgba(24, 24, 27, 0.9)' }}
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div
            className="w-full rounded-xl border border-white/15 p-2.5 sm:px-4 sm:py-3 text-white flex flex-wrap items-center justify-between gap-3"
            style={{ backgroundColor: 'rgba(24, 24, 27, 0.92)' }}
          >
            {/* Equipment Model Selector */}
            <div className="flex items-center gap-1 flex-wrap">
              {MODEL_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleModelSelect(opt.key)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selectedModel === opt.key
                      ? 'bg-[#F97316] text-white'
                      : 'bg-white/10 text-gray-200 hover:bg-white/20'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Exploded / Setup Slider + Lighting + Reset */}
            <div className="flex items-center gap-3 flex-wrap">
              <label className="flex items-center gap-2 text-xs text-gray-200 whitespace-nowrap">
                <span>Inspect Parts</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeAmount}
                  onChange={(e) => setExplodeAmount(Number(e.target.value))}
                  className="w-20 sm:w-24 accent-[#F97316] cursor-pointer"
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  setLightingMode((m) => (m === 'daylight' ? 'stage' : 'daylight'))
                }
                className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                title="Switch lighting mode"
              >
                {lightingMode === 'daylight' ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Stage</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Daylight</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                title="Reset 3D camera"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
