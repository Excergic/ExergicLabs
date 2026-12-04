import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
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

describe('System walkthroughs: review follow-ups', () => {
  // jsdom has no PointerEvent, so fireEvent.pointer* would drop pointerType and clientX.
  beforeAll(() => {
    if (!('PointerEvent' in window)) {
      class PointerEventStub extends MouseEvent {
        pointerType: string;
        pointerId: number;
        constructor(type: string, init: PointerEventInit = {}) {
          super(type, init);
          this.pointerType = init.pointerType ?? '';
          this.pointerId = init.pointerId ?? 1;
        }
      }
      (window as unknown as { PointerEvent: typeof PointerEventStub }).PointerEvent = PointerEventStub;
    }
  });

  it('links every card to its own YouTube video', () => {
    render(<SystemWalkthroughs />);
    const cards = Array.from(document.querySelectorAll('.walkthrough-card'));
    const hrefs = cards.map((card) => card.querySelector('a')?.getAttribute('href'));
    expect(hrefs).toEqual(walkthroughs.map((w) => `https://youtu.be/${w.youtubeId}`));
  });

  it('plays each card’s own video, only one at a time, and resets when you come back', async () => {
    const user = userEvent.setup();
    const { container } = render(<SystemWalkthroughs />);
    await user.click(screen.getByRole('button', { name: `Play ${titles[0]} walkthrough` }));
    await user.click(screen.getByRole('button', { name: 'Next walkthrough' }));
    await user.click(screen.getByRole('button', { name: `Play ${titles[1]} walkthrough` }));
    let frames = container.querySelectorAll('iframe');
    expect(frames).toHaveLength(1);
    expect(frames[0].getAttribute('src')).toContain('/embed/TXp3oa7H8_g?');
    await user.click(screen.getByRole('button', { name: 'Previous walkthrough' }));
    frames = container.querySelectorAll('iframe');
    expect(frames).toHaveLength(0);
    expect(screen.getByRole('button', { name: `Play ${titles[0]} walkthrough` })).toBeInTheDocument();
  });

  const swipe = (target: Element, fromX: number, toX: number, pointerId = 1) => {
    fireEvent.pointerDown(target, { pointerType: 'touch', clientX: fromX, pointerId });
    fireEvent.pointerUp(target, { pointerType: 'touch', clientX: toX, pointerId });
  };

  it('ignores a second finger and only lets the first finger finish the swipe', () => {
    render(<SystemWalkthroughs />);
    const viewport = screen.getByRole('region', { name: 'System walkthrough videos' });
    fireEvent.pointerDown(viewport, { pointerType: 'touch', clientX: 300, pointerId: 1 });
    fireEvent.pointerDown(viewport, { pointerType: 'touch', clientX: 50, pointerId: 2 });
    fireEvent.pointerUp(viewport, { pointerType: 'touch', clientX: 250, pointerId: 2 });
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
    fireEvent.pointerUp(viewport, { pointerType: 'touch', clientX: 280, pointerId: 1 });
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
  });

  it('forgets a cancelled touch, so a later lift does not slide', () => {
    render(<SystemWalkthroughs />);
    const viewport = screen.getByRole('region', { name: 'System walkthrough videos' });
    fireEvent.pointerDown(viewport, { pointerType: 'touch', clientX: 300, pointerId: 1 });
    fireEvent.pointerCancel(viewport, { pointerType: 'touch', pointerId: 1 });
    fireEvent.pointerUp(viewport, { pointerType: 'touch', clientX: 100, pointerId: 1 });
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
  });

  it('swipes left to go forward and right to go back; short drags and mouse drags do nothing', () => {
    render(<SystemWalkthroughs />);
    const viewport = screen.getByRole('region', { name: 'System walkthrough videos' });
    swipe(viewport, 300, 200);
    expect(activeSlide()).toHaveAttribute('aria-label', `2 of 3: ${titles[1]}`);
    swipe(viewport, 200, 300);
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
    swipe(viewport, 300, 280);
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
    fireEvent.pointerDown(viewport, { pointerType: 'mouse', clientX: 300 });
    fireEvent.pointerUp(viewport, { pointerType: 'mouse', clientX: 100 });
    expect(activeSlide()).toHaveAttribute('aria-label', `1 of 3: ${titles[0]}`);
  });

  it('does not start a video from the tap that ends a swipe', () => {
    const { container } = render(<SystemWalkthroughs />);
    const poster = screen.getByRole('button', { name: `Play ${titles[0]} walkthrough` });
    swipe(poster, 300, 200);
    fireEvent.click(poster);
    expect(container.querySelector('iframe')).toBeNull();
    // The next ordinary tap still plays.
    const nextPoster = screen.getByRole('button', { name: `Play ${titles[1]} walkthrough` });
    fireEvent.pointerDown(nextPoster, { pointerType: 'touch', clientX: 100 });
    fireEvent.pointerUp(nextPoster, { pointerType: 'touch', clientX: 100 });
    fireEvent.click(nextPoster);
    expect(container.querySelector('iframe')?.getAttribute('src')).toContain('/embed/TXp3oa7H8_g?');
  });

  it('renders nothing for an empty list instead of dividing by zero', () => {
    const { container } = render(<SystemWalkthroughs items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
