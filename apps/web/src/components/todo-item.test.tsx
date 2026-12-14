import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TodoItem } from './todo-item';

afterEach(cleanup);

const todo = { id: 7, title: 'Belajar Bun', completed: false };

describe('TodoItem', () => {
  it('papar tajuk todo', () => {
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Belajar Bun')).toBeInTheDocument();
  });

  it('panggil onToggle bila checkbox diklik', async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} />);

    await user.click(screen.getByRole('checkbox', { name: 'Tanda Belajar Bun' }));
    expect(onToggle).toHaveBeenCalledWith(7, true);
  });

  it('panggil onDelete bila butang padam diklik', async () => {
    const onDelete = vi.fn();
    const user = userEvent.setup();
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} />);

    await user.click(screen.getByRole('button', { name: 'Padam' }));
    expect(onDelete).toHaveBeenCalledWith(7);
  });
});
