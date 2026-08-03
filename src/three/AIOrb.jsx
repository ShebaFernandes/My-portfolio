import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { makeEnvironment } from './env.js';
import { getPointer } from '../lib/pointer.js';
import { prefersReducedMotion, isMobile } from '../lib/motion.js';

const lerp = (a, b, t) => a + (b - a) * t;

function spriteTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(240,214,138,0.9)');
  g.addColorStop(1, 'rgba(240,214,138,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// An abstract "AI neural core" — a metallic faceted icosahedron with a gold
// wireframe mesh, glowing vertex nodes, a glass shell, orbital rings and a
// particle halo. Built entirely from primitives. Reacts to cursor + scroll.
export default function AIOrb() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    const reduce = prefersReducedMotion();
    const mobile = isMobile();
    const pointer = getPointer();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
    // updateStyle=false → never write px sizes onto the canvas; CSS 100%/100%
    // keeps it responsive to its host regardless of buffer resolution.
    renderer.setSize(el.clientWidth || 1, el.clientHeight || 1, false);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7);
    scene.environment = makeEnvironment(renderer);

    // ---- lights ----
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const key = new THREE.PointLight(0xfff2d8, 40, 60);
    key.position.set(4, 4, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0x6f8cff, 18, 60);
    rim.position.set(-5, -3, 2);
    scene.add(rim);
    const coreLight = new THREE.PointLight(0xc8a24a, 8, 12);
    scene.add(coreLight);

    const group = new THREE.Group();
    scene.add(group);

    // ---- metallic core ----
    const coreGeo = new THREE.IcosahedronGeometry(1.3, 1);
    const core = new THREE.Mesh(
      coreGeo,
      new THREE.MeshStandardMaterial({ color: 0x0b0b0e, metalness: 1, roughness: 0.26, envMapIntensity: 1.3 })
    );
    group.add(core);

    // gold wireframe mesh
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.34, 1),
      new THREE.MeshBasicMaterial({ color: 0xc8a24a, wireframe: true, transparent: true, opacity: 0.28 })
    );
    group.add(wire);

    // glass shell
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 48, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0x223047, metalness: 0, roughness: 0.08, transparent: true, opacity: 0.08,
        clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.4,
      })
    );
    group.add(shell);

    // glowing vertex nodes
    const nodeSprite = spriteTexture();
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(coreGeo.attributes.position.array.slice(), 3));
    const nodes = new THREE.Points(
      nodeGeo,
      new THREE.PointsMaterial({ size: 0.28, map: nodeSprite, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xf0d68a })
    );
    group.add(nodes);

    // orbital rings
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xc8a24a, metalness: 1, roughness: 0.3, emissive: 0x3a2c10, envMapIntensity: 1.2 });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.012, 12, 140), ringMat);
    ringA.rotation.x = Math.PI / 2.2;
    group.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.01, 12, 140), ringMat);
    ringB.rotation.x = Math.PI / 3;
    ringB.rotation.y = Math.PI / 4;
    group.add(ringB);

    // small orbiting spheres
    const orbiters = [];
    const orbGeo = new THREE.SphereGeometry(0.06, 16, 16);
    const orbMat = new THREE.MeshStandardMaterial({ color: 0xf0d68a, emissive: 0xc8a24a, emissiveIntensity: 1.4, metalness: 0.6, roughness: 0.3 });
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(orbGeo, orbMat);
      m.userData = { r: 2.1 + i * 0.18, speed: 0.4 + i * 0.25, phase: i * 2.1, tilt: i * 0.5 };
      group.add(m);
      orbiters.push(m);
    }

    // ---- particle halo ----
    const COUNT = reduce ? 250 : mobile ? 600 : 1400;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const gold = new THREE.Color(0xc8a24a);
    const white = new THREE.Color(0xdfe6f0);
    for (let i = 0; i < COUNT; i++) {
      const r = 2.2 + Math.random() * 2.4;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      pos[i * 3 + 2] = r * Math.cos(ph);
      const c = Math.random() > 0.5 ? gold : white;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const halo = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: mobile ? 0.03 : 0.025, map: nodeSprite, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
    );
    scene.add(halo);

    // ---- light streaks behind ----
    const streaks = new THREE.Group();
    streaks.position.z = -3;
    scene.add(streaks);
    for (let i = 0; i < 6; i++) {
      const cc = document.createElement('canvas');
      cc.width = 4; cc.height = 128;
      const g = cc.getContext('2d');
      const grad = g.createLinearGradient(0, 0, 0, 128);
      grad.addColorStop(0, 'rgba(200,162,74,0)');
      grad.addColorStop(0.5, 'rgba(200,162,74,0.45)');
      grad.addColorStop(1, 'rgba(200,162,74,0)');
      g.fillStyle = grad; g.fillRect(0, 0, 4, 128);
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(0.05, 6),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.4 })
      );
      m.position.set((i - 2.5) * 1.7, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 2);
      m.rotation.z = (Math.random() - 0.5) * 0.4;
      m.userData.speed = 0.15 + Math.random() * 0.3;
      streaks.add(m);
    }

    // ---- responsive ----
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // pause rendering when hero is off-screen (perf)
    let onScreen = true;
    const io = new IntersectionObserver((e) => { onScreen = e[0].isIntersecting; }, { threshold: 0 });
    io.observe(el);

    // scroll-linked rotation/scale
    let scrollP = 0;
    const st = ScrollTrigger.create({
      trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true,
      onUpdate: (self) => { scrollP = self.progress; },
    });

    const clock = new THREE.Clock();
    let rx = 0, ry = 0, raf;
    const render = () => {
      raf = requestAnimationFrame(render);
      if (!onScreen) return;
      const t = clock.elapsedTime;
      const dt = Math.min(clock.getDelta(), 0.05);

      // pointer-follow rotation
      const tRy = pointer.nx * 0.5 + (reduce ? 0 : t * 0.08) + scrollP * 1.2;
      const tRx = -pointer.ny * 0.4 + scrollP * 0.5;
      ry = lerp(ry, tRy, 0.06);
      rx = lerp(rx, tRx, 0.06);
      group.rotation.set(rx, ry, 0);
      group.scale.setScalar(1 - scrollP * 0.25);
      group.position.y = lerp(group.position.y, -scrollP * 0.6, 0.1);

      wire.rotation.y -= dt * 0.1;
      ringA.rotation.z += dt * 0.25;
      ringB.rotation.z -= dt * 0.18;
      halo.rotation.y += dt * 0.02;
      halo.rotation.x = pointer.ny * 0.1;
      halo.rotation.z = pointer.nx * 0.1;

      orbiters.forEach((m) => {
        const a = t * m.userData.speed + m.userData.phase;
        m.position.set(
          Math.cos(a) * m.userData.r,
          Math.sin(a) * m.userData.r * Math.sin(m.userData.tilt),
          Math.sin(a) * m.userData.r * Math.cos(m.userData.tilt)
        );
      });

      coreLight.position.set(Math.sin(t) * 0.5, Math.cos(t * 0.8) * 0.5, 1);
      key.position.x = lerp(key.position.x, 4 + pointer.nx * 4, 0.05);
      key.position.y = lerp(key.position.y, 4 + pointer.ny * 4, 0.05);

      streaks.position.x = lerp(streaks.position.x, pointer.nx * -1, 0.05);
      streaks.children.forEach((m) => {
        m.position.y += m.userData.speed * dt;
        if (m.position.y > 4) m.position.y = -4;
        m.material.opacity = 0.25 + Math.sin(t * m.userData.speed * 3 + m.position.x) * 0.15;
      });

      renderer.render(scene, camera);
    };
    resize();
    render();

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
      ro.disconnect();
      io.disconnect();
      renderer.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
        }
      });
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={host} className="absolute inset-0" aria-hidden />;
}
