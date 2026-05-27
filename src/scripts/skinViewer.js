import { ANIMS } from './api.js';

export class Viewer3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.viewer = null;
  }

  create(skinUrl, model = 'auto', capeUrl = null) {
    this.destroy();
    this.viewer = new skinview3d.SkinViewer({
      canvas: this.canvas,
      width: this.canvas.clientWidth,
      height: this.canvas.clientHeight,
      skin: skinUrl,
      model,
      background: 0x0a0a0f,
      zoom: 0.72,
      fov: 24,
    });
    this.viewer.globalLight.intensity = 1.3;
    this.viewer.cameraLight.intensity = 0.5;
    this.viewer.controls.enableRotate = true;
    this.viewer.controls.enableZoom = true;
    this.viewer.controls.enablePan = false;
    this.viewer.controls.rotateSpeed = 0.7;
    if (capeUrl) this.viewer.loadCape(capeUrl);
    this.setAnim('walk');
    return this;
  }

  setAnim(name) {
    if (!this.viewer) return;
    this.viewer.animation = null;
    if (name && ANIMS[name]) {
      const Klass = skinview3d[ANIMS[name]];
      if (Klass) {
        const anim = new Klass();
        const speeds = { walk: 0.6, run: 1.5, fly: 0.8, wave: 0.5, crouch: 0.4, swim: 0.6 };
        anim.speed = speeds[name] ?? 0.6;
        this.viewer.animation = anim;
      }
    }
  }

  spin(on) {
    if (!this.viewer) return;
    this.viewer.autoRotate = on;
    this.viewer.autoRotateSpeed = 2.5;
  }

  resize() {
    if (!this.viewer) return;
    this.viewer.width = this.canvas.clientWidth;
    this.viewer.height = this.canvas.clientHeight;
  }

  destroy() {
    if (this.viewer) {
      this.viewer.dispose();
      this.viewer = null;
    }
  }
}

export const ANIM_OPTIONS = [
  { id: 'walk', label: 'Walking' },
  { id: 'run', label: 'Running' },
  { id: 'fly', label: 'Flying' },
  { id: 'wave', label: 'Waving' },
  { id: 'crouch', label: 'Crouching' },
  { id: 'swim', label: 'Swimming' },
];
