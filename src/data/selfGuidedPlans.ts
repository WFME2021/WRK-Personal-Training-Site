export type PlanGroup =
  | 'Running'
  | 'Home'
  | 'Gym'
  | 'Strength and Running'
  | 'Over 60';

export interface WeeklyRhythmDay {
  day: string;
  label: string;
  type: 'strength' | 'run' | 'conditioning' | 'recovery';
}

export interface PlanFaq {
  question: string;
  answer: string;
}

export interface SelfGuidedPlan {
  slug: string;
  title: string;
  group: PlanGroup;
  price: string;
  shortText: string;
  seoDescription?: string;
  heroCopy?: string;
  weeklyBadge?: string;
  weeklyHeading?: string;
  imageUrl: string;
  checkoutUrl: string;
  durationWeeks: number;
  durationBadge: string;
  equipmentTag: string;
  fitNote: string;
  forYouIf: string[];
  lookElsewhereIf: string[];
  weeklyRhythm: WeeklyRhythmDay[];
  rhythmNote: string;
  faqs: PlanFaq[];
}

export const PLAN_GROUPS: PlanGroup[] = [
  'Running',
  'Home',
  'Gym',
  'Strength and Running',
  'Over 60',
];

export const SELF_GUIDED_PLANS: SelfGuidedPlan[] = [
  {
    slug: 'couch-to-5k',
    title: 'Couch to 5K',
    group: 'Running',
    price: 'NZ$56 once',
    shortText:
      'An eight-week plan that builds from walking to running, in the WRK training app. NZ$56 once, the equivalent of NZ$1 a day.',
    seoDescription:
      'Start with walk-run intervals and build toward 5K over eight weeks. Three sessions a week in the WRK training app, outdoors or on a treadmill. NZ$56 once.',
    heroCopy:
      'Start from walking or get back into running with a self-guided eight-week plan. Begin with short runs and walking breaks. Follow three sessions a week, outdoors or on a treadmill, in the WRK training app. NZ$56 once.',
    weeklyBadge: 'TYPICAL WEEK · 3 RUN SESSIONS',
    weeklyHeading: 'What a training week looks like.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/e75715a4-66cf-4206-9665-e6755fc8f9d6.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/242713',
    durationWeeks: 8,
    durationBadge: '8 Weeks · 3 Runs/Week',
    equipmentTag: 'Outdoors or Treadmill',
    fitNote:
      'Fit: True beginners or returning runners building gradually from walking to running 5 kilometres.',
    forYouIf: [
      'You are starting from walking or returning after a long break from running.',
      'You want gradual run-walk progressions capped at 3 sessions per week so your joints and lungs adapt comfortably.',
      'You prefer structured sessions inside The WRK Training App rather than guessing how far to push each day.',
    ],
    lookElsewhereIf: [
      'You already run 5 kilometres comfortably without stopping. Look at 5K to Half Marathon or Strength and Running instead.',
      'You need individualised injury rehabilitation or ACC-guided return-to-running care. Book a 1:1 consult first.',
      'You are looking for a guaranteed race-time outcome or weekly 1:1 coaching check-ins.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Run-Walk 1', type: 'run' },
      { day: 'Tue', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Wed', label: 'Run-Walk 2', type: 'run' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Sat', label: 'Run-Walk 3', type: 'run' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three evenly spaced run-walk sessions per week with dedicated recovery days in between to support calves, knees, and shins.',
    faqs: [
      {
        question: 'Can I complete this plan on a treadmill instead of outdoors?',
        answer:
          'Yes. Every session is structured by effort and run-walk intervals, so you can follow it smoothly on New Zealand footpaths, parks, or an indoor treadmill.',
      },
      {
        question: 'What if I repeat a week before moving on?',
        answer:
          'Repeating a week whenever life gets busy or legs feel heavy is completely fine. You keep full access inside The WRK Training App so you can progress at a sustainable pace.',
      },
      {
        question: 'Is nutrition guidance or 1:1 coaching included?',
        answer:
          'You receive a general 7-day example meal plan with practical NZ food swaps and automated weekly guidance notes inside the app, separate from 1:1 coaching or dietetic prescribing.',
      },
      {
        question: 'Should I check with my doctor before starting?',
        answer:
          'If you have cardiovascular symptoms, recent joint surgery, or medical considerations, please follow your GP or prescribing clinician’s advice before starting a running programme.',
      },
    ],
  },
  {
    slug: 'home-beginner-phase-one',
    title: 'Home Beginner Phase One',
    group: 'Home',
    price: 'NZ$42 once',
    shortText:
      'Six weeks of home strength training for beginners, in the WRK training app. NZ$42 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/2e3c9dd1-18fd-46c6-8ae0-6d6b06116cfd.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243188',
    durationWeeks: 6,
    durationBadge: '6 Weeks · 3 Sessions/Week',
    equipmentTag: 'At Home · Beginner Strength',
    fitNote:
      'Fit: Beginners wanting a calm, structured introduction to strength training from home without commercial gym overwhelm.',
    forYouIf: [
      'You want to start building strength at home with a clear six-week structure.',
      'You prefer short, manageable sessions with video exercise demonstrations inside The WRK Training App.',
      'You are starting fresh or returning after time away and want to focus on fundamentals first.',
    ],
    lookElsewhereIf: [
      'You already train regularly at home and are ready for Phase Two or resistance-band progressions.',
      'You have access to a commercial gym and want barbell, cable, and machine workouts. Choose Gym Beginner Phase One.',
      'You need hands-on injury rehabilitation, ACC care, or 1:1 weekly coach feedback.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Home Strength 1', type: 'strength' },
      { day: 'Tue', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Wed', label: 'Home Strength 2', type: 'strength' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Home Strength 3', type: 'strength' },
      { day: 'Sat', label: 'Optional Walk', type: 'recovery' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three non-consecutive home strength sessions per week, leaving four days for gentle walking and recovery.',
    faqs: [
      {
        question: 'Do I need a home gym setup to start Phase One?',
        answer:
          'No. Phase One is designed for everyday living-room space using accessible beginner home movements with clear video demonstrations inside The WRK Training App.',
      },
      {
        question: 'What if I miss a session during a busy week?',
        answer:
          'Just pick up the next session on your next available day rather than doubling up workouts.',
      },
      {
        question: 'What comes inside The WRK Training App alongside the workouts?',
        answer:
          'Every self-guided plan includes workout tracking, video demos, automated weekly focus notes, and a general 7-day example meal plan with everyday New Zealand food swaps.',
      },
      {
        question: 'What should I move to once I finish the six weeks?',
        answer:
          'Once you feel comfortable with the movements in Phase One, Home Beginner Phase Two continues directly as your next six-week block.',
      },
    ],
  },
  {
    slug: 'home-beginner-phase-two',
    title: 'Home Beginner Phase Two',
    group: 'Home',
    price: 'NZ$42 once',
    shortText:
      'The next six weeks of home strength training, in the WRK training app. NZ$42 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/108b09c6-0cb7-4496-b901-0b7621fbc516.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243189',
    durationWeeks: 6,
    durationBadge: '6 Weeks · 3 Sessions/Week',
    equipmentTag: 'At Home · Phase Two Block',
    fitNote:
      'Fit: Home trainers who have finished Home Beginner Phase One or have basic familiarity with beginner strength patterns.',
    forYouIf: [
      'You have completed Home Beginner Phase One and want a clear, logical second six-week block.',
      'You want to build strength steadily at home with structured progressions and video cues.',
      'You enjoy logging workouts inside The WRK Training App three days a week.',
    ],
    lookElsewhereIf: [
      'You are brand new to strength exercise. Begin with Home Beginner Phase One first.',
      'You want resistance-band training straight away. Check Home Beginner Phase Three once you have the basics down.',
      'You require personalised rehab modifications or 1:1 weekly coaching.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Home Strength 1', type: 'strength' },
      { day: 'Tue', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Wed', label: 'Home Strength 2', type: 'strength' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Home Strength 3', type: 'strength' },
      { day: 'Sat', label: 'Active Outdoors', type: 'recovery' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three structured home sessions spaced evenly across the week to keep progress consistent without joint fatigue.',
    faqs: [
      {
        question: 'Do I have to complete Phase One before starting Phase Two?',
        answer:
          'Phase One is recommended if you are starting completely fresh, though if you already have basic home workout experience you can step straight into Phase Two.',
      },
      {
        question: 'How does Phase Two differ from Phase One?',
        answer:
          'Phase Two builds gradually on your Phase One movement patterns so your muscles and joints keep adapting over weeks 7 to 12.',
      },
      {
        question: 'Are nutrition examples and weekly check-in notes included?',
        answer:
          'Yes, you get WRK’s general 7-day example meal plan with practical NZ swaps plus automated weekly app prompts (separate from 1:1 coaching or dietetic care).',
      },
      {
        question: 'Where do I go after completing Phase Two?',
        answer:
          'Home Beginner Phase Three introduces resistance bands for your next six weeks of progression at home.',
      },
    ],
  },
  {
    slug: 'home-beginner-phase-three',
    title: 'Home Beginner Phase Three',
    group: 'Home',
    price: 'NZ$42 once',
    shortText:
      'Six weeks of home strength training with resistance bands, in the WRK training app. NZ$42 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/c1c46910-5347-4978-b422-c7a352c27cd3.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243190',
    durationWeeks: 6,
    durationBadge: '6 Weeks · 3 Sessions/Week',
    equipmentTag: 'At Home · Resistance Bands',
    fitNote:
      'Fit: Home trainers ready to add resistance bands across a six-week strength progression in The WRK Training App.',
    forYouIf: [
      'You have completed Phases One and Two (or have basic movement familiarity) and want extra resistance at home.',
      'You have access to simple resistance bands and want clear sets, reps, and video form demonstrations.',
      'You want three reliable home strength sessions per week without buying bulky gym machines.',
    ],
    lookElsewhereIf: [
      'You do not have resistance bands yet or are starting from scratch. Start with Home Beginner Phase One.',
      'You prefer training on commercial gym machines and dumbbells. Explore Gym Beginner Phases 1-3.',
      'You need bespoke post-injury programming or 1:1 personal check-ins.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Band Strength A', type: 'strength' },
      { day: 'Tue', label: 'Rest / Daily Steps', type: 'recovery' },
      { day: 'Wed', label: 'Band Strength B', type: 'strength' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Band Strength C', type: 'strength' },
      { day: 'Sat', label: 'Optional Walk', type: 'recovery' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three progressive resistance-band sessions per week with dedicated recovery days to support consistent training.',
    faqs: [
      {
        question: 'What kind of resistance bands do I need?',
        answer:
          'A basic set of light, medium, and heavier resistance bands gives you plenty of range across upper-body pulls, presses, and lower-body work.',
      },
      {
        question: 'Should I do Phases One and Two first?',
        answer:
          'If you are new to regular home strength training, starting with Phase One and Phase Two builds great baseline control before adding band tension.',
      },
      {
        question: 'Does this include 1:1 coaching feedback?',
        answer:
          'No. Self-guided plans provide workouts, video demos, automated weekly guidance prompts, and a general 7-day example meal plan with NZ swaps. Book 1:1 coaching if you want personal feedback.',
      },
      {
        question: 'Can I swap workouts around my work week?',
        answer:
          'Yes. You can move sessions inside The WRK Training App to suit your schedule while keeping a recovery day between lifting days where practical.',
      },
    ],
  },
  {
    slug: 'gym-beginner-phase-one',
    title: 'Gym Beginner Phase One',
    group: 'Gym',
    price: 'NZ$42 once',
    shortText:
      'Six weeks to learn to train at the gym, in the WRK training app. NZ$42 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/430c44a2-ef33-4afc-ac0a-5ba4e6ee48fc.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243191',
    durationWeeks: 6,
    durationBadge: '6 Weeks · 3 Sessions/Week',
    equipmentTag: 'Commercial Gym Floor',
    fitNote:
      'Fit: First-time gym members or returners wanting six structured weeks to learn how to train confidently on the gym floor.',
    forYouIf: [
      'You have joined a gym (or plan to) and want to walk in knowing exactly what exercises, sets, and reps to do.',
      'You want clear video demonstrations inside The WRK Training App before stepping onto each machine or bench.',
      'You want a calm three-day-per-week foundation without intimidating routines.',
    ],
    lookElsewhereIf: [
      'You prefer training exclusively at home without gym access. Choose Home Beginner Phase One.',
      'You already lift consistently on a gym floor and want Phase Two or Phase Three progressions.',
      'You want live hands-on form coaching in Christchurch or bespoke rehab support.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Gym Foundations A', type: 'strength' },
      { day: 'Tue', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Wed', label: 'Gym Foundations B', type: 'strength' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Gym Foundations C', type: 'strength' },
      { day: 'Sat', label: 'Optional Walk', type: 'recovery' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three approachable full-body gym sessions per week so you build confidence and recovery together.',
    faqs: [
      {
        question: 'Will I feel out of place if I am new to gym equipment?',
        answer:
          'Phase One is designed specifically for beginners: every movement comes with clear video demonstrations inside The WRK Training App so you can check setup before starting.',
      },
      {
        question: 'Does this work in any standard New Zealand gym?',
        answer:
          'Yes. Workouts use standard gym-floor machines, cables, and dumbbells found in everyday commercial gyms across NZ.',
      },
      {
        question: 'Is a meal plan included?',
        answer:
          'It includes a general 7-day example meal plan with practical NZ swaps to illustrate portions and protein alongside your training, rather than a personalised dietetic plan.',
      },
      {
        question: 'What comes after Gym Beginner Phase One?',
        answer:
          'Gym Beginner Phase Two continues directly with your second six-week gym block.',
      },
    ],
  },
  {
    slug: 'gym-beginner-phase-two',
    title: 'Gym Beginner Phase Two',
    group: 'Gym',
    price: 'NZ$42 once',
    shortText:
      'The second six-week gym block for beginners, in the WRK training app. NZ$42 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/2340308f-bbbe-497e-8aee-8fe9bf78352a.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243192',
    durationWeeks: 6,
    durationBadge: '6 Weeks · 3 Sessions/Week',
    equipmentTag: 'Commercial Gym Floor',
    fitNote:
      'Fit: Gym beginners who have completed Phase One (or know basic machines and dumbbells) and are ready for their second six-week block.',
    forYouIf: [
      'You have completed Gym Beginner Phase One and want structured progression for your next six weeks.',
      'You like tracking weights and reps cleanly inside The WRK Training App.',
      'You want balanced gym-floor strength training capped at three sessions a week.',
    ],
    lookElsewhereIf: [
      'You have never trained on a gym floor before. Start with Gym Beginner Phase One first.',
      'You prefer home workouts using bodyweight or bands. Look at the Home group instead.',
      'You need 1:1 technique feedback or individual injury adjustments.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Gym Block A', type: 'strength' },
      { day: 'Tue', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Wed', label: 'Gym Block B', type: 'strength' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Gym Block C', type: 'strength' },
      { day: 'Sat', label: 'Active Recovery', type: 'recovery' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three structured gym-floor sessions each week with recovery spacing built around real work and family schedules.',
    faqs: [
      {
        question: 'Do I need to complete Phase One before starting Phase Two?',
        answer:
          'Phase One is the ideal starting point if you are new to the gym, while returning lifters comfortable with standard gym basics can begin here.',
      },
      {
        question: 'How do I know when to increase weight?',
        answer:
          'The WRK Training App logs your weights and reps each session so you can add load gradually once your target reps feel controlled and comfortable.',
      },
      {
        question: 'Are weekly coaching messages automated?',
        answer:
          'Yes. You receive scheduled weekly guidance notes in the app plus a general 7-day example meal plan with swaps, separate from 1:1 personal coaching.',
      },
      {
        question: 'What is the next block after Phase Two?',
        answer:
          'Gym Beginner Phase Three completes the beginner progression across your third six-week block.',
      },
    ],
  },
  {
    slug: 'gym-beginner-phase-three',
    title: 'Gym Beginner Phase Three',
    group: 'Gym',
    price: 'NZ$42 once',
    shortText:
      'The third six-week gym block for beginners, in the WRK training app. NZ$42 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/ab73b180-bb07-400d-995c-52277ca41b4b.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243193',
    durationWeeks: 6,
    durationBadge: '6 Weeks · 3 Sessions/Week',
    equipmentTag: 'Commercial Gym Floor',
    fitNote:
      'Fit: Gym lifters moving into their third six-week beginner block to keep building strength, control, and gym-floor confidence.',
    forYouIf: [
      'You have finished Gym Beginner Phase Two (or have a few months of consistent gym basics) and want your next six-week plan.',
      'You want progressive structure with video demos and easy rep tracking in The WRK Training App.',
      'You want sustainable strength gains without living in the gym five or six days a week.',
    ],
    lookElsewhereIf: [
      'You are completely new to gym machines and free weights. Start with Gym Beginner Phase One.',
      'You want to combine gym lifting with structured running days. See Strength and Running instead.',
      'You require custom programming around specific injuries or 1:1 accountability.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Gym Progression A', type: 'strength' },
      { day: 'Tue', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Wed', label: 'Gym Progression B', type: 'strength' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Gym Progression C', type: 'strength' },
      { day: 'Sat', label: 'Optional Walk', type: 'recovery' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three purposeful gym sessions a week that build cleanly on Phases One and Two while protecting recovery.',
    faqs: [
      {
        question: 'Is Phase Three suitable if I have already been lifting casually for a couple of months?',
        answer:
          'Yes, provided you are already comfortable with standard dumbbells, cables, and gym machines. Complete beginners should start with Phase One.',
      },
      {
        question: 'How long does each session take?',
        answer:
          'Most people complete each workout comfortably inside 45 to 60 minutes including a sensible warm-up.',
      },
      {
        question: 'What nutrition and support are included?',
        answer:
          'You get WRK’s general 7-day example meal plan with everyday NZ swaps and automated weekly guidance notes inside The WRK Training App.',
      },
      {
        question: 'Can I move to 1:1 coaching after finishing Phase Three?',
        answer:
          'Yes. Whenever you want personalised programming or live technique eyes in Addington or online, you can transition smoothly to 1:1 coaching.',
      },
    ],
  },
  {
    slug: 'strength-and-running',
    title: 'Strength and Running',
    group: 'Strength and Running',
    price: 'NZ$84 once',
    shortText:
      'Twelve weeks of two strength sessions and two runs a week, in the WRK training app. NZ$84 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/d55b16f5-10db-4947-9c7d-ec98fc823843.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243194',
    durationWeeks: 12,
    durationBadge: '12 Weeks · 2 Strength + 2 Runs/Week',
    equipmentTag: 'Gym + Running',
    fitNote:
      'Fit: People with an established running base and gym access who want two strength workouts and two runs a week without overtraining.',
    forYouIf: [
      'You want to build and maintain gym strength while keeping regular running in your week.',
      'You already have a comfortable base of running and gym movement.',
      'You want four total weekly sessions paced thoughtfully so heavy legs do not ruin your runs.',
    ],
    lookElsewhereIf: [
      'You are aiming purely to build from 5K to half-marathon distance. Choose 5K to Half Marathon instead.',
      'You are starting running from zero. Begin with Couch to 5K first.',
      'You need bespoke coaching adjustments around injuries or personalised nutrition macros.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Gym Strength A', type: 'strength' },
      { day: 'Tue', label: 'Run 1', type: 'run' },
      { day: 'Wed', label: 'Rest & Recovery', type: 'recovery' },
      { day: 'Thu', label: 'Gym Strength B', type: 'strength' },
      { day: 'Fri', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Sat', label: 'Run 2', type: 'run' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Two gym strength workouts paired with two runs per week, keeping four total sessions with clear recovery spacing.',
    faqs: [
      {
        question: 'Is this a half-marathon or race-specific plan?',
        answer:
          'No. Strength and Running focuses on balanced general fitness, combining two strength sessions and two runs per week rather than chasing a specific race distance.',
      },
      {
        question: 'Why two strength sessions and two runs per week?',
        answer:
          'Combining lifting and running creates higher total recovery demand. Four balanced sessions a week helps everyday adults stay consistent without burnout.',
      },
      {
        question: 'Can I shift days to suit work and family?',
        answer:
          'Yes. Arrange sessions inside The WRK Training App to suit your week, aiming to keep a recovery gap after heavier lower-body work where practical.',
      },
      {
        question: 'Does this include 1:1 check-ins?',
        answer:
          'No. It includes app workouts, video demos, automated weekly focus prompts, and a general 7-day example meal plan with practical NZ swaps.',
      },
    ],
  },
  {
    slug: '5k-to-half-marathon',
    title: '5K to Half Marathon',
    group: 'Strength and Running',
    price: 'NZ$84 once',
    shortText:
      'A twelve-week build from 5K towards half-marathon distance, in the WRK training app. NZ$84 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/c472ef26-381b-4928-8866-9af533ba0bba.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243197',
    durationWeeks: 12,
    durationBadge: '12 Weeks · 5K to 21.1 km Build',
    equipmentTag: 'Outdoors or Treadmill',
    fitNote:
      'Fit: Runners who can already run 5 kilometres comfortably and want a structured twelve-week progression towards half-marathon distance.',
    forYouIf: [
      'You already run 5 kilometres comfortably without stopping and want to build towards 21.1 kilometres.',
      'You want sensible weekly volume progression inside The WRK Training App instead of copying an aggressive internet mileage plan.',
      'You value built-in recovery spacing as weekly long runs gradually extend.',
    ],
    lookElsewhereIf: [
      'You are not yet comfortable running 5 kilometres continuously. Start with Couch to 5K first.',
      'You want two dedicated gym strength days alongside running. Choose Strength and Running instead.',
      'You are looking for a guaranteed finish time or personalised 1:1 race-strategy coaching.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Rest & Recovery', type: 'recovery' },
      { day: 'Tue', label: 'Easy / Quality Run', type: 'run' },
      { day: 'Wed', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Thu', label: 'Aerobic Run', type: 'run' },
      { day: 'Fri', label: 'Rest & Recovery', type: 'recovery' },
      { day: 'Sat', label: 'Easy Shakeout Run', type: 'run' },
      { day: 'Sun', label: 'Progressive Long Run', type: 'run' },
    ],
    rhythmNote:
      'Four structured runs per week across the twelve-week build with deliberate recovery days protecting total load.',
    faqs: [
      {
        question: 'Does this plan promise a specific half-marathon finish time?',
        answer:
          'No. The programme focuses on sensible, progressive aerobic preparation towards half-marathon distance, with no finish-time guarantees.',
      },
      {
        question: 'Can I train on footpaths, trails, or a treadmill?',
        answer:
          'Yes. Sessions are guided clearly inside The WRK Training App so you can complete them outdoors on flat paths or on a treadmill.',
      },
      {
        question: 'What if I notice tendon or joint niggles as distance grows?',
        answer:
          'Never push through persistent joint or tendon pain. Check in with a qualified physiotherapist or clinician promptly.',
      },
      {
        question: 'What nutrition and app support are included?',
        answer:
          'You get WRK’s general 7-day example meal plan with everyday NZ swaps and automated weekly guidance notes inside the app, rather than an individual dietitian prescription.',
      },
    ],
  },
  {
    slug: 'strong-for-life-60-plus',
    title: 'Strong for Life 60+',
    group: 'Over 60',
    price: 'NZ$56 once',
    shortText:
      'Eight weeks of strength, balance and mobility, in the WRK training app. NZ$56 once, the equivalent of NZ$1 a day.',
    imageUrl:
      'https://d3qcjjq30235ix.cloudfront.net/image-assets/16/08d07e09-1664-44e3-9624-04a42e9d962f.png',
    checkoutUrl: 'https://wrkpersonaltraining.mypthub.net/p/243196',
    durationWeeks: 8,
    durationBadge: '8 Weeks · Strength, Balance & Mobility',
    equipmentTag: 'Over 60 · WRK Training App',
    fitNote:
      'Fit: Independent adults over 60 wanting eight structured weeks of strength, balance, and mobility inside The WRK Training App.',
    forYouIf: [
      'You are an independent adult aged 60+ looking for joint-friendly strength, balance, and mobility work.',
      'You prefer calm, purposeful sessions with clear video demonstrations rather than fast-paced group classes.',
      'You want to support everyday capability: carrying groceries, climbing hills, and getting up and down comfortably.',
    ],
    lookElsewhereIf: [
      'You need supervised physiotherapy rehabilitation, fall-prevention care, or ACC treatment. Consult a doctor or physiotherapist first.',
      'You prefer live hands-on technique coaching in Addington or 1:1 online support.',
      'You are looking for high-frequency bodybuilding splits or competitive endurance training.',
    ],
    weeklyRhythm: [
      { day: 'Mon', label: 'Strength & Balance 1', type: 'strength' },
      { day: 'Tue', label: 'Rest / Easy Walk', type: 'recovery' },
      { day: 'Wed', label: 'Strength & Mobility 2', type: 'strength' },
      { day: 'Thu', label: 'Rest / Mobility', type: 'recovery' },
      { day: 'Fri', label: 'Strength & Balance 3', type: 'strength' },
      { day: 'Sat', label: 'Active Leisure', type: 'recovery' },
      { day: 'Sun', label: 'Rest & Recovery', type: 'recovery' },
    ],
    rhythmNote:
      'Three unhurried sessions per week pairing strength, balance, and mobility with dedicated recovery days.',
    faqs: [
      {
        question: 'Is Strong for Life 60+ a medical or ACC rehabilitation programme?',
        answer:
          'No. It is a general fitness programme for independent adults over 60. Always follow your GP or physiotherapist’s advice for medical conditions or injury rehab.',
      },
      {
        question: 'How are the exercises explained?',
        answer:
          'Every movement includes clear sets, reps, and video demonstrations inside The WRK Training App so you can move at your own pace without rushing.',
      },
      {
        question: 'What if I want hands-on coaching first?',
        answer:
          'If you live in Christchurch and want coach-led eyes on your movement before training independently, book a free 15-minute chat to explore 1:1 sessions in Addington.',
      },
      {
        question: 'Are nutrition examples and check-ins included?',
        answer:
          'You receive a general 7-day example meal plan with everyday NZ swaps and automated weekly focus notes inside the app, separate from 1:1 coaching or dietitian care.',
      },
    ],
  },
];

const PLAN_SLUG_ALIASES: Record<string, string> = {
  '5k-to-half': '5k-to-half-marathon',
};

export const getPlanBySlug = (slug: string | undefined): SelfGuidedPlan | undefined => {
  if (!slug) return undefined;
  const resolved = PLAN_SLUG_ALIASES[slug] || slug;
  return SELF_GUIDED_PLANS.find((plan) => plan.slug === resolved);
};
