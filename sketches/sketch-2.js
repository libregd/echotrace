/*
  This sketch is based on "Mouse Magnet" by Lev Goldman
  Original work: https://openprocessing.org/sketch/1073655
  Licensed under CC BY-NC-SA 4.0
  
*/
// - []()
const sketch2 = (p) => {
  let rippleX = [];
  let rippleY = [];
  let rippleSize = [];
  let rippleHue = [];
  let lastRippleHue = 0;
  let currentHue = 0;

  p.setup = () => {
    p.createCanvas(500, 500);
    p.colorMode(p.HSB, 1);
    p.noStroke();
  };

  p.draw = () => {
    p.background(0);
    const spacing = 60;
    currentHue = p.lerp(currentHue, lastRippleHue, 0.1);

    for (let y = 60; y < p.height - 50; y += spacing) {
      for (let x = 60; x < p.width - 50; x += spacing) {
        let d = p.dist(x, y, p.mouseX, p.mouseY);
        let maxDist = 300;
        let saturation = p.constrain(1 - d / maxDist, 0.05, 1);
        let arrowColor = p.color(currentHue, saturation, 1);

        const toMouse = p.createVector(p.mouseX - x, p.mouseY - y);
        toMouse.normalize().mult(15);

        p.push();
        p.translate(x, y);
        drawArrow(p, p.createVector(0, 0), toMouse, arrowColor, 5);
        p.pop();
      }
    }

    for (let i = 0; i < rippleX.length; i++) {
      p.fill(rippleHue[i], 1, 1, 1 - rippleSize[i] / 500);
      p.ellipse(rippleX[i], rippleY[i], rippleSize[i]);
      rippleSize[i] += 10;
      if (rippleSize[i] > 500) {
        rippleX.splice(i, 1);
        rippleY.splice(i, 1);
        rippleSize.splice(i, 1);
        rippleHue.splice(i, 1);
        i--;
      }
    }
  };

  p.mousePressed = () => {
    const newHue = p.random();
    lastRippleHue = newHue;
    rippleX.push(p.mouseX);
    rippleY.push(p.mouseY);
    rippleSize.push(0);
    rippleHue.push(newHue);
  };

  function drawArrow(p, base, vec, myColor, arrowSize) {
    p.push();
    p.stroke(myColor);
    p.strokeWeight(3);
    p.fill(myColor);
    p.translate(base.x, base.y);
    p.ellipse(base.x, base.y, 5, 5);
    p.line(0, 0, vec.x, vec.y);
    p.rotate(vec.heading());
    p.translate(vec.mag() - arrowSize, 0);
    p.triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    p.pop();
  }
};

new p5(sketch2, 'sketch-container-2');
