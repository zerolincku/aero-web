import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FeedbackDemo } from './FeedbackDemo';
import { Textarea } from '@/components/ui/textarea';

const t = (key: string) => key;

describe('FeedbackDemo overlays & Textarea', () => {
  it('opens Dialog variants (form, scrollable, wide detail)', () => {
    render(<FeedbackDemo t={t} />);

    fireEvent.click(screen.getByRole('button', { name: 'Form Dialog' }));
    expect(screen.getByText('Edit Compute Node')).toBeInTheDocument();
    expect(screen.getByLabelText('Hostname')).toHaveValue('worker-node-08');
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByText('Edit Compute Node')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Wide Detail Dialog' }));
    expect(screen.getByText('prod-k8s-us-east-01')).toBeInTheDocument();
  });

  it('opens AlertDialog and handles cancel', () => {
    render(<FeedbackDemo t={t} />);

    fireEvent.click(screen.getByRole('button', { name: /Delete Cluster/i }));
    expect(screen.getByText('Delete production cluster?')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByText('Delete production cluster?')).not.toBeInTheDocument();
  });

  it('opens Sheet drawers including form drawer and direction variants', () => {
    render(<FeedbackDemo t={t} />);

    fireEvent.click(screen.getByRole('button', { name: 'Form Drawer (Right)' }));
    expect(screen.getByText('Edit Member Permissions')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByText('Edit Member Permissions')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Left' }));
    expect(screen.getByText('Left Sheet Drawer')).toBeInTheDocument();
  });

  it('opens Popover quick configuration', () => {
    render(<FeedbackDemo t={t} />);

    fireEvent.click(screen.getByRole('button', { name: /Configure Limits/i }));
    expect(screen.getByText('Node Scheduling Limits')).toBeInTheDocument();
    expect(screen.getByLabelText('Max Pods')).toHaveValue('110');
  });

  it('renders Textarea with invalid and disabled states', () => {
    render(
      <div>
        <Textarea aria-label="notes" aria-invalid="true" defaultValue="bad" />
        <Textarea aria-label="readonly" disabled defaultValue="locked" />
      </div>,
    );

    expect(screen.getByLabelText('notes')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('readonly')).toBeDisabled();
  });
});
