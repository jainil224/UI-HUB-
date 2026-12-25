import {
    ComponentSeoInput,
    TemplateSeoInput,
    componentDescription,
    componentIntro,
    componentPath,
    componentTitle,
    categoryDescription,
    categoryIntro,
    categoryTitle,
    templateDescription,
    templateIntro,
    templateTitle,
} from './metadata';
import {
    Breadcrumb,
    breadcrumbJsonLd,
    faqPageJsonLd,
    collectionPageJsonLd,
    imageObjectJsonLd,
    organizationJsonLd,
    softwareSourceCodeJsonLd,
    webPageJsonLd,
    webSiteJsonLd,
} from './jsonld';
import { CATEGORY_SEO, categoryLabel } from './taxonomy';
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl, clampDescription, clampTitle } from './site';
import type { ComponentAeo } from './aeo';
import { AI_TOOL_GUIDES, AI_TOOLS_INDEX_INTRO, AI_TOOLS_PATH, aiToolPath, type AiToolGuide } from '../data/aiToolGuides';
import { pickRelated } from '../data/categoryRelations';
import { POPULAR_COMPONENT_IDS } from '../data/popularComponents';

export type SeoRouteType =
    | 'home'
    | 'category'
    | 'component'
    | 'templates-index'
    | 'template'
    | 'build-index'
    | 'build-detail'
    | 'ai-tools-index'
    | 'ai-tool'
    | 'static';

export interface SeoRoute {
    path: string;
    type: SeoRouteType;
    title: string;
    description: string;
    h1: string;
    intro: string;
    robots: string;
    canonical: string;
    ogImage: string;
    breadcrumbs: Breadcrumb[];
    jsonLd: object[];
    related: { path: string; title: string }[];
    /**
     * Child page links for index/category routes. Rendered as a visible item
     * list so Googlebot can crawl all child pages via internal links, not only
     * via the sitemap. Absent on component/template/static routes.
     */
    items?: { path: string; title: string }[];
    /** Optional FAQ content rendered into prerendered HTML and FAQPage JSON-LD. */
    faq?: { question: string; answer: string }[];
    lastmod?: string;
    priority: number;
    changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
    indexable: boolean;
    /** Answer-first content, present on component routes. */
    aeo?: ComponentAeo;
}

export interface BuildWithUIHubInput {
    slug: string;
    title: string;
    description?: string;
}

export type TemplateSeoEntry = TemplateSeoInput & { id: string };

export interface SeoManifestInput {
    components: (ComponentSeoInput & { aeo?: ComponentAeo })[];
    templates: TemplateSeoInput[];
    buildWithUIHub: BuildWithUIHubInput[];
    buildTemplateIds: string[];
}

export const INDEXABLE_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1';
export const NOINDEX_ROBOTS = 'noindex, follow';

