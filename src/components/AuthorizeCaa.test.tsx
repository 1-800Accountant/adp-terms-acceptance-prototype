import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { AuthorizeCaa } from './AuthorizeCaa';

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

/** Simulate scrolling the terms panel to the bottom. */
function scrollTermsToEnd() {
  const terms = document.querySelector('.terms') as HTMLElement;
  Object.defineProperty(terms, 'scrollHeight', { value: 1000, configurable: true });
  Object.defineProperty(terms, 'clientHeight', { value: 300, configurable: true });
  Object.defineProperty(terms, 'scrollTop', { value: 700, configurable: true });
  fireEvent.scroll(terms);
}

function acceptButton() {
  return screen.getByRole('button', { name: /accept and authorize/i });
}

describe('AuthorizeCaa gating', () => {
  it('keeps Accept disabled and lists every outstanding requirement up front', () => {
    render(<AuthorizeCaa />);
    expect(acceptButton()).toBeDisabled();

    const todo = screen.getByRole('status');
    expect(within(todo).getByText(/scroll through the authorization terms/i)).toBeInTheDocument();
    expect(within(todo).getByText(/draw your signature/i)).toBeInTheDocument();
    expect(within(todo).getByText(/enter your legal name/i)).toBeInTheDocument();
    expect(within(todo).getByText(/check the agreement box/i)).toBeInTheDocument();
  });

  it('enables Accept only after all four requirements are met, then confirms', () => {
    render(<AuthorizeCaa />);

    scrollTermsToEnd();
    expect(acceptButton()).toBeDisabled();

    // Draw a signature.
    const canvas = screen.getByRole('img', { name: /draw your signature/i });
    fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 40, clientY: 30 });
    fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 40, clientY: 30 });
    expect(acceptButton()).toBeDisabled();

    // Legal name.
    fireEvent.change(screen.getByLabelText(/legal name/i), {
      target: { value: 'Wade Hansen' },
    });
    expect(acceptButton()).toBeDisabled();

    // Agreement checkbox — the last requirement.
    fireEvent.click(screen.getByRole('checkbox'));
    expect(acceptButton()).toBeEnabled();

    // The remaining-items checklist is gone once everything is satisfied.
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    // Submit → confirmation state with the CAA-generated document.
    fireEvent.click(acceptButton());
    expect(screen.getByText(/authorization complete/i)).toBeInTheDocument();
    // The chained CAA document is generated and shown by name.
    expect(screen.getByText(/Client Account Authorization — CAA-4821990\.pdf/i)).toBeInTheDocument();
    expect(screen.getAllByText(/generated/i).length).toBeGreaterThan(0);
    // Captured signature is rendered back.
    expect(screen.getByAltText(/captured signature/i)).toHaveAttribute('src', DATA_URL);
  });
});

describe('developer payload peek', () => {
  it('reveals the TermsAndConditionsAccept payload as CAA', () => {
    render(<AuthorizeCaa />);
    fireEvent.click(screen.getByRole('button', { name: /developer view/i }));
    expect(screen.getByText(/"authorizationType": "CAA"/)).toBeInTheDocument();
  });
});
