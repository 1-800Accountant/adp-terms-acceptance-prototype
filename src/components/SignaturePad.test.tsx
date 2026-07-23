import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { fireEvent } from '@testing-library/react';
import { SignaturePad } from './SignaturePad';

/**
 * jsdom has no real 2D canvas, so stub the bits SignaturePad uses: a drawing
 * context and toDataURL. This lets us assert the base64 capture contract.
 */
const DATA_URL = 'data:image/png;base64,STUBSIGNATURE';

beforeEach(() => {
  const ctx = {
    scale: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    clearRect: vi.fn(),
    lineCap: '',
    lineJoin: '',
    lineWidth: 0,
    strokeStyle: '',
  };
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D,
  );
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(DATA_URL);
});

describe('SignaturePad', () => {
  it('emits a base64 data URL after a stroke and clears back to empty', () => {
    const onChange = vi.fn();
    render(<SignaturePad onChange={onChange} />);
    const canvas = screen.getByRole('img', { name: /draw your signature/i });

    // A stroke: down → move (ink) → up should emit the captured data URL.
    fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 40, clientY: 30 });
    fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 40, clientY: 30 });

    expect(onChange).toHaveBeenLastCalledWith(DATA_URL);

    // Clear resets the pad and reports an empty signature.
    fireEvent.click(screen.getByRole('button', { name: /clear/i }));
    expect(onChange).toHaveBeenLastCalledWith('');
  });
});
