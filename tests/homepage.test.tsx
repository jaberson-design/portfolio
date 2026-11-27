import { render, screen, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { Homepage } from '../src/Homepage.tsx';

vi.mock('../links.json', () => ({
  default: { resume: '/resume.pdf', email: null, phone: null, linkedin: null, instagram: null },
}));

test('the hero Resume link downloads the configured file', () => {
  render(<Homepage onOpenProject={() => {}} />);
  const hero = screen.getByRole('region', { name: 'Introduction' });
  const resume = within(hero).getByRole('link', { name: 'Download résumé' });

  expect(resume.getAttribute('href')).toBe('/resume.pdf');
  expect(resume.hasAttribute('download')).toBe(true);
  expect(resume.hasAttribute('aria-disabled')).toBe(false);
});
