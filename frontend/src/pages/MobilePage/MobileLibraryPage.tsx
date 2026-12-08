import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Menu, Smartphone, X } from 'lucide-react';
import { Iphone17Pro } from '../../components/ui/Iphone17Pro';
import { MobileCodeBox } from '../../components/mobile/MobileCodeBox';
import { MobileSourcePanel } from '../../components/mobile/MobileSourcePanel';
import { ScanToOpenCard } from '../../components/mobile/ScanToOpenCard';
import {
    MOBILE_CATEGORIES,
    MOBILE_GET_STARTED_SECTIONS,
    mobileComponentList,
    type MobileComponentItem,
    type MobileDocSection,
} from '../../data/mobileComponentsData';

const IPhonePreviewFrame = ({
    component,
}: {
    component: MobileComponentItem | null;
}) => (
    <div className="relative mx-auto w-[300px] sm:w-[320px] shrink-0 aspect-[1/2] select-none">
        {/* Base iPhone 17 Pro hardware frame; screen surface is painted by the overlay below */}
        <Iphone17Pro className="h-full w-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]" />

        {/* Interactive component screen aligned to SVG screen rect (14.08, 12.81, 171.98, 374.37).
            Empty screens use a lifted dark gradient instead of pure black so the black
            Dynamic Island silhouette remains readable. */}
        <div
            className="absolute overflow-y-auto overflow-x-hidden"
            style={{
                left: '7.04%',
                top: '3.2025%',
                width: '85.99%',
                height: '93.5925%',
                borderRadius: '14.3% / 6.57%',
                backgroundColor: '#08090D',
                backgroundImage: component
                    ? undefined
                    : 'linear-gradient(180deg, #232C3D 0%, #161D2A 22%, #0C1017 52%, #08090D 100%)',
            }}
        >
            {component ? (
                <div className={component.previewMode === 'full' ? 'h-full w-full' : 'h-full w-full pt-10'}>
                    {component.preview()}
                </div>
            ) : null}
        </div>

        {/* Top Dynamic Island + front camera overlay so camera is always visible above screen */}
        <svg
            viewBox="0 0 200 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        >
            <path
                fill="#000000"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="0.5"
                style={{ filter: 'drop-shadow(0 1px 3px rgba(148,163,184,0.35))' }}
                d="M119.61,33.86h-38.93c-10.48-.18-10.5-15.78,0-15.96,0,0,38.93,0,38.93,0,4.41,0,7.98,3.57,7.98,7.98,0,4.41-3.57,7.98-7.98,7.98Z"
            />
            <path
                fill="#141B7A"
                d="M118.78,29.21c-4.32.06-4.32-6.73,0-6.66,4.32-.06,4.32,6.73,0,6.66Z"
            />
            <circle cx="118.78" cy="25.88" r="1.4" fill="#3B82F6" opacity="0.7" />
        </svg>
    </div>
);

