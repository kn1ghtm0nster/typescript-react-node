import { describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import * as ApiModule from './Api';
import DisplayTodos from './DisplayTodos';

describe('Test DisplayTodos', () => {
  it('spy on getUsersTodos', async () => {
    const user = userEvent.setup();
    const spy = vi
      .spyOn(ApiModule, 'getUsersTodos')
      .mockImplementation(async (username) => {
        return [
          {
            id: 1,
            userId: 1,
            username,
            title: 'test@test.com',
          },
        ];
      });

    render(<DisplayTodos />);

    await user.type(screen.getByTestId('user-input'), 'bret');
    // NOTE: this is needed in order to properly handle the transition and update the UI
    // If this is not wrapped in act, the UI might not update correctly due to the transition and test continues to fail
    await act(async () => {
      await user.click(screen.getByText('Show Message & Data'));
    });
    await screen.findByRole('list');

    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
