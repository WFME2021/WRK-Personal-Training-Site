export interface SchemaFaqItem {
  question: string;
  answer: string;
}

export const SITE_URL = 'https://www.wrkpersonaltraining.co.nz';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const sanitizePlainText = (text: string): string => {
  if (!text) return '';
  return text
    .replace(/:contentReference\[oaicite:\d+\]\{index=\d+\}/g, '')
    .replace(/\s+—\s+/g, ' - ')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
};

export const WRK_WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'WRK Personal Training',
  url: `${SITE_URL}/`,
  publisher: {
    '@id': ORGANIZATION_ID,
  },
};

export const WRK_ORGANIZATION_SCHEMA = {
  '@type': ['ExerciseGym', 'LocalBusiness'],
  '@id': ORGANIZATION_ID,
  name: 'WRK Personal Training',
  description:
    'Calm, joint-friendly 1-on-1 personal training at Get Me Fitter in Addington, Christchurch and online strength coaching across New Zealand, led by Hayden Richards.',
  image: `${SITE_URL}/images/wrk-logo-black-transparent.png`,
  url: `${SITE_URL}/`,
  telephone: '+64-21-393-160',
  email: 'info@wrkpersonaltraining.co.nz',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1/12 Show Place, Addington (inside Get Me Fitter)',
    addressLocality: 'Christchurch',
    addressRegion: 'Canterbury',
    postalCode: '8024',
    addressCountry: 'NZ',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -43.5434,
    longitude: 172.6053,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '06:00',
      closes: '14:00',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Christchurch' },
    { '@type': 'AdministrativeArea', name: 'Addington' },
    { '@type': 'AdministrativeArea', name: 'Riccarton' },
    { '@type': 'AdministrativeArea', name: 'Spreydon' },
    { '@type': 'AdministrativeArea', name: 'Halswell' },
    { '@type': 'AdministrativeArea', name: 'Cashmere' },
    { '@type': 'Country', name: 'New Zealand' },
  ],
  founder: {
    '@id': FOUNDER_ID,
  },
  sameAs: ['https://www.instagram.com/hayden.fitcoach'],
};

export const HAYDEN_PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: 'Hayden Richards',
  jobTitle: 'Founder & Personal Trainer',
  url: `${SITE_URL}/about`,
  description:
    'Christchurch personal trainer with 20+ years on the gym floor helping everyday adults build strength, energy, and sustainable habits in Addington and online across New Zealand.',
  worksFor: {
    '@id': ORGANIZATION_ID,
  },
  sameAs: ['https://www.instagram.com/hayden.fitcoach'],
};

export const WRK_GLOBAL_GRAPH_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [WRK_WEBSITE_SCHEMA, WRK_ORGANIZATION_SCHEMA, HAYDEN_PERSON_SCHEMA],
};

export const buildFaqSchema = (items: SchemaFaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: sanitizePlainText(item.question),
    acceptedAnswer: {
      '@type': 'Answer',
      text: sanitizePlainText(item.answer),
    },
  })),
});

export const HOME_FAQS: SchemaFaqItem[] = [
  {
    question: 'Do I need to get fit first before starting?',
    answer:
      "No, that is literally what coaching is for. Most people who walk into our Addington space haven't touched a dumbbell in years, or are coming back after an injury or busy season of life. We start right where you are today and build consistently from there.",
  },
  {
    question: 'How many sessions a week do I actually need?',
    answer:
      'For almost everyone with a job and a life, 3 to 4 sensible sessions a week plus regular walking is the sweet spot. Turning up consistently for six months beats going flat out for two weeks and burning out by Friday.',
  },
  {
    question: 'What is the difference between 1:1 Studio, 1:1 Online, and Self-Guided plans?',
    answer:
      'In 1:1 Studio Coaching, you train face-to-face with me in our quiet Addington space (Mon-Fri, 6:00 AM - 2:00 PM). 1:1 Online Coaching gives you a plan built for your gym or living room with regular check-ins via the WRK app. Self-Guided Plans let you follow structured 3- to 4-day/week programmes at your own pace in the app.',
  },
  {
    question: "How does strength training help if I'm on a GLP-1 medication?",
    answer:
      "When weight drops quickly, your body doesn't automatically know to only burn fat, as it can also break down muscle you want to keep for energy, joints, and posture. Lifting weights 2 to 4 times a week alongside simple protein habits tells your body to hang onto that muscle while working calmly alongside your doctor's care.",
  },
  {
    question: 'How much protein should I aim for when my appetite is low?',
    answer:
      'As a rough rule of thumb, aiming for around 1.2 to 1.6 grams of protein per kilogram of target body weight across the day works well for most adults. On low-appetite days, we keep it simple with small, easy-to-digest protein anchors at each meal rather than forcing huge plates of food.',
  },
  {
    question: 'Is WRK a medical clinic or dietitian service?',
    answer:
      "Not at all. I'm a personal trainer with 20+ years on the gym floor. I help with strength training, everyday movement, and practical eating habits. All medical care, prescribing, and clinical nutrition decisions always stay with your doctor or qualified healthcare provider.",
  },
];

