/**
 * Central Google AdSense configuration for UI HUB.
 * Publisher ID and slot IDs match the approved AdSense units.
 */
export const ADSENSE_CLIENT = 'ca-pub-1145682845044583';

export const AD_SLOTS = {
  componentBottom: '6428043012',
  componentBeforeSource: '5140021238',
  componentBetweenToolsPrompt: '7932696372',
  librarySidebar: '3431353743',
  templateDetailBottom: '5705154132',
  templatesTop: '4531673262',
  homeExplore: '7157836600',
  homeAfterCategories: '8331317476',
  homeAfterStats: '1027542522',
} as const;

export type AdSlotKey = keyof typeof AD_SLOTS;
