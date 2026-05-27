class Star {
  constructor(p) {
    this.p = p;
    this.x = p.random(-p.width, p.width);
    this.y = p.random(-p.height, p.height);
    this.z = p.random(p.width);
    this.pz = this.z;
    this.color = p.color(p.random(100, 200), p.random(100, 200), p.random(100, 200), p.random(100, 255)); // Cyberpunk color
  }

  update(speed) {
    this.z = this.z - speed;

    if (this.z < 1) {
      this.z = this.p.width;
      this.x = this.p.random(-this.p.width, this.p.width);
      this.y = this.p.random(-this.p.height, this.p.height);
      this.pz = this.z;
    }
  }

  show() {
    this.p.fill(this.color);
    this.p.noStroke();

    let sx = this.p.map(this.x / this.z, 0, 1, 0, this.p.width);
    let sy = this.p.map(this.y / this.z, 0, 1, 0, this.p.height);

    let r = this.p.map(this.z, 0, this.p.width, 8, 0); // Smaller stars for streak effect
    this.p.ellipse(sx, sy, r, r);

    let px = this.p.map(this.x / this.pz, 0, 1, 0, this.p.width);
    let py = this.p.map(this.y / this.pz, 0, 1, 0, this.p.height);

    this.pz = this.z;

    this.p.stroke(this.color);
    this.p.line(px, py, sx, sy);
  }
}

function setupStarfield(p, numStars) {
  p.createCanvas(p.windowWidth, p.windowHeight, p.WEBGL);
  p.canvas.id = 'starfield-canvas'; // Add an id to the canvasa
  let speed = 1; // Increase speed

  let stars = [];
  // Create a random set of stars with cyberpunk colors
  for (let i = 0; i < numStars; i++) {
    stars[i] = new Star(p);
  }
  return { stars, speed };
}

function drawStarfield(p, stars, speed) {
  p.background(0);
  // Removed camX and camY calculations
  p.camera(0, 0, (p.height / 2) / p.tan(p.PI/6), 0, 0, 0, 0, 1, 0);

  for (let i = 0; i < stars.length; i++) {
    stars[i].update(speed);
    stars[i].show();
  }
}

let sketch = function(p) {
  let stars = [];
  let speed;

  p.setup = function() {
    const starfieldData = setupStarfield(p, 800);
    stars = starfieldData.stars;
    speed = starfieldData.speed;
  };

  p.draw = function() {
    drawStarfield(p, stars, speed);
  };

  p.windowResized = function() {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
  };
};

new p5(sketch, 'starfield'); // Create the sketch in the #starfield div
