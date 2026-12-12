/**
 * ThreeHeroSculpture - 3D Networking & Data Flow Ecosystem
 * Accurately models the user's reference image:
 * - Central raised double-ring glowing cyan/blue pedestal
 * - Sleek modern developer laptop with backlit keyboard, trackpad, and screen displaying:
 *     • Left: Live network configuration & code terminal
 *     • Right: Glowing cyan World Map with network nodes and routes
 * - 5 Connected Satellite Nodes on glowing circular pedestals:
 *     1. Top Center: 3D Blue Cloud with Up/Down transfer arrows (Cloud & Internet)
 *     2. Left: 3D Network Switch with routing symbol and glowing LED ports
 *     3. Bottom Left: White Wi-Fi Router with dual antennas and glowing Wi-Fi wave icon
 *     4. Right: 3-tier Database / Server storage stack with cyan LED rings
 *     5. Bottom Right: 3D Firewall brick barrier with Security Padlock Shield
 * - Glowing cyan fiber-optic data bus lines with animated moving data packets
 * - Subtle isometric floor grid
 * - Interactive tab switcher: [Networking], [Data / BCA], [Security], [3D Learning]
 * - Smooth mouse parallax tilt & 360° drag orbit
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Network, Database, ShieldCheck, Box } from 'lucide-react';

interface ThreeHeroSculptureProps {
  isDarkMode: boolean;
  onOpenStudio?: () => void;
}

export type NetworkCategory = 'networking' | 'data' | 'security' | 'learning';

// --- Procedural Canvas Texture Generators ---

/**
 * Creates the high-tech Laptop screen displaying code on the left and a world map on the right
 */
