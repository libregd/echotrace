/*
  This sketch is inspired on "Prism Refraction" by Ivan Rudnicki
  Original work: https://openprocessing.org/sketch/1477042
  Licensed under CC BY-NC-SA 4.0
*/
const sketch9 = (p) => {
  let laggyY, rot, rtarget, zoom, ztarget, a1, a2, a3;
  const n = 1.52;
  const rainbowHues = [0, 30, 60, 120, 180, 240, 270, "gradient"];
  let rainbowIndex = 0;

  p.setup = () => {
    p.createCanvas(500, 500);
    laggyY = p.height / 2;
    zoom = 0.1;
    ztarget = 1;
    a1 = -p.PI / 3;
    rot = 0;
    rtarget = 0;
    p.colorMode(p.HSB, 360);
  };

  p.draw = () => {
    p.background(0, 0, 0, 100);
    updateAngles();
    updateTransform();
    drawPrism();
    drawWhiteLight();
    drawRefractedLight();
  };

  function updateAngles() {
    laggyY = p.lerp(laggyY, p.mouseY, 0.1);
    a1 = p.map(laggyY, 0, p.height, p.PI / 3, -p.PI / 3);
    a1 = p.constrain(a1, -p.PI / 3, p.PI / 3);
    a2 = p.asin(p.sin(a1) / n);
    a3 = p.asin(p.sin(a2) / n);
  }

  function updateTransform() {
    p.translate(p.width / 2, p.height / 2);
    rot = p.lerp(rot, rtarget, 0.1);
    p.rotate(rot);
    ztarget = p.map(p.mouseX, 0, p.width, 0.5, 2.5);
    zoom = p.lerp(zoom, ztarget, 0.1);
    p.scale(zoom);
  }

  function drawPrism() {
    p.stroke(0, 0, 360);
    p.strokeWeight(p.height / 100);
    p.noFill();
    let h = p.height / 3;
    p.translate(0, (-h * p.sqrt(3)) / 16);
    p.beginShape();
    p.vertex(0, (-h * p.sqrt(3)) / 4);
    p.vertex(-h / 2, (h * p.sqrt(3)) / 4);
    p.vertex(h / 2, (h * p.sqrt(3)) / 4);
    p.endShape(p.CLOSE);
  }

  function drawWhiteLight() {
    p.strokeWeight(1);
    p.stroke(0, 0, 360, 80);
    p.translate(-p.height / 12, 0);
    p.push();
    p.rotate(p.PI / 6 + a1);
    for (let i = 0; i < 8; i++) {
      p.push();
      let spread = p.map(i, 0, 8, -p.PI / 180, p.PI / 180);
      p.rotate(spread);
      p.line(0, 0, -2 * p.width, 0);
      p.pop();
    }
    p.pop();
  }

  function drawRefractedLight() {
    let h = p.height / 3;
    let th = (h * p.sqrt(3)) / 2;
    let l;
    let lineNum = 100;
    for (let i = 0; i < lineNum; i++) {
      p.push();
      let spread = p.map(i, 0, lineNum, 0, -p.PI / 24);
      spread *= p.sin(a2) * 2;
      let bend = a2 + spread;
      p.rotate(p.PI / 6 + bend);
      let hue;
      if (rainbowHues[rainbowIndex] === "gradient") {
        hue = p.map(i, lineNum, 0, 300, 0);
      } else {
        hue = rainbowHues[rainbowIndex];
      }
      if (bend == 0) l = th;
      else l = (0.5 * th) / p.sin((p.PI * 5) / 6 - p.abs(bend));
      p.strokeWeight(1);
      p.stroke(hue, 360, 360, 30 / zoom);
      p.line(0, 0, l, 0);
      p.translate(l, 0);
      p.rotate(-a3 + spread);
      p.line(0, 0, 2 * p.width, 0);
      p.pop();
    }
  }

  p.mouseDragged = () => {
    let deltaX = p.mouseX - p.pmouseX;
    rtarget += deltaX * 0.01;
  };

  p.mouseClicked = () => {
    rainbowIndex = (rainbowIndex + 1) % rainbowHues.length;
  };
};

new p5(sketch9, "sketch-container-9");
