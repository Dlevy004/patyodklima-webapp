import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LazyMotion, domAnimation } from 'motion/react';

import Hero from './Hero';
import { HERO_DEFAULT_SRC, HERO_SRC_SET } from '@/config/heroImage';

// The counters are tested in their own component; here only the hero layout matters.
vi.mock('./Milestone', () => ({
    default: ({ title }) => <div data-testid="milestone">{title}</div>,
}));

const renderHero = () => render(
    <LazyMotion features={domAnimation} strict>
        <Hero />
    </LazyMotion>
);

describe('Hero', () => {
    it('renders the main heading and the call to action', () => {
        renderHero();

        expect(screen.getByRole('heading', { level: 1, name: 'Téli melegség, nyári frissesség!' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Foglalj időpontot most!' })).toHaveAttribute('href', '#contact');
    });

    it('loads a responsive, high priority hero image', () => {
        const { container } = renderHero();
        const image = container.querySelector('img.hero-image');

        expect(image).toHaveAttribute('src', HERO_DEFAULT_SRC);
        expect(image).toHaveAttribute('srcset', HERO_SRC_SET);
        expect(image).toHaveAttribute('sizes', '100vw');
        expect(image).toHaveAttribute('fetchpriority', 'high');
        expect(image).not.toHaveAttribute('loading', 'lazy');
    });

    it('renders the three milestones', () => {
        renderHero();

        expect(screen.getAllByTestId('milestone')).toHaveLength(3);
    });
});