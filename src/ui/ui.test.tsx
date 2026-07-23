import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  Avatar,
  Button,
  Card,
  Chip,
  Dialog,
  EmptyState,
  Field,
  IconButton,
  Input,
  KpiCard,
  Modal,
  Pill,
  Select,
  Spinner,
  Tabs,
  Textarea,
} from './index';
import type { ButtonVariant, PillTone, TabItem } from './index';

describe('ui/Button', () => {
  it('renders a button with its accessible name and the primary variant by default', () => {
    render(<Button>Run payroll</Button>);
    const btn = screen.getByRole('button', { name: 'Run payroll' });
    expect(btn).toHaveClass('pui2-btn', 'pui2-btn--primary');
    expect(btn).toHaveAttribute('type', 'button');
  });

  it.each(['teal', 'secondary', 'text', 'danger'] as ButtonVariant[])(
    'applies the %s variant class',
    (variant) => {
      render(<Button variant={variant}>Go</Button>);
      expect(screen.getByRole('button', { name: 'Go' })).toHaveClass(`pui2-btn--${variant}`);
    },
  );

  it('applies the compact class when small', () => {
    render(<Button small>Go</Button>);
    expect(screen.getByRole('button', { name: 'Go' })).toHaveClass('pui2-btn--sm');
  });

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('merges a caller-provided className', () => {
    render(<Button className="extra">Go</Button>);
    expect(screen.getByRole('button', { name: 'Go' })).toHaveClass('pui2-btn', 'extra');
  });
});

describe('ui/IconButton', () => {
  it('renders with its aria-label and shows the notification dot when asked', () => {
    const { container } = render(
      <IconButton aria-label="Notifications" dot>
        <svg />
      </IconButton>,
    );
    expect(screen.getByRole('button', { name: 'Notifications' })).toHaveClass('pui2-icon-btn');
    expect(container.querySelector('.pui2-icon-btn__dot')).toBeInTheDocument();
  });
});

describe('ui/Card', () => {
  it('renders children on the card surface', () => {
    render(<Card>Body copy</Card>);
    const card = screen.getByText('Body copy');
    expect(card).toHaveClass('pui2-card');
    expect(card).not.toHaveClass('pui2-card--pad');
  });

  it('applies the larger padding when padded', () => {
    render(<Card padded>Body copy</Card>);
    expect(screen.getByText('Body copy')).toHaveClass('pui2-card--pad');
  });
});

describe('ui/KpiCard', () => {
  it('renders label, value, and a toned delta', () => {
    const { container } = render(
      <KpiCard label="Next payroll" value="$4,821.09" delta="up 12%" deltaTone="positive" />,
    );
    expect(screen.getByText('Next payroll')).toHaveClass('pui2-kpi__label');
    expect(screen.getByText('$4,821.09')).toHaveClass('pui2-kpi__value');
    expect(screen.getByText('up 12%')).toHaveClass('pui2-kpi__delta--positive');
    expect(container.querySelector('.pui2-kpi')).toBeInTheDocument();
  });

  it('omits the delta row when no delta is given', () => {
    const { container } = render(<KpiCard label="Employees" value="12" />);
    expect(container.querySelector('.pui2-kpi__delta')).not.toBeInTheDocument();
  });
});

describe('ui/Chip (Pill)', () => {
  it('renders a neutral chip by default', () => {
    render(<Chip>Draft</Chip>);
    expect(screen.getByText('Draft')).toHaveClass('pui2-chip', 'pui2-chip--neutral');
  });

  it.each(['success', 'warning', 'error', 'info', 'neutral', 'brand'] as PillTone[])(
    'applies the %s tone class',
    (tone) => {
      render(<Chip tone={tone}>Tag</Chip>);
      expect(screen.getByText('Tag')).toHaveClass(`pui2-chip--${tone}`);
    },
  );

  it('exports Pill as an alias of Chip', () => {
    expect(Pill).toBe(Chip);
  });
});

describe('ui/Tabs', () => {
  const items: TabItem[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'history', label: 'History' },
  ];

  it('renders a tablist and marks only the active tab as selected', () => {
    render(<Tabs items={items} value="history" onChange={() => {}} />);
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
    expect(screen.getByRole('tab', { name: 'History' })).toHaveAttribute('aria-selected', 'true');
  });

  it('fires onChange with the clicked tab id', () => {
    const onChange = vi.fn();
    render(<Tabs items={items} value="overview" onChange={onChange} />);
    fireEvent.click(screen.getByRole('tab', { name: 'History' }));
    expect(onChange).toHaveBeenCalledWith('history');
  });
});

