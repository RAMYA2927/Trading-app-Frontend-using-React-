import { render, screen } from '@testing-library/react';
import App from './App';

test('renders trading register hero', () => {
  render(<App />);
  expect(screen.getByText(/modern trading ui/i)).toBeInTheDocument();
});
