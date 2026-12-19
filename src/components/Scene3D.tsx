import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, 'rgba(255, 240, 210, 1)');
    gradient.addColorStop(0.35, 'rgba(226, 178, 108, 0.65)');
    gradient.addColorStop(0.7, 'rgba(184, 111, 62, 0.18)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function Scene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0806, 0.048);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Warm studio lighting
    const ambientLight = new THREE.AmbientLight(0xffe9c7, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffcb80, 2.4);
    keyLight.position.set(7, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd98448, 22, 35);
    rimLight.position.set(-7, -3, 5);
    scene.add(rimLight);

    const topGlow = new THREE.PointLight(0xfff0d4, 14, 30);
    topGlow.position.set(0, 9, -4);
    scene.add(topGlow);

    // Sculptural group representing golden butter lamination ribbons & oven brass arcs
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd8a55d,
      metalness: 0.92,
      roughness: 0.24,
      transparent: true,
      opacity: 0.26,
      wireframe: false,
    });

    const bronzeWireMat = new THREE.MeshBasicMaterial({
      color: 0xd8a55d,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });

    const outerRingGeo = new THREE.TorusGeometry(4.8, 0.045, 24, 128);
    const outerRing = new THREE.Mesh(outerRingGeo, goldMat);
    outerRing.rotation.x = Math.PI * 0.38;
    outerRing.rotation.y = Math.PI * 0.14;
    sculptureGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(3.4, 0.025, 16, 110);
    const innerRing = new THREE.Mesh(innerRingGeo, goldMat);
    innerRing.rotation.x = -Math.PI * 0.32;
    innerRing.rotation.z = Math.PI * 0.2;
    sculptureGroup.add(innerRing);

    // Abstract sculptural pastry ribbon (curved torus knot)
    const ribbonGeo = new THREE.TorusKnotGeometry(2.15, 0.28, 160, 20, 2, 3);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xc28345,
      metalness: 0.78,
      roughness: 0.32,
      transparent: true,
      opacity: 0.14,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    sculptureGroup.add(ribbon);

    const wireShellGeo = new THREE.IcosahedronGeometry(5.6, 1);
    const wireShell = new THREE.Mesh(wireShellGeo, bronzeWireMat);
    sculptureGroup.add(wireShell);

    // Floating caramelized crystal octahedrons for subtle parallax depth
    const crumbGeo = new THREE.OctahedronGeometry(0.11, 0);
    const crumbMat = new THREE.MeshStandardMaterial({
      color: 0xe6b977,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.45,
    });
    const crumbs: { mesh: THREE.Mesh; speed: number; offset: number; baseY: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(crumbGeo, crumbMat);
      const radius = 3.5 + Math.random() * 8.5;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 18;
      m.position.set(Math.cos(angle) * radius, y, -6 + Math.random() * 10);
      const s = 0.5 + Math.random() * 1.4;
      m.scale.setScalar(s);
      scene.add(m);
      crumbs.push({ mesh: m, speed: 0.25 + Math.random() * 0.45, offset: Math.random() * 6.28, baseY: y });
    }

    // Floating airborne flour dust & golden sugar motes
    const particleCount = 1100;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24 - 2;
      scales[i] = Math.random();
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleTexture = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      map: particleTexture,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xf0c98a,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Smooth scroll & mouse tracking
    let targetScroll = 0;
    let currentScroll = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    let animFrame = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentScroll += (targetScroll - currentScroll) * 0.055;
      smoothMouseX += (mouseX - smoothMouseX) * 0.04;
      smoothMouseY += (mouseY - smoothMouseY) * 0.04;

      // Scrolltide-style single cinematic camera sweep along the scrollbar
      const sweepAngle = currentScroll * Math.PI * 1.4;
      camera.position.x = Math.sin(sweepAngle) * 3.8 + smoothMouseX * 1.15;
      camera.position.y = Math.cos(currentScroll * Math.PI * 2) * 1.4 - smoothMouseY * 0.75;
      camera.position.z = 14 - Math.sin(currentScroll * Math.PI) * 3.6;
      camera.lookAt(0, -currentScroll * 0.6, 0);

      // Sculpture responds fluidly to scroll progress + ambient breath
      sculptureGroup.position.x = Math.sin(currentScroll * Math.PI) * -2.2 + 2.1;
      sculptureGroup.position.y = Math.cos(currentScroll * Math.PI * 1.5) * 0.9;
      sculptureGroup.rotation.y = elapsed * 0.08 + currentScroll * Math.PI * 2.2;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.14) * 0.15 + currentScroll * 1.1;

      outerRing.rotation.z = elapsed * 0.06;
      innerRing.rotation.y = -elapsed * 0.12;
      ribbon.rotation.z = -elapsed * 0.09 + currentScroll * 1.8;
      wireShell.rotation.y = -elapsed * 0.03;

      // Flour dust drifts upward slowly with depth parallax
      particles.rotation.y = elapsed * 0.015 + smoothMouseX * 0.08;
      particles.position.y = (currentScroll * 6.5) % 8 - 2;
      particles.position.x = -smoothMouseX * 0.4;

      for (const c of crumbs) {
        c.mesh.rotation.x = elapsed * c.speed + c.offset;
        c.mesh.rotation.y = elapsed * c.speed * 0.8;
        c.mesh.position.y = c.baseY + Math.sin(elapsed * 0.45 + c.offset) * 0.4 + currentScroll * 4.5;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      particleTexture.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      ribbonGeo.dispose();
      wireShellGeo.dispose();
      crumbGeo.dispose();
      particleGeo.dispose();
      goldMat.dispose();
      bronzeWireMat.dispose();
      ribbonMat.dispose();
      crumbMat.dispose();
      particleMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
