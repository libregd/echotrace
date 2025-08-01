/*
  This sketch is inspired on "The Piano Recital" by Corey Huang
  Original work: https://openprocessing.org/sketch/1174589
  Licensed under CC BY-NC-SA 4.0
*/

const sketch12 = (p) => {
  let keys = [];
  let decorations = [];
  let oscillators = {};
  let currentStyle = 'chiptune';

  let stylePresets = {
    chiptune: { wave: 'square', effects: null },
    minimal:  { wave: 'sine', effects: 'delay' },
    arcade:   { wave: 'square', effects: 'noise' },
    lofi:     { wave: 'triangle', effects: 'reverb' }
  };

  let effects = {
    reverb: new p5.Reverb(),
    delay: new p5.Delay()
  };

  p.setup = function () {
    p.createCanvas(500, 500);
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(14);

    let layout = {
      startX: 76,
      startY: 130,
      whiteKeyWidth: 50,
      whiteKeyHeight: 100,
      blackKeyWidth: 30,
      blackKeyHeight: 40,
      rowSpacing: 10
    };

let rows = [
  { letters: ['Q','W','E','R','T','Y','U'], freqs: [65.41, 73.42, 82.41, 87.31, 98.00, 110.00, 123.47] },        // C2 ~ B2
  { letters: ['A','S','D','F','G','H','J'], freqs: [130.81, 146.83, 164.81, 174.61, 196.00, 220.00, 246.94] },   // C3 ~ B3
  { letters: ['Z','X','C','V','B','N','M'], freqs: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88] }    // C4 ~ B4
];


    let skipBlack = [2, 6];

    for (let r = 0; r < rows.length; r++) {
      for (let i = 0; i < rows[r].letters.length; i++) {
        let x = layout.startX + i * layout.whiteKeyWidth;
        let y = layout.startY + r * (layout.whiteKeyHeight + layout.rowSpacing);
        keys.push(new PianoKey(x, y, layout.whiteKeyWidth, layout.whiteKeyHeight, rows[r].letters[i], rows[r].freqs[i]));

        if (i < rows[r].letters.length - 1 && !skipBlack.includes(i)) {
          let bx = x + layout.whiteKeyWidth * 0.7;
          let by = y;
          decorations.push({x: bx, y: by});
        }
      }
    }

    p.userStartAudio();
  };

  p.draw = function () {
    p.background(0);
    drawStyleList();
    drawWhiteKeys();
    drawBlackDecorations();
  };

  function drawWhiteKeys() {
    keys.forEach(k => k.display(p));
  }

  function drawBlackDecorations() {
    p.fill(50);
    decorations.forEach(d => {
      p.rect(d.x, d.y, 30, 40, 2, 2); 
    });
  }

  function drawStyleList() {
    let styles = Object.keys(stylePresets);
    p.textSize(16);
    let cols = 2;
    let spacingX = 180;
    let spacingY = 26;
    let startX = 122;
    let startY = 40;

    let emojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣"];

    for (let i = 0; i < styles.length; i++) {
      let col = i % cols;
      let row = Math.floor(i / cols);
      let x = startX + col * spacingX;
      let y = startY + row * spacingY;

      let name = styles[i];
      let prefix = emojis[i] || (i + 1) + ": ";
      let displayName = prefix + " " + name;

      p.textAlign(p.LEFT, p.CENTER);
      if (name === currentStyle) {
        p.fill(0, 180, 255);
        p.text("▶ " + displayName, x, y);
      } else {
        p.fill(160);
        p.text(displayName, x, y);
      }
    }
  }

  class PianoKey {
    constructor(x, y, w, h, letter, freq) {
      this.x = x;
      this.y = y;
      this.w = w;
      this.h = h;
      this.letter = letter;
      this.freq = freq;
      this.pressed = false;
    }

    display(p) {
      p.fill(this.pressed ? 200 : 255);
      p.rect(this.x, this.y, this.w, this.h, 0, 0, 4, 4);
      p.fill(30);
      p.text(this.letter, this.x + this.w / 2, this.y + this.h - 18);
    }
  }

  p.keyPressed = function () {
    if ('1234'.includes(p.key)) {
      currentStyle = ['chiptune', 'minimal', 'arcade', 'lofi'][parseInt(p.key) - 1];
      return;
    }

    let letter = p.key.toUpperCase();
    let matchedKey = keys.find(k => k.letter === letter);

    if (matchedKey && !oscillators[letter]) {
      matchedKey.pressed = true;
      let style = stylePresets[currentStyle];

      let osc = new p5.Oscillator(style.wave);
      osc.freq(matchedKey.freq);
      osc.amp(0.4);
      osc.start();

      if (style.effects === 'reverb') {
        effects.reverb.process(osc, 3, 2);
      }
      if (style.effects === 'delay') {
        effects.delay.process(osc, 0.2, 0.5, 2000);
      }
      if (style.effects === 'noise') {
        let noise = new p5.Noise('white');
        noise.amp(0.2);
        noise.start();
        setTimeout(() => noise.stop(), 120);
      }

      oscillators[letter] = osc;
    }
  };

  p.keyReleased = function () {
    let letter = p.key.toUpperCase();
    let matchedKey = keys.find(k => k.letter === letter);

    if (matchedKey) {
      matchedKey.pressed = false;
    }

    if (oscillators[letter]) {
      oscillators[letter].stop();
      delete oscillators[letter];
    }
  };
};

new p5(sketch12, "sketch-container-12");
