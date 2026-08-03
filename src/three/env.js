import * as THREE from 'three';

// Procedural "studio" environment map — a canvas gradient run through the
// PMREM generator. Gives metallic parts real reflections with no HDR files.
export function makeEnvironment(renderer) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  const base = ctx.createLinearGradient(0, 0, 0, 512);
  base.addColorStop(0, '#0a0b10');
  base.addColorStop(0.5, '#101218');
  base.addColorStop(1, '#020203');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 512);

  // bright softbox band (the sweeping highlight)
  const strip = ctx.createLinearGradient(0, 80, 0, 210);
  strip.addColorStop(0, 'rgba(255,255,255,0)');
  strip.addColorStop(0.5, 'rgba(240,244,255,0.9)');
  strip.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = strip;
  ctx.fillRect(0, 80, 1024, 130);

  // warm gold glow
  const glow = ctx.createRadialGradient(720, 360, 20, 720, 360, 320);
  glow.addColorStop(0, 'rgba(230,190,110,0.5)');
  glow.addColorStop(1, 'rgba(230,190,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 512);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.encoding = THREE.sRGBEncoding;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();
  return env;
}
