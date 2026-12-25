import React from 'react';
import Hero from './sections/Hero';
import FAQ from './sections/FAQ';
import ComponentGrid from './sections/ComponentGrid';
import Stats from './sections/Stats';
import CategoryShowcase from './sections/CategoryShowcase';
import PopularComponents from './sections/PopularComponents';
import McpAgentSection from './sections/McpAgentSection';
import { useSeo } from '../../components/Seo';
import { homeSeoConfig } from '../../seo/runtime';

const HomePage = () => {
    useSeo(homeSeoConfig());

    return (
        <div className="flex flex-col bg-black">
            <Hero />
            <Stats />
            <ComponentGrid />
            <PopularComponents />
            <McpAgentSection />
            <CategoryShowcase />
            <FAQ />
        </div>
    );
};

export default HomePage;
