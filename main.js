const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function koch(x1, y1, x2, y2, depth) {
  if (depth === 0) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    return;
  }

  let dx = (x2 - x1) / 3;
  let dy = (y2 - y1) / 3;

  let xA = x1 + dx;
  let yA = y1 + dy;

  let xB = x1 + 2 * dx;
  let yB = y1 + 2 * dy;

  let angle = Math.PI / 3;
  let xC = xA + (dx * Math.cos(angle) - dy * Math.sin(angle));
  let yC = yA + (dx * Math.sin(angle) + dy * Math.cos(angle));

  koch(x1, y1, xA, yA, depth - 1);
  koch(xA, yA, xC, yC, depth - 1);
  koch(xC, yC, xB, yB, depth - 1);
  koch(xB, yB, x2, y2, depth - 1);
}

ctx.translate(50, 300);
ctx.scale(1, -1);

koch(0, 0, 700, 0, 3);