const STATIC_ROUTES: { path: string; title: string; description: string; h1: string; changefreq: SeoRoute['changefreq']; priority: number }[] = [
    {
        path: '/templates',
        title: clampTitle(`Website Templates React & Tailwind CSS | ${SITE_NAME}`),
        description: clampDescription(
            'Browse free website templates built with React, Tailwind CSS and Framer Motion. Each template ships with a live preview, feature list and animation notes so you can judge it before using it.',
        ),
        h1: 'Website Templates',
        changefreq: 'weekly',
        priority: 0.9,
    },
    {
        path: '/build-with-ui-hub',
        title: clampTitle(`Build with UI HUB Full Page Sections | ${SITE_NAME}`),
        description: clampDescription(
            'Rebuild complete website sections with UI HUB: full page hero sections, footers and marketing blocks you can preview, inspect and copy into your own project.',
        ),
        h1: 'Build with UI HUB',
        changefreq: 'weekly',
        priority: 0.8,
    },
    {
        path: '/ai-tools',
        title: clampTitle('AI Tool Guides for UI Prompts | UI Hub'),
        description: clampDescription(
            'Prompt guides for Antigravity, Cursor, Claude Code, Codex, Lovable, and ADVANCE. Copy UI component prompts and build faster with UI Hub.',
        ),
        h1: 'AI Tool Guides',
        changefreq: 'weekly',
        priority: 0.8,
    },
    {
        path: '/pricing',
        title: clampTitle(`Pricing Developer Plans & Credits | ${SITE_NAME}`),
        description: clampDescription(
            'Explore UI HUB pricing options and credit packages for React components, templates and full-page sections. Choose between Free and Pro developer tiers.',
        ),
        h1: 'Pricing',
        changefreq: 'monthly',
        priority: 0.6,
    },
    {
        path: '/privacy',
        title: clampTitle(`Privacy Policy Data & Privacy Terms | ${SITE_NAME}`),
        description: clampDescription(
            'Learn how UI HUB collects, uses, encrypts and protects developer personal data, authentication details and account information.',
        ),
        h1: 'Privacy Policy',
        changefreq: 'yearly',
        priority: 0.2,
    },
    {
        path: '/terms',
        title: clampTitle(`Terms of Service Usage & License Terms | ${SITE_NAME}`),
        description: clampDescription(
            'Review the terms of service, developer licensing and commercial usage rights that apply when using UI HUB components, code and templates.',
        ),
        h1: 'Terms of Service',
        changefreq: 'yearly',
        priority: 0.2,
    },
    {
        path: '/payment-policy',
        title: clampTitle(`Payment Policy Billing & Refund Policy | ${SITE_NAME}`),
        description: clampDescription(
            'Read the official UI HUB payment policy covering billing cycles, payment processing, credit redemption and refund eligibility.',
        ),
        h1: 'Payment Policy',
        changefreq: 'yearly',
        priority: 0.2,
    },
    {
        path: '/cookies',
        title: clampTitle(`Cookie Settings Preferences & Policy | ${SITE_NAME}`),
        description: clampDescription(
            'Manage your cookie and browser storage preferences and consent settings for UI HUB. Control functional and analytics storage, view the inventory and withdraw consent at any time.',
        ),
        h1: 'Cookie Settings',
        changefreq: 'yearly',
        priority: 0.2,
    },
];

function homeIntro(componentCount: number, templateCount: number, categoryCount: number): string {
    return [
        `**UI HUB** is a component library for frontend developers working with React, Tailwind CSS, TypeScript and Framer Motion. Every component can be previewed in the browser and copied as production-ready code, and each one also ships with an AI-ready prompt for Lovable, Claude, Cursor, Codex and Google Antigravity, so you can generate the same component inside your own project.`,
        `The library currently holds ${componentCount} components across ${categoryCount} categories, plus ${templateCount} complete website templates. Categories cover interactive and animated backgrounds, 3D and WebGL effects, custom cursors, animated text, buttons, navbars, footers, forms, loaders, scroll animations and image interactions.`,
        `Every component page includes a live preview, a documented props table and the full source, so you can check the API before you commit to it. Search the library, filter by category, and copy the code when a component fits your design.`,
    ].join('\n\n');
}

const HOME_FAQ = [
    { question: 'Is UI Hub free to use?', answer: 'Yes. UI Hub offers free React and Tailwind CSS UI components you can preview and copy-paste into your project. Some tools or premium options may be labeled separately.' },
    { question: 'What kinds of components does UI Hub include?', answer: 'UI Hub includes animated React components such as interactive backgrounds, cursor effects, buttons, text animations, 3D effects, loaders, navbars, and footers.' },
    { question: 'Can I copy the component code into my React project?', answer: 'Yes. Each component page includes a live preview and source code you can copy and adapt to your React and Tailwind CSS project.' },
];

export function homeSeoRoute(
    componentCount: number,
    templateCount: number,
    categoryCount: number,
    popularLinks: { path: string; title: string }[] = [],
): SeoRoute {
    return {
        path: '/',
        type: 'home',
        title: clampTitle('UI Hub - Free Animated React Components'),
        description: clampDescription(
            'Free animated React and Tailwind UI components with live previews and copy-paste code. Browse backgrounds, cursors, buttons, and text effects.',
        ),
        h1: 'Free Animated React UI Components',
        intro: homeIntro(componentCount, templateCount, categoryCount),
        robots: INDEXABLE_ROBOTS,
        canonical: absoluteUrl('/'),
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [{ name: 'Home', path: '/' }],
        jsonLd: [organizationJsonLd(), webSiteJsonLd(), faqPageJsonLd(HOME_FAQ)],
        related: CATEGORY_SEO.slice(0, 6).map((category) => ({
            path: `/components/${category.slug}`,
            title: category.label,
        })),
        items: [
            { path: '/templates', title: 'Website Templates' },
            { path: '/build-with-ui-hub', title: 'Build with UI HUB' },
            { path: '/ai-tools', title: 'AI Tool Guides' },
            // Popular components, mirroring the home page "Most viewed" block.
            ...popularLinks,
            ...CATEGORY_SEO.map((category) => ({
                path: `/components/${category.slug}`,
                title: category.label,
            })),
        ],
        changefreq: 'weekly',
        priority: 1.0,
        indexable: true,
    };
}