describe('ui/Dialog (Modal)', () => {
  it('renders nothing when closed', () => {
    render(
      <Dialog open={false} title="Pay stub">
        Body
      </Dialog>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders title, body, and footer with dialog semantics', () => {
    render(
      <Dialog open title="Pay stub" footer={<button>Done</button>}>
        Stub body
      </Dialog>,
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Stub body')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Done' })).toBeInTheDocument();
  });

  it('labels the dialog via aria-labelledby pointing at the title', () => {
    render(
      <Dialog open title="Pay stub">
        Body
      </Dialog>,
    );
    const dialog = screen.getByRole('dialog');
    const labelledBy = dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const title = document.getElementById(labelledBy as string);
    expect(title).toHaveTextContent('Pay stub');
  });

  it('fires onClose from the close button', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Pay stub" onClose={onClose}>
        Body
      </Dialog>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('fires onClose on Escape', () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Pay stub" onClose={onClose}>
        Body
      </Dialog>,
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('fires onClose when the scrim is clicked but not from inside the dialog', () => {
    const onClose = vi.fn();
    const { container } = render(
      <Dialog open title="Pay stub" onClose={onClose}>
        <span>Inside</span>
      </Dialog>,
    );
    fireEvent.click(screen.getByText('Inside'));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.click(container.querySelector('.pui2-dialog-backdrop') as HTMLElement);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('moves focus into the dialog on open, locks scroll, and restores both on close', () => {
    const outside = document.createElement('button');
    document.body.appendChild(outside);
    outside.focus();
    const { rerender } = render(
      <Dialog open title="Pay stub">
        Body
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <Dialog open={false} title="Pay stub">
        Body
      </Dialog>,
    );
    expect(document.body.style.overflow).toBe('');
    expect(outside).toHaveFocus();
    outside.remove();
  });

  it('exports Modal as an alias of Dialog', () => {
    expect(Modal).toBe(Dialog);
  });
});

describe('ui/Field', () => {
  it('associates the label with the control via htmlFor', () => {
    render(
      <Field label="Legal name" htmlFor="legal-name">
        <Input id="legal-name" />
      </Field>,
    );
    expect(screen.getByLabelText('Legal name')).toBeInTheDocument();
  });

  it('describes the control with the hint via aria-describedby', () => {
    render(
      <Field label="Routing number" htmlFor="routing" hint="Nine digits">
        <Input id="routing" />
      </Field>,
    );
    const input = screen.getByLabelText('Routing number');
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy as string)).toHaveTextContent('Nine digits');
  });

  it('replaces the hint with the error and keeps the aria-describedby association', () => {
    render(
      <Field label="Routing number" htmlFor="routing" hint="Nine digits" error="Enter nine digits">
        <Input id="routing" error />
      </Field>,
    );
    expect(screen.queryByText('Nine digits')).not.toBeInTheDocument();
    const input = screen.getByLabelText('Routing number');
    const describedBy = input.getAttribute('aria-describedby');
    const message = document.getElementById(describedBy as string);
    expect(message).toHaveTextContent('Enter nine digits');
    expect(message).toHaveClass('pui2-field__hint--error');
  });
});

describe('ui/Input', () => {
  it('sets aria-invalid and the error class when error', () => {
    render(<Input aria-label="Amount" error />);
    const input = screen.getByRole('textbox', { name: 'Amount' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveClass('pui2-input--error');
  });

  it('is not marked invalid by default and supports the compact size', () => {
    render(<Input aria-label="Amount" small />);
    const input = screen.getByRole('textbox', { name: 'Amount' });
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveClass('pui2-input--sm');
  });
});

describe('ui/Select', () => {
  it('renders options and sets aria-invalid when error', () => {
    render(
      <Select aria-label="State" error>
        <option value="ut">Utah</option>
      </Select>,
    );
    const select = screen.getByRole('combobox', { name: 'State' });
    expect(select).toHaveClass('pui2-select', 'pui2-select--error');
    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('option', { name: 'Utah' })).toBeInTheDocument();
  });
});

describe('ui/Textarea', () => {
  it('renders a textarea and sets aria-invalid when error', () => {
    render(<Textarea aria-label="Notes" error />);
    const textarea = screen.getByRole('textbox', { name: 'Notes' });
    expect(textarea).toHaveClass('pui2-textarea', 'pui2-textarea--error');
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
  });
});

describe('ui/Spinner', () => {
  it('announces itself as a loading status', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status', { name: 'Loading' });
    expect(spinner).toHaveClass('pui2-spinner');
  });

  it('honors the size prop', () => {
    render(<Spinner size={40} />);
    expect(screen.getByRole('status', { name: 'Loading' })).toHaveStyle({
      width: '40px',
      height: '40px',
    });
  });
});

describe('ui/Avatar', () => {
  it('renders initials at the default 36px size', () => {
    render(<Avatar initials="WH" />);
    const avatar = screen.getByText('WH');
    expect(avatar).toHaveClass('pui2-avatar');
    expect(avatar).toHaveStyle({ width: '36px', height: '36px' });
  });

  it('renders the image instead of initials when src is set', () => {
    render(<Avatar initials="WH" src="photo.png" alt="Wade Hansen" />);
    expect(screen.getByRole('img', { name: 'Wade Hansen' })).toBeInTheDocument();
    expect(screen.queryByText('WH')).not.toBeInTheDocument();
  });
});

describe('ui/EmptyState', () => {
  it('renders icon, title, description, and action', () => {
    render(
      <EmptyState
        icon={<svg data-testid="empty-icon" />}
        title="No payrolls yet"
        description="Run your first payroll to see it here."
        action={<Button>Run payroll</Button>}
      />,
    );
    expect(screen.getByTestId('empty-icon')).toBeInTheDocument();
    expect(screen.getByText('No payrolls yet')).toHaveClass('pui2-empty__title');
    expect(screen.getByText('Run your first payroll to see it here.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Run payroll' })).toBeInTheDocument();
  });
});