function createNetworkLaptopScreenTexture(category: NetworkCategory, isDark: boolean): THREE.CanvasTexture {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // 1. Dark Cyber Blue Screen Background
    ctx.fillStyle = '#07111e';
    ctx.fillRect(0, 0, width, height);

    // Subtle background grid
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Top Title Bar
    ctx.fillStyle = '#040913';
    ctx.fillRect(0, 0, width, 48);

    // Dots
    const dots = ['#ff5f56', '#ffbd2e', '#27c93f'];
    dots.forEach((color, i) => {
      ctx.beginPath();
      ctx.arc(28 + i * 22, 24, 6, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    ctx.font = 'bold 15px "SF Mono", monospace';
    ctx.fillStyle = '#00F3FF';
    ctx.fillText('NETWORK_TOPOLOGY_CORE  •  GLOBAL_DATA_FLOW', 110, 30);

    // Divider line between Code and World Map
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(470, 48);
    ctx.lineTo(470, height - 36);
    ctx.stroke();

    // 2. Left Column: Live Terminal / Script
    ctx.font = '13px "SF Mono", monospace';
    ctx.fillStyle = '#64748b';
    ctx.fillText('// NITISH KUMAR · NETWORK ARCHITECTURE', 30, 80);

    let lines: { text: string; color: string }[] = [];

    if (category === 'networking') {
      lines = [
        { text: 'interface GigabitEthernet0/1', color: '#c084fc' },
        { text: '  description WAN_Core_Uplink', color: '#94a3b8' },
        { text: '  ip address 192.168.1.10 255.255.255.0', color: '#38bdf8' },
        { text: '  ip route 0.0.0.0 0.0.0.0 192.168.1.1', color: '#4ade80' },
        { text: '  no shutdown', color: '#22c55e' },
        { text: '', color: '#fff' },
        { text: 'status: LIVE [10 Gbps High Throughput]', color: '#00F3FF' },
        { text: 'packet_loss: 0.00%  •  latency: 14ms', color: '#50fa7b' },
        { text: 'active_routes: 48  •  vlans: 8 [Active]', color: '#facc15' },
        { text: 'dns_primary: 8.8.8.8 · Cloud_Sync: OK', color: '#38bdf8' },
        { text: 'firewall_state: ENFORCED (Zero Trust)', color: '#22c55e' },
      ];
    } else if (category === 'data') {
      lines = [
        { text: 'import pandas as pd, numpy as np', color: '#c084fc' },
        { text: 'dataset = "bca_data_analysis.parquet"', color: '#38bdf8' },
        { text: 'df = pd.read_parquet(dataset)', color: '#94a3b8' },
        { text: 'accuracy = model.evaluate(df)', color: '#4ade80' },
        { text: '', color: '#fff' },
        { text: 'Model Accuracy: 98.7% [Trained]', color: '#00F3FF' },
        { text: 'BCA 2025 · Mangalayatan University', color: '#facc15' },
        { text: 'Status: Ready for Junior Roles & Interns', color: '#50fa7b' },
        { text: 'Data Pipelines: 14 Active Stream Jobs', color: '#38bdf8' },
      ];
    } else if (category === 'security') {
      lines = [
        { text: '# Kali Linux & Cyber Security Recon', color: '#64748b' },
        { text: 'nmap -sS -A -T4 192.168.1.0/24', color: '#c084fc' },
        { text: '[+] Port 443/TCP: Open (TLS 1.3)', color: '#22c55e' },
        { text: '[+] Port 22/TCP: Filtered (Key Auth)', color: '#22c55e' },
        { text: '[+] OWASP Headers: CSP, HSTS Active', color: '#00F3FF' },
        { text: '[+] Bug Bounty Audit: 0 Critical Flaws', color: '#50fa7b' },
        { text: 'DEFENSIVE SHIELD: 100% OPERATIONAL', color: '#38bdf8' },
      ];
    } else {
      lines = [
        { text: 'import * as THREE from "three";', color: '#c084fc' },
        { text: 'const scene = new THREE.Scene();', color: '#38bdf8' },
        { text: 'const networkFlow = new DataStream();', color: '#4ade80' },
        { text: 'scene.add(networkFlow.buildGrid());', color: '#facc15' },
        { text: '', color: '#fff' },
        { text: 'PBR Shaders: ACESFilmicToneMapping', color: '#00F3FF' },
        { text: 'Real-time 60 FPS WebGL Rendering', color: '#50fa7b' },
        { text: 'Continuous Practical Learning', color: '#38bdf8' },
      ];
    }

    lines.forEach((l, idx) => {
      ctx.fillStyle = l.color;
      ctx.font = 'bold 15px "SF Mono", monospace';
      ctx.fillText(l.text, 30, 115 + idx * 30);
    });

    // 3. Right Column: Glowing World Map & Network Node Topology
    const mapX = 490;
    const mapY = 70;
    const mapW = 500;
    const mapH = 500;

    // Map Header
    ctx.font = 'bold 13px "SF Mono", monospace';
    ctx.fillStyle = '#00F3FF';
    ctx.fillText('GLOBAL PACKET ROUTING MATRIX', mapX + 20, mapY + 20);

    // Draw stylized continents in cyan dots & shapes
    ctx.fillStyle = 'rgba(0, 243, 255, 0.22)';
    ctx.strokeStyle = '#00F3FF';
    ctx.lineWidth = 1.5;

    // North America
    ctx.beginPath();
    ctx.roundRect(mapX + 40, mapY + 60, 110, 90, [15, 30, 40, 10]);
    ctx.fill();
    ctx.stroke();

    // South America
    ctx.beginPath();
    ctx.roundRect(mapX + 110, mapY + 180, 70, 110, [10, 25, 45, 15]);
    ctx.fill();
    ctx.stroke();

    // Europe
    ctx.beginPath();
    ctx.roundRect(mapX + 220, mapY + 65, 80, 65, [15, 20, 10, 15]);
    ctx.fill();
    ctx.stroke();

    // Africa
    ctx.beginPath();
    ctx.roundRect(mapX + 220, mapY + 150, 85, 120, [15, 25, 35, 15]);
    ctx.fill();
    ctx.stroke();

    // Asia (Large)
    ctx.beginPath();
    ctx.roundRect(mapX + 310, mapY + 55, 140, 110, [25, 35, 20, 15]);
    ctx.fill();
    ctx.stroke();

    // India (Focal Node)
    ctx.fillStyle = 'rgba(255, 161, 51, 0.4)';
    ctx.strokeStyle = '#FFA133';
    ctx.beginPath();
    ctx.roundRect(mapX + 325, mapY + 175, 45, 55, [10, 20, 30, 10]);
    ctx.fill();
    ctx.stroke();

    // Australia
    ctx.fillStyle = 'rgba(0, 243, 255, 0.22)';
    ctx.strokeStyle = '#00F3FF';
    ctx.beginPath();
    ctx.roundRect(mapX + 380, mapY + 260, 65, 50, [15, 20, 15, 20]);
    ctx.fill();
    ctx.stroke();

    // Key Network Nodes (Glowing Dots)
    const nodes = [
      { x: mapX + 100, y: mapY + 100, label: 'US-EAST' },
      { x: mapX + 260, y: mapY + 95, label: 'EU-CENTRAL' },
      { x: mapX + 348, y: mapY + 195, label: 'INDIA-HOST', highlight: true },
      { x: mapX + 410, y: mapY + 110, label: 'ASIA-EAST' },
      { x: mapX + 145, y: mapY + 220, label: 'SA-NODE' },
    ];

    // Connection curved lines between nodes
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.75)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);

    nodes.forEach((n1, i) => {
      nodes.forEach((n2, j) => {
        if (i < j && (i === 2 || j === 2 || Math.abs(i - j) === 1)) {
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.quadraticCurveTo((n1.x + n2.x) / 2, (n1.y + n2.y) / 2 - 25, n2.x, n2.y);
          ctx.stroke();
        }
      });
    });
    ctx.setLineDash([]);

    // Draw node glowing circles
    nodes.forEach((node) => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.highlight ? 8 : 6, 0, Math.PI * 2);
      ctx.fillStyle = node.highlight ? '#FFA133' : '#00F3FF';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.font = 'bold 10px monospace';
      ctx.fillStyle = node.highlight ? '#FFA133' : '#94a3b8';
      ctx.fillText(node.label, node.x - 25, node.y + 18);
    });

    // Bottom Status Bar
    ctx.fillStyle = '#040913';
    ctx.fillRect(0, height - 36, width, 36);

    ctx.font = '12px monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('STATUS: FULL DUPLEX 10Gbps  •  MTU: 1500  •  CRC ERRORS: 0', 30, height - 14);

    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(width - 130, height - 18, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Data Flow: Optimal', width - 115, height - 14);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Creates texture for the keyboard with blue backlit keys
 */
function createBacklitKeyboardTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0a101b';
    ctx.fillRect(0, 0, width, height);

    const rows = 5;
    const cols = 14;
    const keyW = (width - 40) / cols;
    const keyH = (height - 30) / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (r === 4 && c >= 4 && c <= 9) {
          if (c === 4) {
            ctx.fillStyle = '#162338';
            ctx.roundRect(20 + c * keyW, 15 + r * keyH, keyW * 6 - 4, keyH - 4, 3);
            ctx.fill();
            ctx.strokeStyle = '#00f3ff';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          continue;
        }

        ctx.fillStyle = '#111b2b';
        ctx.roundRect(20 + c * keyW, 15 + r * keyH, keyW - 4, keyH - 4, 3);
        ctx.fill();

        ctx.strokeStyle = '#00f3ff26';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Top power LED strip
    ctx.fillStyle = '#00F3FF';
    ctx.fillRect(20, 8, width - 40, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Creates Wi-Fi Router top texture with broadcast wave symbol
 */
function createRouterTopTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, size, size);

    // Wi-Fi wave icon in vibrant cyan/blue
    ctx.strokeStyle = '#00b4d8';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';

    const cx = size / 2;
    const cy = size / 2 + 30;

    // Outer arc
    ctx.beginPath();
    ctx.arc(cx, cy, 60, Math.PI * 1.25, Math.PI * 1.75);
    ctx.stroke();

    // Middle arc
    ctx.beginPath();
    ctx.arc(cx, cy, 40, Math.PI * 1.25, Math.PI * 1.75);
    ctx.stroke();

    // Inner arc
    ctx.beginPath();
    ctx.arc(cx, cy, 20, Math.PI * 1.25, Math.PI * 1.75);
    ctx.stroke();

    // Dot
    ctx.fillStyle = '#00b4d8';
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Creates Network Switch top texture with routing arrows
 */
function createSwitchTopTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);

    // Central circular network routing symbol
    ctx.strokeStyle = '#00F3FF';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(128, 128, 60, 0, Math.PI * 2);
    ctx.stroke();

    // 4 Routing arrows in cross
    ctx.fillStyle = '#00F3FF';
    const directions = [
      { x: 128, y: 55, rot: 0 },
      { x: 201, y: 128, rot: Math.PI / 2 },
      { x: 128, y: 201, rot: Math.PI },
      { x: 55, y: 128, rot: -Math.PI / 2 },
    ];

    directions.forEach((d) => {
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rot);
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(8, 6);
      ctx.lineTo(-8, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Center node
    ctx.beginPath();
    ctx.arc(128, 128, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const ThreeHeroSculpture: React.FC<ThreeHeroSculptureProps> = ({
  isDarkMode,
  onOpenStudio,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<NetworkCategory>('networking');

  // References for live updates inside loop
  const screenMeshRef = useRef<THREE.Mesh | null>(null);
  const activeCategoryRef = useRef<NetworkCategory>('networking');
  const isDarkModeRef = useRef<boolean>(isDarkMode);

  // Mouse interaction
  const targetRotRef = useRef<{ x: number; y: number }>({ x: 0.32, y: -0.38 });
  const currentRotRef = useRef<{ x: number; y: number }>({ x: 0.32, y: -0.38 });
  const isDraggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    activeCategoryRef.current = activeCategory;
    if (screenMeshRef.current) {
      const mat = screenMeshRef.current.material as THREE.MeshBasicMaterial;
      if (mat && mat.map) {
        mat.map.dispose();
      }
      mat.map = createNetworkLaptopScreenTexture(activeCategory, isDarkModeRef.current);
      mat.needsUpdate = true;
    }
  }, [activeCategory]);

  useEffect(() => {
    isDarkModeRef.current = isDarkMode;
    if (screenMeshRef.current) {
      const mat = screenMeshRef.current.material as THREE.MeshBasicMaterial;
      if (mat && mat.map) {
        mat.map.dispose();
      }
      mat.map = createNetworkLaptopScreenTexture(activeCategoryRef.current, isDarkMode);
      mat.needsUpdate = true;
    }
  }, [isDarkMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId: number;
    let isVisible = true;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera: Isometric-like high 3/4 angle as in user reference image
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 3.4, 4.8);

    // 3. Renderer with ACESFilmicToneMapping
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDarkMode ? 1.25 : 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 4. Studio Environment Lighting
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 5. Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, isDarkMode ? 0.9 : 1.4);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0x00f3ff, isDarkMode ? 2.8 : 2.2);
    mainKeyLight.position.set(5, 7, 4);
    mainKeyLight.castShadow = true;
    scene.add(mainKeyLight);

    const softFillLight = new THREE.DirectionalLight(0xffffff, isDarkMode ? 1.5 : 1.2);
    softFillLight.position.set(-5, 4, 2);
    scene.add(softFillLight);

    const cyanRim = new THREE.PointLight(0x00f3ff, 2.5, 10);
    cyanRim.position.set(0, 1.2, 0);
    scene.add(cyanRim);

    // 6. Root Group
    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, -0.4, 0);
    scene.add(rootGroup);

    // --- Subtle Isometric Floor Plane Grid ---
    const floorGeo = new THREE.PlaneGeometry(8, 8, 20, 20);
    const floorMat = new THREE.MeshBasicMaterial({
      color: isDarkMode ? 0x09111e : 0xf1f5f9,
      wireframe: true,
      transparent: true,
      opacity: isDarkMode ? 0.12 : 0.25,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, -0.16, 0);
    rootGroup.add(floorMesh);

    // Helper: Build a circular glowing satellite pedestal
    const createPedestal = (radius: number, height: number, color = 0x00e5ff) => {
      const g = new THREE.Group();

      // Top surface
      const baseGeo = new THREE.CylinderGeometry(radius, radius * 1.05, height, 48);
      const baseMat = new THREE.MeshStandardMaterial({
        color: isDarkMode ? 0x0f1c2e : 0xffffff,
        metalness: 0.6,
        roughness: 0.2,
      });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.castShadow = true;
      base.receiveShadow = true;
      g.add(base);

      // Glowing Neon Ring around the pedestal rim
      const ringGeo = new THREE.TorusGeometry(radius * 1.02, 0.022, 12, 48);
      const ringMat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.8,
        roughness: 0.1,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = height * 0.45;
      g.add(ring);

      return g;
    };

    // --- 7. CENTRAL LAPTOP PEDESTAL ---
    const centralPedestal = new THREE.Group();
    rootGroup.add(centralPedestal);

    const centerBase = createPedestal(1.4, 0.14, 0x00f3ff);
    centerBase.position.set(0, -0.07, 0);
    centralPedestal.add(centerBase);

    // Inner glowing ring
    const innerRingGeo = new THREE.TorusGeometry(1.15, 0.015, 12, 48);
    const innerRingMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = 0.005;
    centralPedestal.add(innerRing);

    // --- 8. CENTRAL DEVELOPER LAPTOP (MacBook Pro aesthetic) ---
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, 0.02, 0.1);
    // Isometric angle ~-18 degrees
    laptopGroup.rotation.y = -0.25;
    centralPedestal.add(laptopGroup);

    const aluminumMat = new THREE.MeshStandardMaterial({
      color: isDarkMode ? 0x223046 : 0xd1d5db,
      metalness: 0.85,
      roughness: 0.2,
    });

    // 8a. Laptop Base (Bottom chassis)
    const laptopBaseGeo = new THREE.BoxGeometry(1.5, 0.05, 1.05);
    const laptopBase = new THREE.Mesh(laptopBaseGeo, aluminumMat);
    laptopBase.castShadow = true;
    laptopBase.receiveShadow = true;
    laptopGroup.add(laptopBase);

    // Keyboard Deck
    const kbGeo = new THREE.PlaneGeometry(1.35, 0.55);
    const kbTex = createBacklitKeyboardTexture();
    const kbMat = new THREE.MeshStandardMaterial({
      map: kbTex,
      metalness: 0.3,
      roughness: 0.5,
    });
    const kbMesh = new THREE.Mesh(kbGeo, kbMat);
    kbMesh.rotation.x = -Math.PI / 2;
    kbMesh.position.set(0, 0.026, -0.15);
    laptopGroup.add(kbMesh);

    // Trackpad
    const trackpadGeo = new THREE.BoxGeometry(0.52, 0.004, 0.32);
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: isDarkMode ? 0x1b283d : 0xe2e8f0,
      metalness: 0.4,
      roughness: 0.2,
    });
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpad.position.set(0, 0.026, 0.28);
    laptopGroup.add(trackpad);

    // 8b. Screen Lid (Tilted at ~115 degrees)
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.025, -0.52);
    laptopGroup.add(lidGroup);

    // Aluminum Back Shell
    const lidShellGeo = new THREE.BoxGeometry(1.5, 0.98, 0.03);
    const lidShell = new THREE.Mesh(lidShellGeo, aluminumMat);
    lidShell.position.set(0, 0.49, 0);
    lidShell.castShadow = true;
    lidGroup.add(lidShell);

    // Bezel
    const bezelGeo = new THREE.BoxGeometry(1.46, 0.94, 0.012);
    const bezelMat = new THREE.MeshStandardMaterial({ color: 0x050811, metalness: 0.5, roughness: 0.3 });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.position.set(0, 0.49, 0.016);
    lidGroup.add(bezel);

    // Screen with Live Code + World Map Texture
    const screenGeo = new THREE.PlaneGeometry(1.4, 0.88);
    const screenTex = createNetworkLaptopScreenTexture(activeCategoryRef.current, isDarkMode);
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0.49, 0.024);
    lidGroup.add(screenMesh);
    screenMeshRef.current = screenMesh;

    // Tilt Lid back
    lidGroup.rotation.x = 0.25;

    // --- 9. SATELLITE NETWORK NODES (Exactly as in user reference image) ---

    // Node 1: Top Center / Back -> 3D Blue Cloud with Sync Arrows
    const cloudNodeGroup = new THREE.Group();
    cloudNodeGroup.position.set(0.0, 0.1, -1.45);
    rootGroup.add(cloudNodeGroup);

    const cloudPedestal = createPedestal(0.55, 0.12, 0x00f3ff);
    cloudNodeGroup.add(cloudPedestal);

    // 3D Cloud Geometry (Sculpted from smooth overlapping spheres)
    const cloudMeshGroup = new THREE.Group();
    cloudMeshGroup.position.set(0, 0.45, 0);
    cloudNodeGroup.add(cloudMeshGroup);

    const cloudBlueMat = new THREE.MeshStandardMaterial({
      color: 0x0070f3,
      emissive: 0x0050c8,
      emissiveIntensity: 0.35,
      metalness: 0.4,
      roughness: 0.2,
    });

    const sphere1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), cloudBlueMat);
    sphere1.position.set(0, 0.08, 0);
    const sphere2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), cloudBlueMat);
    sphere2.position.set(-0.2, -0.02, 0);
    const sphere3 = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 20), cloudBlueMat);
    sphere3.position.set(0.2, -0.02, 0);
    const baseCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 24), cloudBlueMat);
    baseCyl.position.set(0, -0.04, 0);

    cloudMeshGroup.add(sphere1, sphere2, sphere3, baseCyl);

    // White Transfer Arrows on Cloud Front
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 0.12);
    arrowShape.lineTo(0.05, 0.05);
    arrowShape.lineTo(0.02, 0.05);
    arrowShape.lineTo(0.02, -0.06);
    arrowShape.lineTo(-0.02, -0.06);
    arrowShape.lineTo(-0.02, 0.05);
    arrowShape.lineTo(-0.05, 0.05);
    arrowShape.closePath();

    const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, { depth: 0.02, bevelEnabled: false });
    const arrowWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const upArrow = new THREE.Mesh(arrowGeo, arrowWhiteMat);
    upArrow.position.set(-0.06, 0.02, 0.22);
    cloudMeshGroup.add(upArrow);

    const downArrow = new THREE.Mesh(arrowGeo, arrowWhiteMat);
    downArrow.rotation.z = Math.PI;
    downArrow.position.set(0.06, 0.04, 0.22);
    cloudMeshGroup.add(downArrow);

    // Node 2: Left -> 3D Network Core Switch
    const switchNodeGroup = new THREE.Group();
    switchNodeGroup.position.set(-1.6, 0.02, -0.5);
    rootGroup.add(switchNodeGroup);

    const switchPedestal = createPedestal(0.5, 0.1, 0x00f3ff);
    switchNodeGroup.add(switchPedestal);

    // Switch Body
    const switchBoxGeo = new THREE.BoxGeometry(0.65, 0.16, 0.45);
    const switchBoxMat = new THREE.MeshStandardMaterial({
      color: 0x0f1c2d,
      metalness: 0.8,
      roughness: 0.3,
    });
    const switchBox = new THREE.Mesh(switchBoxGeo, switchBoxMat);
    switchBox.position.set(0, 0.14, 0);
    switchNodeGroup.add(switchBox);

    // Switch Top Symbol
    const switchTopGeo = new THREE.PlaneGeometry(0.4, 0.4);
    const switchTopTex = createSwitchTopTexture();
    const switchTopMat = new THREE.MeshBasicMaterial({ map: switchTopTex });
    const switchTop = new THREE.Mesh(switchTopGeo, switchTopMat);
    switchTop.rotation.x = -Math.PI / 2;
    switchTop.position.set(0, 0.222, 0);
    switchNodeGroup.add(switchTop);

    // Switch Front Glowing Green/Cyan Port LEDs
    const ledCount = 6;
    for (let l = 0; l < ledCount; l++) {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.016, 8, 8),
        new THREE.MeshBasicMaterial({ color: l % 2 === 0 ? 0x22c55e : 0x00f3ff })
      );
      led.position.set(-0.2 + l * 0.08, 0.14, 0.23);
      switchNodeGroup.add(led);
    }

    // Node 3: Bottom Left / Front -> 3D White Wi-Fi Router
    const routerNodeGroup = new THREE.Group();
    routerNodeGroup.position.set(-1.45, -0.04, 0.85);
    rootGroup.add(routerNodeGroup);

    const routerPedestal = createPedestal(0.5, 0.09, 0x00f3ff);
    routerNodeGroup.add(routerPedestal);

    // White Router Unit
    const routerBodyGeo = new THREE.CylinderGeometry(0.3, 0.32, 0.12, 32);
    const routerBodyMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.2,
      roughness: 0.2,
    });
    const routerBody = new THREE.Mesh(routerBodyGeo, routerBodyMat);
    routerBody.position.set(0, 0.1, 0);
    routerNodeGroup.add(routerBody);

    // Router Top with Wi-Fi Waves
    const routerTopGeo = new THREE.CircleGeometry(0.28, 32);
    const routerTopTex = createRouterTopTexture();
    const routerTopMat = new THREE.MeshBasicMaterial({ map: routerTopTex });
    const routerTop = new THREE.Mesh(routerTopGeo, routerTopMat);
    routerTop.rotation.x = -Math.PI / 2;
    routerTop.position.set(0, 0.162, 0);
    routerNodeGroup.add(routerTop);

    // Dual Antennas
    const antennaGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.45, 12);
    const antennaMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 });

    const antLeft = new THREE.Mesh(antennaGeo, antennaMat);
    antLeft.position.set(-0.24, 0.32, -0.12);
    antLeft.rotation.z = 0.15;

    const antRight = new THREE.Mesh(antennaGeo, antennaMat);
    antRight.position.set(0.24, 0.32, -0.12);
    antRight.rotation.z = -0.15;

    routerNodeGroup.add(antLeft, antRight);

    // Front Green Indicator dots
    for (let f = 0; f < 3; f++) {
      const fDot = new THREE.Mesh(
        new THREE.SphereGeometry(0.015, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0x22c55e })
      );
      fDot.position.set(-0.08 + f * 0.08, 0.1, 0.3);
      routerNodeGroup.add(fDot);
    }

    // Node 4: Right -> 3-Tier Database / Cloud Storage Stack
    const dbNodeGroup = new THREE.Group();
    dbNodeGroup.position.set(1.6, 0.02, -0.5);
    rootGroup.add(dbNodeGroup);

    const dbPedestal = createPedestal(0.5, 0.1, 0x00f3ff);
    dbNodeGroup.add(dbPedestal);

    // 3 Cylinder tiers
    const diskGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.1, 32);
    const diskMat = new THREE.MeshStandardMaterial({
      color: 0x162235,
      metalness: 0.85,
      roughness: 0.25,
    });

    const ringLightGeo = new THREE.TorusGeometry(0.255, 0.014, 12, 32);
    const ringLightMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });

    for (let d = 0; d < 3; d++) {
      const disk = new THREE.Mesh(diskGeo, diskMat);
      disk.position.set(0, 0.12 + d * 0.14, 0);
      dbNodeGroup.add(disk);

      const rLight = new THREE.Mesh(ringLightGeo, ringLightMat);
      rLight.rotation.x = Math.PI / 2;
      rLight.position.set(0, 0.12 + d * 0.14, 0);
      dbNodeGroup.add(rLight);

      // Status LED dot
      const dLed = new THREE.Mesh(
        new THREE.SphereGeometry(0.016, 8, 8),
        new THREE.MeshBasicMaterial({ color: d === 1 ? 0x22c55e : 0x00f3ff })
      );
      dLed.position.set(0, 0.12 + d * 0.14, 0.26);
      dbNodeGroup.add(dLed);
    }

    // Node 5: Bottom Right / Front -> 3D Firewall & Security Shield
    const firewallNodeGroup = new THREE.Group();
    firewallNodeGroup.position.set(1.45, -0.04, 0.85);
    rootGroup.add(firewallNodeGroup);

    const fwPedestal = createPedestal(0.5, 0.09, 0x00f3ff);
    firewallNodeGroup.add(fwPedestal);

    // Brick Wall Barrier
    const wallGeo = new THREE.BoxGeometry(0.58, 0.32, 0.08);
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x1a2b42,
      metalness: 0.5,
      roughness: 0.6,
    });
    const wallMesh = new THREE.Mesh(wallGeo, wallMat);
    wallMesh.position.set(0, 0.2, -0.05);
    firewallNodeGroup.add(wallMesh);

    // Security Shield in front of wall
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 0.22);
    shieldShape.quadraticCurveTo(0.18, 0.18, 0.2, 0.08);
    shieldShape.quadraticCurveTo(0.18, -0.1, 0, -0.22);
    shieldShape.quadraticCurveTo(-0.18, -0.1, -0.2, 0.08);
    shieldShape.quadraticCurveTo(-0.18, 0.18, 0, 0.22);

    const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.015 });
    const shieldMat = new THREE.MeshStandardMaterial({
      color: 0x0070f3,
      emissive: 0x0045a8,
      emissiveIntensity: 0.4,
      metalness: 0.6,
      roughness: 0.2,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    shieldMesh.position.set(0, 0.18, 0.03);
    firewallNodeGroup.add(shieldMesh);

    // White Padlock on Shield
    const lockBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.08, 0.03),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    lockBody.position.set(0, 0.16, 0.08);
    firewallNodeGroup.add(lockBody);

    const lockShackle = new THREE.Mesh(
      new THREE.TorusGeometry(0.04, 0.01, 8, 16, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    lockShackle.position.set(0, 0.2, 0.08);
    firewallNodeGroup.add(lockShackle);

    // --- 10. GLOWING CYAN DATA FIBER BUS LINES & ANIMATED PULSES ---
    const cableRoutes = [
      { start: new THREE.Vector3(0, 0.01, -0.8), end: new THREE.Vector3(0, 0.08, -1.25) }, // to Cloud
      { start: new THREE.Vector3(-0.9, 0.01, -0.3), end: new THREE.Vector3(-1.3, 0.02, -0.45) }, // to Switch
      { start: new THREE.Vector3(-0.8, 0.01, 0.6), end: new THREE.Vector3(-1.2, -0.01, 0.75) }, // to Router
      { start: new THREE.Vector3(0.9, 0.01, -0.3), end: new THREE.Vector3(1.3, 0.02, -0.45) }, // to Database
      { start: new THREE.Vector3(0.8, 0.01, 0.6), end: new THREE.Vector3(1.2, -0.01, 0.75) }, // to Firewall
    ];

    const pulses: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; speed: number; progress: number }[] = [];
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const pulseGeo = new THREE.SphereGeometry(0.035, 12, 12);

    cableRoutes.forEach((route, idx) => {
      // Fiber cable tube
      const curve = new THREE.LineCurve3(route.start, route.end);
      const tubeGeo = new THREE.TubeGeometry(curve, 16, 0.014, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: 0x00f3ff,
        emissive: 0x00f3ff,
        emissiveIntensity: 0.6,
        roughness: 0.2,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      rootGroup.add(tube);

      // 2 data pulses traveling along each cable
      for (let p = 0; p < 2; p++) {
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        rootGroup.add(pulse);
        pulses.push({
          mesh: pulse,
          start: route.start,
          end: route.end,
          speed: 0.6 + Math.random() * 0.4,
          progress: (p * 0.5 + idx * 0.2) % 1.0,
        });
      }
    });

    // --- Mouse & Touch Listeners for Smooth Parallax & Drag Orbit ---
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      isDraggingRef.current = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      prevPointerRef.current = { x: clientX, y: clientY };
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (isDraggingRef.current) {
        const deltaX = clientX - prevPointerRef.current.x;
        const deltaY = clientY - prevPointerRef.current.y;

        targetRotRef.current.y += deltaX * 0.007;
        targetRotRef.current.x = Math.max(
          0.1,
          Math.min(0.65, targetRotRef.current.x + deltaY * 0.005)
        );

        prevPointerRef.current = { x: clientX, y: clientY };
      } else {
        // Parallax tilt on hover
        const rect = container.getBoundingClientRect();
        const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
        const normY = ((clientY - rect.top) / rect.height) * 2 - 1;

        targetRotRef.current.x = 0.32 + normY * 0.08;
        targetRotRef.current.y = -0.38 + normX * 0.12;
      }
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handlePointerDown);
    domElement.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);

    domElement.addEventListener('touchstart', handlePointerDown, { passive: true });
    domElement.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('touchend', handlePointerUp);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
      });
    });
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix;
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 11. Render Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth damped rotation (lerp)
      currentRotRef.current.x += (targetRotRef.current.x - currentRotRef.current.x) * 0.07;
      currentRotRef.current.y += (targetRotRef.current.y - currentRotRef.current.y) * 0.07;

      rootGroup.rotation.x = currentRotRef.current.x;
      rootGroup.rotation.y = currentRotRef.current.y;

      // Floating gentle hover for cloud
      cloudMeshGroup.position.y = 0.45 + Math.sin(elapsed * 2.0) * 0.03;

      // Update data pulses traveling along lines
      pulses.forEach((p) => {
        p.progress = (p.progress + delta * p.speed) % 1.0;
        p.mesh.position.lerpVectors(p.start, p.end, p.progress);
        // Pulse size oscillation
        const s = 0.8 + Math.sin(p.progress * Math.PI) * 0.4;
        p.mesh.scale.set(s, s, s);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchend', handlePointerUp);

      domElement.removeEventListener('mousedown', handlePointerDown);
      domElement.removeEventListener('mousemove', handlePointerMove);
      domElement.removeEventListener('touchstart', handlePointerDown);
      domElement.removeEventListener('touchmove', handlePointerMove);

      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, [isDarkMode]);

  return (
    <div className="relative w-full max-w-[540px] flex flex-col items-center select-none font-sans">
      {/* 3D Canvas Viewport Container matching reference image card */}
      <div
        ref={mountRef}
        className="w-full h-[380px] md:h-[420px] relative rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing border border-[#DEDCD4]/70 dark:border-[#22324A] bg-[#fbf9f4] dark:bg-[#0c1424] shadow-xl transition-colors"
      >
        {/* Top Floating Status Badges from user reference image */}
        <div className="absolute top-4 left-5 right-5 flex items-center justify-between pointer-events-none z-10">
          {/* Left: Networking & Data Flow */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#152136]/90 backdrop-blur-md border border-[#DEDCD4] dark:border-[#22324A] text-xs font-semibold text-[#141310] dark:text-white shadow-xs pointer-events-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>Networking &amp; Data Flow</span>
          </div>

          {/* Right: 3D Active */}
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#152136]/90 backdrop-blur-md border border-[#DEDCD4] dark:border-[#22324A] text-xs font-semibold text-[#141310] dark:text-white shadow-xs pointer-events-auto">
            <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
            <span>3D Active</span>
          </div>
        </div>

        {/* Drag Hint at bottom */}
        <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-[11px] text-[#64748b] dark:text-[#94a3b8] pointer-events-none font-mono">
          <span>🖱️ Drag to rotate 360°</span>
          <span>● Live Data Packet Stream</span>
        </div>
      </div>

      {/* Bottom Control Dock Switcher matching exact buttons from reference image */}
      <div className="w-full mt-4 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setActiveCategory('networking')}
          className={`flex-1 min-w-[105px] flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer shadow-xs ${
            activeCategory === 'networking'
              ? 'bg-[#1764E8] text-white shadow-md'
              : 'bg-white dark:bg-[#152136] text-[#475569] dark:text-[#CBD5E1] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
          }`}
        >
          <span className="font-mono text-sm">&lt;/&gt;</span>
          <span>Networking</span>
        </button>

        <button
          onClick={() => setActiveCategory('data')}
          className={`flex-1 min-w-[105px] flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer shadow-xs ${
            activeCategory === 'data'
              ? 'bg-[#1764E8] text-white shadow-md'
              : 'bg-white dark:bg-[#152136] text-[#475569] dark:text-[#CBD5E1] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
          }`}
        >
          <Database className="w-3.5 h-3.5 text-[#00F3FF]" />
          <span>Data / BCA</span>
        </button>

        <button
          onClick={() => setActiveCategory('security')}
          className={`flex-1 min-w-[105px] flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer shadow-xs ${
            activeCategory === 'security'
              ? 'bg-[#1764E8] text-white shadow-md'
              : 'bg-white dark:bg-[#152136] text-[#475569] dark:text-[#CBD5E1] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span>Security</span>
        </button>

        <button
          onClick={() => {
            setActiveCategory('learning');
            if (onOpenStudio) onOpenStudio();
          }}
          className={`flex-1 min-w-[105px] flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer shadow-xs ${
            activeCategory === 'learning'
              ? 'bg-[#1764E8] text-white shadow-md'
              : 'bg-white dark:bg-[#152136] text-[#475569] dark:text-[#CBD5E1] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
          }`}
        >
          <Box className="w-3.5 h-3.5 text-[#FFA133]" />
          <span>3D Learning</span>
        </button>
      </div>
    </div>
  );
};
