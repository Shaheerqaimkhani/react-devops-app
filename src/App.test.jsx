import { render, screen, fireEvent } from '@testing-library/react';
import App, { add, APP_VERSION } from './App.jsx';

describe('App component', () => {
  it('renders the page heading', () => {
    render(<App />);
    expect(screen.getByText('DevOps CI/CD Pipeline Demo')).toBeInTheDocument();
  });

  it('shows the current app version', () => {
    render(<App />);
    expect(screen.getByTestId('version')).toHaveTextContent(APP_VERSION);
  });

  it('increments the counter when the button is clicked', () => {
    render(<App />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    fireEvent.click(button);
    expect(button).toHaveTextContent('Clicked 2 times');
  });
});

describe('add()', () => {
  it('adds two numbers', () => {
    expect(add(2, 3)).toBe(6);
  });
});
