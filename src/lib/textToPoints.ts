export interface TextPoint {
  x: number;
  y: number;
}

interface TextToPointsOptions {
  font?: string;
  canvasWidth?: number;
  canvasHeight?: number;
  sampleStep?: number;
}

function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function getTextPoints(
  text: string,
  count: number,
  options: TextToPointsOptions = {}
): TextPoint[] {
  const {
    font = "bold 200px Arial, sans-serif",
    canvasWidth = 1024,
    canvasHeight = 320,
    sampleStep = 3,
  } = options;

  if (typeof document === "undefined") {
    return [];
  }

  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return [];
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.fillStyle = "#ffffff";
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvasWidth / 2, canvasHeight / 2);

  const { data } = ctx.getImageData(0, 0, canvasWidth, canvasHeight);
  const candidates: TextPoint[] = [];

  for (let y = 0; y < canvasHeight; y += sampleStep) {
    for (let x = 0; x < canvasWidth; x += sampleStep) {
      const alpha = data[(y * canvasWidth + x) * 4 + 3];
      if (alpha > 128) {
        candidates.push({
          x: (x / canvasWidth) * 2 - 1,
          y: -((y / canvasHeight) * 2 - 1),
        });
      }
    }
  }

  if (candidates.length === 0) {
    return [];
  }

  const shuffled = shuffle(candidates);
  const points: TextPoint[] = [];

  for (let i = 0; i < count; i++) {
    points.push(shuffled[i % shuffled.length]);
  }

  return points;
}