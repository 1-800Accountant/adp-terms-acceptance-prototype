import '@testing-library/jest-dom';
import { afterEach } from 'vitest';

// Clear any browser storage between tests so state can never leak across tests.
afterEach(() => {
  try {
    localStorage.clear();
  } catch {
    // jsdom always provides localStorage; guard defensively regardless.
  }
});
