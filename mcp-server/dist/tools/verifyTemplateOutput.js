import { z } from 'zod';
import { createTool, mcpError, mcpResult } from './helpers.js';
import { permissionService } from '../services/permissionService.js';
import { buildTemplateBundle, sha256 } from '../services/templateSelectionService.js';
function normalize(s) {
    return s.replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').trimEnd();
}
function firstDiffLine(expected, actual) {
    const e = expected.split('\n');
    const a = actual.split('\n');
    const max = Math.max(e.length, a.length);
    for (let i = 0; i < max; i++) {
        if ((e[i] ?? '') !== (a[i] ?? '')) {
            return { line: i + 1, expected: (e[i] ?? '').slice(0, 240), actual: (a[i] ?? '').slice(0, 240) };
        }
    }
    return null;
}
export const verify_template_output = createTool('verify_template_output', 'Verify that generated code exactly matches the selected UI HUB template/build-section source. Returns match=true/false and the first differing line when different.', z.object({
    id: z.string().min(1).describe('Template id or build-with-uihub slug.'),
    section: z.enum(['templates', 'build-with-uihub']).describe('Section the id belongs to.'),
    code: z.string().min(1).describe('The full generated code to verify.'),
}), { requiresPremium: false }, async (args, user) => {
    const bundle = buildTemplateBundle(args.id, args.section);
    if (!bundle.found)
        return mcpError('NOT_FOUND', `No ${args.section} item found for id "${args.id}".`);
    if (bundle.isPro) {
        const auth = permissionService.authorize(user, { isPremium: true });
        if (!auth.allowed)
            return mcpError('PREMIUM_ACCESS_REQUIRED', 'This template requires a UI HUB Pro subscription. Free users can only access free templates/sections.');
    }
    if (!bundle.source)
        return mcpError('SOURCE_NOT_AVAILABLE', `Source is not available for "${args.id}".`);
    const expectedRaw = bundle.source;
    const actualRaw = args.code;
    const expected = normalize(expectedRaw);
    const actual = normalize(actualRaw);
    const match = expected === actual;
    const diff = match ? null : firstDiffLine(expected, actual);
    const expectedLines = expected.length === 0 ? 0 : expected.split('\n').length;
    const actualLines = actual.length === 0 ? 0 : actual.split('\n').length;
    const eSet = new Set(expected.split('\n'));
    let same = 0;
    for (const line of actual.split('\n'))
        if (eSet.has(line))
            same++;
    const fidelityPercent = expectedLines === 0 ? (actualLines === 0 ? 100 : 0) : Math.max(0, Math.min(100, Math.round((same / expectedLines) * 100)));
    return mcpResult({
        id: bundle.id,
        section: args.section,
        title: bundle.title,
        match,
        normalizedMatch: match,
        rawMatch: expectedRaw === actualRaw,
        expectedSha256: sha256(expectedRaw),
        actualSha256: sha256(actualRaw),
        expectedNormalizedSha256: sha256(expected),
        actualNormalizedSha256: sha256(actual),
        expectedLines,
        actualLines,
        fidelityPercent,
        firstDiff: diff,
        note: match ? 'Exact match (after line-ending/trailing-whitespace normalization).' : 'Not an exact match. Replace your output with the exact source returned by get_template_bundle.',
    });
});
//# sourceMappingURL=verifyTemplateOutput.js.map