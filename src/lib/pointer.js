// Single global pointer tracker. Everything (cursor, 3D orb, constellation)
// reads from this one passive listener instead of adding its own — and it never
// touches React state, so mouse movement causes zero re-renders.
const state = { nx: 0, ny: 0, px: -9999, py: -9999, active: false };
let bound = false;

function bind() {
  if (bound || typeof window === 'undefined') return;
  bound = true;
  window.addEventListener(
    'pointermove',
    (e) => {
      state.px = e.clientX;
      state.py = e.clientY;
      state.nx = (e.clientX / window.innerWidth) * 2 - 1;
      state.ny = -((e.clientY / window.innerHeight) * 2 - 1);
      state.active = true;
    },
    { passive: true }
  );
}

export function getPointer() {
  bind();
  return state;
}