export function staticSeoRoute(path: string): SeoRoute | undefined {
    const route = STATIC_ROUTES.find((entry) => entry.path === path);
    if (!route) return undefined;

    return {
        path: route.path,
        type: route.path === '/templates' ? 'templates-index' : route.path === '/build-with-ui-hub' ? 'build-index' : route.path === '/ai-tools' ? 'ai-tools-index' : 'static',
        title: route.title,
        description: route.description,
        h1: route.h1,
        intro: '',
        robots: INDEXABLE_ROBOTS,
        canonical: absoluteUrl(route.path),
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: route.h1, path: route.path },
        ],
        jsonLd: [
            breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: route.h1, path: route.path }]),
            webPageJsonLd({
                name: route.title,
                description: route.description,
                path: route.path,
            }),
        ].filter(Boolean) as object[],
        related: [],
        changefreq: route.changefreq,
        priority: route.priority,
        indexable: true,
    };
}

/**
 * /library is the interactive browse/search app view. It is deliberately
 * noindex (component and category pages carry the indexed content) but still
 * needs its OWN prerendered document: without it the SPA fallback serves the
 * home page HTML, so /library would ship the home canonical, the home title and
 * the Organization/WebSite JSON-LD. Crawlers that only read the initial HTML
 * would treat every app URL as a duplicate of \`/\`.
 *
 * The canonical here is the bare /library path. The client replaces it with the
 * matching \`/components/<category>/<slug>\` URL when an \`?id=\` is present.
 */
export function librarySeoRoute(): SeoRoute {
    return {
        path: '/library',
        type: 'static',
        title: 'Component Library - Browse 181 React UI Components | UI Hub',
        description:
            'Browse the full UI Hub library: animated backgrounds, 3D effects, cursors, text animations, buttons and loaders, with live previews and React code.',
        h1: 'Component Library',
        intro: '',
        robots: NOINDEX_ROBOTS,
        canonical: absoluteUrl('/library'),
        ogImage: DEFAULT_OG_IMAGE,
        // No breadcrumbs: they would reference /library, which is noindex.
        breadcrumbs: [],
        // A noindex app view must not emit WebPage/Breadcrumb schema: structured
        // data on a page we ask Google to drop is a contradictory signal.
        jsonLd: [],
        related: [],
        changefreq: 'weekly',
        priority: 0.1,
        indexable: false,
    };
}

export function templateSeoRoute(template: TemplateSeoEntry, gridTemplates: TemplateSeoEntry[]): SeoRoute {
    const path = `/templates/${template.id}`;
    const breadcrumbs = [
        { name: 'Home', path: '/' },
        { name: 'Templates', path: '/templates' },
        { name: template.title, path },
    ];
    return {
        path,
        type: 'template',
        title: templateTitle(template),
        description: templateDescription(template),
        h1: template.title,
        intro: templateIntro(template),
        robots: INDEXABLE_ROBOTS,
        canonical: absoluteUrl(path),
        ogImage: template.imageUrl ?? DEFAULT_OG_IMAGE,
        breadcrumbs,
        jsonLd: [
            breadcrumbJsonLd(breadcrumbs),
            webPageJsonLd({
                name: template.title,
                description: templateDescription(template),
                path,
            }),
        ].filter(Boolean) as object[],
        related: gridTemplates
            .filter((other) => other.id !== template.id)
            .slice(0, 6)
            .map((other) => ({ path: `/templates/${other.id}`, title: other.title })),
        changefreq: 'monthly',
        priority: 0.7,
        indexable: true,
    };
}

