import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../app/components/Hero';
import { siteConfig } from '../app/site-config';

it('shows the headline and a single Book a call button', () => {
  render(<Hero />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Data to Deal');
  const links = screen.getAllByRole('link');
  expect(links).toHaveLength(1);
  expect(screen.queryAllByRole('button')).toHaveLength(0);
  expect(links[0]).toHaveTextContent('Book a call');
  expect(links[0]).toHaveAttribute('href', siteConfig.calendar);
  expect(links[0]).toHaveAttribute('target', '_blank');
  expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer');
  expect(screen.queryByText('Explore the workflow')).not.toBeInTheDocument();
  expect(screen.queryByText('Work with me')).not.toBeInTheDocument();
});

it('no longer shows the eyebrow line or the prospect qualification panel', () => {
  render(<Hero />);
  expect(screen.queryByText(/Independent GTM Engineer/i)).not.toBeInTheDocument();
  expect(screen.queryByText('Prospect qualification')).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Inspect decision' })).not.toBeInTheDocument();
});