const MobileLibraryPage = () => {
    const { id } = useParams<{ id?: string }>();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const activeComponent = useMemo(
        () => mobileComponentList.find((c) => c.id === id) ?? null,
        [id],
    );

    const activeDoc: MobileDocSection = useMemo(() => {
        if (id === 'installation') return MOBILE_GET_STARTED_SECTIONS[1];
        return MOBILE_GET_STARTED_SECTIONS[0];
    }, [id]);

    const groupedComponents = useMemo(() => {
        return MOBILE_CATEGORIES.map((category) => ({
            category,
            items: mobileComponentList.filter((item) => item.category === category),
        })).filter((group) => group.items.length > 0);
    }, []);

    const selectItem = (slug: string) => {
        navigate(`/mobile/${slug}`);
        setSidebarOpen(false);
    };

    const SidebarContent = () => (
        <div className="space-y-6">
            <div>
                <p className="px-3 text-[10px] font-black uppercase tracking-wider text-brand-yellow">
                    Get Started
                </p>
                <ul className="mt-2 space-y-0.5">
                    {MOBILE_GET_STARTED_SECTIONS.map((sec) => {
                        const isActive = !activeComponent && activeDoc.id === sec.id;
                        return (
                            <li key={sec.id}>
                                <button
                                    type="button"
                                    onClick={() => selectItem(sec.id)}
                                    className={`w-full rounded-md border-2 px-2.5 py-1.5 text-left text-[11px] font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                                        isActive
                                            ? 'border-white bg-brand-blue text-white shadow-[3px_3px_0px_0px_#000000] translate-x-1'
                                            : 'border-transparent text-neutral-400 hover:translate-x-1 hover:bg-neutral-800/70 hover:text-white'
                                    }`}
                                >
                                    {sec.title}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>            {groupedComponents.length > 0 ? (
                groupedComponents.map((group) => (
                    <div key={group.category}>
                        <p className="px-3 text-[10px] font-black uppercase tracking-wider text-brand-yellow">
                            {group.category}
                        </p>
                        <ul className="mt-2 space-y-0.5">
                            {group.items.map((item) => {
                                const isActive = activeComponent?.id === item.id;
                                return (
                                    <li key={item.id}>
                                        <button
                                            type="button"
                                            onClick={() => selectItem(item.id)}
                                            className={`w-full rounded-md border-2 px-2.5 py-1.5 text-left text-[11px] font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                                                isActive
                                                    ? 'border-white bg-brand-blue text-white shadow-[3px_3px_0px_0px_#000000] translate-x-1'
                                                    : 'border-transparent text-neutral-400 hover:translate-x-1 hover:bg-neutral-800/70 hover:text-white'
                                            }`}
                                        >
                                            {item.title}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))
            ) : (
                <div>
                    <p className="px-3 text-[10px] font-black uppercase tracking-wider text-brand-yellow">
                        Components
                    </p>
                    <div className="mt-2 rounded-lg border border-dashed border-neutral-800 bg-brand-surface px-3 py-3 font-mono text-[11px] leading-relaxed text-neutral-500">
                        No mobile components added yet. Components added to{' '}
                        <code className="text-brand-blue">mobileComponentsData.ts</code> will appear here.
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-brand-bg text-white pt-[58px]">
            {/* Mobile/Tablet Drawer Bar */}
            <div className="flex items-center justify-between border-b-2 border-white/[0.08] bg-black px-4 py-2.5 lg:hidden">
                <div className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-300">
                    <Smartphone size={14} className="text-brand-blue" />
                    <span>{activeComponent ? activeComponent.title : activeDoc.title}</span>
                </div>
                <button
                    type="button"
                    onClick={() => setSidebarOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-md border-2 border-white/15 bg-brand-surface px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-white transition-colors hover:border-brand-blue cursor-pointer"
                >
                    {sidebarOpen ? <X size={14} /> : <Menu size={14} />}
                    <span>Menu</span>
                </button>
            </div>

            {sidebarOpen && (
                <div className="border-b-2 border-white/10 bg-black p-4 lg:hidden">
                    <SidebarContent />
                </div>
            )}

            <div className="mx-auto flex max-w-screen-2xl flex-col lg:flex-row">
                {/* LEFT SIDEBAR: Component & Docs List */}
                <aside className="hidden lg:block w-64 shrink-0 border-r-2 border-white/[0.06] px-4 py-8">
                    <div className="sticky top-[82px] max-h-[calc(100vh-100px)] overflow-y-auto pr-1">
                        <SidebarContent />
                    </div>
                </aside>

                {/* CENTER: Component Documentation & Code */}
                <main className="min-w-0 flex-1 px-6 py-8 sm:px-10 lg:py-10">
                    {activeComponent ? (
                        <div className="mx-auto max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 rounded-sm border border-black bg-brand-blue px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-widest text-white shadow-[2px_2px_0px_0px_#000000]">
                                {activeComponent.category}
                            </span>
                            <h1
                                className={
                                    ['Meniscus Tab Bar', 'Apple Liquid Glass Tab Bar', 'Everyday Dock', 'Monea Onboarding'].includes(activeComponent.title)
                                        ? 'mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl'
                                        : 'mt-4 font-heading text-3xl font-black uppercase tracking-tight text-white sm:text-4xl'
                                }
                                style={
                                    ['Meniscus Tab Bar', 'Apple Liquid Glass Tab Bar', 'Everyday Dock', 'Monea Onboarding'].includes(activeComponent.title)
                                        ? { fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }
                                        : undefined
                                }
                            >
                                {activeComponent.title}
                            </h1>
                            <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-400">
                                {activeComponent.description}
                            </p>

                            <div className="mt-10 space-y-10">
                                <div className="relative pl-10">
                                    <span className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-md border-2 border-white bg-brand-blue font-mono text-[11px] font-black text-white shadow-[2px_2px_0px_0px_#000000]">
                                        1
                                    </span>
                                    <h2 className="font-heading text-lg font-black uppercase tracking-tight text-white">Source &amp; AI prompt</h2>
                                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                                        Switch between React Native and Kotlin, or pick a tool under{' '}
                                        <code className="rounded border border-white/10 bg-black px-1.5 py-0.5 font-mono text-[11px] text-brand-blue">
                                            AI Prompt
                                        </code>{' '}
                                        to copy an advanced, tool-specific prompt with the exact source embedded.
                                    </p>
                                    <div className="mt-4">
                                        <MobileSourcePanel component={activeComponent} />
                                    </div>
                                </div>

                                <div className="relative pl-10">
                                    <span className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-md border-2 border-white bg-brand-blue font-mono text-[11px] font-black text-white shadow-[2px_2px_0px_0px_#000000]">
                                        2
                                    </span>
                                    <h2 className="font-heading text-lg font-black uppercase tracking-tight text-white">Use it</h2>
                                    <div className="mt-4">
                                        <MobileCodeBox
                                            fileName="App.tsx"
                                            code={activeComponent.usageCode}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (                        <div className="mx-auto max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 rounded-sm border border-black bg-brand-blue px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-widest text-white shadow-[2px_2px_0px_0px_#000000]">
                                {activeDoc.subtitle}
                            </span>
                            <h1
                                className={
                                    activeDoc.id === 'introduction'
                                        ? 'mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl'
                                        : 'mt-4 font-heading text-3xl font-black uppercase tracking-tight text-white sm:text-4xl'
                                }
                                style={
                                    activeDoc.id === 'introduction'
                                        ? { fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }
                                        : undefined
                                }
                            >
                                {activeDoc.title}
                            </h1>
                            <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-400">
                                {activeDoc.description}
                            </p>

                            <div className="mt-10 space-y-10">
                                {activeDoc.steps.map((step) => (
                                    <div key={step.number} className="relative pl-10">
                                        <span className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-md border-2 border-white bg-brand-blue font-mono text-[11px] font-black text-white shadow-[2px_2px_0px_0px_#000000]">
                                            {step.number}
                                        </span>
                                        <h2 className="font-heading text-lg font-black uppercase tracking-tight text-white">{step.heading}</h2>
                                        <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                                            {step.description}
                                        </p>
                                        {step.code ? (
                                            <div className="mt-4">
                                                <MobileCodeBox
                                                    fileName={step.fileName}
                                                    code={step.code}
                                                />
                                            </div>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </main>

                {/* RIGHT: Sticky iPhone Device Preview */}
                <aside className="shrink-0 px-6 py-8 lg:w-[360px] xl:w-[390px] lg:py-10">
                    <div className="lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-104px)] lg:overflow-y-auto lg:pr-1">
                        <IPhonePreviewFrame component={activeComponent} />
                        {activeComponent ? (
                            <div className="mt-5">
                                <ScanToOpenCard
                                    key={activeComponent.id}
                                    slug={activeComponent.id}
                                    title={activeComponent.title}
                                />
                            </div>
                        ) : null}
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default MobileLibraryPage;