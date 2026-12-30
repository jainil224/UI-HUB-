import { usage } from '../errors.js';
import { bold, dim, green, out, printJson, printSummaries, yellow } from '../output.js';
import { boolFlag, strFlag } from '../args.js';
import { writeCodeFile } from './util.js';
export const template = {
    help: 'Inspect templates or fetch the full source of a website template',
    usage: 'ui-hub template <templateId> | template search [query] | template source <templateId> [-o <file>]',
    async run(ctx, args) {
        const [sub, second] = args.pos;
        if (sub === 'search') {
            const params = {};
            if (second)
                params.query = second;
            const category = strFlag(args.flags, 'category');
            if (category)
                params.category = category;
            const premium = boolFlag(args.flags, 'premium');
            const free = boolFlag(args.flags, 'free');
            if (premium)
                params.isPremium = true;
            if (free)
                params.isPremium = false;
            const res = await ctx.client.callTool('search_templates', params);
            if (ctx.json) {
                printJson(res);
                return;
            }
            printSummaries(res?.templates, 'templates');
            out(dim(`${res?.count ?? res?.templates?.length ?? 0} template(s).`));
            return;
        }
        if (sub === 'source') {
            if (!second)
                usage('ui-hub template source <templateId>');
            const res = await ctx.client.callTool('get_template_source', { templateId: second });
            const source = res?.source;
            const sourceText = typeof source === 'string' ? source : source ? JSON.stringify(source, null, 2) : '';
            const output = strFlag(args.flags, 'output') ?? strFlag(args.flags, 'o');
            if (output) {
                if (!source) {
                    if (ctx.json) {
                        printJson({ ok: false, templateId: second, error: 'NO_SOURCE', message: 'No source attached to this template.' });
                        process.exitCode = 1;
                        return;
                    }
                    usage(`No source attached to template "${second}".`);
                }
                const result = await writeCodeFile(output, sourceText, {
                    force: boolFlag(args.flags, 'force'),
                    yes: boolFlag(args.flags, 'yes'),
                    dryRun: boolFlag(args.flags, 'dry-run'),
                    requiredDependencies: res?.dependencies,
                });
                if (ctx.json) {
                    printJson({ ok: true, templateId: second, path: result.path, written: result.written, dryRun: result.dryRun, dependencies: result.dependencies });
                    return;
                }
                out(result.dryRun ? yellow('Dry run complete - no files written.') : green(`Saved source to ${result.path}`));
                return;
            }
            if (ctx.json) {
                printJson(res);
                return;
            }
            out(bold(String(res?.title ?? second)));
            if (res?.isPro)
                out(yellow('premium template'));
            if (res?.description)
                out(String(res.description));
            out('');
            if (!sourceText) {
                out(dim('No source attached to this template.'));
                return;
            }
            process.stdout.write(sourceText);
            if (!sourceText.endsWith('\n'))
                process.stdout.write('\n');
            return;
        }
        if (!sub)
            usage('ui-hub template <templateId>');
        const res = await ctx.client.callTool('get_template', { templateId: sub });
        if (ctx.json) {
            printJson(res);
            return;
        }
        out(bold(String(res?.name ?? sub)));
        out(res?.isPremium ? yellow('premium template — Pro required') : green('free template'));
        if (res?.description)
            out(`${dim('Description  ')}${res.description}`);
        if (Array.isArray(res?.dependencies) && res.dependencies.length)
            out(`${dim('Dependencies')}  ${res.dependencies.join(', ')}`);
        if (typeof res?.code === 'string') {
            out('');
            out(bold('Source:'));
            out(res.code);
        }
    },
};
