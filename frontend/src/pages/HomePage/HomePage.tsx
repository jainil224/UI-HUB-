import React from 'react';
import Hero from './sections/Hero';
import FAQ from './sections/FAQ';
import ComponentGrid from './sections/ComponentGrid';
import Stats from './sections/Stats';
import CategoryShowcase from './sections/CategoryShowcase';
import PopularComponents from './sections/PopularComponents';
import McpAgentSection from './sections/McpAgentSection';
import AdSlot from '../../components/ads/AdSlot';
import { useSeo } from '../../components/Seo';
import { homeSeoConfig } from '../../seo/runtime';

const HomePage = () => {
    useSeo(homeSeoConfig());

    return (
        <div className="flex flex-col bg-black">
            <Hero />
            <Stats />
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4">
                <AdSlot slotKey="homeAfterStats" />
            </div>
            <ComponentGrid />
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4">
                <AdSlot slotKey="homeExplore" />
            </div>
            <PopularComponents />
            <McpAgentSection />
            <CategoryShowcase />
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4">
                <AdSlot slotKey="homeAfterCategories" />
            </div>
            <FAQ />
        </div>
    );
};

export default HomePage;
