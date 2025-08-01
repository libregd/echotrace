/*
  This sketch is inspired on "Impossible Ring" by Ivan Rudnicki
  Original work: https://openprocessing.org/sketch/2154549
  Licensed under CC BY-NC-SA 4.0
*/
const sketch7 = (p) => {
  let angle = 0;
  let eyeShader;

  p.preload = () => {
    eyeShader = p.loadShader('./sketches/eye.vert', './sketches/eye.frag');
  };

  p.setup = () => {
    p.createCanvas(500, 500, p.WEBGL);
    p.angleMode(p.RADIANS);
    p.normalMaterial();
    p.ambientLight(100);
    p.background(0);
    p.noStroke();
  };

  p.draw = () => {
    p.orbitControl();
    p.background(0);
    p.specularMaterial(100, 100, 200);
    p.pointLight(255, 255, 255, 0, 0, 300);
    p.rotateY(angle / 2);
    angle += 0.01;

    drawMobius(p, 100, 0, 200, { x: 40, y: 6, z: 6 });

    p.shader(eyeShader);
    p.sphere(30);
    p.resetShader();
  };

  function drawMobius(p, r, w, steps, boxSize) {
    for (let i = 0; i < steps; i++) {
      let u = p.map(i, 0, steps, 0, p.TWO_PI);
      for (let j = -1; j <= 1; j += 2) {
        let v = j * w;
        let x = (r + v * p.cos(u / 2)) * p.cos(u);
        let y = (r + v * p.cos(u / 2)) * p.sin(u);
        let z = v * p.sin(u / 2);

        p.push();
        p.translate(x, y, z);
        p.rotateY(u);
        p.rotateX(u / 2);
        p.box(boxSize.x, boxSize.y, boxSize.z);
        p.pop();
      }
    }
  }
};

new p5(sketch7, 'sketch-container-7');
