import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Polyfill window.matchMedia for Mantine and responsive design testing
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated but needed for older support
    removeListener: vi.fn(), // Deprecated but needed for older support
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});