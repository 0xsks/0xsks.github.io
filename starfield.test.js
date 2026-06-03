const sketch = require('./starfield');

describe('Starfield sketch', () => {
  let pMock;

  beforeEach(() => {
    pMock = {
      setup: null,
      draw: null,
      windowResized: null,
      createCanvas: jest.fn(),
      resizeCanvas: jest.fn(),
      background: jest.fn(),
      camera: jest.fn(),
      tan: jest.fn().mockReturnValue(0.5),
      random: jest.fn((a, b) => {
        if (b === undefined) return a / 2;
        return (a + b) / 2;
      }),
      color: jest.fn().mockReturnValue('mockColor'),
      fill: jest.fn(),
      noStroke: jest.fn(),
      map: jest.fn().mockReturnValue(50),
      ellipse: jest.fn(),
      stroke: jest.fn(),
      line: jest.fn(),
      windowWidth: 800,
      windowHeight: 600,
      width: 800,
      height: 600,
      WEBGL: 'webgl',
      PI: 3.14159,
      canvas: {}
    };

    sketch(pMock);
  });

  test('setup initializes canvas and stars', () => {
    pMock.setup();

    expect(pMock.createCanvas).toHaveBeenCalledWith(800, 600, 'webgl');
    expect(pMock.canvas.id).toBe('starfield-canvas');
    expect(pMock.random).toHaveBeenCalled();
    expect(pMock.color).toHaveBeenCalled();
  });

  test('draw renders background and updates stars', () => {
    pMock.setup(); // initialize stars
    pMock.draw();

    expect(pMock.background).toHaveBeenCalledWith(0);
    expect(pMock.camera).toHaveBeenCalled();
    expect(pMock.fill).toHaveBeenCalledWith('mockColor');
    expect(pMock.noStroke).toHaveBeenCalled();
    expect(pMock.ellipse).toHaveBeenCalled();
    expect(pMock.stroke).toHaveBeenCalledWith('mockColor');
    expect(pMock.line).toHaveBeenCalled();
  });

  test('windowResized calls resizeCanvas with correct dimensions', () => {
    pMock.windowWidth = 1024;
    pMock.windowHeight = 768;

    pMock.windowResized();

    expect(pMock.resizeCanvas).toHaveBeenCalledWith(1024, 768);
  });
});
