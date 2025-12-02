// Simple, working 400x400 disco party — paste into the p5 web editor
function setup() {
  let canvas = createCanvas(400, 400);
    canvas.parent("mysketch");
  angleMode(RADIANS);
  rectMode(CENTER);
  noStroke();
}

function draw() {
  background(20, 10, 40); // night club background

  drawCeilingWire();
  drawDiscoBall();
  drawLightBeams();
  drawFloor();
  drawDancers();
  drawConfetti();
}

/* Ceiling wire */
function drawCeilingWire() {
  stroke(200);
  strokeWeight(2);
  line(width/2, 0, width/2, 95);
  noStroke();
}

/* Disco ball */
function drawDiscoBall() {
  push();
  translate(width/2, 110);
  // main sphere
  for (let r = 60; r > 0; r -= 1) {
    let t = map(r, 0, 60, 0, 1);
    let c = lerpColor(color(80,86,92), color(220,220,230), 1 - t*0.8);
    fill(c);
    ellipse(0, 0, r*2, r*1.9);
  }

  // tiles (simpler grid)
  let tile = 8;
  let rot = frameCount * 0.02;
  for (let x = -60; x <= 60; x += tile) {
    for (let y = -60; y <= 60; y += tile) {
      if (x*x + y*y <= 60*60) {
        let nx = x / 60;
        let ny = y / 60;
        // light direction rotates
        let light = createVector(cos(rot + 0.5), sin(rot + 0.2), 0.7).normalize();
        let normalZ = sqrt(max(0, 1 - nx*nx - ny*ny));
        let dot = constrain(nx * light.x + ny * light.y + normalZ * light.z, -0.2, 0.9);
        let brightness = map(dot, -0.2, 0.9, 0.2, 1);
        let base = color(170, 175, 180);
        let tileCol = lerpColor(base, color(255,255,255), brightness);
        push();
        translate(x, y*0.98);
        rotate(rot*0.25 + (x+y)*0.002);
        fill(tileCol);
        rect(0, 0, tile-1, tile-1.4);
        pop();
      }
    }
  }

  // glint
  push();
  rotate(rot*1.6);
  fill(255, 255, 220, 170);
  ellipse(60*0.18, -60*0.12, 16, 8);
  pop();

  pop();
}

/* Colored light beams */
function drawLightBeams() {
  let t = frameCount * 0.015;
  let beams = [
    { col: color(255,80,110,110), off: -0.9 },
    { col: color(100,200,255,100), off: 0.0 },
    { col: color(120,255,150,100), off: 0.9 }
  ];

  for (let b of beams) {
    let ang = t + b.off;
    push();
    translate(width/2, 120);
    rotate(ang + PI/2);
    for (let s = 0; s < 6; s++) {
      let alpha = map(s, 0, 5, 140, 8);
      let c = b.col;
      fill(red(c), green(c), blue(c), alpha);
      beginShape();
      vertex(-6 + s*2, 0 + s*3);
      vertex(6 - s*2, 0 + s*3);
      vertex(50 + s*8, 300);
      endShape(CLOSE);
    }
    pop();
  }
}

/* Floor */
function drawFloor() {
  let floorTop = 220;
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 12; j++) {
      let x = j * (width/12) + (i % 2 === 0 ? 0 : width/24);
      let y = floorTop + i * 18;
      let shade = map(y, floorTop, height, 70, 20);
      fill(shade, 20, 110);
      rect(x, y, width/12 - 4, 14, 3);
    }
  }
  // subtle reflection band
  noStroke();
  for (let i = 0; i < 6; i++) {
    fill(255, 255, 255, map(i, 0, 6, 20, 0));
    ellipse(width/2, 255 + i*7, 260 - i*30, 36 - i*4);
  }
}

/* Dancers */
function drawDancers() {
  let baseY = 300;
  let dancers = [
    { x: 120, s: 1.0 },
    { x: 200, s: 1.05 },
    { x: 280, s: 0.95 }
  ];
  for (let i = 0; i < dancers.length; i++) {
    drawDancer(dancers[i].x, baseY, dancers[i].s, i);
  }
}

function drawDancer(x, y, s, idx) {
  push();
  translate(x, y);
  scale(s);
  let beat = sin(frameCount * 0.12 + idx * 0.8) * 6;
  let sway = sin(frameCount * 0.06 + idx * 0.5) * 6;

  // shadow
  fill(10, 10, 10, 80);
  ellipse(0, 30, 40 * s, 10 * s);

  // legs
  push();
  rotate(radians(sway * 0.8));
  fill(30);
  rect(-6, 8 + beat*0.2, 8, 28, 6);
  rect(10, 8 - beat*0.2, 8, 28, 6);
  pop();

  // body
  fill(28);
  ellipse(0, -4, 34, 40);

  // head
  fill(36);
  ellipse(0, -30, 22, 24);

  // arms
  stroke(36);
  strokeWeight(6);
  noFill();
  let armSwing = sin(frameCount * 0.15 + idx) * 0.7;
  push();
  translate(-12, -10);
  rotate(-0.4 + armSwing);
  line(0, 0, -18, 10);
  pop();
  push();
  translate(12, -10);
  rotate(0.4 - armSwing);
  line(0, 0, 18, 10);
  pop();
  noStroke();

  // shirt accent
  fill(lerpColor(color(230,110,130), color(120,200,240), idx/2));
  rect(0, -8, 18, 8, 4);

  pop();
}

/* Confetti */
function drawConfetti() {
  for (let i = 0; i < 24; i++) {
    let t = (frameCount * 0.8 + i * 25) % 400;
    let x = (i * 37 + t * (1 + (i % 3) * 0.02)) % width;
    let y = (t * 0.6 + (i * 19) % 200) % height;
    push();
    translate(x, y);
    rotate(t * 0.04 + i);
    let c = lerpColor(color(255,180,50), color(120,240,200), (i % 5)/5);
    fill(c);
    rect(0, 0, 4 + (i%3), 6 - (i%3));
    pop();
  }
}
