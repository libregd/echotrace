/*
  This sketch is based on "raindrops ripples" by Chen Chin Jung
  Original work: https://openprocessing.org/sketch/2591917
  Licensed under CC BY-NC-SA 3.0
*/
const sketch4 = (p) => {
  let trailLayer, crispLayer;
  let crispObjects = [];
  let ripples = [];

  p.setup = () => {
    p.createCanvas(500, 500);
    trailLayer = p.createGraphics(p.width, p.height);
    crispLayer = p.createGraphics(p.width, p.height);
    trailLayer.clear();
    crispLayer.clear();
  };

  p.draw = () => {
    trailLayer.background(0, 30); // 残影图层

    // 更新水波纹
    for (let r of ripples) {
      r.update();
      r.display(trailLayer);
    }
    ripples = ripples.filter(r => !r.finished());

    crispLayer.clear(); // 清晰图层每帧清除

    for (let i = crispObjects.length - 1; i >= 0; i--) {
      let star = crispObjects[i];
      star.update();
      star.display(crispLayer);
      if (star.isDead()) {
        ripples.push(new Ripple(star.x, star.y));
        crispObjects.splice(i, 1);
      }
    }

    drawRadialGlow(p.mouseX, p.mouseY); // 鼠标光晕

    // 合并两个图层
    p.image(trailLayer, 0, 0);
    p.image(crispLayer, 0, 0);
  };

  p.mousePressed = () => {
    let outer = p.random(5, 15);
    let inner = p.random(1, 5);
    crispObjects.push(new Star(p.mouseX, p.mouseY, outer, inner));
  };

  // ⭐ 星星对象
  class Star {
    constructor(x, y, rOuter, rInner) {
      this.x = x;
      this.y = y;
      this.rOuter = rOuter;
      this.rInner = rInner;
      this.speed = 2;
      this.targetY = p.height - p.random(20, 100);
      this.dead = false;
    }

    update() {
      this.y += this.speed;
      if (this.y >= this.targetY) {
        this.dead = true;
      }
    }

    isDead() {
      return this.dead;
    }

    display(g) {
      g.push();
      g.translate(this.x, this.y);
      g.stroke(255);
      g.fill(255);
      g.beginShape();
      for (let i = 0; i < 4; i++) {
        let angle = p.TWO_PI * i / 4;
        let nextAngle = p.TWO_PI * (i + 1) / 4;
        let x1 = p.cos(angle) * this.rOuter;
        let y1 = p.sin(angle) * this.rOuter;
        let x2 = p.cos(nextAngle) * this.rOuter;
        let y2 = p.sin(nextAngle) * this.rOuter;
        let mx = p.cos(angle + p.PI / 4) * this.rInner;
        let my = p.sin(angle + p.PI / 4) * this.rInner;

        g.vertex(x1, y1);
        g.quadraticVertex(mx, my, x2, y2);
      }
      g.endShape(p.CLOSE);
      g.pop();
    }
  }

  // 💧 Ripple类
  class Ripple {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 0;
      this.alpha = 255;
    }

    update() {
      this.radius += 2;
      this.alpha -= 4;
    }

    display(g) {
      let sw = p.map(this.alpha, 255, 0, 0.1, 2);
      g.stroke(255, 255, 255, this.alpha);
      g.strokeWeight(sw);
      g.noFill();
      g.ellipse(this.x, this.y, this.radius * 2, this.radius);
    }

    finished() {
      return this.alpha <= 0;
    }
  }

  // 🌟 鼠标光晕
  function drawRadialGlow(x, y) {
    let colors = [
      [255, 255, 255, 100],
      [255, 255, 255, 100],
      [255, 255, 255, 100]
    ];
    trailLayer.push();
    trailLayer.noStroke();
    for (let i = 0; i < colors.length; i++) {
      let glowSize = 10 + i * 20 + p.sin(p.frameCount * 0.05 + i) * 5;
      trailLayer.fill(colors[i][0], colors[i][1], colors[i][2], 50 - i * 10);
      trailLayer.ellipse(x, y, glowSize);
    }
    trailLayer.pop();
  }
};

new p5(sketch4, 'sketch-container-4');
