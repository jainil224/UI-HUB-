import React from 'react';
import TemplatesSection from '../HomePage/sections/TemplatesSection';
import AdSlot from '../../components/ads/AdSlot';
import { useSeo } from '../../components/Seo';
import { templatesIndexSeoConfig } from '../../seo/runtime';

const TemplatesPage = () => {
    useSeo(templatesIndexSeoConfig());

    return (
        <div className="min-h-screen flex flex-col bg-black text-white pt-16">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4">
                <AdSlot slotKey="templatesTop" />
            </div>
            <TemplatesSection />
        </div>
    );
};

export default TemplatesPage;
