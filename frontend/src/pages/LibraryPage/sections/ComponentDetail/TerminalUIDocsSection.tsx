import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { NewIntroSequence as TerminalUI } from '../../../../components/ui/TerminalUI';
import { EMBEDDED_SOURCE_CODE } from '../../../../data/embeddedSourceCode';
import { metadata } from '../../../../data/terminalUIDocs';

type InstallTab = 'cli' | 'manual';

interface PropRow {
    name: string;
    type: string;
    defaultValue: string;
    description: string;
}

interface SequencePhase {
    name: string;
    description: string;
}

const CLI_COMMANDS: string[] = [
    'npx uilayouts@latest add terminal-ui',
    "npx shadcn@latest add 'https://www.ui-layouts.com/r/terminal-ui.json'",
];

const PROP_ROWS: PropRow[] = [
    {
        name: 'onComplete',
        type: 'function',
        defaultValue: '-',
        description: 'Callback function when the entire terminal sequence completes',
    },
    {
        name: 'className',
        type: 'string',
        defaultValue: '-',
        description: 'Additional CSS classes for styling the terminal container',
    },
    {
        name: 'style',
        type: 'React.CSSProperties',
        defaultValue: '-',
        description: 'Inline styles for customizing the terminal appearance',
    },
];

const SEQUENCE_PHASES: SequencePhase[] = [
    { name: 'divider', description: 'Creates visual separation lines' },
    { name: 'bar', description: 'Displays shimmer loader progress bars with labels and icons' },
    { name: 'lines', description: 'Shows typewriter-animated text lines' },
    { name: 'message', description: 'Displays static text messages' },
];

const TerminalUIDocsSection: React.FC = () => {
    const [installTab, setInstallTab] = useState<InstallTab>('cli');
    const [replayKey, setReplayKey] = useState(0);
    const sourceCode = useMemo(() => EMBEDDED_SOURCE_CODE['terminal-ui'] || '', []);

    return (
        <section id="terminal-ui-docs" className="w-full space-y-8">
            <style>{`
                .terminal-ui-preview div[style*="letter-spacing"] {
                    overflow-wrap: anywhere;
                    word-break: break-all;
                }
                .terminal-ui-preview div[aria-label] > span {
                    min-width: 0;
                }
                @media (max-width: 360px) {
                    .terminal-ui-preview > div {
                        padding-left: 16px !important;
                        padding-right: 16px !important;
                    }
                    .terminal-ui-preview div[aria-label] > span:nth-child(2) {
                        flex-basis: 58px !important;
                    }
                }
            `}</style>
            <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                    {metadata.title}
                </h3>
                <p className="max-w-4xl text-sm leading-6 text-neutral-300 md:text-base">
                    {metadata.description}
                </p>
            </div>

            <div className="rounded-lg border-2 border-white bg-brand-surface brutal-shadow-black p-4 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="font-mono text-[11px] font-black uppercase tracking-widest text-neutral-400">
                        Component preview
                    </div>
                    <button
                        type="button"
                        onClick={() => setReplayKey((key) => key + 1)}
                        className="inline-flex min-h-[36px] items-center gap-2 rounded-sm border-2 border-black bg-[#1C1C1C] px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-wider text-white shadow-[3px_3px_0px_0px_#000000] transition-colors hover:bg-[#3D5CFF]"
                        aria-label="Replay Terminal UI animation"
                    >
                        <RotateCcw size={13} aria-hidden="true" />
                        Replay animation
                    </button>
                </div>
                <div className="terminal-ui-preview flex min-h-[320px] items-center justify-center overflow-hidden rounded-md border border-white/10 bg-[#0f0e17]">
                    <TerminalUI
                        key={replayKey}
                        style={{ minWidth: 0, width: '100%', maxWidth: 560 }}
                    />
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">
                    Installation
                </h4>
                <div className="overflow-hidden rounded-lg border-2 border-white bg-brand-surface brutal-shadow-black">
                    <div className="flex h-12 items-stretch border-b-2 border-white/10 bg-muted">
                        {(['cli', 'manual'] as InstallTab[]).map((tab) => {
                            const active = installTab === tab;
                            const className = active
                                ? 'min-w-[96px] border-r-2 border-white/10 bg-card px-4 font-mono text-[11px] font-black uppercase tracking-wider text-white'
                                : 'min-w-[96px] border-r-2 border-white/10 px-4 font-mono text-[11px] font-black uppercase tracking-wider text-neutral-400 hover:text-white';
                            return (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setInstallTab(tab)}
                                    className={className}
                                    aria-pressed={active}
                                >
                                    {tab}
                                </button>
                            );
                        })}
                    </div>
                    <div className="space-y-4 p-4 sm:p-5">
                        {installTab === 'cli' ? (
                            <div className="space-y-3">
                                {CLI_COMMANDS.map((command) => (
                                    <pre
                                        key={command}
                                        className="overflow-x-auto whitespace-pre rounded-md border border-white/10 bg-[#0A0A0A] p-3 font-mono text-[12px] leading-5 text-neutral-200"
                                    >
                                        <code>{command}</code>
                                    </pre>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <pre className="overflow-x-auto whitespace-pre rounded-md border border-white/10 bg-[#0A0A0A] p-3 font-mono text-[12px] leading-5 text-neutral-200">
                                    <code>npm install motion</code>
                                </pre>
                                <details className="rounded-md border border-white/10 bg-[#0A0A0A]">
                                    <summary className="cursor-pointer px-3 py-2 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                        Exact component source
                                    </summary>
                                    <pre className="max-h-[360px] overflow-auto border-t border-white/10 p-3 font-mono text-[11px] leading-5 text-neutral-300">
                                        <code>{sourceCode}</code>
                                    </pre>
                                </details>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">
                    Props
                </h4>
                <div className="overflow-x-auto rounded-lg border-2 border-white bg-brand-surface brutal-shadow-black p-2">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                        <thead>
                            <tr className="border-b-2 border-white/20 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                <th className="px-3 py-3">Prop</th>
                                <th className="px-3 py-3">Type</th>
                                <th className="px-3 py-3">Default</th>
                                <th className="px-3 py-3">Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {PROP_ROWS.map((prop) => (
                                <tr key={prop.name} className="border-b border-white/10 last:border-b-0">
                                    <td className="px-3 py-3 font-mono text-[12px] font-bold text-[#A78BFA]">{prop.name}</td>
                                    <td className="px-3 py-3 font-mono text-[12px] text-neutral-300">{prop.type}</td>
                                    <td className="px-3 py-3 font-mono text-[12px] text-neutral-300">{prop.defaultValue}</td>
                                    <td className="px-3 py-3 text-[13px] leading-5 text-neutral-300">{prop.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">
                    Sequence Structure
                </h4>
                <p className="max-w-4xl text-sm leading-6 text-neutral-300 md:text-base">
                    The terminal UI component uses a phase-based sequence system:
                </p>
                <ul className="space-y-2">
                    {SEQUENCE_PHASES.map((phase) => (
                        <li
                            key={phase.name}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-neutral-300"
                        >
                            <strong className="font-mono font-black text-[#A78BFA]">{phase.name}</strong>
                            <span className="text-neutral-400"> - </span>
                            {phase.description}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default TerminalUIDocsSection;
