let capture;

// from 0 to 1
let colourOffset = 0.0;

let colourOffsetSlider;

function setup() {
  // 640 480
  createCanvas(640, 480);
  capture = createCapture(VIDEO);
  capture.size(640, 480);
  capture.hide();
  pixelDensity(1);
  colorMode(HSL);
  colourOffsetSlider = createSlider(0, 1, 0, 0);
}

function draw() {
  background(255);
  colourOffset = colourOffsetSlider.value();
  capture.loadPixels();
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < capture.height; y++) {
      let pixnum = (x + y * width) * 4;
      // use red to look most like infra red
      let r = capture.pixels[pixnum] / 255;
      r += colourOffset;
      r = fract(r);
      set(x, y, color(r * 360, 100, 50));
      
function drawFaceMesh() {
        noStroke();
        for (let i = 0; i < predictions.length; i++) {
          const keypoints = predictions[i].scaledMesh;
          for (let j = 0; j < keypoints.length; j++) {
            const [x, y, z] = keypoints[j];
            let glow = sin(frameCount * 0.2 + j) * 10 + 15;
            fill(0, 100, 50, 80);
            ellipse(x, y, glow, glow);
          }
        }
      }
    }
  }
  updatePixels();
  //image(capture, 0, 0, width, height);
}