export const PERSONAL_TRAINING_FAQS: SchemaFaqItem[] = [
  {
    question: 'Where in Christchurch do you coach?',
    answer:
      "Our quiet space is at 1/12 Show Place in Addington (inside Get Me Fitter), with free on-site parking right outside the door. It's calm, friendly, and completely free of crowded commercial-gym energy.",
  },
  {
    question: 'What hours are you open for 1:1 sessions?',
    answer:
      "I coach Monday to Friday from 6:00 AM to 2:00 PM so I'm wrapped up in time for the 3:00 PM school pickup. That works great for early risers, shift workers, parents after drop-off, and people popping in around work.",
  },
  {
    question: 'Do you help with food and everyday habits too?',
    answer:
      'Yes. We keep food practical, helping you hit simple protein, fibre, and hydration targets that suit your appetite and busy weekdays without rigid meal plans or calorie obsession.',
  },
  {
    question: 'Do you coach clients on GLP-1 medications or in their 40s and 50s?',
    answer:
      'Yes, both make up a big part of who I work with. We focus on joint-friendly resistance training so you keep hold of strength, muscle, and consistent energy while staying within a safe personal training lane alongside your doctor.',
  },
  {
    question: "I haven't lifted weights in years. Will I feel out of place?",
    answer:
      'Not for a second. Almost nobody I coach is a gym veteran. Because the space is quiet and private, we learn movements at your pace with zero judgement.',
  },
  {
    question: 'What happens if I come in for a quick studio chat first?',
    answer:
      "Think of it like grabbing a quick coffee at 1/12 Show Place. You have a look around, tell me what you're working around, we check how a couple of basic movements feel, and you go away with zero pressure to sign anything on the spot.",
  },
];

export const ONLINE_COACHING_FAQS: SchemaFaqItem[] = [
  {
    question: 'Do I need a commercial gym membership?',
    answer:
      'Not at all. Your programme is built around whatever equipment you actually have. Whether that is a local gym, a couple of dumbbells in the garage, or just bodyweight at home in the lounge, we make it work cleanly.',
  },
  {
    question: 'What if I am having a flat week or feeling wiped out on a GLP-1?',
    answer:
      'You just let me know. We build your week with plenty of breathing room, so if work goes sideways, sleep is rough, or a medication dose leaves you feeling flat, we dial the session back to keep your momentum without burning out.',
  },
  {
    question: 'How does online coaching actually work day to day?',
    answer:
      'Everything lives inside the WRK training app: your workouts, clear exercise demo videos, progress tracking, and our direct message thread. Every week you check in, we review any lifting clips you want looked at, and I adjust the next week around your life.',
  },
  {
    question: 'Is there a long-term lock-in contract?',
    answer:
      'No endless lock-ins. We work in straightforward 12-week blocks so your body has enough consistent time to build real strength and feel the difference. On our quick intro chat, I will talk you through the simple weekly coaching options before you decide anything.',
  },
];

