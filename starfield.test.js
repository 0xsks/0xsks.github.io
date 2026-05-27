const { sketch } = require('./starfield.js');

describe('Star', () => {
  let mockP5;
  let p;

  beforeEach(() => {
    mockP5 = {
      width: 800,
      height: 600,
      windowWidth: 800,
      windowHeight: 600,
      WEBGL: 'webgl',
      random: jest.fn((min, max) => {
        if (max === undefined) {
          return min / 2;
        }
        return (min + max) / 2;
      }),
      color: jest.fn(() => 'mocked-color'),
      fill: jest.fn(),
      noStroke: jest.fn(),
      map: jest.fn((val, start1, stop1, start2, stop2) => {
          return start2 + (stop2 - start2) * ((val - start1) / (stop1 - start1));
      }),
      ellipse: jest.fn(),
      stroke: jest.fn(),
      line: jest.fn(),
      createCanvas: jest.fn(),
      canvas: { id: '' },
    };

    // We mock the entire sketch execution just to expose the Star class
    sketch(mockP5);
  });

  it('initializes with random properties', () => {
    const star = new mockP5.Star();

    expect(star.x).toBe(0); // (-800 + 800) / 2 = 0
    expect(star.y).toBe(0); // (-600 + 600) / 2 = 0
    expect(star.z).toBe(400); // 800 / 2 = 400
    expect(star.pz).toBe(400);
    expect(star.color).toBe('mocked-color');
    expect(mockP5.random).toHaveBeenCalled();
    expect(mockP5.color).toHaveBeenCalled();
  });

  it('updates position and resets when z < 1', () => {
    mockP5.setup();
    // After setup, speed = 1.

    const star = new mockP5.Star();
    star.z = 2; // Close to reset

    star.update();

    expect(star.z).toBe(1); // 2 - 1 = 1

    star.update();
    // Now z < 1, so it should reset
    expect(star.z).toBe(800); // p.width
    expect(star.x).toBe(0);
    expect(star.y).toBe(0);
    expect(star.pz).toBe(800);
  });

  it('draws correctly', () => {
     const star = new mockP5.Star();
     star.show();

     expect(mockP5.fill).toHaveBeenCalledWith('mocked-color');
     expect(mockP5.noStroke).toHaveBeenCalled();
     expect(mockP5.ellipse).toHaveBeenCalled();
     expect(mockP5.stroke).toHaveBeenCalledWith('mocked-color');
     expect(mockP5.line).toHaveBeenCalled();
  });
});
