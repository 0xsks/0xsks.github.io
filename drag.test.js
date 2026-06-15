/**
 * @jest-environment jsdom
 */

describe('drag.js', () => {
  beforeEach(() => {
    jest.resetModules();

    document.body.innerHTML = `
      <div id="container">
        <div class="card">
          <div class="card-content">
            <div class="move-icon"></div>
          </div>
        </div>
      </div>
    `;

    Object.defineProperty(HTMLElement.prototype, 'offsetLeft', { configurable: true, value: 10 });
    Object.defineProperty(HTMLElement.prototype, 'offsetTop', { configurable: true, value: 20 });
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, value: 100 });
    Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, value: 100 });

    require('./drag.js');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('mousedown on move-icon initializes drag correctly', () => {
    const moveIcon = document.querySelector('.move-icon');
    const card = document.querySelector('.card');

    const mousedownEvent = new MouseEvent('mousedown', {
      clientX: 50,
      clientY: 60
    });

    moveIcon.dispatchEvent(mousedownEvent);

    // Verify a placeholder card was inserted
    const placeholder = card.previousSibling;
    expect(placeholder).not.toBeNull();
    expect(placeholder.tagName).toBe('DIV');
    expect(placeholder.style.width).toBe('100px');
    expect(placeholder.style.height).toBe('100px');
    expect(placeholder.style.visibility).toBe('hidden');

    // Verify card styles were updated
    expect(card.style.position).toBe('absolute');
    expect(card.style.zIndex).toBe('1000');
  });

  test('mousemove updates card position when dragging', () => {
    const moveIcon = document.querySelector('.move-icon');
    const card = document.querySelector('.card');

    const mousedownEvent = new MouseEvent('mousedown', {
      clientX: 50,
      clientY: 60
    });
    moveIcon.dispatchEvent(mousedownEvent);

    const mousemoveEvent = new MouseEvent('mousemove', {
      clientX: 100,
      clientY: 120
    });
    document.dispatchEvent(mousemoveEvent);

    // initialMousePos = { x: 50 - 10 = 40, y: 60 - 20 = 40 }
    // new left = 100 - 40 = 60px
    // new top = 120 - 40 = 80px
    expect(card.style.left).toBe('60px');
    expect(card.style.top).toBe('80px');
  });

  test('mouseup resets dragged card', () => {
    const moveIcon = document.querySelector('.move-icon');
    const card = document.querySelector('.card');

    const mousedownEvent = new MouseEvent('mousedown', {
      clientX: 50,
      clientY: 60
    });
    moveIcon.dispatchEvent(mousedownEvent);

    const mouseupEvent = new MouseEvent('mouseup');
    document.dispatchEvent(mouseupEvent);

    expect(card.style.zIndex).toBe('');

    // verify dragging is stopped by dispatching mousemove and checking position does not change
    const mousemoveEvent = new MouseEvent('mousemove', {
      clientX: 100,
      clientY: 120
    });
    document.dispatchEvent(mousemoveEvent);

    expect(card.style.left).not.toBe('60px');
    expect(card.style.top).not.toBe('80px');
  });
});
