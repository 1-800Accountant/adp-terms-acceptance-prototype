import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '../ui';

export interface SignaturePadProps {
  /**
   * Called whenever the signature changes. Receives a base64 PNG data URL while
   * there is ink on the canvas, or '' when the pad is empty / cleared — matching
   * ADP's base64 `signature` field.
   */
  onChange: (dataUrl: string) => void;
  /** Accessible label for the drawing surface. */
  ariaLabel?: string;
}

/**
 * A draw-to-sign canvas. The client signs with the mouse or a touch/pen pointer;
 * on each stroke the current drawing is exported with `toDataURL('image/png')`
 * and handed up via `onChange` for the `signature` field.
 */
export function SignaturePad({ onChange, ariaLabel = 'Draw your signature' }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const hasInk = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [empty, setEmpty] = useState(true);

  // Size the backing store to the element's CSS box × devicePixelRatio so lines
  // stay crisp, then scale the context so we can draw in CSS pixels.
  const setup = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#121724';
  }, []);

  useEffect(() => {
    setup();
    window.addEventListener('resize', setup);
    return () => window.removeEventListener('resize', setup);
  }, [setup]);

  const pointFromEvent = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const emit = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    onChange(hasInk.current ? canvas.toDataURL('image/png') : '');
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    try {
      canvasRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // pointer capture is unavailable in some environments (e.g. jsdom); ignore
    }
    drawing.current = true;
    last.current = pointFromEvent(e);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !last.current) return;
    const p = pointFromEvent(e);
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    if (!hasInk.current) {
      hasInk.current = true;
      setEmpty(false);
    }
  };

  const end = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    drawing.current = false;
    last.current = null;
    try {
      canvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // pointer may already be released; ignore
    }
    emit();
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    hasInk.current = false;
    setEmpty(true);
    onChange('');
  };

  return (
    <div className="sig">
      <div className="sig__surface">
        <canvas
          ref={canvasRef}
          className="sig__canvas"
          role="img"
          aria-label={ariaLabel}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerLeave={end}
          onPointerCancel={end}
        />
        <span className="sig__baseline" aria-hidden="true" />
        {empty && (
          <span className="sig__placeholder" aria-hidden="true">
            Sign here
          </span>
        )}
      </div>
      <div className="sig__actions">
        <span className="sig__hint">Draw your signature above using your mouse or finger.</span>
        <Button variant="text" small onClick={clear} disabled={empty}>
          Clear
        </Button>
      </div>
    </div>
  );
}
