import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { BrowserRouter } from 'react-router-dom';
import FormPage from './FormPage';

// Helper to wrap components in providers so Mantine elements don't crash the runner
const renderWithProviders = (ui) => {
  return render(
    <MantineProvider>
      <BrowserRouter>
        {ui}
      </BrowserRouter>
    </MantineProvider>
  );
};

describe('Registration Form Component', () => {
  test('renders the form inputs correctly', () => {
    renderWithProviders(<FormPage />);
    
    // Assert that the username input exists on the virtual screen
    const usernameInput = screen.getByLabelText(/username/i);
    expect(usernameInput).toBeInTheDocument();

    // Assert that the email input exists on the virtual screen
    const emailInput = screen.getByLabelText(/email/i);
    expect(emailInput).toBeInTheDocument();
  });
});