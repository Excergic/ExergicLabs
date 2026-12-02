import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import SystemWalkthroughs, { walkthroughs } from '../app/components/SystemWalkthroughs';

const titles = ['Proofline GTM system', 'GTM system for getting clients', 'Signal-based outbound for Workflows.io'];

function activeSlide() {
  return document.querySelector('.walkthrough-card.is-active') as HTMLElement;
}

describe('System walkthroughs carousel', () => {
  it('lists the three walkthroughs with their YouTube links', () => {
    render(<SystemWalkthroughs />);
    expect(walkthroughs.map((w) => w.title)).toEqual(titles);
    expect(walkthroughs.map((w) => w.youtubeId)).toEqual(['apFqKJe6Gi4', 'TXp3oa7H8_g', 'mV-OsogFn4Y']);
    expect(screen.getByRole('heading', { name: /Watch the systems run/ })).toBeInTheDocument();
    expect(within(activeSlide()).getByRole('link', { name: 'YouTube ↗' })).toHaveAttribute('href', 'https://youtu.be/apFqKJe6Gi4');
  });

  it('shows video only for Proofline and the client system: no code link', () => {
    render(<SystemWalkthroughs />);
    expect(walkthroughs[0].code).toBeUndefined();
    expect(walkthroughs[1].code).toBeUndefined();
    expect(document.querySelectorAll('.code-link')).toHaveLength(0);
  });

  it('starts on the first slide and only the active slide is interactive', () => {
    render(<SystemWalkthroughs />);
    expect(document.querySelector('.carousel-count')).toHaveTextContent('01 / 03');
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
    const cards = document.querySelectorAll('.walkthrough-card');
    expect(cards[1]).toHaveAttribute('aria-hidden', 'true');
    expect(cards[1].querySelector('.walkthrough-inner')).toHaveAttribute('inert');
  });

  it('slides forward and back with the arrows, wrapping at the ends', async () => {
    const user = userEvent.setup();
    render(<SystemWalkthroughs />);
    const next = screen.getByRole('button', { name: 'Next walkthrough' });
    const prev = screen.getByRole('button', { name: 'Previous walkthrough' });
    await user.click(next);
    expect(activeSlide()).toHaveAttribute('aria-label', `2 of 3: ${titles[1]}`);
    expect((document.querySelector('.carousel-track') as HTMLElement).style.getPropertyValue('--active')).toBe('1');
    await user.click(next);
    await user.click(next);
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
    await user.click(prev);
    expect(activeSlide()).toHaveAttribute('aria-label', `3 of 3: ${titles[2]}`);
  });

  it('slides to a card when its peeking card or dot is clicked', async () => {
    const user = userEvent.setup();
    render(<SystemWalkthroughs />);
    await user.click(document.querySelectorAll('.walkthrough-card')[1] as HTMLElement);
    expect(activeSlide()).toHaveAttribute('aria-label', `2 of 3: ${titles[1]}`);
    await user.click(screen.getByRole('button', { name: `Show ${titles[2]}` }));
    expect(activeSlide()).toHaveAttribute('aria-label', `3 of 3: ${titles[2]}`);
  });

  it('moves with the arrow keys', async () => {
    const user = userEvent.setup();
    render(<SystemWalkthroughs />);
    screen.getByRole('region', { name: 'System walkthrough videos' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(activeSlide()).toHaveAttribute('aria-label', `2 of 3: ${titles[1]}`);
    await user.keyboard('{ArrowLeft}');
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
  });

  it('plays the video inside the card and stops it when the card slides away', async () => {
    const user = userEvent.setup();
    const { container } = render(<SystemWalkthroughs />);
    expect(container.querySelector('iframe')).toBeNull();
    await user.click(screen.getByRole('button', { name: `Play ${titles[0]} walkthrough` }));
    const frame = container.querySelector('iframe');
    expect(frame).toHaveAttribute('src', expect.stringContaining('youtube-nocookie.com/embed/apFqKJe6Gi4?autoplay=1'));
    await user.click(screen.getByRole('button', { name: 'Next walkthrough' }));
    expect(container.querySelector('iframe')).toBeNull();
  });

  it('shows a code link when a walkthrough has one', () => {
    render(<SystemWalkthroughs items={[{ id: 'x', title: 'Demo', youtubeId: 'abc', code: { href: 'https://github.com/example/repo', label: 'GitHub repo' } }]} />);
    expect(screen.getByRole('link', { name: 'GitHub repo ↗' })).toHaveAttribute('href', 'https://github.com/example/repo');
  });
});