export const CORPORATE_FAQS: SchemaFaqItem[] = [
  {
    question: 'How does this support our Health & Safety goals?',
    answer:
      'Stronger, better-recovered staff suffer fewer preventable strains, sprains, and fatigue-related mistakes on the job. Our programmes build practical joint and back resilience for physical roles, mobility and energy for desk staff, and healthy routines that help manage stress and burnout before they turn into lost-time incidents.',
  },
  {
    question: 'Do staff need a gym membership?',
    answer:
      'No. Our library includes Home Beginner, bodyweight, and minimal-equipment programmes alongside full gym tracks. Most sessions take 20 to 30 minutes.',
  },
  {
    question: 'Can this work across different cities, shifts, or overseas offices?',
    answer:
      'Yes. Everything runs inside the WRK Training App, with weekly Q&A, on-demand video workshops pinned inside your company community page, and self-paced programmes, so teams in Christchurch, Auckland, Sydney, or London get the exact same experience.',
  },
  {
    question: 'What if someone is a complete beginner or coming back from an injury?',
    answer:
      "Staff pick their own starting level, including Home Beginner Phase 1 or Strong for Life 60+, so nobody gets thrown into an intimidating workout. For injuries, we always work alongside their physio or GP's clearance.",
  },
  {
    question: 'How is staff privacy protected?',
    answer:
      'Strictly. You receive grouped, anonymised sign-up and activity numbers only. Managers never see individual body weights, progress photos, injuries, or personal check-in notes.',
  },
  {
    question: 'How much time does this take for me or my HR person to run?',
    answer:
      'About 15 minutes to launch. You send one intro email or put up the QR poster in the smoko room (we give you both), and I handle the app setup, weekly Q&A, challenges, and monthly summaries.',
  },
  {
    question: 'Is this a medical or physiotherapy service?',
    answer:
      'No. WRK provides practical personal training, strength conditioning, and lifestyle habit coaching. We work alongside, never instead of, medical, physio, or EAP providers.',
  },
];

export const TOOLKIT_FAQS: SchemaFaqItem[] = [
  {
    question: 'How do I access the toolkit after buying?',
    answer:
      'After completing your purchase, you will receive an immediate welcome email with instructions to download the WRK Training App on iOS or Android and set up your login. Your workouts and nutrition resources will be pre-loaded into your account.',
  },
  {
    question: 'Is there an ongoing monthly subscription for the app?',
    answer:
      'No. The $29 NZD payment is a one-time charge. You get ongoing access to the toolkit, workout logs, video demonstrations, and habit tools without recurring monthly fees.',
  },
  {
    question: "What if I don't have gym equipment?",
    answer:
      'The app contains dedicated tracks for both commercial gyms and home setups using basic dumbbells and resistance bands. You can toggle between them depending on where you train.',
  },
  {
    question: 'Can I upgrade to 1-on-1 coaching later?',
    answer:
      'Yes. Every Toolkit member receives a 100% credit: apply your full $29 purchase toward your first month of WRK 1-on-1 coaching at any time right from the app or by contacting Hayden.',
  },
];

export const SUMMER_MOMENTUM_FAQS: SchemaFaqItem[] = [
  {
    question: 'What are the workouts like? Do I need to lift heavy?',
    answer:
      "Not at all. The goal here is keeping your joints happy, hanging onto the muscle and energy you've built, and staying in a consistent rhythm, with 3 to 4 manageable sessions a week across gym and at-home options.",
  },
  {
    question: 'How does the Festive Food & BBQ Coping Guide work?',
    answer:
      'Instead of handing you a strict meal plan nobody wants to follow in December, you get practical ways to handle real Kiwi summer events: how to pace smaller meals when appetite is low, comfortably get enough protein at a BBQ or Christmas lunch, and ditch the "all-or-nothing" mindset. (General everyday guidance only, never medical or dietetic advice.)',
  },
  {
    question: "What if I'm away over Christmas and New Year?",
    answer:
      'We have simple fill-in travel sessions tucked right inside the app that need minimal or zero gear, so you can keep ticking over wherever summer takes you.',
  },
  {
    question: 'Is this 1:1 personal coaching or medical advice?',
    answer:
      'No. Summer Momentum is a guided 6-week group intake with weekly group focus notes from me inside the app. Any medical questions or medication changes always stay with your prescribing doctor.',
  },
  {
    question: 'What happens after 8 January?',
    answer:
      "Once the 6 weeks wrap up, you'll be rolling smoothly into January without the usual New Year panic, and you can choose to continue with a self-guided plan or chat with me about 1:1 coaching if you'd like more hands-on support.",
  },
];

