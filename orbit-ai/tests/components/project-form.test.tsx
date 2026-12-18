import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import ProjectForm from '@/components/project-form';
it('submits a valid project', async () => { const save = vi.fn(); const user = userEvent.setup(); render(<ProjectForm onSave={save} onCancel={vi.fn()}/>); await user.type(screen.getByLabelText('Project name'), 'Build dashboard'); await user.selectOptions(screen.getByLabelText('Status'), 'In progress'); await user.click(screen.getByRole('button', { name: 'Save project' })); expect(save).toHaveBeenCalledWith({ name: 'Build dashboard', description: '', status: 'In progress' }); });
it('shows validation errors', async () => { const save = vi.fn(); const user = userEvent.setup(); render(<ProjectForm onSave={save} onCancel={vi.fn()}/>); await user.type(screen.getByLabelText('Project name'), 'x'); await user.click(screen.getByRole('button', { name: 'Save project' })); expect(screen.getByRole('alert')).toBeInTheDocument(); expect(save).not.toHaveBeenCalled(); });
it('cancels editing', async () => { const cancel = vi.fn(); render(<ProjectForm onSave={vi.fn()} onCancel={cancel}/>); await userEvent.setup().click(screen.getByRole('button', { name: 'Cancel' })); expect(cancel).toHaveBeenCalledOnce(); });
