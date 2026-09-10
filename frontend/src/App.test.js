import { render, screen } from '@testing-library/react';
import App from './App';
test('shows the blog sign-in form', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
});
