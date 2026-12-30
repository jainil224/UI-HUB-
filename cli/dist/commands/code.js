import { usage } from '../errors.js';
import { green, out, printJson, yellow } from '../output.js';
import { boolFlag, strFlag } from '../args.js';
import { printDepsNote, resolveOutputPath, writeCodeFile } from './util.js';
export const code = {
    help: 'Print component source code (or write it to a file with -o)',
    usage: 'ui-hub code <componentId> [-o <file>] [--framework react] [--styling tailwind|css|scss] [--dry-run] [--force|--yes] [--json]',
    async run(ctx, args) {
        const id = args.pos[0];
        if (!id)
            usage('ui-hub code <componentId>');
        const params = { componentId: id };
        const framework = strFlag(args.flags, 'framework');
        if (framework)
            params.framework = framework;
        const styling = strFlag(args.flags, 'styling');
        if (styling)
            params.styling = styling;
        const res = await ctx.client.callTool('get_component_code', params);
        const name = res?.name ?? id;
        const source = typeof res?.code === 'string' ? res.code : JSON.stringify(res, null, 2);
        const output = strFlag(args.flags, 'output') ?? strFlag(args.flags, 'o');
        if (output) {
            const path = resolveOutputPath(output, id, name);
            const result = await writeCodeFile(path, source, {
                force: boolFlag(args.flags, 'force'),
                yes: boolFlag(args.flags, 'yes'),
                dryRun: boolFlag(args.flags, 'dry-run'),
                requiredDependencies: res?.dependencies,
            });
            if (ctx.json) {
                printJson({ ok: true, id, name, path: result.path, written: result.written, dryRun: result.dryRun, dependencies: result.dependencies });
                return;
            }
            out(result.dryRun ? yellow('Dry run complete - no files written.') : green(`Saved ${name} to ${result.path}`));
            printDepsNote(res?.dependencies);
            return;
        }
        if (ctx.json) {
            printJson(res);
            return;
        }
        process.stdout.write(source);
        if (!source.endsWith('\n'))
            process.stdout.write('\n');
        printDepsNote(res?.dependencies);
    },
};
