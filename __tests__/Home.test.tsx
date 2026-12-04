import React from 'react';
import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../app/page';

const gtmStages = ['Data mining', 'Signals', 'Pre-processing', 'Enrichment', 'Scoring', 'CRM update', 'Agentic account research', 'Personalized DM'];
const marketingLayers = ['Data', 'Brain', 'Harness', 'Tools'];

it('removes the one-decision section', () => {
  render(<Home />);
  expect(screen.queryByText('One decision that mattered')).not.toBeInTheDocument();
  expect(screen.queryByText(/contacts held back before outreach/)).not.toBeInTheDocument();
});

it('shows both systems under case studies with centered headings, GTM first', () => {
  render(<Home />);
  const work = screen.getByRole('region', { name: 'Case studies' });
  const headings = within(work).getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
  expect(headings).toEqual(['GTM engineering system', 'Marketing engineering system']);
});

it('shows the GTM workflow stages in order', () => {
  render(<Home />);
  const gtm = screen.getByRole('region', { name: 'GTM engineering system' });
  const list = within(gtm).getByRole('list', { name: 'GTM workflow stages' });
  expect(within(list).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(gtmStages);
});

it('splits scoring into deterministic and agentic passes and writes score, signals and ICP fit to the CRM', () => {
  render(<Home />);
  const scoring = screen.getByRole('listitem', { name: 'Scoring' });
  expect(within(scoring).getByText('Deterministic')).toBeVisible();
  expect(within(scoring).getByText('Rule-based')).toBeVisible();
  expect(within(scoring).getByText('Agentic')).toBeVisible();
  const crm = within(screen.getByRole('listitem', { name: 'CRM update' })).getByRole('list', { name: 'Fields written to the CRM' });
  expect(within(crm).getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Score', 'Signals', 'ICP fit']);
  expect(screen.getByRole('listitem', { name: 'Personalized DM' })).toHaveClass('is-final');
});

it('shows the marketing system layers, learning loop and two human checkpoints', () => {
  render(<Home />);
  const marketing = screen.getByRole('region', { name: 'Marketing engineering system' });
  const layers = within(marketing).getByRole('list', { name: 'Marketing system layers' });
  expect(within(layers).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(marketingLayers);
  // The loop label must reach screen readers: no aria-hidden anywhere above it.
  const loopLabel = within(layers).getByText('Outcomes feed back into the Brain');
  expect(loopLabel.closest('[aria-hidden="true"]')).toBeNull();
  expect(loopLabel.closest('[role="listitem"]')).toHaveClass('flow-loop');
  const checkpoints = within(marketing).getByRole('list', { name: 'Human approval checkpoints' });
  expect(within(checkpoints).getAllByRole('listitem')).toHaveLength(2);
  expect(within(checkpoints).getByText('Approve the experiment design')).toBeVisible();
  expect(within(checkpoints).getByText('Validate the learning')).toBeVisible();
  const outcomes = within(marketing).getByRole('list', { name: 'What the system changes' });
  expect(within(outcomes).getAllByRole('listitem').map((li) => li.querySelector('strong')?.textContent)).toEqual([
    'Faster learning loops',
    'More experiments',
    'Human oversight',
  ]);
});

it('does not claim speed or volume numbers that are not confirmed', () => {
  render(<Home />);
  const marketing = screen.getByRole('region', { name: 'Marketing engineering system' });
  const text = marketing.textContent ?? '';
  // Unconfirmed figures from the source material, in any phrasing.
  for (const figure of ['19', '1.2', '30', ' 7 ']) expect(text).not.toContain(figure);
  expect(text).not.toMatch(/\d+(\.\d+)?\s+\w*\s*(days?|experiments?|x\b|%)/i);
});

it('keeps the walkthrough videos after the case studies', () => {
  render(<Home />);
  const work = document.getElementById('selected-work')!;
  const videos = document.getElementById('walkthroughs')!;
  expect(work.compareDocumentPosition(videos) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
