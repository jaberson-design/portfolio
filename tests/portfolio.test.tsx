import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';
import { App } from '../src/App.tsx';
import { projectPath, projects } from '../src/projects.ts';

const agent = createAgent();

async function skipIntro(user: ReturnType<typeof userEvent.setup>) {
  const intro = await screen.findByRole('dialog', { name: 'Portfolio introduction' });
  await user.click(within(intro).getByRole('button', { name: 'Skip intro' }));
  await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Portfolio introduction' })).toBeNull());
}

test('the intro can be skipped and replays on a fresh load in the same tab', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);
  await skipIntro(user);

  unmount();
  render(<App />);
  expect(await screen.findByRole('dialog', { name: 'Portfolio introduction' })).toBeTruthy();
});

test.each(projects)('direct links open $name and Close returns to the work grid', async (project) => {
  history.replaceState(null, '', projectPath(project));
  const user = userEvent.setup();
  render(<App />);

  expect(screen.queryByRole('dialog', { name: project.title })).toBeNull();
  await skipIntro(user);
  const dialog = await screen.findByRole('dialog', { name: project.title });
  const view = within(dialog);
  expect(screen.queryByRole('dialog', { name: 'Portfolio introduction' })).toBeNull();
  if (project.type === 'Case Study') {
    expect(view.getByRole('heading', { name: 'Challenges' })).toBeTruthy();
    expect(view.getByRole('link', { name: /Next Project/ })).toBeTruthy();
    expect(view.getByRole('button', { name: 'Back to top' })).toBeTruthy();
  } else {
    expect(view.getByText('Click anywhere inside to browse, outside to close')).toBeTruthy();
    expect(view.getByRole('button', { name: 'Previous slide' }).getAttribute('aria-disabled')).toBe('true');
    expect(view.getByRole('button', { name: 'Next slide' })).toBeTruthy();
  }
  const close = view.getByRole('button', { name: 'Close' });
  expect(within(close).getByText('Close')).toBe(close);
  expect(close.querySelector('img')?.getAttribute('src')).toBe('/art/close.svg');
  await user.click(close);
  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(location.hash).toBe('#work');
    expect(document.activeElement?.id).toBe('work-title');
  });
});

test('Next Project opens the other case study and Close restores the original card', async () => {
  const user = userEvent.setup();
  render(<App />);
  await skipIntro(user);

  const original = screen.getByRole('link', { name: 'Open Muvi CMS' });
  await user.click(original);
  const cms = await screen.findByRole('dialog', { name: 'Transforming the Muvi CMS Experience' });
  cms.scrollTop = 500;
  await user.click(within(cms).getByRole('link', { name: /Next Project/ }));

  const website = await screen.findByRole('dialog', { name: 'Redefining the Future of Video Streaming' });
  const close = within(website).getByRole('button', { name: 'Close' });
  expect(location.pathname).toBe('/projects/muvi-website/');
  expect(website).toBe(cms);
  expect(website.scrollTop).toBe(0);
  expect(document.activeElement).toBe(close);
  expect(within(website).getByRole('link', { name: /Next Project/ }).getAttribute('href')).toBe('/projects/muvi-cms/');
  await user.click(close);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(location.pathname).toBe('/');
    expect(document.activeElement).toBe(original);
  });
});

test('an agent can open and close each named project from its card', async () => {
  render(<App />);
  await skipIntro(userEvent.setup());

  const visible = agent.snapshot().filter((item) => !item.offPage && item.component !== 'more');
  for (const item of visible) expect(item.label).toBeTruthy();
  for (const project of projects) {
    const label = `Open ${project.name}`;
    expect(visible.some((item) => item.label === label)).toBe(true);
    await act(async () => {
      const result = await agent.act({ steps: [{ ref: label, action: 'press' }] });
      expect(result.ok, result.error?.message).toBe(true);
    });

    const dialog = await screen.findByRole('dialog', { name: project.title });
    expect(location.pathname).toBe(projectPath(project));
    expect(agent.snapshot().some((item) => !item.offPage && item.label === project.title)).toBe(true);
    await act(async () => {
      const result = await agent.act({ steps: [{ ref: project.title, action: 'press', args: ['Close'] }] });
      expect(result.ok, result.error?.message).toBe(true);
    });

    await waitFor(() => {
      expect(document.body.contains(dialog)).toBe(false);
      expect(location.pathname).toBe('/');
      expect(document.activeElement?.getAttribute('aria-label')).toBe(label);
    });
  }
});
