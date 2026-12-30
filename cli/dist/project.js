import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
export function detectProject(startDir = process.cwd(), env = process.env) {
    let dir = resolve(startDir);
    let gitRoot = null;
    let pkgRoot = null;
    for (let i = 0; i < 40; i++) {
        if (!gitRoot && (existsSync(join(dir, '.git'))))
            gitRoot = dir;
        if (!pkgRoot && existsSync(join(dir, 'package.json')))
            pkgRoot = dir;
        if (gitRoot)
            break;
        const parent = dirname(dir);
        if (parent === dir)
            break;
        dir = parent;
    }
    const root = gitRoot ?? pkgRoot ?? resolve(startDir);
    const pkgDir = pkgRoot ?? (existsSync(join(root, 'package.json')) ? root : null);
    let depsMap = {};
    if (pkgDir) {
        try {
            const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
            depsMap = {
                ...(pkg?.dependencies && typeof pkg.dependencies === 'object' ? pkg.dependencies : {}),
                ...(pkg?.devDependencies && typeof pkg.devDependencies === 'object' ? pkg.devDependencies : {}),
                ...(pkg?.peerDependencies && typeof pkg.peerDependencies === 'object' ? pkg.peerDependencies : {}),
            };
        }
        catch {
            depsMap = {};
        }
    }
    const has = (name) => Object.prototype.hasOwnProperty.call(depsMap, name);
    let packageManager = 'npm';
    if (existsSync(join(root, 'pnpm-lock.yaml')))
        packageManager = 'pnpm';
    else if (existsSync(join(root, 'yarn.lock')))
        packageManager = 'yarn';
    else if (existsSync(join(root, 'bun.lockb')) || existsSync(join(root, 'bun.lock')))
        packageManager = 'bun';
    else if (existsSync(join(root, 'package-lock.json')))
        packageManager = 'npm';
    else {
        const ua = String(env.npm_config_user_agent || '');
        if (ua.startsWith('pnpm/'))
            packageManager = 'pnpm';
        else if (ua.startsWith('yarn/'))
            packageManager = 'yarn';
        else if (ua.startsWith('bun/'))
            packageManager = 'bun';
    }
    let framework = 'Generic / unknown';
    if (has('next'))
        framework = 'Next.js';
    else if (has('@remix-run/react'))
        framework = 'Remix';
    else if (has('astro'))
        framework = 'Astro';
    else if (has('nuxt'))
        framework = 'Nuxt';
    else if (has('@angular/core'))
        framework = 'Angular';
    else if (has('vue'))
        framework = 'Vue';
    else if (has('@sveltejs/kit'))
        framework = 'SvelteKit';
    else if (has('svelte'))
        framework = 'Svelte';
    else if (has('react') && has('vite'))
        framework = 'React + Vite';
    else if (has('react'))
        framework = 'React';
    else if (has('vite'))
        framework = 'Vite';
    return {
        root,
        packageJsonFound: Boolean(pkgDir),
        packageManager,
        framework,
        styling: has('tailwindcss') ? 'Tailwind CSS' : 'CSS / unconfigured',
        dependencies: Object.keys(depsMap).sort(),
    };
}
export function normalizePackageName(entry) {
    const s = entry.trim();
    if (!s)
        return null;
    if (s.startsWith('@')) {
        const at = s.indexOf('@', 1);
        return at > 0 ? s.slice(0, at) : s;
    }
    const at = s.indexOf('@');
    return at > 0 ? s.slice(0, at) : s.split('/')[0] || s;
}
export function summarizeDependencies(required, project) {
    const list = Array.isArray(required) ? required : [];
    const names = Array.from(new Set(list
        .map((item) => {
        if (typeof item === 'string')
            return normalizePackageName(item);
        if (item && typeof item === 'object' && typeof item.name === 'string') {
            return normalizePackageName(item.name);
        }
        return null;
    })
        .filter((x) => Boolean(x))));
    const installed = new Set(project.dependencies);
    const missing = names.filter((n) => !installed.has(n));
    const verb = project.packageManager === 'pnpm' ? 'pnpm add' :
        project.packageManager === 'yarn' ? 'yarn add' :
            project.packageManager === 'bun' ? 'bun add' : 'npm install';
    return {
        required: names,
        missing,
        installCommand: missing.length ? `${verb} ${missing.join(' ')}` : null,
    };
}