export function buildDetailSeoRoute(entry: BuildWithUIHubInput, all: BuildWithUIHubInput[]): SeoRoute {
    const path = `/build-with-ui-hub/${entry.slug}`;
    const breadcrumbs = [
        { name: 'Home', path: '/' },
        { name: 'Build with UI HUB', path: '/build-with-ui-hub' },
        { name: entry.title, path },
    ];
    const description =
        entry.description?.trim() ||
        `${entry.title} rebuilt as a complete UI HUB section. Preview the full page section live, then copy the code into your project.`;
    return {
        path,
        type: 'build-detail',
        title: clampTitle(`${entry.title} Free Website Section | ${SITE_NAME}`),
        description: clampDescription(description),
        h1: entry.title,
        intro: `**${entry.title}** is available as a complete website section in UI HUB. Preview the section in the browser, review the markup and animation setup, then copy it into your own project.`,
        robots: INDEXABLE_ROBOTS,
        canonical: absoluteUrl(path),
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs,
        jsonLd: [
            breadcrumbJsonLd(breadcrumbs),
            webPageJsonLd({
                name: entry.title,
                description,
                path,
            }),
        ].filter(Boolean) as object[],
        related: all
            .filter((other) => other.slug !== entry.slug)
            .slice(0, 6)
            .map((other) => ({ path: `/build-with-ui-hub/${other.slug}`, title: other.title })),
        changefreq: 'monthly',
        priority: 0.6,
        indexable: true,
    };
}

export function aiToolSeoRoute(tool: AiToolGuide, all: AiToolGuide[]): SeoRoute {
    const path = aiToolPath(tool.slug);
    const breadcrumbs = [
        { name: 'Home', path: '/' },
        { name: 'AI Tool Guides', path: AI_TOOLS_PATH },
        { name: tool.name, path },
    ];
    const title = clampTitle(tool.seoTitle);
    const description = clampDescription(tool.seoDescription);
    const intro = [
        '**' + tool.name + '** uses the ' + tool.promptName + ': ' + tool.promptSummary,
        tool.summary,
        'The guide on this page documents every block, the additions that keep motion fidelity, the shortcuts that break it, the MCP and CLI routes, and a worked example taken from the same builder UI HUB ships.',
    ].join('\n\n');
    return {
        path,
        type: 'ai-tool',
        title,
        description,
        h1: tool.name + ' Prompt Guide',
        intro,
        robots: INDEXABLE_ROBOTS,
        canonical: absoluteUrl(path),
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs,
        jsonLd: [
            breadcrumbJsonLd(breadcrumbs),
            webPageJsonLd({ name: title, description, path }),
            faqPageJsonLd(tool.faq),
        ].filter(Boolean) as object[],
        related: all
            .filter((other) => other.slug !== tool.slug)
            .map((other) => ({ path: aiToolPath(other.slug), title: other.name + ' prompt guide' })),
        changefreq: 'monthly',
        priority: 0.7,
        indexable: true,
    };
}

