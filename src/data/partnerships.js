/**
 * Configurable load booking options & partnership models.
 *
 * NOTE FOR BUSINESS CONFIRMATION:
 * The original HTML source presents Co-Buying Partner as "15 TONS / Shared Load — 15 Tons"
 * in the partnership card, while the About diagram also mentions "10-Ton Zone Share" and the
 * booking form uses "10–15 Tons (Co-Buying Partner)". We preserve this exact configurable
 * mapping here so business stakeholders can confirm whether the booking slot should be
 * locked strictly to "15 Tons" or remain "10–15 Tons".
 */
export const LOAD_QUANTITY_OPTIONS = [
  {
    id: 'retail',
    value: '2–3 Tons (Retail Partner)',
    shortTitle: '2–3 Tons',
    subtitle: '(Retail Partner)',
    badge: 'Starter Entry',
  },
  {
    id: 'co-buying',
    value: '10–15 Tons (Co-Buying Partner)',
    shortTitle: '10–15 Tons',
    subtitle: '(Co-Buying Partner)',
    badge: 'Most Popular',
  },
  {
    id: 'sourcing',
    value: '30 Tons (Sourcing Partner)',
    shortTitle: '30 Tons',
    subtitle: '(Sourcing Partner)',
    badge: 'Full Load',
  },
  {
    id: 'export',
    value: 'Export Load',
    shortTitle: 'Export Load',
    subtitle: '(International / Custom)',
    badge: 'Export',
  },
];

export const PARTNERSHIP_MODELS = [
  {
    id: 'sourcing',
    title: 'SOURCING PARTNER',
    subtitle: 'Full Load — 30 Tons',
    tonnageBadge: '30 TONS',
    minimumQuantity: 'Minimum Quantity: 30 Tons (1 Full Truckload)',
    howItWorks:
      'Procure a full 30-ton load directly from Nashik/producing states at origin pricing. Sell independently in your market, or partner with SSF Onion on a profit-sharing model.',
    bestFor: 'Established wholesalers and high-capacity investors.',
    ctaLabel: 'Enquire as Sourcing Partner',
    bookingOptionValue: '30 Tons (Sourcing Partner)',
    fillRatio: 1,
    featured: false,
  },
  {
    id: 'co-buying',
    title: 'CO-BUYING PARTNER',
    subtitle: 'Shared Load — 15 Tons',
    tonnageBadge: '15 TONS',
    minimumQuantity: 'Minimum Quantity: 15 Tons',
    howItWorks:
      'Book 15 tons as a Co-Buying Partner. SSF Onion clubs the requirement with another buyer in the zone and delivers the exact 15-ton share directly.',
    bestFor:
      'Growing traders looking for direct-origin rates with half the capital and storage requirement.',
    ctaLabel: 'Book 15-Ton Co-Buying Load',
    bookingOptionValue: '10–15 Tons (Co-Buying Partner)',
    fillRatio: 0.5,
    featured: true,
    featuredBadge: 'Most Popular',
  },
  {
    id: 'retail',
    title: 'RETAIL / MICRO-WHOLESALE PARTNER',
    subtitle: 'Starter Load — 2 to 3 Tons',
    tonnageBadge: '2–3 TONS',
    minimumQuantity: 'Minimum Quantity: 2 to 3 Tons',
    howItWorks:
      'Start small without heavy investment. SSF Onion connects the trader with the nearest Zonal Sourcing Partner or Co-Buying Partner for competitive wholesale sourcing.',
    bestFor: 'Local mandi traders, retail suppliers and new entrants.',
    ctaLabel: 'Start With 2–3 Tons',
    bookingOptionValue: '2–3 Tons (Retail Partner)',
    fillRatio: 0.22,
    featured: false,
  },
];

export const BARRIER_BREAKDOWN = [
  {
    step: '0',
    tonnage: '30 Tons',
    title: 'Full Origin Lorry',
    detail: 'Heavy capital lock-in, large godown storage & high selling capacity',
    isOrigin: true,
  },
  {
    step: '1',
    tonnage: '15 Tons',
    title: 'Co-Buying Partner',
    detail: 'Half the capital requirement with direct-origin pricing',
    isOrigin: false,
  },
  {
    step: '2',
    tonnage: '10-Ton Zone Share',
    title: 'Clubbed Per Zone',
    detail: 'Consolidated per Tamil Nadu zone for faster regional dispatch',
    isOrigin: false,
  },
  {
    step: '3',
    tonnage: '2–3 Tons',
    title: 'Starter Entry',
    detail: 'Built for local mandi and retail traders entering wholesale',
    isOrigin: false,
  },
];

export const TRUST_STATS = [
  {
    id: 'legacy',
    iconName: 'History',
    numericTarget: 1992,
    prefix: 'Since ',
    suffix: '',
    staticLabel: 'Since 1992',
    description: 'Over 30 years of wholesale market experience across Tamil Nadu.',
  },
  {
    id: 'sourcing',
    iconName: 'Sprout',
    numericTarget: null,
    staticLabel: 'Multi-State Sourcing',
    description: 'Direct procurement from Nashik, Maharashtra and major producing states.',
  },
  {
    id: 'zones',
    iconName: 'MapPin',
    numericTarget: 5,
    prefix: '',
    suffix: ' Regional Zones',
    staticLabel: '5 Regional Zones',
    description: 'Stock booking points across Tamil Nadu.',
  },
  {
    id: 'entry',
    iconName: 'Scale',
    numericTarget: 30,
    prefix: '2–3 to ',
    suffix: ' Tons',
    staticLabel: 'Flexible Entry',
    description: 'Starting from 2–3 tons up to 30-ton truckloads.',
  },
];

export const WHY_SSF_ITEMS = [
  {
    id: 'low-investment',
    iconName: 'Wallet',
    title: 'Low Investment',
    description: 'Enter direct wholesale trade without locking lakhs of rupees in a 30-ton load.',
  },
  {
    id: 'zero-risk',
    iconName: 'ShieldCheck',
    title: 'Zero Sourcing Risk',
    description:
      'No language barriers, no middlemen markups, and verified origin quality from Nashik & key states.',
  },
  {
    id: 'daily-rotation',
    iconName: 'IndianRupee',
    title: 'Daily Cash Rotation',
    description:
      'Fast-moving essential commodity designed for quick turnover and steady margins.',
  },
];
