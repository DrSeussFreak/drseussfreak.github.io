// Built-in sample objects, drawn as plain-background photos of each side. Nothing to download.

function poly(ctx, color, pts) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.closePath();
  ctx.fill();
}
function rect(ctx, color, x, y, w, h) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function ellipse(ctx, color, cx, cy, rx, ry, start = 0, end = Math.PI * 2) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, start, end);
  ctx.closePath();
  ctx.fill();
}

const RED = '#c91a09', DARK_RED = '#720e0f', TAN = '#e4cd9e', BLUE = '#0055bf', BROWN = '#582a12', WHITE = '#f4f4f4', GRAY = '#a0a5a9', YELLOW = '#f2cd37';

export const SAMPLES = Object.freeze([
  {
    id: 'house', title: 'House',
    views: {
      FRONT: (c) => {
        rect(c, TAN, 90, 220, 300, 200);
        poly(c, DARK_RED, [[70, 230], [240, 70], [410, 230]]);
        rect(c, BROWN, 210, 320, 60, 100);
        rect(c, BLUE, 120, 260, 60, 50);
        rect(c, BLUE, 300, 260, 60, 50);
      },
      LEFT: (c) => {
        rect(c, TAN, 40, 220, 400, 200);
        rect(c, DARK_RED, 30, 70, 420, 160);
        rect(c, BLUE, 100, 270, 70, 50);
        rect(c, BLUE, 300, 270, 70, 50);
      },
      TOP: (c) => {
        rect(c, DARK_RED, 70, 30, 170, 420);
        rect(c, RED, 240, 30, 170, 420);
      },
    },
  },
  {
    id: 'rocket', title: 'Rocket',
    views: {
      FRONT: (c) => {
        poly(c, RED, [[150, 330], [190, 280], [190, 430], [150, 430]]);
        poly(c, RED, [[330, 330], [290, 280], [290, 430], [330, 430]]);
        rect(c, YELLOW, 190, 150, 100, 280);
        poly(c, RED, [[190, 150], [240, 40], [290, 150]]);
        ellipse(c, BLUE, 240, 220, 26, 26);
        rect(c, GRAY, 200, 430, 80, 20);
      },
      LEFT: (c) => {
        poly(c, RED, [[150, 330], [190, 280], [190, 430], [150, 430]]);
        poly(c, RED, [[330, 330], [290, 280], [290, 430], [330, 430]]);
        rect(c, YELLOW, 190, 150, 100, 280);
        poly(c, RED, [[190, 150], [240, 40], [290, 150]]);
        rect(c, GRAY, 200, 430, 80, 20);
      },
      TOP: (c) => {
        rect(c, RED, 150, 225, 180, 30);
        rect(c, RED, 225, 150, 30, 180);
        ellipse(c, YELLOW, 240, 240, 50, 50);
        ellipse(c, RED, 240, 240, 22, 22);
      },
    },
  },
  {
    id: 'mushroom', title: 'Mushroom',
    views: {
      FRONT: (c) => {
        rect(c, TAN, 195, 250, 90, 180);
        ellipse(c, RED, 240, 260, 180, 170, Math.PI, Math.PI * 2);
        ellipse(c, WHITE, 170, 180, 26, 22);
        ellipse(c, WHITE, 290, 150, 30, 24);
        ellipse(c, WHITE, 350, 220, 20, 18);
      },
      LEFT: (c) => {
        rect(c, TAN, 195, 250, 90, 180);
        ellipse(c, RED, 240, 260, 180, 170, Math.PI, Math.PI * 2);
        ellipse(c, WHITE, 200, 160, 28, 22);
        ellipse(c, WHITE, 320, 200, 22, 20);
      },
      TOP: (c) => {
        ellipse(c, RED, 240, 240, 180, 180);
        ellipse(c, WHITE, 180, 170, 30, 30);
        ellipse(c, WHITE, 300, 200, 26, 26);
        ellipse(c, WHITE, 230, 320, 30, 30);
      },
    },
  },
]);
