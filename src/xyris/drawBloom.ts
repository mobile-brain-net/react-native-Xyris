import { Skia, type SkPath } from "@shopify/react-native-skia";

export type IrisPetal = { path: SkPath; ring: number };

export type IrisArt = { petals: IrisPetal[]; beard: SkPath; stem: SkPath; leaves: SkPath; ring: SkPath | null; cx: number; cy: number };

function petal(cx: number, cy: number, deg: number, length: number, width: number): SkPath {
  const r = (deg * Math.PI) / 180;
  const dx = Math.sin(r);
  const dy = -Math.cos(r);
  const px = -dy;
  const py = dx;
  const tipX = cx + dx * length;
  const tipY = cy + dy * length;
  const path = Skia.PathBuilder.Make();
  path.moveTo(cx + px * 6, cy + py * 6);
  path.quadTo(cx + dx * length * 0.45 + px * width, cy + dy * length * 0.45 + py * width, tipX, tipY);
  path.quadTo(cx + dx * length * 0.45 - px * width, cy + dy * length * 0.45 - py * width, cx - px * 6, cy - py * 6);
  path.close();
  return path.build();
}

export function drawIrisBloom(width: number, height: number, stage: number): IrisArt {
  const cx = width / 2;
  const cy = height * 0.46;
  const petals: IrisPetal[] = [];
  const span = Math.min(width, height);
  if (stage >= 1) {
    [155, 180, 205].forEach((deg) => {
      petals.push({ path: petal(cx, cy, deg, span * 0.32, 42), ring: 1 });
    });
  }
  if (stage >= 2) {
    [330, 0, 30].forEach((deg) => {
      petals.push({ path: petal(cx, cy, deg, span * 0.26, 30), ring: 2 });
    });
  }
  if (stage >= 3) {
    [170, 230, 110].forEach((deg) => {
      petals.push({ path: petal(cx, cy, deg - 90, Math.min(width, height) * 0.22, 18), ring: 3 });
    });
  }
  const beard = Skia.PathBuilder.Make();
  beard.moveTo(cx, cy + 8);
  beard.quadTo(cx + 10, cy + 36, cx, cy + 52);
  beard.quadTo(cx - 10, cy + 36, cx, cy + 8);
  beard.close();
  const stem = Skia.PathBuilder.Make();
  stem.moveTo(cx, cy + 20);
  stem.quadTo(cx - 6, (cy + height) / 2, cx, height * 0.92);
  const leaves = Skia.PathBuilder.Make();
  leaves.moveTo(cx, height * 0.78);
  leaves.quadTo(cx - width * 0.18, height * 0.7, cx - width * 0.32, height * 0.86);
  leaves.quadTo(cx - width * 0.12, height * 0.84, cx, height * 0.9);
  leaves.close();
  leaves.moveTo(cx, height * 0.8);
  leaves.quadTo(cx + width * 0.2, height * 0.68, cx + width * 0.36, height * 0.88);
  leaves.quadTo(cx + width * 0.14, height * 0.86, cx, height * 0.92);
  leaves.close();
  let ring: SkPath | null = null;
  if (stage >= 4) {
    const built = Skia.PathBuilder.Make();
    built.addCircle(cx, cy, Math.min(width, height) * 0.4);
    ring = built.build();
  }
  return { petals, beard: beard.build(), stem: stem.build(), leaves: leaves.build(), ring, cx, cy };
}
