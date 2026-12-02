import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sparkles, Terminal, Layers, ShieldCheck } from 'lucide-react';
import { useSeo } from '../../components/Seo';
import { aiToolsIndexSeoConfig } from '../../seo/runtime';
import {
    AI_TOOL_GUIDES,
    AI_TOOLS_COMPARE,
    aiToolGuideBySlug,
    aiToolPath,
} from '../../data/aiToolGuides';

const CHOOSE_BY_WORKFLOW = [
    {
        icon: Terminal,
        title: 'An agent that edits files',
        body: 'Use Codex for a build contract, or Antigravity when the agent needs an explicit do-not fence around the animation logic.',
        tools: ['codex', 'antigravity'],
    },
    {
        icon: Sparkles,
        title: 'A chat that returns code',
        body: 'Use Claude for a numbered brief with a ground-truth reference, or ADVANCE when the component has to move between several assistants.',
        tools: ['claude', 'advance'],
    },
    {
        icon: Layers,
        title: 'A visual builder or inline edit',
        body: 'Use Lovable when the first result has to be a rendered, responsive component, and Cursor when the file tree already carries the context.',
        tools: ['lovable', 'cursor'],
    },
];

const AiToolsPage = () => {
    useSeo(aiToolsIndexSeoConfig());

    return (
        <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white pt-16">
            <section className="relative overflow-hidden border-b-4 border-black px-6 pb-16 pt-16 sm:pt-20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.035) 1px,transparent 1px)',
                        backgroundSize: '34px 34px',
                        maskImage: 'linear-gradient(to bottom,black 45%,transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom,black 45%,transparent 100%)',
                    }}
                />

                <div className="relative mx-auto max-w-6xl">
                    <div className="inline-flex items-center gap-2 rounded border-2 border-white/20 bg-[#141414] px-3 py-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#3D5CFF]" />
                        <span className="font-mono text-[10px] font-black uppercase tracking-widest text-neutral-300">
                            Six prompt systems
                        </span>
                    </div>

                    <h1 className="mt-6 max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
                        AI Tool Guides
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
                        UI HUB ships the same component in six prompt formats because the assistants do not work the
                        same way. A file-editing agent needs boundaries and verification. A chat assistant needs a
                        reference and a numbered checklist. A visual builder needs the result described before the
                        code. These guides document each format block by block, using the exact builders the site
                        uses.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                            to="/library"
                            className="inline-flex items-center gap-2 rounded border-2 border-black bg-[#3D5CFF] px-5 py-3 font-mono text-[11px] font-black uppercase tracking-wider text-white shadow-[4px_4px_0px_0px_#000000] transition-transform hover:-translate-y-0.5"
                        >
                            Browse components
                            <ArrowRight size={15} />
                        </Link>
                        <Link
                            to={aiToolPath('codex')}
                            className="inline-flex items-center gap-2 rounded border-2 border-white/25 bg-[#141414] px-5 py-3 font-mono text-[11px] font-black uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
                        >
                            Start with Codex
                            <ArrowUpRight size={15} />
                        </Link>
                    </div>

                    <ul className="mt-10 flex flex-wrap items-center gap-3">
                        {AI_TOOL_GUIDES.map((guide) => (
                            <li key={guide.key}>
                                <Link
                                    to={aiToolPath(guide.slug)}
                                    className="flex items-center gap-2 rounded border border-neutral-800 bg-[#111111] px-2.5 py-1.5 transition-colors hover:border-neutral-600"
                                    title={`${guide.name} prompt guide`}
                                >
                                    <span className={`flex h-5 w-5 items-center justify-center rounded ${guide.logoBg} p-0.5`}>
                                        <img
                                            src={guide.logo}
                                            alt=""
                                            className={`h-full w-full object-contain ${guide.logoInvert ? 'brightness-0 invert' : ''}`}
                                        />
                                    </span>
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                                        {guide.name}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="px-6 py-14">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-8 flex items-end justify-between gap-4">
                        <div>
                            <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#3D5CFF]">
                                The formats
                            </p>
                            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                Pick the guide for your tool
                            </h2>
                        </div>
                        <p className="hidden max-w-sm text-right text-xs text-neutral-500 md:block">
                            Three formats are free to copy: Codex, Cursor and Lovable. ADVANCE, Antigravity and Claude
                            are Pro tools.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {AI_TOOL_GUIDES.map((guide) => (
                            <Link
                                key={guide.key}
                                to={aiToolPath(guide.slug)}
                                className="group flex h-full flex-col rounded-xl border-2 border-neutral-800 bg-[#111111] p-5 transition-all hover:-translate-y-1 hover:border-neutral-500 hover:shadow-[6px_6px_0px_0px_#000000]"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <span className={`flex h-12 w-12 items-center justify-center rounded-lg border-2 border-white/15 ${guide.logoBg} p-2`}>
                                        <img
                                            src={guide.logo}
                                            alt={`${guide.name} logo`}
                                            className={`h-full w-full object-contain ${guide.logoInvert ? 'brightness-0 invert' : ''}`}
                                            draggable={false}
                                        />
                                    </span>
                                    <span
                                        className={`rounded border px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-widest ${
                                            guide.tier === 'Free'
                                                ? 'border-emerald-500/40 text-emerald-400'
                                                : 'border-[#FFC700]/40 text-[#FFC700]'
                                        }`}
                                    >
                                        {guide.tier}
                                    </span>
                                </div>

                                <h3 className="mt-4 text-lg font-black uppercase tracking-tight text-white">
                                    {guide.name}
                                </h3>
                                <p className="mt-1 text-xs font-bold text-neutral-400">{guide.tagline}</p>
                                <p className="mt-3 flex-1 text-xs leading-relaxed text-neutral-500">
                                    {guide.promptSummary}
                                </p>

                                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-widest text-[#3D5CFF]">
                                    Read guide
                                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-y-4 border-black bg-[#0B0B0D] px-6 py-14">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">Choose by workflow</h2>
                    <div className="mt-8 grid gap-5 md:grid-cols-3">
                        {CHOOSE_BY_WORKFLOW.map((entry) => {
                            const Icon = entry.icon;
                            return (
                                <div key={entry.title} className="rounded-xl border-2 border-neutral-800 bg-[#111111] p-5">
                                    <Icon size={20} className="text-[#3D5CFF]" aria-hidden="true" />
                                    <h3 className="mt-3 text-sm font-black uppercase tracking-wider text-white">
                                        {entry.title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-relaxed text-neutral-400">{entry.body}</p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {entry.tools.map((slug) => {
                                            const guide = aiToolGuideBySlug(slug);
                                            if (!guide) return null;
                                            return (
                                                <Link
                                                    key={slug}
                                                    to={aiToolPath(guide.slug)}
                                                    className="rounded border border-neutral-700 px-2 py-1 font-mono text-[9px] font-black uppercase tracking-widest text-neutral-300 transition-colors hover:border-[#3D5CFF] hover:text-white"
                                                >
                                                    {guide.name}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="px-6 py-14">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">One component, six shapes</h2>
                    <p className="mt-2 max-w-2xl text-sm text-neutral-400">
                        The reference implementation is the same in every format. What changes is how much scope,
                        verification and output control the tool needs around it.
                    </p>

                    <div className="mt-8 overflow-x-auto rounded-xl border-2 border-neutral-800">
                        <table className="w-full min-w-[620px] border-collapse text-left">
                            <thead>
                                <tr className="bg-[#141414]">
                                    <th scope="col" className="px-4 py-3 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                        Tool
                                    </th>
                                    <th scope="col" className="px-4 py-3 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                        Prompt shape
                                    </th>
                                    <th scope="col" className="px-4 py-3 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                        Expected output
                                    </th>
                                    <th scope="col" className="px-4 py-3 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                        Tier
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {AI_TOOLS_COMPARE.map((row) => {
                                    const guide = aiToolGuideBySlug(row.key);
                                    if (!guide) return null;
                                    return (
                                        <tr key={row.key} className="border-t border-neutral-800">
                                            <th scope="row" className="px-4 py-3">
                                                <Link
                                                    to={aiToolPath(guide.slug)}
                                                    className="font-bold text-sm text-white underline-offset-4 hover:text-[#3D5CFF] hover:underline"
                                                >
                                                    {guide.name}
                                                </Link>
                                            </th>
                                            <td className="px-4 py-3 text-xs text-neutral-400">{row.shape}</td>
                                            <td className="px-4 py-3 text-xs text-neutral-400">{row.output}</td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`font-mono text-[10px] font-black uppercase tracking-widest ${
                                                        guide.tier === 'Free' ? 'text-emerald-400' : 'text-[#FFC700]'
                                                    }`}
                                                >
                                                    {guide.tier}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section className="px-6 pb-20">
                <div className="mx-auto max-w-6xl rounded-2xl border-2 border-[#3D5CFF] bg-[#101528] p-8">
                    <ShieldCheck size={22} className="text-[#3D5CFF]" aria-hidden="true" />
                    <h2 className="mt-3 text-2xl font-black uppercase tracking-tight">Copy limits and tiers</h2>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-300">
                        Free accounts get five prompt copies per UTC day from Codex, Cursor and Lovable. ADVANCE,
                        Antigravity and Claude require Pro. The prompt content itself is documented here in full, so
                        you can write your own version of any format without copying it from the site.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                            to="/pricing"
                            className="inline-flex items-center gap-2 rounded border-2 border-black bg-white px-4 py-2.5 font-mono text-[10px] font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_#000000] hover:bg-[#FFC700]"
                        >
                            Compare plans
                            <ArrowRight size={13} />
                        </Link>
                        <Link
                            to="/library"
                            className="inline-flex items-center gap-2 rounded border-2 border-white/25 px-4 py-2.5 font-mono text-[10px] font-black uppercase tracking-wider text-white hover:bg-white hover:text-black"
                        >
                            Open the library
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AiToolsPage;
