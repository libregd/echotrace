/*
  This sketch is based on "Vane Deformation Grid" by Paul Richter
  Original work: https://openprocessing.org/sketch/2167083
  Licensed under CC BY-NC-SA 4.0
*/

const sketch3 = (p) => {
  let spacing = 20;
  let vaneMag = 10;
  let hoverWidth = 60;
  let hoverHeight = 60;

  let numCols, numRows;
  let vanes = [];

  p.setup = () => {
    p.createCanvas(500, 500);
    numCols = Math.floor(p.width / spacing);
    numRows = Math.floor(p.height / spacing);
    vanes = createGrid(numRows, numCols);
  };

  p.draw = () => {
    p.background(0);
    p.stroke(255);
    p.strokeWeight(1);
    p.fill(255, 0);

    const vMouse = p.createVector(p.mouseX, p.mouseY);
    drawGrid(vMouse);

    p.strokeWeight(4);
    p.fill(255, 0);
    p.rect(p.mouseX - hoverWidth, p.mouseY - hoverHeight, hoverWidth * 2, hoverHeight * 2);
    applyBlurArea(p.mouseX - hoverWidth, p.mouseY - hoverHeight, hoverWidth * 2, hoverHeight * 2);
  };

  p.mouseMoved = () => pointVanes();
  p.mouseDragged = () => pointVanes();

  function createGrid(rows, cols) {
    let grid = [];
    for (let i = 0; i < rows; i++) {
      grid[i] = [];
      for (let j = 0; j < cols; j++) {
        let origin = p.createVector(j * spacing, i * spacing);
        grid[i][j] = {
          origin: origin,
          len: vaneMag,
          x: vaneMag,
          y: 0
        };
      }
    }
    return grid;
  }

  function drawGrid(vMouse) {
    for (let i = 0; i < numRows; i++) {
      for (let j = 0; j < numCols; j++) {
        let v = vanes[i][j];
        if (
          Math.abs(v.origin.x - p.mouseX) < hoverWidth &&
          Math.abs(v.origin.y - p.mouseY) < hoverHeight
        ) {
          const dir = p5.Vector.sub(vMouse, v.origin);
          const angle = dir.heading();
          const rotated = p.createVector(v.len, 0).rotate(angle);
          v.x = rotated.x;
          v.y = rotated.y;
        } else {
          v.x = v.len;
          v.y = 0;
        }

        const end = getEndPoint(v);
        if (j > 0) {
          let vPrev = vanes[i][j - 1];
          p.line(end.x, end.y, getEndPoint(vPrev).x, getEndPoint(vPrev).y);
        }
        if (i > 0) {
          let vPrev = vanes[i - 1][j];
          p.line(end.x, end.y, getEndPoint(vPrev).x, getEndPoint(vPrev).y);
        }
      }
    }
  }

  function getEndPoint(v) {
    return p.createVector(v.origin.x + v.x, v.origin.y + v.y);
  }

  function pointVanes() {
    const vMouse = p.createVector(p.mouseX, p.mouseY);
    for (let i = 0; i < numRows; i++) {
      for (let j = 0; j < numCols; j++) {
        let v = vanes[i][j];
        const dir = p5.Vector.sub(vMouse, v.origin);
        const angle = dir.heading();
        const rotated = p.createVector(v.len, 0).rotate(angle);
        v.x = rotated.x;
        v.y = rotated.y;
      }
    }
  }

  function applyBlurArea(x, y, w, h, strength = 2) {
    const blurredSection = p.get(x, y, w, h);
    blurredSection.filter(p.BLUR, strength);
    p.image(blurredSection, x, y);
  }
};

new p5(sketch3, 'sketch-container-3');
