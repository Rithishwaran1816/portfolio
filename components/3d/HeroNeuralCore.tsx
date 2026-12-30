"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Architectural cube hero visual.
 *
 * A layered geometric sculpture built from gold wireframe volumes, precision
 * corner nodes, floating signal markers and a faceted central core. Pointer
 * movement tilts the complete assembly with a damped, spring-like response.
 */
export const HeroNeuralCore: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 19);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);

    const gold = new THREE.MeshStandardMaterial({
      color: 0xd8b77e,
      metalness: 0.78,
      roughness: 0.27,
    });
    const paleGold = new THREE.MeshStandardMaterial({
      color: 0xf0d9a8,
      metalness: 0.68,
      roughness: 0.22,
    });
    const wine = new THREE.MeshStandardMaterial({
      color: 0x762f46,
      metalness: 0.5,
      roughness: 0.34,
      transparent: true,
      opacity: 0.68,
    });
    const dimGold = new THREE.LineBasicMaterial({
      color: 0xb28a55,
      transparent: true,
      opacity: 0.48,
    });
    const brightGold = new THREE.LineBasicMaterial({
      color: 0xf0d9a8,
      transparent: true,
      opacity: 0.88,
    });

    const makeWireCube = (size: number, material: THREE.LineBasicMaterial) => {
      const geometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(size, size, size));
      const cube = new THREE.LineSegments(geometry, material);
      return cube;
    };

    // Main architectural frame: three nested volumes create real depth.
    const outerFrame = new THREE.Group();
    outerFrame.add(makeWireCube(8.2, brightGold));
    const middleFrame = new THREE.Group();
    middleFrame.add(makeWireCube(6.25, dimGold));
    middleFrame.rotation.set(0.18, 0.22, -0.12);
    const innerFrame = new THREE.Group();
    innerFrame.add(makeWireCube(3.75, brightGold));
    innerFrame.rotation.set(-0.2, 0.35, 0.16);

    // A translucent inner volume gives the structure a subtle material body.
    const innerVolume = new THREE.Mesh(
      new THREE.BoxGeometry(3.72, 3.72, 3.72),
      new THREE.MeshStandardMaterial({
        color: 0x762f46,
        metalness: 0.38,
        roughness: 0.3,
        transparent: true,
        opacity: 0.075,
        side: THREE.DoubleSide,
      }),
    );
    innerFrame.add(innerVolume);

    root.add(outerFrame, middleFrame, innerFrame);

    // Fine diagonals reinforce the architectural / engineered construction.
    const diagonalPoints: THREE.Vector3[] = [];
    const corners = [-1, 1];
    for (const x of corners) {
      for (const y of corners) {
        for (const z of corners) {
          diagonalPoints.push(
            new THREE.Vector3(x * 4.1, y * 4.1, z * 4.1),
            new THREE.Vector3(x * 1.875, y * 1.875, z * 1.875),
          );
        }
      }
    }
    const diagonalGeometry = new THREE.BufferGeometry().setFromPoints(diagonalPoints);
    const diagonals = new THREE.LineSegments(diagonalGeometry, dimGold);
    root.add(diagonals);

    // Precision corner nodes on the outer frame.
    const nodeGeometry = new THREE.SphereGeometry(0.105, 16, 16);
    const nodePositions: THREE.Vector3[] = [];
    for (const x of corners) {
      for (const y of corners) {
        for (const z of corners) {
          nodePositions.push(new THREE.Vector3(x * 4.1, y * 4.1, z * 4.1));
        }
      }
    }
    nodePositions.forEach((position, index) => {
      const node = new THREE.Mesh(index % 3 === 0 ? nodeGeometry : nodeGeometry, index % 2 ? gold : paleGold);
      node.position.copy(position);
      root.add(node);
    });

    // Central faceted core and its fine inner cage.
    const coreGroup = new THREE.Group();
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(1.18, 1), paleGold);
    core.scale.set(1, 1.12, 0.92);
    coreGroup.add(core);

    const coreCage = makeWireCube(2.55, brightGold);
    coreCage.rotation.set(0.38, 0.22, 0.12);
    coreGroup.add(coreCage);

    const innerDiamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.48, 0),
      new THREE.MeshStandardMaterial({
        color: 0x762f46,
        metalness: 0.62,
        roughness: 0.22,
        emissive: 0x35121f,
        emissiveIntensity: 0.45,
      }),
    );
    coreGroup.add(innerDiamond);
    root.add(coreGroup);

    // Independent orbital gimbals cross the cube on different axes.
    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(5.25, 0.018, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0xd8b77e, transparent: true, opacity: 0.72 }),
    );
    ringA.rotation.set(Math.PI / 2.7, 0.2, 0.15);
    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(5.65, 0.012, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0x9b5366, transparent: true, opacity: 0.58 }),
    );
    ringB.rotation.set(0.45, Math.PI / 2.4, -0.3);
    const ringC = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.012, 8, 100),
      new THREE.MeshBasicMaterial({ color: 0xf0d9a8, transparent: true, opacity: 0.38 }),
    );
    ringC.rotation.set(0.9, 0.2, 0.6);
    root.add(ringA, ringB, ringC);

    // Small signal markers travel around the outer gimbal.
    const markerGroup = new THREE.Group();
    const markerGeometry = new THREE.SphereGeometry(0.075, 12, 12);
    const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xf0d9a8 });
    for (let i = 0; i < 6; i += 1) {
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      const angle = (i / 6) * Math.PI * 2;
      marker.position.set(Math.cos(angle) * 5.25, Math.sin(angle) * 5.25, 0);
      markerGroup.add(marker);
    }
    markerGroup.rotation.copy(ringA.rotation);
    root.add(markerGroup);

    // Sparse surrounding points keep the sculpture visually anchored.
    const dustPositions = new Float32Array(54 * 3);
    for (let i = 0; i < 54; i += 1) {
      const radius = 5.2 + Math.random() * 2.2;
      const angle = Math.random() * Math.PI * 2;
      dustPositions[i * 3] = Math.cos(angle) * radius;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dust = new THREE.Points(
      dustGeometry,
      new THREE.PointsMaterial({
        color: 0xd8b77e,
        size: 0.045,
        transparent: true,
        opacity: 0.68,
        sizeAttenuation: true,
      }),
    );
    root.add(dust);

    // Lighting is intentionally warm and restrained.
    scene.add(new THREE.AmbientLight(0xffe7c2, 1.45));
    const keyLight = new THREE.PointLight(0xf0d9a8, 34, 28);
    keyLight.position.set(5, 6, 8);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x762f46, 24, 24);
    fillLight.position.set(-6, -3, -5);
    scene.add(fillLight);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetX = -0.12;
    let targetY = 0.18;
    let currentX = targetX;
    let currentY = targetY;
    let frameId = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    const clock = new THREE.Clock();

    const onPointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
      targetY = x * 0.48;
      targetX = -y * 0.38;
    };

    const onPointerLeave = () => {
      targetX = -0.12;
      targetY = 0.18;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const stop = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const animate = () => {
      if (reducedMotion || !inView || !pageVisible) return;
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;

      root.rotation.x = currentX + Math.sin(elapsed * 0.34) * 0.035;
      root.rotation.y = currentY + elapsed * 0.105;
      root.rotation.z = Math.sin(elapsed * 0.2) * 0.025;

      middleFrame.rotation.y = 0.22 + elapsed * 0.16;
      middleFrame.rotation.z = -0.12 + Math.sin(elapsed * 0.27) * 0.08;
      innerFrame.rotation.x = -0.2 + Math.sin(elapsed * 0.42) * 0.1;
      innerFrame.rotation.y = 0.35 - elapsed * 0.19;

      coreGroup.rotation.x = Math.sin(elapsed * 0.55) * 0.16;
      coreGroup.rotation.y = -elapsed * 0.28;
      coreGroup.rotation.z = Math.cos(elapsed * 0.36) * 0.08;
      core.scale.setScalar(1 + Math.sin(elapsed * 1.25) * 0.025);

      ringA.rotation.z += 0.0018;
      ringB.rotation.x -= 0.0012;
      ringC.rotation.y += 0.002;
      markerGroup.rotation.z = elapsed * 0.22;

      renderer.render(scene, camera);
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && pageVisible && !reducedMotion && !frameId) animate();
        if (!inView) stop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      if (pageVisible && inView && !reducedMotion && !frameId) animate();
      if (!pageVisible) stop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    renderer.render(scene, camera);
    if (!reducedMotion && pageVisible) animate();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-full min-h-[380px] w-full sm:min-h-[500px]"
      aria-label="Interactive three-dimensional architectural cube animation"
      role="img"
    />
  );
};
