import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import { App } from './App';

describe('<App />', () => {
  it('renders', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch,
    );

    render(<App />);

    expect(screen.getByText('Frontend')).toBeTruthy();
    await screen.findByText(/Backend health:/);

    vi.unstubAllGlobals();
  });
});