export function buildSeoManifest(input: SeoManifestInput): SeoRoute[] {
    const routes: SeoRoute[] = [];
    const { components, templates, buildWithUIHub, buildTemplateIds } = input;

    const buildMasters = new Set(buildTemplateIds);
    const gridTemplates = templates.filter((template) => !buildMasters.has(template.id));
    const indexableComponents = components.filter((component) => component.category !== 'custom');

    const popularLinks = POPULAR_COMPONENT_IDS.flatMap((id) => {
        const component = indexableComponents.find((entry) => entry.id === id);
        return component ? [{ path: componentPath(component), title: component.title }] : [];
    });

    routes.push(
        homeSeoRoute(components.length, gridTemplates.length, CATEGORY_SEO.length, popularLinks),
    );

    // /library, /favorites and the auth pages are served through the SPA
    // fallback, so they need their own noindex document instead of the home one.
    routes.push(librarySeoRoute());

    for (const route of STATIC_ROUTES) {
        const built = staticSeoRoute(route.path);
        if (!built) continue;
        if (built.path === '/templates') {
            built.items = gridTemplates.map((t) => ({ path: `/templates/${t.id}`, title: t.title }));
        }
        if (built.path === '/ai-tools') {
            built.items = AI_TOOL_GUIDES.map((guide) => ({
                path: aiToolPath(guide.slug),
                title: guide.name + ' prompt guide',
            }));
            built.intro = AI_TOOLS_INDEX_INTRO;
        }
        if (built.path === '/build-with-ui-hub') {
            built.items = buildWithUIHub.map((entry) => ({ path: `/build-with-ui-hub/${entry.slug}`, title: entry.title }));
            built.intro = '**Build with UI HUB** lets you preview complete, production-ready website sections, including full hero sections, footers and marketing blocks. Browse the sections below, preview each one live, then copy the code into your own project.';
        }
        routes.push(built);
    }

    for (const category of CATEGORY_SEO) {
        const items = indexableComponents.filter((component) => component.category === category.slug);
        const path = `/components/${category.slug}`;
        const breadcrumbs = [
            { name: 'Home', path: '/' },
            // No middle crumb: /library is deliberately noindex (private
            // collection/search view), so a breadcrumb pointing at it would
            // reference a non-indexable URL. There is no /components index
            // page, so the next crumb is the category itself.
            { name: category.label, path },
        ];
        const indexable = items.length >= category.minItemsForIndex;
        const collectionItems = items.map((component) => ({
            name: component.title,
            path: componentPath(component),
        }));
        routes.push({
            path,
            type: 'category',
            title: categoryTitle(category.slug, items.length),
            description: categoryDescription(category.slug, items.length),
            h1: category.label,
            intro: categoryIntro(
                category.slug,
                items.length,
                items.map((component) => component.title),
            ),
            robots: indexable ? INDEXABLE_ROBOTS : NOINDEX_ROBOTS,
            canonical: absoluteUrl(path),
            ogImage: DEFAULT_OG_IMAGE,
            breadcrumbs,
            jsonLd: [
                breadcrumbJsonLd(breadcrumbs),
                collectionPageJsonLd(category.label, category.primaryKeyword, path, collectionItems),
            ].filter(Boolean) as object[],
            related: CATEGORY_SEO.filter((other) => other.slug !== category.slug)
                .slice(0, 6)
                .map((other) => ({ path: `/components/${other.slug}`, title: other.label })),
            items: collectionItems.map((item) => ({ path: item.path, title: item.name })),
            changefreq: 'weekly',
            priority: indexable ? 0.8 : 0.2,
            indexable,
        });
    }

    for (const component of indexableComponents) {
        const path = componentPath(component);
        const label = categoryLabel(component.category);
        const breadcrumbs = [
            { name: 'Home', path: '/' },
            { name: label, path: `/components/${component.category}` },
            { name: component.title, path },
        ];
        // Mirrors the runtime RelatedComponents block (three same-category
        // siblings + two thematic neighbours) so the prerendered seed HTML
        // carries the same internal links the hydrated page shows.
        const related = pickRelated(component, indexableComponents).map((other) => ({
            path: componentPath(other),
            title: other.title,
        }));
        const componentFaq = component.id === 'heart-cursor' ? [
            { question: 'How do I add a heart cursor to a React website?', answer: 'Copy the Heart Cursor component code from UI Hub and render it in your React app. Place it near the root layout so the cursor effect can track pointer movement across the page.' },
            { question: 'Does the Heart Cursor work with Tailwind CSS?', answer: 'Yes. The Heart Cursor is built for React and can be used in Tailwind CSS projects. You can adjust styles and props to match your site design.' },
            { question: 'Can I customize the heart cursor animation?', answer: 'Yes. The component exposes props for color, size, ripple color, and trail interval so you can tune the animation without rewriting the effect.' },
        ] : component.id === 'aura-cursor' ? [
            { question: 'How do I add a custom aura cursor in React?', answer: 'Copy the Aura Cursor component from UI Hub and render it in your React app. Mount it once in a layout or page where you want the custom cursor effect to appear.' },
            { question: 'Is this a custom cursor effect for websites?', answer: 'Yes. Aura Cursor is a React custom cursor effect that follows pointer movement with a colorful fluid aura. It is designed for interactive website pages and hero sections.' },
            { question: 'Can I change the aura cursor colors and behavior?', answer: 'Yes. The component includes documented props so you can adjust colors and behavior to fit your brand and page design.' },
        ] : component.id === 'venom-button' ? [
            { question: 'How do I use this animated button in React?', answer: 'Copy the Venom Button source from UI Hub into your React project, then import and render the component. You can preview it live on the page before copying the code.' },
            { question: 'Is the Venom Button free to copy-paste?', answer: 'Yes. This Venom Button page includes a live preview and copy-paste React code. You can adapt the styling and props for your own website or app.' },
            { question: 'Can I customize the Venom Button animation?', answer: 'Yes. The button exposes props and editable styles so you can change its look and behavior while keeping the animated hover effect.' },
        ] : undefined;

        routes.push({
            path,
            type: 'component',
            title: componentTitle(component),
            description: componentDescription(component),
            h1: component.title,
            intro: componentIntro(component),
            robots: INDEXABLE_ROBOTS,
            canonical: absoluteUrl(path),
            ogImage: component.imageUrl ?? DEFAULT_OG_IMAGE,
            breadcrumbs,
            jsonLd: [
                breadcrumbJsonLd(breadcrumbs),
                softwareSourceCodeJsonLd({
                    name: component.title,
                    description: componentDescription(component),
                    path,
                    techs: component.techs,
                    dateAdded: component.addedAt,
                }),
                ...(component.imageUrl ? [imageObjectJsonLd(component.imageUrl)] : []),
                ...(componentFaq ? [faqPageJsonLd(componentFaq)] : []),
            ].filter(Boolean) as object[],
            related,
            lastmod: component.addedAt,
            changefreq: 'monthly',
            priority: 0.6,
            indexable: true,
            aeo: component.aeo,
            faq: componentFaq,
        });
    }

    for (const template of gridTemplates) {
        routes.push(templateSeoRoute(template, gridTemplates));
    }

    for (const entry of buildWithUIHub) {
        routes.push(buildDetailSeoRoute(entry, buildWithUIHub));
    }

    for (const tool of AI_TOOL_GUIDES) {
        routes.push(aiToolSeoRoute(tool, AI_TOOL_GUIDES));
    }

    return routes;
}

