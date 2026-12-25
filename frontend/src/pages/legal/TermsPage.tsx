import React from 'react';
import LegalPage, { LegalContent, type LegalSection } from './LegalPage';

const sections: LegalSection[] = [
    {
        id: 'acceptance',
        heading: 'Acceptance of Terms',
        body: [
            'By accessing or using UI HUB ("the Service") at https://www.uihub.codes, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the Service.',
            'These Terms apply to the website, component and template catalogs, AI prompt guides, account features, and the UI HUB MCP API where available. Separate policies govern specific areas: our Privacy Policy (https://www.uihub.codes/privacy), Payment Policy (https://www.uihub.codes/payment-policy), and Cookie Settings (https://www.uihub.codes/cookies). In the event of a conflict on billing or refunds, the Payment Policy applies to those matters.',
            'We may revise these Terms as the Service or applicable law changes. Material updates are reflected by the "Last updated" date above, and continued use of the Service after the revised Terms are posted constitutes acceptance.',
        ],
    },
    {
        id: 'about',
        heading: 'About UI HUB',
        body: [
            'UI HUB is a developer platform operated by Jainil Patel. It provides copyable UI components, website and application templates, animations and interactive backgrounds, AI coding prompts, and documentation for using those resources.',
            'The Service includes prompt guides for AI coding tools such as Claude Code, Cursor, Lovable, Antigravity, Codex and ADVANCE, plus dashboard tools for managing saved items and, where publicly available, UI HUB MCP API access for compatible developer clients.',
            'UI HUB supplies source code and prompts for you to copy into your own projects. Unless explicitly stated otherwise, UI HUB does not host, build, or operate the applications you create with those resources.',
        ],
    },
    {
        id: 'eligibility',
        heading: 'User Accounts & Eligibility',
        body: [
            'You must be at least 13 years old (or the minimum age required in your jurisdiction) to use the Service. This matches the eligibility wording in our Privacy Policy. By creating an account you confirm that you meet this requirement.',
            'Accounts are created through Firebase Authentication using an email address and password or Google sign-in. You are responsible for keeping your credentials confidential and for all activity that occurs under your account, and for notifying us of suspected unauthorized access.',
            'You agree to provide accurate and current account information. An account is for your individual use and may not be shared, sold, or transferred to others without our written permission. Group or organizational licensing is available only where explicitly offered.',
        ],
    },
    {
        id: 'licensing',
        heading: 'Use of Components & Templates',
        body: [
            'Free resources in the open catalog may be copied and used in personal and commercial projects. Pro, Ultimate, Lifetime and other paid resources are made available according to the entitlements of your active plan and remain accessible while that entitlement is valid.',
            'Every resource may carry its own license, author notice, or attribution requirement in the source code. You must review and comply with the license and attribution terms included with each component, template, or third-party asset before using it. Where a resource is credited to an external author or released under a third-party license (such as MIT or Creative Commons), that license governs your use of that resource.',
            'You may use licensed resources inside your own applications, including commercial products, but you may not redistribute, resell, sublicense, or repackage UI HUB source code, prompts, or catalog content as a standalone product, template kit, component library, or competing service without written authorization.',
            'You may copy and download resources for your permitted use, including one-click ZIP exports where available, but automated bulk extraction is governed by the Acceptable Use Policy below.',
        ],
    },
    {
        id: 'ip',
        heading: 'Intellectual Property Rights',
        body: [
            'The UI HUB website, its design, branding, catalog structure, dashboard, prompt formats, and original components and prompts created by UI HUB are owned by UI HUB and Jainil Patel, except where a resource is identified as belonging to a third party.',
            'We do not claim ownership of third-party contributions, third-party code, licensed assets, or third-party trademarks displayed or referenced in the catalog. Those materials remain the property of their respective owners and are subject to their own licenses and notices.',
            'The UI HUB name, logo, and branding may not be used to endorse or promote your products without prior written permission. Third-party names such as Firebase, Google, Razorpay, Claude, Cursor, Lovable, Antigravity, and OpenCode belong to their respective owners and are referenced for identification and compatibility only.',
            'We do not grant any license to our trademarks, and no rights are granted except the limited rights to use resources expressly described in these Terms.',
        ],
    },
    {
        id: 'acceptable-use',
        heading: 'Acceptable Use Policy',
        body: [
            'You agree not to scrape, crawl, or use automated tools to extract component source code, prompt text, catalog data, or user information in bulk, except through an authorized API such as the UI HUB MCP service within its applicable limits.',
            'You agree not to engage in automated abuse, excessive requests, denial-of-service activity, or attempts to bypass Free/Pro restrictions, paywalls, credit counters, rate limits, entitlement checks, or authentication controls.',
            'You agree not to redistribute, resell, or publicly republish paid resources, not to share your account or API keys, and not to upload or submit malicious code, malware, or content that infringes another person\'s rights or violates applicable law.',
            'You agree not to attempt to compromise the platform, its servers, databases, API keys, or other users\' accounts, and not to use the Service to harass others or conduct fraudulent or unlawful activity.',
        ],
    },
    {
        id: 'submissions',
        heading: 'User Content & Submissions',
        body: [
            'If UI HUB offers community submission or feedback features, any code, prompts, text, or other material you submit must be your own or properly licensed, and must not contain malware, confidential information, or infringing content.',
            'By submitting content for inclusion in the public catalog, you grant UI HUB a non-exclusive, worldwide, royalty-free license to host, display, distribute, and adapt that submission for operating the Service, while you retain ownership of your original work. Any third-party licenses or attribution notices attached to your submission remain in effect.',
            'We may review, edit, remove, or decline submissions that violate these Terms or degrade the quality or safety of the catalog. You are responsible for the consequences of content you choose to publish or deploy.',
        ],
    },
    {
        id: 'ai-tools',
        heading: 'AI Tools & Generated Code',
        body: [
            'UI HUB provides curated AI coding prompts and tool-specific guides, not an AI model or code-generation guarantee. Prompt copying is subject to plan entitlements and server-enforced credit limits, and premium AI prompt tools are available only on eligible paid plans or with purchased credits.',
            'When you paste a UI HUB prompt into an external AI platform, that platform and its output are governed by the provider\'s own terms and privacy policy. UI HUB does not control, endorse, or assume responsibility for third-party AI platforms or their outputs.',
            'Generated code must be reviewed, tested, and secured by you before deployment. We do not guarantee that any generated code or copied resource will be error-free, secure, compatible with your stack, or fit for a particular purpose, and you remain responsible for the software you ship.',
        ],
    },
    {
        id: 'memberships',
        heading: 'Free & Pro Memberships',
        body: [
            'Free accounts include browsing of the open catalog, saving a limited number of items (currently 5 total across favorites and collections), and 5 AI prompt credits per UTC day for the Cursor and Lovable prompt formats.',
            'Paid plans provide broader catalog access, additional AI prompt tools and credits, unlimited or expanded saving, and other entitlements shown on the Pricing page (https://www.uihub.codes/pricing). For example, Pro includes 5 daily and 50 monthly AI credits, while Ultimate and Lifetime plans include 200 monthly AI credits. Credit packs of 50 to 500 credits may be purchased separately, expire 30 days after purchase, and are spent before plan credits.',
            'Plan durations, prices, and entitlements are those displayed at checkout. We may update plans, limits, and catalog content over time; changes do not remove entitlements already paid for during the active term, except where required by law or to address abuse or security risks.',
        ],
    },
    {
        id: 'payments',
        heading: 'Payments & Refunds',
        body: [
            'Payments are processed by Razorpay through the checkout flow on our website. UI HUB does not receive or store your full card number, CVV, or bank account details. We receive and store order, payment, and entitlement metadata needed to verify and fulfill your purchase.',
            'Access is granted after payment verification or the corresponding Razorpay webhook confirms the payment. Receipts are sent to your registered email address.',
            'Billing cycles, taxes, cancellation, chargebacks, and refund eligibility are described in detail in our Payment Policy (https://www.uihub.codes/payment-policy). Nothing in these Terms removes or restricts statutory consumer rights available under applicable law, including the Consumer Protection Act, 2019.',
        ],
    },
    {
        id: 'third-parties',
        heading: 'Third-Party Services',
        body: [
            'The Service relies on third-party providers, including Google/Firebase (authentication, account storage, analytics), Razorpay (payments), Brevo and SMTP email delivery, MongoDB Atlas and Redis (data and rate limiting), Vercel and Render (hosting), and Cloudinary (profile avatars). External AI tools and Web Push services are also governed by their own providers.',
            'Third-party services process data under their own privacy policies and terms. UI HUB is not responsible for the availability, policies, or actions of those providers, and we do not sell your personal data.',
            'For details on data collection, cookies, and recipients, see our Privacy Policy (https://www.uihub.codes/privacy) and Cookie Settings (https://www.uihub.codes/cookies).',
        ],
    },
    {
        id: 'availability',
        heading: 'Service Availability & Modifications',
        body: [
            'We aim to keep the Service available and reliable, but we do not guarantee uninterrupted operation. Features may be added, modified, or discontinued, and scheduled or emergency maintenance may temporarily affect availability.',
            'The UI HUB MCP API and dashboard tooling are subject to authentication, API key rules, tier-based rate limits (default 150 requests per day for Free and 10,000 per day for Pro, unless changed in configuration), and a limit of 1 new API key per 24 hours. API keys are stored as SHA-256 hashes and can be revoked or deleted from /dashboard/mcp.',
            'We may change rate limits, tool availability, or access requirements to protect the platform or comply with legal obligations. Where a change materially affects a paid entitlement, we will take reasonable steps to notify affected users.',
        ],
    },
    {
        id: 'termination',
        heading: 'Account Suspension & Termination',
        body: [
            'We may suspend or terminate your access to the Service, revoke API keys, or restrict entitlements if you violate these Terms, abuse the Service, attempt to bypass access controls, or engage in conduct we reasonably consider harmful to the platform or its users.',
            'Where practical and where the conduct does not involve active abuse or legal risk, we will provide notice and an opportunity to resolve the issue. You may stop using the Service and remove your saved items or API keys at any time.',
            'Upon termination, your right to access paid resources and your account ends, and outstanding fees remain payable. Provisions concerning intellectual property, disclaimers, limitation of liability, indemnification, and dispute resolution survive termination.',
        ],
    },
    {
        id: 'disclaimers',
        heading: 'Disclaimers & Warranties',
        body: [
            'The Service and all resources are provided "as is" and "as available", without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, accuracy, and non-infringement, to the extent permitted by law.',
            'We do not warrant that the Service, copied components, templates, prompts, or generated code will be uninterrupted, error-free, secure, or suitable for your specific use. You are responsible for testing and reviewing anything you deploy.',
            'Nothing in these Terms excludes or limits warranties or rights that cannot lawfully be excluded under applicable law.',
        ],
    },
    {
        id: 'liability',
        heading: 'Limitation of Liability',
        body: [
            'To the maximum extent permitted by applicable law, UI HUB and Jainil Patel will not be liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, lost data, or business interruption arising out of your use of or inability to use the Service.',
            'Where liability cannot be excluded by law, our total aggregate liability arising out of or relating to these Terms or the Service is limited to the amount you paid to UI HUB for the relevant purchase or plan in the 12 months preceding the claim, or such other limit as applicable law requires.',
            'These limitations do not apply to fraud, willful misconduct, death or personal injury caused by negligence, or any liability that cannot be limited under applicable law, and they do not restrict your statutory consumer rights.',
        ],
    },
    {
        id: 'indemnification',
        heading: 'Indemnification',
        body: [
            'You agree to indemnify and hold UI HUB and Jainil Patel harmless from claims, damages, losses, and reasonable legal costs arising from your breach of these Terms, misuse of the Service, use or deployment of copied or generated code, or infringement of third-party rights by content you submit or publish.',
            'This obligation applies only to the extent permitted by applicable law and does not shift liability for our own negligence, willful misconduct, or statutory obligations.',
        ],
    },
    {
        id: 'governing-law',
        heading: 'Governing Law & Dispute Resolution',
        body: [
            'These Terms are governed by the laws of India, without regard to conflict-of-law rules, and are subject to mandatory consumer-protection and other applicable statutory provisions.',
            'We encourage you to contact us first to resolve any dispute informally. We will review formal notices in good faith and aim to respond within 30 days. Where informal resolution is not possible, disputes may be brought before a court or forum of competent jurisdiction under applicable law.',
            'Nothing in this section deprives you of any statutory right to approach a consumer dispute redressal forum or other lawful remedy.',
        ],
    },
    {
        id: 'changes',
        heading: 'Changes to These Terms',
        body: [
            'We may update these Terms from time to time to reflect changes in the Service, pricing, legal requirements, or security practices. The revised Terms take effect when posted, with the updated "Last updated" date shown above.',
            'Where a change materially affects your rights or a paid entitlement, we will take reasonable steps to notify you, for example through the Service or by email. If a change requires consent under applicable law, we will obtain that consent before applying it to you.',
        ],
    },
    {
        id: 'contact',
        heading: 'Contact & Grievance Redressal',
        body: [
            'UI HUB is operated by Jainil Patel. For questions about these Terms, notices, or grievances, contact us through our GitHub repository at https://github.com/jainil224/UI-HUB- or via the contact channels listed in the footer of https://www.uihub.codes.',
            'Please include "Terms Request" or "Grievance" in your message and, where relevant, the email address associated with your account so we can verify and respond to your request. Privacy and data requests are handled as described in our Privacy Policy (https://www.uihub.codes/privacy).',
            'These Terms are provided for informational purposes and do not constitute professional legal advice; consult a qualified legal professional for advice specific to your circumstances.',
        ],
    },
];

const TermsPage: React.FC = () => (
    <LegalPage
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="The rules and rights governing your use of UI HUB."
        updatedLabel="Last updated"
        updatedDate="December 26, 2026"
    >
        <LegalContent sections={sections} />
    </LegalPage>
);

export default TermsPage;