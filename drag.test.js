/**
 * @jest-environment jsdom
 */

describe('drag.js', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="container">
        <div class="card" id="card1" style="width: 100px; height: 100px; left: 10px; top: 10px;">
          <div>
            <div class="move-icon" id="move-icon-1">Move</div>
          </div>
        </div>
        <div class="card" id="card2" style="width: 100px; height: 100px; left: 10px; top: 120px;">
          <div>
            <div class="move-icon" id="move-icon-2">Move</div>
          </div>
        </div>
      </div>
    `;

    // Mock offset properties which aren't fully supported in JSDOM
    const card1 = document.getElementById('card1');
    Object.defineProperty(card1, 'offsetLeft', { value: 10, writable: true });
    Object.defineProperty(card1, 'offsetTop', { value: 10, writable: true });
    Object.defineProperty(card1, 'offsetWidth', { value: 100, writable: true });
    Object.defineProperty(card1, 'offsetHeight', { value: 100, writable: true });

    // Ensure clean state by requiring the file fresh
    jest.resetModules();
    require('./drag.js');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('should start dragging on mousedown', () => {
    const moveIcon = document.getElementById('move-icon-1');
    const card1 = document.getElementById('card1');

    const mousedownEvent = new MouseEvent('mousedown', {
      clientX: 50,
      clientY: 50,
      bubbles: true
    });

    moveIcon.dispatchEvent(mousedownEvent);

    expect(card1.style.position).toBe('absolute');
    expect(card1.style.zIndex).toBe('1000');

    // Check if placeholder was created
    const container = document.getElementById('container');
    expect(container.children.length).toBe(3); // card1, card2, placeholder

    const placeholder = container.children[0];
    expect(placeholder.style.visibility).toBe('hidden');
    expect(placeholder.style.width).toBe('100px');
    expect(placeholder.style.height).toBe('100px');
  });

  test('should update position on mousemove after mousedown', () => {
    const moveIcon = document.getElementById('move-icon-1');
    const card1 = document.getElementById('card1');

    moveIcon.dispatchEvent(new MouseEvent('mousedown', {
      clientX: 50,
      clientY: 50,
      bubbles: true
    }));

    document.dispatchEvent(new MouseEvent('mousemove', {
      clientX: 70,
      clientY: 80,
      bubbles: true
    }));

    // initialMousePos = { x: 50 - 10, y: 50 - 10 } = { 40, 40 }
    // left = 70 - 40 = 30px
    // top = 80 - 40 = 40px
    expect(card1.style.left).toBe('30px');
    expect(card1.style.top).toBe('40px');
  });

  test('should stop dragging on mouseup', () => {
    const moveIcon = document.getElementById('move-icon-1');
    const card1 = document.getElementById('card1');

    moveIcon.dispatchEvent(new MouseEvent('mousedown', {
      clientX: 50,
      clientY: 50,
      bubbles: true
    }));

    document.dispatchEvent(new MouseEvent('mouseup', {
      bubbles: true
    }));

    expect(card1.style.zIndex).toBe('');

    // Mouse move should not update position anymore
    document.dispatchEvent(new MouseEvent('mousemove', {
      clientX: 100,
      clientY: 100,
      bubbles: true
    }));

    // left and top should remain the same as inline styles from beginning
    expect(card1.style.left).toBe('10px');
    expect(card1.style.top).toBe('10px');
  });

  test('mousemove without mousedown does nothing', () => {
    const card1 = document.getElementById('card1');

    document.dispatchEvent(new MouseEvent('mousemove', {
      clientX: 70,
      clientY: 80,
      bubbles: true
    }));

    expect(card1.style.left).toBe('10px');
    expect(card1.style.top).toBe('10px');
    expect(card1.style.position).not.toBe('absolute');
  });
});