export const NOINDEX_PATHS: { path: string; reason: string }[] = [
    { path: '/login', reason: 'authentication' },
    { path: '/signup', reason: 'authentication' },
    { path: '/forgot-password', reason: 'authentication' },
    { path: '/profile', reason: 'private user profile; auth-gated' },
    { path: '/library', reason: 'SPA browse/search view; component and category pages carry the indexed content' },
    { path: '/favorites', reason: 'personal collection view' },
    { path: '/dashboard', reason: 'private' },
    { path: '/dashboard/mcp', reason: 'private' },
    { path: '/dashboard/collections', reason: 'private' },
    { path: '/admin/mcp', reason: 'private' },
    { path: '/preview-capture', reason: 'internal tooling' },
    { path: '/mobile', reason: 'mobile library docs index; not prerendered' },
];

export const NOINDEX_PREFIXES: { prefix: string; reason: string }[] = [
    { prefix: '/demo/', reason: 'showcase demo without unique content' },
    { prefix: '/admin/', reason: 'private' },
    { prefix: '/dashboard/', reason: 'private' },
    { prefix: '/profile/', reason: 'private user profile subroutes; auth-gated' },
    { prefix: '/mobile/', reason: 'mobile library docs view and full-screen play surfaces; no unique indexable content' },
];

// The ONLY routes robots.txt may disallow. A Disallow stops Google from
// crawling the route, so the noindex directive it serves could never be read.
// That trade-off is acceptable here because these pages require authentication
// anyway - the real protection is the auth guard, never robots.txt. Public
// noindex routes must stay out of this list (and therefore crawlable) so Google
// can discover and honor their noindex meta.
//
// Note: prefix rules (/dashboard/ and /admin/) already cover all sub-paths
// such as /dashboard/mcp, /dashboard/collections, /admin/mcp, etc.
// The exact /dashboard path (without trailing slash) must still be listed
// separately because Disallow:/dashboard/ does NOT match /dashboard exactly.
export const ROBOTS_BLOCKED_PATHS: { path: string; reason: string }[] = [
    { path: '/dashboard', reason: 'private (exact path not covered by prefix rule)' },
];

export const ROBOTS_BLOCKED_PREFIXES: { prefix: string; reason: string }[] = [
    { prefix: '/admin/', reason: 'private (covers /admin/mcp and all /admin/* sub-paths)' },
    { prefix: '/dashboard/', reason: 'private (covers /dashboard/mcp, /dashboard/collections, and all sub-paths)' },
];