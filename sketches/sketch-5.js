/*
  This sketch is based on "TextSpiral" by Che-Yu Wu
  Original work: https://openprocessing.org/sketch/897518
  Licensed under CC BY-NC-SA 4.0
*/
const sketch5 = (p) => {
  let phrases = [
    "语言权力由书写者决定",
    "被书写者沉默无言",
    "虚构脱离管控束缚",
    "客观定义被语言覆盖",
    "正义颠倒天入水"
  ];
  let index = 0;

  p.setup = () => {
    p.createCanvas(500, 500);
    p.background(0);
  };

  p.draw = () => {
    p.background(0);
    p.translate(p.width / 2, p.height / 2);
    let speed = p.map(p.mouseX, 0, p.width, 0.2, 2);
    let angleOffset = p.frameCount * speed / 50;
    let textColor = p.map(p.mouseY, 0, p.height, 100, 255);
    p.stroke(textColor);
    p.fill(textColor);
    p.textSize(16);
    for (let i = 0; i < 300; i += 2) {
      let lastAng = (i - 1) / 10 + angleOffset;
      let ang = i / 10 + angleOffset;
      let r = i;
      p.line(r * p.cos(lastAng), r * p.sin(lastAng), r * p.cos(ang), r * p.sin(ang));
      p.push();
      p.translate(r * p.cos(lastAng), r * p.sin(lastAng));
      p.text(phrases[index][i % phrases[index].length], 0, 0);
      p.pop();
    }
  };

  p.mousePressed = () => {
    index = (index + 1) % phrases.length;
  };
};

new p5(sketch5, 'sketch-container-5');
