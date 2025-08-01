/*
  This sketch is based on "Infinity rainbow" by Jason Labbe
  Original work: https://openprocessing.org/sketch/373256
  Licensed under CC BY-NC-SA 4.0
  
*/
const sketch1 = (p) => {
  let circleCount = 1;
  let lastSecond9 = 0;
  let time = 0;
  let ballSize = 5;
  let increasing = true;

  p.setup = () => {
    p.createCanvas(500, 500);
    p.colorMode(p.HSB, 1);
    p.noStroke();
    p.frameRate(60);
    p.background(0,0);
      // Add a general description of the canvas.
    p.describe('这个等于图片的alt');
  };

  p.draw = () => {

    p.fill(0, 0, 0, 0.05);
    p.rect(0, 0, p.width, p.height);

    let currentSecond = Math.floor(p.millis() / 1000);
    if (currentSecond > lastSecond9) {
      if (increasing) {
        circleCount += 10;
        if (circleCount >= 100) {
          circleCount = 100;
          increasing = false;
        }
      } else {
        circleCount -= 10;
        if (circleCount <= 1) {
          circleCount = 1;
          increasing = true;
        }
      }
      lastSecond9 = currentSecond;
    }

    let saturation = p.map(circleCount, 1, 100, 0, 1);

    for (let i = circleCount; i > 0; i--) {
      let radiusRatio = i / circleCount;
      p.fill(radiusRatio, saturation, 1, 0.3);

      let angle = (p.frameCount - i) * 0.05;
      let x = p.width / 2 + p.sin(angle) * 200;
      let y = p.height / 2 + p.sin(angle * 2) * 100;

      let size = ballSize * (0.5 + radiusRatio * 0.8);
      p.ellipse(x, y, size, size);
    }

    time += 0.01;
  };

  p.mouseMoved = () => {
    ballSize = p.map(p.mouseY, 0, p.height, 2, 50);
  };
};

// 在 HTML 中绑定到某个容器
new p5(sketch1, 'sketch-container-1');
