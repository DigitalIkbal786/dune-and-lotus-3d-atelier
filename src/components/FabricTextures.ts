import * as THREE from 'three';

/**
 * Generates a tileable procedural woven linen bump/normal texture on an HTML5 canvas.
 * Gives the 3D bedsheet authentic 400-thread-count micro-weave detail under studio lights.
 */
export function createLinenWeaveTexture(): {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 256;

  // Bump map for warp & weft thread pattern
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const step = 4;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const isAlt = ((x / step) + (y / step)) % 2 === 0;
      const noise = (Math.random() - 0.5) * 18;
      const val = Math.min(255, Math.max(0, (isAlt ? 148 : 108) + noise));
      bCtx.fillStyle = `rgb(${val},${val},${val})`;
      bCtx.fillRect(x, y, step - 1, step - 1);
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(18, 18);

  // Subtle roughness variation map for silky sateen sheen
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#b0b0b0';
  rCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const streak = 165 + Math.sin(y * 0.25) * 20 + (Math.random() - 0.5) * 14;
    rCtx.fillStyle = `rgb(${streak},${streak},${streak})`;
    rCtx.fillRect(0, y, size, 2);
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(12, 12);

  return { bumpMap, roughnessMap };
}
