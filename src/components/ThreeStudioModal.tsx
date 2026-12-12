/**
 * ThreeStudioModal - Full-Screen Viewport-First 3D Interactive Studio
 * Features the Networking & Data Flow 3D Ecosystem:
 * - 100% Unobstructed central 3D viewport
 * - Unified collapsible bottom control dock
 * - Exploded-view slider separating laptop, cloud gateway, switch, router, database, and firewall
 * - Material finish presets (Cyber, Dark, Cobalt, Wireframe)
 * - Camera perspective presets (Front Screen, Angled Topology, Top-Down, Node Detail)
 * - Smooth exponential damping on camera & manual 360° drag orbit
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { X, Eye, EyeOff, Camera, Layers, Palette, RefreshCw } from 'lucide-react';

interface ThreeStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

type FinishMode = 'cyber' | 'obsidian' | 'cobalt' | 'wireframe';
type CameraView = 'front' | 'angled' | 'top' | 'detail';

function createStudioNetworkTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#07111e';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#040913';
    ctx.fillRect(0, 0, width, 48);

    const dots = ['#ff5f56', '#ffbd2e', '#27c93f'];
    dots.forEach((color, i) => {
      ctx.beginPath();
      ctx.arc(28 + i * 22, 24, 6, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    ctx.font = 'bold 16px "SF Mono", monospace';
    ctx.fillStyle = '#00F3FF';
    ctx.fillText('⚡ NETWORKING_TOPOLOGY_INSPECTOR  •  NITISH_KUMAR', 110, 32);

    // Left Code Column
    const codeLines = [
      { text: '// Nitish Kumar · BCA & Networking Technologies', color: '#64748b' },
      { text: 'topology = NetworkArchitecture()', color: '#c084fc' },
      { text: 'topology.attach_node("Cloud Gateway", type="AWS_S3")', color: '#38bdf8' },
      { text: 'topology.attach_node("Core Switch", type="L3_Managed")', color: '#4ade80' },
      { text: 'topology.attach_node("Wi-Fi Router", type="802.11ax")', color: '#facc15' },
      { text: 'topology.attach_node("Database Cluster", type="PostgreSQL")', color: '#fb923c' },
      { text: 'topology.attach_node("Firewall Shield", type="ZeroTrust")', color: '#00F3FF' },
      { text: '', color: '#fff' },
      { text: 'status: 100% HEALTHY · 0 PACKET LOSS · 10Gbps', color: '#22c55e' },
    ];

    codeLines.forEach((cl, idx) => {
      ctx.fillStyle = cl.color;
      ctx.font = 'bold 15px "SF Mono", monospace';
      ctx.fillText(cl.text, 50, 100 + idx * 34);
    });

    // Right Mini World Map outline
    ctx.strokeStyle = '#00F3FF';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(550, 70, 420, 480);

    ctx.fillStyle = 'rgba(0, 243, 255, 0.2)';
    ctx.beginPath();
    ctx.roundRect(600, 120, 120, 90, 15);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(750, 110, 160, 120, 20);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 14px "SF Mono", monospace';
    ctx.fillStyle = '#00F3FF';
    ctx.fillText('GLOBAL FIBER ROUTING MATRIX', 570, 100);

    ctx.fillStyle = '#040913';
    ctx.fillRect(0, height - 36, width, 36);
    ctx.font = '12px monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('INSPECTION ENGINE ACTIVE  •  PBR SHADERS LOADED  •  60 FPS', 30, height - 14);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const ThreeStudioModal: React.FC<ThreeStudioModalProps> = ({
  isOpen,
  onClose,
  isDarkMode,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isControlsCollapsed, setIsControlsCollapsed] = useState(false);
  const [explodedAmount, setExplodedAmount] = useState(0);
  const [finishMode, setFinishMode] = useState<FinishMode>('cyber');
  const [cameraView, setCameraView] = useState<CameraView>('angled');
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  const targetExplodeRef = useRef(0);
  const currentExplodeRef = useRef(0);
  const targetCamPosRef = useRef(new THREE.Vector3(3.8, 2.6, 5.0));
  const currentCamPosRef = useRef(new THREE.Vector3(3.8, 2.6, 5.0));
  const autoRotateRef = useRef(true);

  useEffect(() => {
    targetExplodeRef.current = explodedAmount;
  }, [explodedAmount]);

  useEffect(() => {
    autoRotateRef.current = isAutoRotating;
  }, [isAutoRotating]);

  // Keyboard accessibility: Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (cameraView === 'front') {
      targetCamPosRef.current.set(0, 1.2, 4.2);
    } else if (cameraView === 'angled') {
      targetCamPosRef.current.set(3.8, 2.6, 5.0);
    } else if (cameraView === 'top') {
      targetCamPosRef.current.set(0, 6.2, 1.2);
    } else if (cameraView === 'detail') {
      targetCamPosRef.current.set(0, 0.8, 2.6);
    }
  }, [cameraView]);

  useEffect(() => {
    if (!isOpen) return;

    const container = mountRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const bgColor = isDarkMode ? 0x070c16 : 0xf4f1e8;
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.Fog(bgColor, 12, 34);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.copy(targetCamPosRef.current);
    currentCamPosRef.current.copy(targetCamPosRef.current);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const keyLight = new THREE.DirectionalLight(0x00f3ff, 2.8);
    keyLight.position.set(5, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffa133, 2.0);
    fillLight.position.set(-6, 4, 3);
    scene.add(fillLight);

    const hemiLight = new THREE.HemisphereLight(0x00f3ff, 0x090f19, 1.2);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, -0.3, 0);
    scene.add(rootGroup);

    interface PartItem {
      mesh: THREE.Mesh | THREE.Group;
      basePos: THREE.Vector3;
      explodeDir: THREE.Vector3;
      type: string;
    }

    const parts: PartItem[] = [];

    // 1. Central Pedestal
    const pedestalGeo = new THREE.CylinderGeometry(1.8, 1.95, 0.16, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x111927,
      roughness: 0.35,
      metalness: 0.85,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, -0.1, 0);
    rootGroup.add(pedestal);
    parts.push({
      mesh: pedestal,
      basePos: new THREE.Vector3(0, -0.1, 0),
      explodeDir: new THREE.Vector3(0, -1.2, 0),
      type: 'pedestal',
    });

    // 2. Laptop Base
    const laptopBaseGeo = new THREE.BoxGeometry(1.8, 0.06, 1.25);
    const laptopChassisMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.25,
    });
    const laptopBase = new THREE.Mesh(laptopBaseGeo, laptopChassisMat);
    laptopBase.position.set(0, 0.05, 0.1);
    rootGroup.add(laptopBase);
    parts.push({
      mesh: laptopBase,
      basePos: new THREE.Vector3(0, 0.05, 0.1),
      explodeDir: new THREE.Vector3(0, -0.4, 0),
      type: 'laptopBase',
    });

    // 3. Laptop Lid & Screen
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.08, -0.55);
    rootGroup.add(lidGroup);

    const lidShellGeo = new THREE.BoxGeometry(1.8, 1.15, 0.04);
    const lidShell = new THREE.Mesh(lidShellGeo, laptopChassisMat);
    lidShell.position.set(0, 0.58, 0);
    lidGroup.add(lidShell);

    const screenGeo = new THREE.PlaneGeometry(1.7, 1.05);
    const screenTex = createStudioNetworkTexture();
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0.58, 0.025);
    lidGroup.add(screenMesh);

    lidGroup.rotation.x = 0.25;
    parts.push({
      mesh: lidGroup,
      basePos: new THREE.Vector3(0, 0.08, -0.55),
      explodeDir: new THREE.Vector3(0, 0.8, -0.6),
      type: 'screen',
    });

    // 4. Cloud Node (Top Center)
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(0, 0.4, -1.6);
    rootGroup.add(cloudGroup);

    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0x0070f3,
      emissive: 0x004db8,
      emissiveIntensity: 0.4,
    });
    cloudGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 24), cloudMat));
    const clLeft = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 20), cloudMat);
    clLeft.position.set(-0.25, -0.04, 0);
    const clRight = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 20), cloudMat);
    clRight.position.set(0.25, -0.04, 0);
    cloudGroup.add(clLeft, clRight);

    parts.push({
      mesh: cloudGroup,
      basePos: new THREE.Vector3(0, 0.4, -1.6),
      explodeDir: new THREE.Vector3(0, 1.2, -1.2),
      type: 'cloud',
    });

    // 5. Network Switch (Left)
    const switchBoxGeo = new THREE.BoxGeometry(0.8, 0.2, 0.5);
    const switchBox = new THREE.Mesh(switchBoxGeo, new THREE.MeshStandardMaterial({ color: 0x0f1c2d, metalness: 0.8 }));
    switchBox.position.set(-1.8, 0.1, -0.5);
    rootGroup.add(switchBox);
    parts.push({
      mesh: switchBox,
      basePos: new THREE.Vector3(-1.8, 0.1, -0.5),
      explodeDir: new THREE.Vector3(-1.4, 0.4, -0.5),
      type: 'switch',
    });

    // 6. Wi-Fi Router (Bottom Left)
    const routerBodyGeo = new THREE.CylinderGeometry(0.35, 0.38, 0.14, 32);
    const routerBody = new THREE.Mesh(routerBodyGeo, new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 }));
    routerBody.position.set(-1.6, 0.0, 1.0);
    rootGroup.add(routerBody);
    parts.push({
      mesh: routerBody,
      basePos: new THREE.Vector3(-1.6, 0.0, 1.0),
      explodeDir: new THREE.Vector3(-1.4, 0.2, 1.2),
      type: 'router',
    });

    // 7. Database Stack (Right)
    const dbCylGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.35, 32);
    const dbStack = new THREE.Mesh(dbCylGeo, new THREE.MeshStandardMaterial({ color: 0x162235, metalness: 0.9 }));
    dbStack.position.set(1.8, 0.1, -0.5);
    rootGroup.add(dbStack);
    parts.push({
      mesh: dbStack,
      basePos: new THREE.Vector3(1.8, 0.1, -0.5),
      explodeDir: new THREE.Vector3(1.4, 0.4, -0.5),
      type: 'database',
    });

    // 8. Firewall & Shield (Bottom Right)
    const wallGeo = new THREE.BoxGeometry(0.65, 0.35, 0.1);
    const wallMesh = new THREE.Mesh(wallGeo, new THREE.MeshStandardMaterial({ color: 0x1a2b42, roughness: 0.5 }));
    wallMesh.position.set(1.6, 0.0, 1.0);
    rootGroup.add(wallMesh);
    parts.push({
      mesh: wallMesh,
      basePos: new THREE.Vector3(1.6, 0.0, 1.0),
      explodeDir: new THREE.Vector3(1.4, 0.2, 1.2),
      type: 'firewall',
    });

    // Mouse drag rotation controls
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };
    const targetRotation = { x: 0.32, y: -0.38 };
    const currentRotation = { x: 0.32, y: -0.38 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;
      targetRotation.y += deltaX * 0.008;
      targetRotation.x = Math.max(-0.2, Math.min(0.8, targetRotation.x + deltaY * 0.008));
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      currentCamPosRef.current.lerp(targetCamPosRef.current, 0.06);
      camera.position.copy(currentCamPosRef.current);
      camera.lookAt(0, 0.3, 0);

      if (autoRotateRef.current && !isDragging) {
        targetRotation.y += delta * 0.3;
      }

      currentRotation.x += (targetRotation.x - currentRotation.x) * 0.08;
      currentRotation.y += (targetRotation.y - currentRotation.y) * 0.08;
      rootGroup.rotation.x = currentRotation.x;
      rootGroup.rotation.y = currentRotation.y;

      currentExplodeRef.current += (targetExplodeRef.current - currentExplodeRef.current) * 0.1;
      const explode = currentExplodeRef.current;

      parts.forEach((p) => {
        p.mesh.position.copy(p.basePos).addScaledVector(p.explodeDir, explode);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (container.contains(dom)) container.removeChild(dom);
      renderer.dispose();
    };
  }, [isOpen, isDarkMode]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-md">
      {/* Top Header */}
      <div className="absolute top-4 left-6 right-6 flex items-center justify-between z-10 pointer-events-none">
        <div className="flex items-center space-x-3 pointer-events-auto bg-[#101827]/80 backdrop-blur-md border border-[#22324A] px-4 py-2 rounded-full">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00F3FF] animate-pulse"></span>
          <span className="text-white text-xs font-mono font-semibold">
            3D Networking &amp; Data Flow Studio · Nitish Kumar
          </span>
        </div>

        <button
          onClick={onClose}
          className="pointer-events-auto p-2 rounded-full bg-[#101827]/80 hover:bg-[#1E2C42] border border-[#22324A] text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 3D Viewport */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Bottom Floating Control Dock */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl z-10">
        <div className="flex justify-end mb-2">
          <button
            onClick={() => setIsControlsCollapsed(!isControlsCollapsed)}
            className="px-3 py-1 bg-[#101827]/90 border border-[#22324A] text-xs font-mono text-[#94A3B8] hover:text-white rounded-lg flex items-center space-x-1.5 transition-colors"
          >
            {isControlsCollapsed ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{isControlsCollapsed ? 'Show Controls' : 'Hide Controls'}</span>
          </button>
        </div>

        {!isControlsCollapsed && (
          <div className="bg-[#101827]/95 border border-[#22324A] rounded-2xl p-4 shadow-2xl backdrop-blur-md">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              {/* Exploded View Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold flex items-center space-x-1 text-white">
                    <Layers className="w-3.5 h-3.5 text-[#00F3FF]" />
                    <span>Exploded View</span>
                  </span>
                  <span className="font-mono text-[#8E9BB0]">
                    {Math.round(explodedAmount * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={explodedAmount}
                  onChange={(e) => setExplodedAmount(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-[#1E2C42] rounded-lg appearance-none cursor-pointer accent-[#00F3FF]"
                />
              </div>

              {/* Material Finish Swatches */}
              <div className="space-y-1.5">
                <div className="text-xs font-semibold flex items-center space-x-1 text-white">
                  <Palette className="w-3.5 h-3.5 text-[#00F3FF]" />
                  <span>Finish</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  {(['cyber', 'obsidian', 'cobalt', 'wireframe'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFinishMode(f)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                        finishMode === f
                          ? 'bg-[#00F3FF] text-black font-bold shadow-xs'
                          : 'bg-[#152136] text-[#94A3B8] hover:bg-[#1E2C42]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Camera Presets */}
              <div className="space-y-1.5">
                <div className="text-xs font-semibold flex items-center space-x-1 text-white">
                  <Camera className="w-3.5 h-3.5 text-[#00F3FF]" />
                  <span>Camera View</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  {(['front', 'angled', 'top', 'detail'] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setCameraView(c)}
                      className={`px-2 py-1 text-xs rounded-md font-medium transition-colors ${
                        cameraView === c
                          ? 'bg-[#00F3FF] text-black font-bold shadow-xs'
                          : 'bg-[#152136] text-[#94A3B8] hover:bg-[#1E2C42]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Orbit Toggle */}
              <div className="flex md:justify-end items-center">
                <button
                  onClick={() => setIsAutoRotating((prev) => !prev)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors border ${
                    isAutoRotating
                      ? 'border-[#00F3FF] bg-[#00F3FF]/15 text-[#00F3FF]'
                      : 'border-[#22324A] bg-[#152136] text-[#8E9BB0]'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAutoRotating ? 'text-[#00F3FF]' : ''}`} />
                  <span>{isAutoRotating ? 'Orbit Active' : 'Orbit Paused'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
