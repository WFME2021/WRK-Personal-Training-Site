import type { BlogCtaBoxProps } from '../../components/BlogCtaBox';

export interface BlogSeoOverride {
  slug: string;
  targetKeyword: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  cta: BlogCtaBoxProps;
  midMarker: string;
  endMarker?: string;
}

export const BLOG_SEO_OVERRIDES: Record<string, BlogSeoOverride> = {
  'can-you-lose-weight-drink-alcohol-glp-1': {
    slug: 'can-you-lose-weight-drink-alcohol-glp-1',
    targetKeyword: 'Can You Drink Alcohol on GLP-1 Medications',
    seoTitle: 'Can You Drink Alcohol on GLP-1 Medications? | Weight Loss & Habits',
    seoDescription:
      'Honest, practical guide on drinking alcohol while taking GLP-1 medications (Ozempic, Wegovy, Mounjaro), how it affects calorie intake, protein, and recovery.',
    h1: 'Can You Drink Alcohol on GLP-1 Medications and Still Lose Weight?',
    cta: {
      eyebrow: 'PRACTICAL APP SUPPORT • NZ$29 ONE-OFF',
      headline: 'Want Simple Workouts & Protein Habits That Fit Real Life?',
      body: 'Get 30-minute strength routines, low-appetite protein anchors, and hydration guides inside the WRK app, with no ongoing subscription.',
      ctaText: 'Get the NZ$29 GLP-1 Toolkit',
      ctaHref: '/toolkit',
    },
    midMarker: '## Alcohol and the GLP-1 Appetite Effect',
    endMarker: '### Medical Disclaimer',
  },
  'glp1-protein-intake-guide': {
    slug: 'glp1-protein-intake-guide',
    targetKeyword: 'How Much Protein Do You Need on GLP-1s',
    seoTitle: 'How Much Protein Do You Need on GLP-1s? | Daily Gram Guide',
    seoDescription:
      'Find out how much protein to eat on GLP-1 medications to protect lean muscle mass when your appetite is low, plus simple high-protein meal ideas.',
    h1: 'How Much Protein Do You Need on GLP-1s? (Daily Gram Guide)',
    cta: {
      eyebrow: 'FREE MUSCLE-PROTECTION TOOL',
      headline: 'Calculate Your Exact Daily GLP-1 Protein Target',
      body: 'Enter your weight and activity level to get a practical daily protein gram target you can actually hit on a lower appetite.',
      ctaText: 'Open the GLP-1 Protein Calculator',
      ctaHref: '/tools/protein-calculator',
    },
    midMarker: "## Don't Just Chase a Daily Protein Number",
    endMarker: '## References',
  },
  'glp-1-strength-training': {
    slug: 'glp-1-strength-training',
    targetKeyword: 'GLP-1 Strength Training',
    seoTitle: 'GLP-1 Strength Training | Protect Lean Muscle While Losing Weight',
    seoDescription:
      'Why resistance training matters on GLP-1 medications and how two to three 30-minute strength sessions a week protect lean muscle and metabolism.',
    h1: 'GLP-1 Strength Training: How to Protect Muscle While Losing Weight',
    cta: {
      eyebrow: 'FREE 2-MINUTE MUSCLE CHECK',
      headline: 'Are You Protecting Enough Muscle While Losing Weight?',
      body: 'Take our quick 2-minute assessment to score your current resistance training, protein baseline, and recovery habits.',
      ctaText: 'Start the Free Assessment',
      ctaHref: '/assessment',
    },
    midMarker: '### The Training Principles: Smarter, Not Harder',
    endMarker: '### Key Sources',
  },
  'kj-to-calories': {
    slug: 'kj-to-calories',
    targetKeyword: 'Kilojoules to Calories Converter',
    seoTitle: 'Kilojoules to Calories Converter & NZ Food Label Guide | WRK',
    seoDescription:
      'Fast kilojoules to calories conversion guide for New Zealand and Australian food labels (including 8700 kJ daily intake explained in plain English).',
    h1: 'Kilojoules to Calories Converter & NZ Nutrition Label Guide',
    cta: {
      eyebrow: 'FREE ENERGY & DEFICIT CALCULATOR',
      headline: 'Work Out Your Daily Calorie & Kilojoule Target',
      body: 'Stop guessing your daily intake. Estimate your maintenance burn and sustainable fat-loss range in 30 seconds.',
      ctaText: 'Use the TDEE Calorie Calculator',
      ctaHref: '/tools/tdee-calculator',
    },
    midMarker: '## Why NZ labels use kJ and calculators use calories',
  },
  'calorie-calculator': {
    slug: 'calorie-calculator',
    targetKeyword: 'How Many Calories to Lose Weight Without Losing Muscle',
    seoTitle: 'How Many Calories to Lose Weight Without Losing Muscle? | WRK',
    seoDescription:
      'Learn how to set a sustainable calorie deficit that drives steady fat loss without draining your energy or hard-earned muscle mass.',
    h1: 'How Many Calories Should You Eat to Lose Weight Without Losing Muscle?',
    cta: {
      eyebrow: 'FREE INTERACTIVE CALCULATOR',
      headline: 'Get Your Personalised Calorie & Protein Starting Numbers',
      body: 'Use our free calculator to estimate your daily maintenance calories and sustainable fat-loss target.',
      ctaText: 'Calculate Your Calories Now',
      ctaHref: '/tools/tdee-calculator',
    },
    midMarker: '## Why Protein Gets Priority',
    endMarker: '## Disclaimer',
  },
  'tdee-vs-bmr': {
    slug: 'tdee-vs-bmr',
    targetKeyword: 'TDEE vs BMR Explained',
    seoTitle: 'TDEE vs BMR Explained | How Many Calories You Actually Burn',
    seoDescription:
      'Plain-English breakdown of Basal Metabolic Rate (BMR) vs Total Daily Energy Expenditure (TDEE) and how to use both for realistic fat loss.',
    h1: 'TDEE vs BMR Explained: How Many Calories You Actually Burn',
    cta: {
      eyebrow: '30-SECOND ESTIMATE',
      headline: 'Calculate Your TDEE Without Spreadsheets',
      body: 'Plug in your stats to see your estimated daily energy burn and practical starting targets.',
      ctaText: 'Open the TDEE Calculator',
      ctaHref: '/tools/tdee-calculator',
    },
    midMarker: '## Why This Matters Even More on a GLP-1',
    endMarker: '> **Medical Disclaimer:**',
  },
  'menopause-nutrition': {
    slug: 'menopause-nutrition',
    targetKeyword: 'Menopause Nutrition NZ',
    seoTitle: 'Menopause Nutrition NZ | Protein, Strength & Eating After 40',
    seoDescription:
      'Practical menopause nutrition advice for New Zealand women. Everyday protein habits, fibre, and balanced meals to support energy and body composition.',
    h1: 'Menopause Nutrition NZ: Protein, Strength & Everyday Eating After 40',
    cta: {
      eyebrow: '1-ON-1 & ONLINE COACHING',
      headline: 'Practical Strength & Nutrition Support for Women Over 40',
      body: 'No restrictive diets or punishing workouts. Build strength, energy, and sustainable habits with an experienced coach.',
      ctaText: 'Explore Over-40 Coaching',
      ctaHref: '/coaching',
    },
    midMarker: '### Whole-Food Menopause Nutrition: The 30/40/30 Blueprint',
    endMarker: '### Frequently Asked Questions',
  },
  'strength-training-during-menopause': {
    slug: 'strength-training-during-menopause',
    targetKeyword: 'Strength Training During Menopause',
    seoTitle: 'Strength Training During Menopause | Muscle, Bones & Energy NZ',
    seoDescription:
      'How progressive strength training during perimenopause and menopause supports bone density, lean muscle, joint health, and daily energy.',
    h1: 'Strength Training During Menopause: Protecting Muscle, Bones & Energy',
    cta: {
      eyebrow: 'JOINT-FRIENDLY STRENGTH COACHING',
      headline: 'Want a Strength Plan Built Around Your Body & Schedule?',
      body: 'Train 1-on-1 in our private Addington studio or online anywhere in NZ with 20+ years of coaching experience.',
      ctaText: 'Book a Free 15-Min Intro Chat',
      ctaHref: '/book',
    },
    midMarker: '## What strength training should actually look like',
  },
  'how-often-should-you-train-for-fat-loss': {
    slug: 'how-often-should-you-train-for-fat-loss',
    targetKeyword: 'How Often Should You Train for Fat Loss',
    seoTitle: 'How Often Should You Train for Fat Loss? | Realistic Weekly Plan',
    seoDescription:
      'Discover how many days a week you actually need to lift weights and walk for sustainable fat loss without burning out.',
    h1: 'How Often Should You Train for Fat Loss? (Realistic Weekly Plan)',
    cta: {
      eyebrow: 'INSTANT ACCESS • WRK TRAINING APP',
      headline: 'Follow a Structured 3-Day Strength Plan in the WRK App',
      body: 'Browse 10 self-guided home, gym, and running programmes with HD video demos and progress tracking.',
      ctaText: 'Browse All 10 Programmes',
      ctaHref: '/plans',
    },
    midMarker: '## The Part That Matters More Than People Think: Nutrition',
  },
  'personal-trainer-christchurch-what-to-look-for': {
    slug: 'personal-trainer-christchurch-what-to-look-for',
    targetKeyword: 'Personal Trainer in Christchurch',
    seoTitle: 'How to Choose a Personal Trainer in Christchurch | 2026 Buyer Guide',
    seoDescription:
      'Looking for a personal trainer in Christchurch? Here is what to check before hiring a coach, from studio environment to programming and experience.',
    h1: 'How to Choose a Personal Trainer in Christchurch (What Actually Matters)',
    cta: {
      eyebrow: 'PRIVATE STUDIO • 1/12 SHOW PLACE, ADDINGTON',
      headline: 'See If Our Addington Studio Is the Right Fit for You',
      body: 'Book a relaxed, zero-pressure 15-minute chat to discuss your goals, injury history, and training options.',
      ctaText: 'Explore 1-on-1 Training in Christchurch',
      ctaHref: '/personal-training',
    },
    midMarker: '## Questions to ask before you commit',
  },
  'is-a-personal-trainer-worth-it': {
    slug: 'is-a-personal-trainer-worth-it',
    targetKeyword: 'Is a Personal Trainer Worth It',
    seoTitle: 'Is a Personal Trainer Worth It? | Honest Cost vs Results Breakdown',
    seoDescription:
      'Wondering if hiring a personal trainer is worth the investment? Compare 1-on-1 studio coaching, online coaching, and self-guided plans honestly.',
    h1: 'Is a Personal Trainer Worth It? Honest Cost vs Results Breakdown',
    cta: {
      eyebrow: 'NO-PRESSURE INTRO CHAT',
      headline: 'Not Sure Which Coaching Option Fits Your Budget & Goals?',
      body: "Let's have a quick 15-minute chat to compare 1-on-1 studio sessions, online coaching, and self-guided app plans.",
      ctaText: 'Book a Free 15-Min Chat',
      ctaHref: '/book',
    },
    midMarker: '## The Economics: Does Coaching Make Financial Sense?',
  },
};

export const BLOG_SEO_OVERRIDE_LIST: BlogSeoOverride[] = Object.values(BLOG_SEO_OVERRIDES);
