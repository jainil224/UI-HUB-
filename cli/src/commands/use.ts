import { usage } from '../errors.js';
import type { Ctx } from '../ctx.js';
import type { ParsedArgs } from '../args.js';
import type { Command } from './index.js';
import { green, out, printJson, yellow } from '../output.js';
import { boolFlag } from '../args.js';
import { componentFileName, joinDir, printDepsNote, writeCodeFile } from './util.js';

export const useCommand: Command = {
  help: 'Download a component into a directory (writes Name.tsx + prints deps)',
  usage: 'ui-hub use <componentId> [dir] [--dry-run] [--force|--yes] [--json]',
  async run(ctx: Ctx, args: ParsedArgs) {
    const id = args.pos[0];
    const dir = args.pos[1] ?? '.';
    if (!id) usage('ui-hub use <componentId> [dir]');

    const res = await ctx.client.callTool('get_component_code', { componentId: id });
    const name = res?.name ?? id;
    const source = typeof res?.code === 'string' ? res.code : JSON.stringify(res, null, 2);

    const fileName = componentFileName(id, name);
    const path = joinDir(dir, fileName);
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
  },
};