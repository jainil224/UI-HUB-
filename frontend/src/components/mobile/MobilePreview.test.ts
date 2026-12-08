import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { MoneaOnboardingPreview } from './MoneaOnboardingPreview';
import { MobileSourcePanel } from './MobileSourcePanel';
import { ScanToOpenCard } from './ScanToOpenCard';
import { mobileComponentList } from '../../data/mobileComponentsData';
import { MobilePlayPage } from '../../pages/MobilePage/MobilePlayPage';

it('renders the onboarding preview', () => {
    const html = renderToStaticMarkup(React.createElement(MoneaOnboardingPreview));
    expect(html).toContain('Own Your Money,');
    expect(html).toContain('Shape Your Life.');
    expect(html).toContain('Next');
});

it('renders the source panel with both language tabs', () => {
    const html = renderToStaticMarkup(
        React.createElement(MobileSourcePanel, { component: mobileComponentList[0] }),
    );
    expect(html).toContain('React Native (TSX)');
    expect(html).toContain('Kotlin (Compose)');
    expect(html).toContain('MoneaOnboarding.tsx');
});

it('renders the full-screen play route for a known slug', () => {
    const html = renderToStaticMarkup(
        React.createElement(
            MemoryRouter,
            { initialEntries: ['/mobile/monea-onboarding/play'] },
            React.createElement(
                Routes,
                null,
                React.createElement(Route, {
                    path: '/mobile/:id/play',
                    element: React.createElement(MobilePlayPage),
                }),
            ),
        ),
    );
    expect(html).toContain('Own Your Money,');
    expect(html).toContain('Monea Onboarding');
    expect(html).toContain('UI HUB');
});

it('redirects an unknown play slug to the library', () => {
    const html = renderToStaticMarkup(
        React.createElement(
            MemoryRouter,
            { initialEntries: ['/mobile/not-a-component/play'] },
            React.createElement(
                Routes,
                null,
                React.createElement(Route, {
                    path: '/mobile/:id/play',
                    element: React.createElement(MobilePlayPage),
                }),
            ),
        ),
    );
    expect(html).toBe('');
});

it('renders the scan card in its checking state before resolving an origin', () => {
    const html = renderToStaticMarkup(
        React.createElement(ScanToOpenCard, {
            slug: 'monea-onboarding',
            title: 'Monea Onboarding',
        }),
    );
    expect(html).toContain('Open on your phone');
    expect(html).not.toContain('<img');
});