export const CONTACT_FAQS: SchemaFaqItem[] = [
  {
    question: 'What happens during the 15-minute chat?',
    answer:
      "Honestly, it's just like having a quick coffee. You tell me what you're working around and what you'd like to feel capable of doing, I answer any questions about how studio coaching, online coaching, or app plans work, and you decide in your own time whether it feels right.",
  },
  {
    question: 'Do I need to be in good shape before getting in touch?',
    answer:
      "Not at all. Most people who reach out haven't trained consistently in years or are feeling stiff and worn down. Everything we do is scaled calmly to where your body is today.",
  },
];

const stripMarkdownForSchema = (raw: string): string => {
  return sanitizePlainText(
    raw
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`>#]/g, '')
  );
};

export const parseBlogFaqMarkdown = (faqMarkdown?: string): SchemaFaqItem[] => {
  if (!faqMarkdown || !faqMarkdown.trim()) return [];

  const normalized = faqMarkdown.replace(/\r\n/g, '\n').trim();
  const lines = normalized.split('\n');
  const items: SchemaFaqItem[] = [];
  let currentQuestion = '';
  let currentAnswerLines: string[] = [];

  const flush = () => {
    const q = stripMarkdownForSchema(currentQuestion);
    const a = stripMarkdownForSchema(currentAnswerLines.join(' '));
    if (q && a) {
      items.push({ question: q, answer: a });
    }
    currentQuestion = '';
    currentAnswerLines = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Ignore top section title like "## FAQs" or "## FAQ"
    if (/^#{1,2}\s+/.test(trimmed)) {
      continue;
    }

    // Format A: "### Question?"
    const h3Match = trimmed.match(/^###+\s+(.+)$/);
    if (h3Match) {
      if (currentQuestion) flush();
      currentQuestion = h3Match[1];
      continue;
    }

    // Format B: "**Question?**" as its own line
    const boldMatch = trimmed.match(/^\*\*([^*]+\??)\*\*$/);
    if (boldMatch) {
      if (currentQuestion) flush();
      currentQuestion = boldMatch[1];
      continue;
    }

    if (currentQuestion) {
      currentAnswerLines.push(trimmed);
    }
  }

  if (currentQuestion) flush();
  return items;
};

export const buildPersonalTrainingSchema = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: '1:1 In-Person Personal Training',
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [
      { '@type': 'City', name: 'Christchurch' },
      { '@type': 'AdministrativeArea', name: 'Addington' },
    ],
    description:
      '1:1 personal training in a quiet Addington, Christchurch studio (1/12 Show Place, inside Get Me Fitter), Mon-Fri 6:00 AM - 2:00 PM. Calm, joint-friendly strength coaching with free on-site parking.',
  },
  buildFaqSchema(PERSONAL_TRAINING_FAQS),
];

export const buildOnlineCoachingSchema = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: '1:1 Online Strength & Habit Coaching',
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'Country', name: 'New Zealand' },
    description:
      'Personalised 1:1 online strength, movement, and everyday nutrition coaching with Hayden Richards via the WRK Training App across New Zealand.',
  },
  buildFaqSchema(ONLINE_COACHING_FAQS),
];

export const buildCorporateSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'WRK Corporate Wellness & Workplace Strength Programme',
      serviceType: 'Corporate Workplace Health & Strength Coaching',
      provider: { '@id': ORGANIZATION_ID },
      areaServed: [
        { '@type': 'City', name: 'Christchurch' },
        { '@type': 'AdministrativeArea', name: 'Canterbury' },
        { '@type': 'Country', name: 'New Zealand' },
      ],
      description:
        'Practical 12-week corporate wellness pilots and ongoing workplace strength, mobility, and habit programmes delivered via the WRK Training App for Christchurch and New Zealand teams.',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'WRK Corporate Wellness Offers',
        itemListElement: [
          {
            '@type': 'Offer',
            name: '12-Week Team Pilot (15-35 staff)',
            price: '1490.00',
            priceCurrency: 'NZD',
            description:
              'Flat-fee 12-week team pilot in the WRK Training App for 15 to 35 employees (plus GST), including full programme library, weekly coach Q&A, and monthly team summaries.',
            url: `${SITE_URL}/corporate-wellness`,
          },
          {
            '@type': 'Offer',
            name: '12-Week Team Pilot (36-60 staff)',
            price: '2250.00',
            priceCurrency: 'NZD',
            description:
              'Flat-fee 12-week team pilot in the WRK Training App for 36 to 60 employees (plus GST), including full programme library, weekly coach Q&A, and monthly team summaries.',
            url: `${SITE_URL}/corporate-wellness`,
          },
          {
            '@type': 'Offer',
            name: 'WRK Executive & Leadership Coaching',
            price: '250.00',
            priceCurrency: 'NZD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '250.00',
              priceCurrency: 'NZD',
              unitText: 'month',
            },
            description:
              'Optional 1-on-1 custom coaching add-on for business owners, senior leaders, or return-to-work staff in the WRK Training App ($250 + GST per month per leader).',
            url: `${SITE_URL}/corporate-wellness`,
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: CORPORATE_FAQS.map((item) => ({
        '@type': 'Question',
        name: sanitizePlainText(item.question),
        acceptedAnswer: {
          '@type': 'Answer',
          text: sanitizePlainText(item.answer),
        },
      })),
    },
  ],
});

export const buildToolkitSchema = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'WRK GLP-1 Workout Toolkit',
    description:
      'One-off digital access inside the WRK Training App featuring 30-minute home and gym strength workouts, HD exercise demos, and low-appetite protein guides.',
    brand: { '@id': ORGANIZATION_ID },
    offers: {
      '@type': 'Offer',
      price: '29.00',
      priceCurrency: 'NZD',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/toolkit`,
    },
  },
  buildFaqSchema(TOOLKIT_FAQS),
];

