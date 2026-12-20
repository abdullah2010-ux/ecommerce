import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, ZoomIn, ZoomOut, Sun, Layers, Maximize2, RefreshCw } from 'lucide-react';

interface Product3DViewerProps {
  productName?: string;
  className?: string;
  height?: string;
}

export const Product3DViewer: React.FC<Product3DViewerProps> = ({
  productName = 'Tailored Suit Model',
  className = '',
  height = 'h-[500px] lg:h-[650px]',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [activeColorHex, setActiveColorHex] = useState('#1c1b1b'); // default Charcoal Black
  const [isWireframe, setIsWireframe] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const meshRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 600;
    const heightPx = currentMount.clientHeight || 500;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / heightPx, 0.1, 1000);
    camera.position.set(0, 0.2, 5);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    currentMount.innerHTML = '';
    currentMount.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(3, 4, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
    fillLight.position.set(-4, 2, -2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.0);
    rimLight.position.set(0, 5, -4);
    scene.add(rimLight);

    // Build Suit & Torso Mannequin Group
    const suitGroup = new THREE.Group();
    meshRef.current = suitGroup;

    // Material
    const fabricMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(activeColorHex),
      roughness: 0.7,
      metalness: 0.15,
      wireframe: isWireframe,
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffffff'),
      roughness: 0.4,
      metalness: 0.05,
    });

    const buttonMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0a0a0a'),
      roughness: 0.2,
      metalness: 0.8,
    });

    const standMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#222225'),
      roughness: 0.3,
      metalness: 0.6,
    });

    // 1. Torso / Jacket Body
    const torsoGeo = new THREE.CylinderGeometry(0.7, 0.55, 1.8, 32);
    torsoGeo.scale(1.2, 1, 0.65); // oval cross section for chest
    const torsoMesh = new THREE.Mesh(torsoGeo, fabricMaterial);
    torsoMesh.position.y = 0.2;
    suitGroup.add(torsoMesh);

    // 2. Shoulders
    const leftShoulderGeo = new THREE.SphereGeometry(0.32, 16, 16);
    leftShoulderGeo.scale(1.1, 0.8, 0.8);
    const leftShoulder = new THREE.Mesh(leftShoulderGeo, fabricMaterial);
    leftShoulder.position.set(-0.82, 0.95, 0);
    suitGroup.add(leftShoulder);

    const rightShoulder = leftShoulder.clone();
    rightShoulder.position.x = 0.82;
    suitGroup.add(rightShoulder);

    // 3. Lapels
    const lapelGeo = new THREE.BoxGeometry(0.25, 0.85, 0.08);
    
    const leftLapel = new THREE.Mesh(lapelGeo, fabricMaterial);
    leftLapel.position.set(-0.22, 0.6, 0.24);
    leftLapel.rotation.z = -0.3;
    leftLapel.rotation.y = 0.2;
    suitGroup.add(leftLapel);

    const rightLapel = new THREE.Mesh(lapelGeo, fabricMaterial);
    rightLapel.position.set(0.22, 0.6, 0.24);
    rightLapel.rotation.z = 0.3;
    rightLapel.rotation.y = -0.2;
    suitGroup.add(rightLapel);

    // 4. White Shirt Collar peaking at top
    const shirtCollarGeo = new THREE.CylinderGeometry(0.35, 0.38, 0.25, 16);
    shirtCollarGeo.scale(1, 1, 0.7);
    const shirtCollar = new THREE.Mesh(shirtCollarGeo, accentMaterial);
    shirtCollar.position.set(0, 1.12, 0);
    suitGroup.add(shirtCollar);

    // 5. Pocket Square
    const pocketSquareGeo = new THREE.BoxGeometry(0.12, 0.08, 0.02);
    const pocketSquare = new THREE.Mesh(pocketSquareGeo, accentMaterial);
    pocketSquare.position.set(-0.35, 0.52, 0.24);
    pocketSquare.rotation.z = 0.15;
    suitGroup.add(pocketSquare);

    // 6. Buttons
    const buttonGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16);
    buttonGeo.rotateX(Math.PI / 2);
    const button1 = new THREE.Mesh(buttonGeo, buttonMaterial);
    button1.position.set(0, 0.15, 0.24);
    suitGroup.add(button1);

    const button2 = new THREE.Mesh(buttonGeo, buttonMaterial);
    button2.position.set(0, -0.15, 0.24);
    suitGroup.add(button2);

    // 7. Stand Base
    const poleGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.8, 16);
    const poleMesh = new THREE.Mesh(poleGeo, standMaterial);
    poleMesh.position.y = -1.1;
    suitGroup.add(poleMesh);

    const baseGeo = new THREE.CylinderGeometry(0.7, 0.75, 0.06, 32);
    const baseMesh = new THREE.Mesh(baseGeo, standMaterial);
    baseMesh.position.y = -1.95;
    suitGroup.add(baseMesh);

    scene.add(suitGroup);

    // Orbit Drag Interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !meshRef.current) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      meshRef.current.rotation.y += deltaX * 0.01;
      meshRef.current.rotation.x = Math.max(
        -0.4,
        Math.min(0.4, meshRef.current.rotation.x + deltaY * 0.005)
      );

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.style.cursor = 'grab';

    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isAutoRotating && meshRef.current && !isDragging) {
        meshRef.current.rotation.y += 0.006;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [activeColorHex, isWireframe]);

  // Update camera zoom
  useEffect(() => {
    if (cameraRef.current) {
      cameraRef.current.position.z = 5 / zoomLevel;
    }
  }, [zoomLevel]);

  const toggleAutoRotate = () => setIsAutoRotating(!isAutoRotating);

  const resetView = () => {
    if (meshRef.current) {
      meshRef.current.rotation.set(0, 0, 0);
    }
    setZoomLevel(1);
    setIsAutoRotating(true);
  };

  return (
    <div className={`relative w-full overflow-hidden bg-gradient-to-b from-[#f9f9fb] to-[#f0eef5] rounded-2xl border border-[#e2e2e4]/50 shadow-sm flex flex-col justify-between ${height} ${className}`}>
      {/* Header Tag */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs font-semibold tracking-wider uppercase text-black">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        Interactive 3D Garment Studio
      </div>

      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <button
          onClick={resetView}
          className="p-2 rounded-full glass-panel hover:bg-black hover:text-white transition-colors text-black"
          title="Reset View"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating Control Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[#e2e2e4] shadow-md max-w-[90vw] overflow-x-auto">
        {/* Rotation Toggle */}
        <button
          onClick={toggleAutoRotate}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            isAutoRotating ? 'bg-black text-white' : 'text-gray-700 hover:bg-black/10'
          }`}
          title="Toggle Auto Rotation"
        >
          <RotateCw size={14} className={isAutoRotating ? 'animate-spin' : ''} />
          <span>{isAutoRotating ? 'Rotating' : 'Paused'}</span>
        </button>

        <div className="w-px h-4 bg-gray-300 mx-1" />

        {/* Color Swatches */}
        <div className="flex items-center gap-1.5">
          {[
            { name: 'Onyx Black', hex: '#1c1b1b' },
            { name: 'Navy', hex: '#1a2332' },
            { name: 'Charcoal', hex: '#38383e' },
            { name: 'Cream White', hex: '#e8e6e3' },
          ].map((color) => (
            <button
              key={color.name}
              onClick={() => setActiveColorHex(color.hex)}
              className={`w-6 h-6 rounded-full border-2 transition-transform ${
                activeColorHex === color.hex ? 'scale-125 border-black shadow-sm' : 'border-white hover:scale-110'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>

        <div className="w-px h-4 bg-gray-300 mx-1" />

        {/* Wireframe toggle */}
        <button
          onClick={() => setIsWireframe(!isWireframe)}
          className={`p-1.5 rounded-full text-xs font-medium transition-colors ${
            isWireframe ? 'bg-black text-white' : 'text-gray-700 hover:bg-black/10'
          }`}
          title="Toggle Wireframe Mesh"
        >
          <Layers size={15} />
        </button>

        {/* Zoom controls */}
        <button
          onClick={() => setZoomLevel((z) => Math.min(z + 0.25, 2))}
          className="p-1.5 rounded-full text-gray-700 hover:bg-black/10"
          title="Zoom In"
        >
          <ZoomIn size={15} />
        </button>
        <button
          onClick={() => setZoomLevel((z) => Math.max(z - 0.25, 0.75))}
          className="p-1.5 rounded-full text-gray-700 hover:bg-black/10"
          title="Zoom Out"
        >
          <ZoomOut size={15} />
        </button>
      </div>

      {/* User Instruction Prompt */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 pointer-events-none uppercase tracking-widest hidden sm:block">
        Click & Drag to Rotate • Scroll to Zoom
      </div>
    </div>
  );
};