export const buildSummerMomentumSchema = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'GLP-1 Summer Momentum Training Plan',
    description:
      'Guided 6-week summer training intake inside the WRK Training App with manageable workouts, travel routines, and practical social eating strategies.',
    brand: { '@id': ORGANIZATION_ID },
    offers: {
      '@type': 'Offer',
      price: '149.00',
      priceCurrency: 'NZD',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/summer-momentum`,
    },
  },
  buildFaqSchema(SUMMER_MOMENTUM_FAQS),
];

export const WRK30_FAQS: SchemaFaqItem[] = [
  {
    question: 'Is every day hard?',
    answer:
      'No. Every session is capped at 30 minutes of manageable, level-appropriate movement—and on hectic days you can swap in a 30-minute brisk walk. The goal is consistency you can recover from, not boot-camp exhaustion.',
  },
  {
    question: 'Do I have to go to a gym?',
    answer:
      'Not at all. Every scheduled training day inside the WRK training app includes a built-in home workout alternative with minimal or no equipment—so you can train at home, at the gym, or mix both depending on your day.',
  },
  {
    question: 'What happens if I miss a day?',
    answer:
      'Nothing breaks. There is no reset back to Day 1 and no doubling up tomorrow. You carry straight on from where you left off.',
  },
  {
    question: 'Are there weigh-ins, calorie counting, or progress photos?',
    answer:
      'None. WRK30 focuses on one positive nutrition choice a day (with optional whole-food recipes) and a Day 1 vs. Day 30 movement check-in—zero scales, zero food-weighing, and zero body photos.',
  },
  {
    question: 'What happens after Day 30?',
    answer:
      'You keep every habit you built, with zero obligation. If you want to keep momentum going inside the WRK training app, you can step into one of our self-guided DIY programmes, grab the $29 GLP-1 Workout Toolkit, or book a free 15-minute chat to map out 1:1 coaching (online across NZ or in Addington, Christchurch).',
  },
];

export const buildWrk30Schema = () => buildFaqSchema(WRK30_FAQS);

export const buildAboutSchema = () => [
  {
    '@context': 'https://schema.org',
    ...HAYDEN_PERSON_SCHEMA,
  },
  {
    '@context': 'https://schema.org',
    ...WRK_ORGANIZATION_SCHEMA,
  },
];

export const buildContactSchema = (isBookRoute: boolean) => [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: isBookRoute
      ? 'Book Personal Training Intro Chat | WRK Personal Training'
      : 'Contact WRK Personal Training',
    url: isBookRoute ? `${SITE_URL}/book` : `${SITE_URL}/contact`,
    description:
      'Have a relaxed 15-minute chat with Hayden Richards at WRK Personal Training in Addington, Christchurch (1/12 Show Place, Mon-Fri 6am-2pm) or online across New Zealand.',
    mainEntity: { '@id': ORGANIZATION_ID },
  },
  buildFaqSchema(CONTACT_FAQS),
];

export const buildForReferrersSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'WRK Personal Training - Exercise Referral Partner Overview',
  url: `${SITE_URL}/for-referrers`,
  description:
    'Safe, joint-friendly resistance coaching and everyday protein habit support in Addington, Christchurch and online across New Zealand for adults on weight management plans.',
  publisher: { '@id': ORGANIZATION_ID },
});

export const buildBlogIndexSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'WRK Fitness Articles',
  url: `${SITE_URL}/blog`,
  description:
    'Evidence-informed WRK fitness articles on strength training, lean muscle preservation, protein pacing, and sustainable habits.',
  publisher: { '@id': ORGANIZATION_ID },
  author: { '@id': FOUNDER_ID },
});

export const buildBlogPostSchema = (params: {
  headline: string;
  description: string;
  slug: string;
  imageUrl?: string;
  isoDate?: string;
  authorName?: string;
  faqMarkdown?: string;
}) => {
  const isHayden =
    !params.authorName ||
    params.authorName.toLowerCase().includes('hayden') ||
    params.authorName.toLowerCase().includes('richards');

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: sanitizePlainText(params.headline),
    url: `${SITE_URL}/blog/${params.slug}`,
    image: params.imageUrl ? [params.imageUrl] : [`${SITE_URL}/images/wrk-social-preview.jpg`],
    ...(params.isoDate ? { datePublished: params.isoDate, dateModified: params.isoDate } : {}),
    author: isHayden
      ? { '@id': FOUNDER_ID }
      : {
          '@type': 'Person',
          name: params.authorName,
          worksFor: { '@id': ORGANIZATION_ID },
        },
    publisher: { '@id': ORGANIZATION_ID },
    description: sanitizePlainText(params.description),
  };

  const faqItems = parseBlogFaqMarkdown(params.faqMarkdown);
  if (faqItems.length > 0) {
    return [articleSchema, buildFaqSchema(faqItems)];
  }
  return articleSchema;
};

export interface RouteSchemaContext {
  planFaqs?: SchemaFaqItem[];
  blogPost?: {
    slug: string;
    headline: string;
    description: string;
    imageUrl?: string;
    isoDate?: string;
    authorName?: string;
    faqMarkdown?: string;
  };
}

export const getRoutePageSchema = (
  routePath: string,
  context: RouteSchemaContext = {}
): object | object[] | undefined => {
  if (routePath === '/') return buildFaqSchema(HOME_FAQS);
  if (routePath === '/personal-training') return buildPersonalTrainingSchema();
  if (routePath === '/online-coaching') return buildOnlineCoachingSchema();
  if (routePath === '/corporate-wellness') return buildCorporateSchema();
  if (routePath === '/toolkit') return buildToolkitSchema();
  if (routePath === '/summer-momentum') return buildSummerMomentumSchema();
  if (routePath === '/wrk30') return buildWrk30Schema();
  if (routePath === '/about') return buildAboutSchema();
  if (routePath === '/for-referrers') return buildForReferrersSchema();
  if (routePath === '/contact' || routePath === '/book') {
    return buildContactSchema(routePath === '/book');
  }
  if (routePath === '/blog') return buildBlogIndexSchema();
  if (routePath.startsWith('/plans/') && context.planFaqs?.length) {
    return buildFaqSchema(context.planFaqs);
  }
  if (routePath.startsWith('/blog/') && context.blogPost) {
    return buildBlogPostSchema(context.blogPost);
  }
  return undefined;
};
