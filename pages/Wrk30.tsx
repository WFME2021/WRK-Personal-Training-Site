import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Dumbbell,
  Home,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import {
  WRK30_PUBLIC_RELEASE,
} from '../constants';
import { APP_SCREENS, AppScreenId, AppScreenItem } from '../src/data/appScreens';
import { WRK30_FAQS, buildWrk30Schema } from '../src/data/seoSchemas';
import { trackEvent } from '../utils/analytics';

type SessionVariant = 'gym' | 'home';
type TrainingLocation = 'home' | 'gym' | 'mix';

interface PromiseItem {
  id: string;
  label: string;
}

interface OutcomeCardItem {
  lead: string;
  detail: string;
  screenId: AppScreenId;
}

interface DailyPromiseRow {
  number: string;
  title: string;
  copy: string;
}

interface ExerciseRow {
  name: string;
  prescription: string;
}

const HERO_PROMISES: PromiseItem[] = [
  { id: 'movement', label: '30 minutes of movement (Gym or Home alternative)' },
  { id: 'nutrition', label: 'One positive nutrition choice' },
  { id: 'water', label: 'Your daily water target' },
  { id: 'wind-down', label: '30-minute screen-free wind-down' },
  { id: 'daily-note', label: 'A two-minute daily note' },
];

const OUTCOME_CARDS: OutcomeCardItem[] = [
  {
    lead: 'Your body feels switched back on:',
    detail:
      'Thirty minutes a day at your level shakes off the stiffness, builds everyday strength, and leaves you with energy left over—not too sore to walk up stairs.',
    screenId: 'strength-log',
  },
  {
    lead: 'Your days have a better rhythm:',
    detail:
      'Drinking your water, making one supportive food choice, and stepping away from screens 30 minutes before bed improves your energy and sleep without feeling like a diet.',
    screenId: 'habits-macros',
  },
  {
    lead: 'You stop starting over:',
    detail:
      'Because missing a day never sends you back to Day 1, you finally break the cycle of quitting every time life gets busy.',
    screenId: 'daily-hub',
  },
  {
    lead: 'You see real-world proof:',
    detail:
      'You repeat your simple Day 1 movement check-in on Day 30 so you can feel what a month of showing up builds—without stepping on a scale.',
    screenId: 'shopping-list-flatlay',
  },
];

const OutcomeCardImage: React.FC<{ screen: AppScreenItem; fallbackTitle: string }> = ({
  screen,
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);
  const surfaceClass =
    screen.surface === 'white'
      ? 'bg-[#FFFFFF]'
      : screen.surface === 'photo'
      ? 'bg-[#F5F5F4]'
      : 'bg-[#F7F4EE]';

  if (hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F5F0E7] to-[#E5E6DA] flex flex-col items-center justify-center p-6 text-center">
        <Smartphone className="w-7 h-7 text-[#1E3B2F] mb-2" aria-hidden="true" />
        <span className="font-serif text-base font-semibold text-[#18181B]">
          {fallbackTitle.replace(/:$/, '')}
        </span>
      </div>
    );
  }

  return (
    <div className={`w-full h-full ${surfaceClass}`}>
      <img
        src={screen.src}
        alt={screen.alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-center block"
      />
    </div>
  );
};

const FIVE_DAILY_PROMISES: DailyPromiseRow[] = [
  {
    number: '01',
    title: '30 minutes of movement',
    copy: 'Guided sessions matched to where you are right now, with built-in home workout alternatives on any training day—or a 30-minute brisk walk when life gets hectic.',
  },
  {
    number: '02',
    title: 'One positive nutrition choice',
    copy: 'One intentional, supportive food choice each day, guided by your daily note and optional whole-food recipes—no calorie math.',
  },
  {
    number: '03',
    title: 'Your daily water target',
    copy: 'A simple hydration check-in across the day.',
  },
  {
    number: '04',
    title: '30-minute screen-free wind-down',
    copy: 'Put the phone and TV away 30 minutes before sleep so your head and body actually rest.',
  },
  {
    number: '05',
    title: 'A two-minute daily note',
    copy: 'A short, practical coaching read on movement, food, recovery, or staying on track when weeks get busy.',
  },
];

const SESSION_VARIANTS: Record<
  SessionVariant,
  {
    title: string;
    subtitle: string;
    equipment: string;
    exercises: ExerciseRow[];
    note: string;
  }
> = {
  gym: {
    title: 'Full-Body Strength A • Gym Version',
    subtitle: '30 mins • Built-in video demos & load tracking',
    equipment: 'Standard gym dumbbells & cable stack',
    exercises: [
      { name: 'Dumbbell Goblet Squat', prescription: '3 × 8–10 reps' },
      { name: 'Flat Dumbbell Press', prescription: '3 × 8–10 reps' },
      { name: 'Seated Cable Row', prescription: '3 × 10 reps' },
      { name: 'Farmer Carry Walk', prescription: '3 × 40m' },
    ],
    note: 'Tap "Home Alternative" above anytime life keeps you out of the gym.',
  },
  home: {
    title: 'Full-Body Strength A • Home Alternative',
    subtitle: '30 mins • Same training day, zero commute',
    equipment: 'Bodyweight, resistance band, or light dumbbells',
    exercises: [
      { name: 'Chair-Guided or Bodyweight Squat', prescription: '3 × 10–12 reps' },
      { name: 'Incline Kitchen-Bench Push-Up', prescription: '3 × 8–10 reps' },
      { name: 'Single-Arm Dumbbell or Band Row', prescription: '3 × 10 each side' },
      { name: 'Alternating Reverse Lunge', prescription: '3 × 8 each leg' },
    ],
    note: 'Every scheduled training day includes this instant swap—no separate plan needed.',
  },
};

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Unlock your free account',
    copy: 'Choose where you will mostly train below, enter your name and email, and open your free WRK30 account in the WRK training app with a gentle Day 1 baseline.',
  },
  {
    number: '02',
    title: 'Take it one day at a time',
    copy: 'Work through your five small daily promises—using the gym session or the built-in home workout alternative depending on your day. Miss a day? There is no reset back to Day 1 and no doubling up tomorrow.',
  },
  {
    number: '03',
    title: 'Repeat Day 1 on Day 30',
    copy: 'Finish by repeating the same simple Day 1 movement check-in on Day 30 so you can notice your own consistency in real life—with no body photos and no measurements.',
  },
];

const WHO_ITS_FOR_ITEMS = [
  "You've been out of a routine for a while and want a sensible way back in.",
  'You want structure that fits alongside work, kids, and real weeks—with the flexibility to train at home or in the gym on any given day.',
  "You're focusing on healthy weight loss—or taking a GLP-1 medication—and want regular movement and supportive food habits while keeping medical decisions with your GP or prescriber.",
  "You're tired of weigh-ins, progress photos, and all-or-nothing rules.",
];

const WHO_ITS_NOT_FOR_ITEMS = [
  'You\u2019re chasing an extreme 30-day "shred" or punishing two-a-day workouts.',
  'You want strict meal plans, daily scale weigh-ins, or progress photos.',
  'You need clinical physiotherapy, ACC injury rehabilitation, or medical dosing advice (always work with your GP or prescribing clinician for medical care).',
];

const TRAINING_LOCATION_OPTIONS: { id: TrainingLocation; label: string }[] = [
  { id: 'home', label: 'At home (bodyweight or light gear)' },
  { id: 'gym', label: 'At a gym' },
  { id: 'mix', label: 'A mix of both' },
];

const WRK30_DIRECT_ACCESS_URL = 'https://wrkpersonaltraining.mypthub.net/p/243877';

export const Wrk30: React.FC = () => {
  const [checkedPromises, setCheckedPromises] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(HERO_PROMISES.map((item) => [item.id, true]))
  );
  const [sessionVariant, setSessionVariant] = useState<SessionVariant>('home');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inline 2-step opt-in form state
  const [formStep, setFormStep] = useState<1 | 2>(1);
  const [trainingLocation, setTrainingLocation] = useState<TrainingLocation | null>(null);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const redirectTimerRef = useRef<number | null>(null);

  // Sticky Mobile Bar Visibility
  const heroRef = useRef<HTMLElement | null>(null);
  const joinRef = useRef<HTMLElement | null>(null);
  const [showMobileStickyCta, setShowMobileStickyCta] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const joinEl = joinRef.current;
    if (!heroEl || !joinEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let heroVisible = true;
    let joinVisible = false;

    const updateVisibility = () => {
      setShowMobileStickyCta(!heroVisible && !joinVisible);
    };

    const heroObserver = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? false;
        updateVisibility();
      },
      { threshold: 0.1 }
    );

    const joinObserver = new IntersectionObserver(
      (entries) => {
        joinVisible = entries[0]?.isIntersecting ?? false;
        updateVisibility();
      },
      { threshold: 0.08 }
    );

    heroObserver.observe(heroEl);
    joinObserver.observe(joinEl);

    return () => {
      heroObserver.disconnect();
      joinObserver.disconnect();
    };
  }, []);

  const activeSession = SESSION_VARIANTS[sessionVariant];

  const togglePromise = (id: string) => {
    setCheckedPromises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const selectedLocationOption = TRAINING_LOCATION_OPTIONS.find(
    (opt) => opt.id === trainingLocation
  );

  const handleLocationSelect = (locationId: TrainingLocation) => {
    setTrainingLocation(locationId);
    setSubmitError('');
    setFormStep(2);
  };

  const handleWrk30Submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trainingLocation) {
      setFormStep(1);
      setSubmitError('Please select where you will mostly train.');
      return;
    }

    const cleanName = firstName.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanEmail) {
      setSubmitError('Please enter your first name and email address.');
      return;
    }

    setSubmitStatus('submitting');
    setSubmitError('');

    const locationLabel = selectedLocationOption?.label || trainingLocation;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: '',
          training_location: trainingLocation,
          interest: `WRK30 Free 30-Day Programme (${locationLabel})`,
          referralSource: '/wrk30',
          phase: `WRK30 (${trainingLocation})`,
          goal: 'WRK30 Free 30-Day Programme',
          message: `WRK30 inline opt-in from /wrk30. Training location: ${locationLabel} (${trainingLocation}).`,
        }),
      });

      if (!response.ok) {
        throw new Error('Could not submit your details right now. Please try again.');
      }

      trackEvent('wrk30_signup_submitted', {
        training_location: trainingLocation,
      });

      setSubmitStatus('success');
      redirectTimerRef.current = window.setTimeout(() => {
        window.location.assign(WRK30_DIRECT_ACCESS_URL);
      }, 1500);
    } catch (err: unknown) {
      setSubmitStatus('error');
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not submit your details right now. Please try again.'
      );
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#18181B] min-h-screen font-sans selection:bg-[#1E3B2F] selection:text-[#FAF8F5]">
      <SeoHead
        title="WRK30 | Free 30-Day Workout & Habit Plan for Real Life"
        description="A realistic 30-day workout and habit plan inside the WRK training app. 30-minute home or gym sessions, zero weigh-ins, and no resets if you miss a day."
        schema={buildWrk30Schema()}
        noIndex={!WRK30_PUBLIC_RELEASE}
      />

      {/* SECTION 2: HERO SECTION (2-COLUMN DESKTOP, STACKED MOBILE) */}
      <section
        ref={heroRef}
        aria-labelledby="wrk30-hero-heading"
        className="bg-[#FAF8F5] text-[#18181B] pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-8 border-b border-[#1E3B2F]/10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (Copy & Direct CTA) */}
          <div className="lg:col-span-6">
            <p className="text-[#1E3B2F] text-xs font-semibold tracking-[0.16em] uppercase mb-4">
              WRK30 • FREE 30-DAY PROGRAMME
            </p>

            <h1
              id="wrk30-hero-heading"
              className="text-[#18181B] font-serif text-[2.25rem] sm:text-5xl md:text-[3.35rem] leading-[1.08] tracking-tight text-balance mb-5"
            >
              Stop starting over every Monday. Give yourself 30 days you can actually finish.
            </h1>

            <p className="text-[#3F3F46] text-base sm:text-lg leading-relaxed max-w-[58ch] mb-8">
              Starting again is often harder than the workout itself. WRK30 gives you a realistic
              plan for the next 30 days - built around a daily promise of showing up for yourself. No
              weigh-ins. No extreme rules. And if life gets in the way and you miss a day, you
              don&apos;t get punished or sent back to the start for it.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 mb-6">
              <a
                href="#join-wrk30"
                onClick={(e) => scrollToSection(e, 'join-wrk30')}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#C6E24A] hover:brightness-95 text-[#18181B] border border-[#1E3B2F]/20 px-7 py-3.5 min-h-[48px] text-sm font-bold tracking-tight rounded-lg transition-all shadow-sm whitespace-nowrap shrink-0"
              >
                Start WRK30 Free →
              </a>

              <a
                href="#inside-app"
                onClick={(e) => scrollToSection(e, 'inside-app')}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-4 py-3 text-sm font-semibold text-[#1E3B2F] hover:opacity-75 underline underline-offset-4 transition-opacity whitespace-nowrap shrink-0"
              >
                See What&apos;s Inside
              </a>
            </div>

            <div className="border-t border-[#1E3B2F]/15 pt-4 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#3F3F46]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#1E3B2F] shrink-0" aria-hidden="true" />
                  Free to join
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#1E3B2F] shrink-0" aria-hidden="true" />
                  No card required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#1E3B2F] shrink-0" aria-hidden="true" />
                  Home workout alternatives included
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#3F3F46]/90 font-medium">
                20+ years coaching in NZ • 30-minute sessions • Zero weigh-ins or calorie math
              </p>
            </div>
          </div>

          {/* Right Column: Dual Layered Visual (Atmospheric Photo + WRK Training App Screen 1) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#1E3B2F]/15 shadow-lg bg-[#1E3B2F]">
              {/* Grounded training space photo backdrop */}
              <img
                src="/images/banner-plans.jpg"
                alt="Woman completing a calm strength movement at home beside dumbbells and greenery in natural morning daylight"
                className="w-full h-56 sm:h-72 lg:h-[610px] object-cover object-[center_20%] opacity-95"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#1E3B2F]/85 via-[#1E3B2F]/35 to-transparent"
              />

              {/* Layered Mobile UI Mockup Card — Screen 1 (Daily Check-In) */}
              <div className="relative lg:absolute lg:bottom-5 lg:right-5 lg:left-5 bg-[#1E3B2F] text-[#FAF8F5] rounded-t-2xl lg:rounded-2xl border-t lg:border border-[#FAF8F5]/15 p-5 sm:p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#FAF8F5]/15">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#C6E24A]">
                      The WRK training app
                    </p>
                    <p className="font-serif text-lg sm:text-xl text-[#FAF8F5] font-semibold tracking-tight mt-0.5">
                      Day 1 • Today&apos;s Five Promises
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-md bg-[#162B22] border border-[#C6E24A]/40 px-2.5 py-1 text-[11px] font-medium text-[#FAF8F5] whitespace-nowrap shrink-0">
                    At Your Own Pace • No Resets
                  </span>
                </div>

                <ul
                  className="mt-3.5 space-y-2"
                  aria-label="Day 1 Today's Five Promises preview checklist"
                >
                  {HERO_PROMISES.map((item) => {
                    const isChecked = !!checkedPromises[item.id];
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isChecked}
                          onClick={() => togglePromise(item.id)}
                          className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm border transition-colors cursor-pointer ${
                            isChecked
                              ? 'bg-[#162B22] border-[#C6E24A]/45 text-[#FAF8F5]'
                              : 'bg-[#162B22]/50 border-[#FAF8F5]/10 text-[#FAF8F5]/75 hover:border-[#FAF8F5]/25'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? 'bg-[#C6E24A] text-[#18181B]'
                                : 'bg-transparent border border-[#FAF8F5]/40'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </span>
                          <span className="leading-snug font-medium">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FULL-WIDTH EDITORIAL BANNER STRIP */}
      <section
        aria-label="WRK30 philosophy"
        className="relative w-full min-h-[260px] sm:min-h-[320px] md:min-h-[360px] flex items-center justify-center overflow-hidden border-b border-[#1E3B2F]/15"
      >
        <img
          src="/images/wrk30-editorial-banner.jpg"
          alt="Warm natural daylight in a calm training space showing dumbbells, kettlebell, water bottle, and training notebook on an oak timber bench"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#1E3B2F]/55" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-14 sm:py-20 text-center">
          <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#FAF8F5] leading-snug tracking-tight text-balance">
            &ldquo;Enough structure to get you moving forward, and enough breathing room to
            survive an ordinary, messy week.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* SECTION 4: WHY START WRK30? (WIIFM & REAL-LIFE POSITIONING) */}
      <section
        aria-labelledby="wrk30-why-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#FAF8F5] border-b border-[#1E3B2F]/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1E3B2F] mb-2">
              WHY THIS EXISTS
            </p>
            <h2
              id="wrk30-why-heading"
              className="font-serif text-3xl sm:text-4xl text-[#18181B] tracking-tight text-balance mb-5"
            >
              You don&apos;t need an extreme challenge. You just need 30 days you can actually stick
              to.
            </h2>
            <div className="space-y-4 text-[#3F3F46] text-base sm:text-lg leading-relaxed max-w-[65ch]">
              <p>
                Most fitness challenges ask you to upend your entire life—two workouts a day,
                strict meal rules, daily progress photos, and a reset back to Day 1 the moment you
                miss a single box. If you have a job, a family, or a body that hasn&apos;t trained
                in a while, that kind of plan doesn&apos;t build discipline—it just sets you up to
                quit.
              </p>
              <p>
                WRK30 sits in the middle. Whether you train at a gym, in your living room, or mix
                both depending on how hectic your week gets, every session adapts to where you are
                that day.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl sm:text-2xl text-[#18181B] font-semibold tracking-tight mb-5">
              What 30 days of showing up actually changes:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
              {OUTCOME_CARDS.map((card) => {
                const screen = APP_SCREENS[card.screenId];
                return (
                  <article
                    key={card.lead}
                    className="rounded-2xl bg-[#FFFFFF] border border-[#1E3B2F]/12 overflow-hidden flex flex-col shadow-sm"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#1E3B2F]/10">
                      <OutcomeCardImage screen={screen} fallbackTitle={card.lead} />
                    </div>
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-start">
                      <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                        <strong className="font-serif text-lg sm:text-xl font-semibold text-[#18181B] block mb-2">
                          {card.lead}
                        </strong>
                        {card.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INSIDE THE WRK TRAINING APP (#inside-app) */}
      <section
        id="inside-app"
        aria-labelledby="wrk30-promises-heading"
        className="scroll-mt-20 md:scroll-mt-24 py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F5F5F4] border-b border-[#1E3B2F]/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1E3B2F] mb-2">
              INSIDE THE WRK TRAINING APP
            </p>
            <h2
              id="wrk30-promises-heading"
              className="font-serif text-3xl sm:text-4xl text-[#18181B] tracking-tight text-balance mb-3"
            >
              Five small things. One day at a time.
            </h2>
            <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed">
              Open the app, see what&apos;s on today, and tick off what you did.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: 5 Clean Numbered Rows */}
            <div className="lg:col-span-7 space-y-4">
              {FIVE_DAILY_PROMISES.map((promise) => (
                <article
                  key={promise.number}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#1E3B2F]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5"
                >
                  <div
                    aria-hidden="true"
                    className="w-10 h-10 rounded-lg bg-[#1E3B2F] text-[#C6E24A] font-sans text-sm font-bold flex items-center justify-center shrink-0 tabular-nums"
                  >
                    {promise.number}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl text-[#18181B] font-semibold tracking-tight leading-snug mb-1">
                      {promise.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                      {promise.copy}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Column: Screen 2 — Session View with Home Alternative Toggle */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-[#1E3B2F] text-[#FAF8F5] border border-[#1E3B2F] p-5 sm:p-6 shadow-xl">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#FAF8F5]/15">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#C6E24A]">
                      The WRK training app
                    </p>
                    <h3 className="font-serif text-xl text-[#FAF8F5] font-semibold tracking-tight mt-0.5">
                      Today&apos;s 30-Min Session
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#162B22] border border-[#FAF8F5]/15 px-2.5 py-1 text-xs font-medium text-[#FAF8F5] shrink-0">
                    <Clock className="w-3.5 h-3.5 text-[#C6E24A]" aria-hidden="true" />
                    30 mins
                  </span>
                </div>

                {/* Interactive Gym Version | Home Alternative Toggle */}
                <div
                  role="tablist"
                  aria-label="Preview today's 30-minute session options"
                  className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-[#162B22] p-1 border border-[#FAF8F5]/10"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionVariant === 'gym'}
                    onClick={() => setSessionVariant('gym')}
                    className={`min-h-[40px] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      sessionVariant === 'gym'
                        ? 'bg-[#C6E24A] text-[#18181B]'
                        : 'text-[#FAF8F5]/80 hover:text-[#FAF8F5]'
                    }`}
                  >
                    <Dumbbell className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Gym Version
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionVariant === 'home'}
                    onClick={() => setSessionVariant('home')}
                    className={`min-h-[40px] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      sessionVariant === 'home'
                        ? 'bg-[#C6E24A] text-[#18181B]'
                        : 'text-[#FAF8F5]/80 hover:text-[#FAF8F5]'
                    }`}
                  >
                    <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Home Alternative
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-[#FAF8F5]">{activeSession.title}</p>
                    <p className="text-xs text-[#FAF8F5]/75 mt-0.5">
                      {activeSession.subtitle} • {activeSession.equipment}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {activeSession.exercises.map((exercise, index) => (
                      <li
                        key={exercise.name}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[#162B22] border border-[#FAF8F5]/10 px-3.5 py-2.5 text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            aria-hidden="true"
                            className="w-5 h-5 rounded-md bg-[#C6E24A] text-[#18181B] font-bold text-[11px] flex items-center justify-center shrink-0 tabular-nums"
                          >
                            {index + 1}
                          </span>
                          <span className="font-medium text-[#FAF8F5] truncate">
                            {exercise.name}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#C6E24A] whitespace-nowrap shrink-0 tabular-nums">
                          {exercise.prescription}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-[#FAF8F5]/80 leading-relaxed pt-1 border-t border-[#FAF8F5]/10">
                    {activeSession.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW IT WORKS (3-STEP HORIZONTAL PROGRESSION) */}
      <section
        aria-labelledby="wrk30-how-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#FAF8F5] border-b border-[#1E3B2F]/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1E3B2F] mb-2">
              HOW IT WORKS
            </p>
            <h2
              id="wrk30-how-heading"
              className="font-serif text-3xl sm:text-4xl text-[#18181B] tracking-tight text-balance"
            >
              Simple by design.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <article
                key={step.number}
                className="bg-[#FFFFFF] rounded-2xl border border-[#1E3B2F]/12 p-6 sm:p-7 flex flex-col gap-4"
              >
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-lg bg-[#1E3B2F] text-[#C6E24A] font-sans text-sm font-bold flex items-center justify-center tabular-nums"
                >
                  {step.number}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#18181B] font-semibold tracking-tight leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY IT'S FREE (HIGH-CONTRAST TRUST CALLOUT) */}
      <section
        aria-labelledby="wrk30-why-free-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F5F5F4] border-b border-[#1E3B2F]/10"
      >
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl bg-[#1E3B2F] text-[#FAF8F5] border border-[#1E3B2F] p-7 sm:p-10 md:p-12 shadow-md">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#C6E24A] mb-3">
              NO CATCH
            </p>
            <h2
              id="wrk30-why-free-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#FAF8F5] tracking-tight text-balance mb-6"
            >
              Why WRK30 is free.
            </h2>

            <blockquote className="text-[#FAF8F5]/90 text-base sm:text-lg leading-relaxed max-w-[65ch]">
              <p>
                &ldquo;I built WRK30 so people have a realistic, no-pressure place to start—without
                having to commit to coaching before they know how I work. Run the 30 days at your
                own pace inside the WRK training app. If you finish the month and want help mapping
                out what comes next, we can have a conversation then. If not, you keep the habits
                you built with zero obligation.&rdquo;
              </p>
            </blockquote>

            <p className="mt-6 pt-5 border-t border-[#FAF8F5]/15 text-sm font-semibold text-[#FAF8F5]">
              — Hayden Richards, WRK Personal Training
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8: WHO IT'S FOR & NOT FOR */}
      <section
        aria-labelledby="wrk30-who-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#FAF8F5] border-b border-[#1E3B2F]/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1E3B2F] mb-2">
              WHO IT&apos;S FOR
            </p>
            <h2
              id="wrk30-who-heading"
              className="font-serif text-3xl sm:text-4xl text-[#18181B] tracking-tight text-balance"
            >
              Built for people starting, or starting again.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <ul className="lg:col-span-7 space-y-4">
              {WHO_ITS_FOR_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 bg-[#FFFFFF] rounded-xl border border-[#1E3B2F]/12 p-5"
                >
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-md bg-[#C6E24A] text-[#18181B] flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed font-medium">
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            <div className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl border border-[#1E3B2F]/15 p-6 sm:p-7">
              <h3 className="font-serif text-xl sm:text-2xl text-[#18181B] font-semibold tracking-tight mb-4">
                WRK30 probably isn&apos;t for you if...
              </h3>
              <ul className="space-y-4">
                {WHO_ITS_NOT_FOR_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-md bg-[#F5F5F4] border border-[#1E3B2F]/20 text-[#3F3F46] flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <X className="w-3.5 h-3.5 stroke-[2.25]" />
                    </span>
                    <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FREQUENTLY ASKED QUESTIONS (INTERACTIVE ACCORDION) */}
      <section
        aria-labelledby="wrk30-faq-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F5F5F4] border-b border-[#1E3B2F]/10"
      >
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 md:mb-10">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1E3B2F] mb-2">
              COMMON QUESTIONS
            </p>
            <h2
              id="wrk30-faq-heading"
              className="font-serif text-3xl sm:text-4xl text-[#18181B] tracking-tight text-balance"
            >
              Questions about WRK30
            </h2>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl border border-[#1E3B2F]/12 px-5 sm:px-8 divide-y divide-[#1E3B2F]/10">
            {WRK30_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              const buttonId = `wrk30-faq-button-${index}`;
              const panelId = `wrk30-faq-panel-${index}`;

              return (
                <div key={faq.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(index)}
                    className="w-full min-h-[48px] py-5 flex items-center justify-between text-left gap-4 group cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#18181B] group-hover:opacity-80 transition-opacity">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-[#1E3B2F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5 text-sm sm:text-base text-[#3F3F46] leading-relaxed max-w-[65ch]"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: INLINE 2-STEP OPT-IN FORM (#join-wrk30) */}
      <section
        ref={joinRef}
        id="join-wrk30"
        aria-labelledby="wrk30-join-heading"
        className="scroll-mt-20 md:scroll-mt-24 bg-[#FAF8F5] py-16 md:py-24 px-4 sm:px-6 md:px-8"
      >
        <div className="max-w-2xl mx-auto">
          <div className="rounded-3xl bg-[#FFFFFF] text-[#18181B] border-2 border-[#1E3B2F]/25 p-6 sm:p-10 md:p-12 shadow-xl">
            <div className="text-center mb-7">
              <p className="text-[#1E3B2F] text-xs font-semibold tracking-[0.18em] uppercase mb-3">
                FREE ACCESS • STARTS IMMEDIATELY
              </p>
              <h2
                id="wrk30-join-heading"
                className="font-serif text-3xl sm:text-4xl text-[#18181B] tracking-tight text-balance mb-3"
              >
                Ready for 30 days you can actually stick to?
              </h2>
              <p className="text-[#3F3F46] text-sm sm:text-base leading-relaxed max-w-[50ch] mx-auto">
                Tell us where you plan to train, pop in your details, and head straight to your free
                WRK training app setup.
              </p>
            </div>

            {submitStatus === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-[#1E3B2F] text-[#FAF8F5] p-6 sm:p-8 text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#C6E24A] text-[#18181B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="font-serif text-xl sm:text-2xl text-[#FAF8F5] font-semibold leading-snug">
                  You&apos;re in. Opening your WRK30 setup now... We&apos;ve also emailed your login
                  link so you can come back anytime.
                </p>
                <div className="pt-2">
                  <a
                    href={WRK30_DIRECT_ACCESS_URL}
                    className="inline-flex items-center justify-center bg-[#C6E24A] hover:brightness-95 text-[#18181B] font-bold text-sm px-6 py-3 rounded-xl transition-all"
                  >
                    Open WRK30 Setup →
                  </a>
                </div>
              </div>
            ) : (
              <div>
                {/* Step Indicator */}
                <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3B2F] mb-5 pb-3 border-b border-[#1E3B2F]/12">
                  <span className="whitespace-nowrap">Step {formStep} of 2</span>
                  {formStep === 2 && selectedLocationOption && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormStep(1);
                        setSubmitError('');
                      }}
                      className="text-xs font-semibold text-[#1E3B2F] hover:opacity-75 underline underline-offset-4 cursor-pointer normal-case tracking-normal whitespace-nowrap"
                    >
                      ← Change preference
                    </button>
                  )}
                </div>

                {formStep === 1 ? (
                  <div>
                    <h3
                      id="wrk30-step1-label"
                      className="font-serif text-xl sm:text-2xl text-[#18181B] font-semibold tracking-tight mb-4"
                    >
                      Where will you mostly train over the next 30 days?
                    </h3>
                    <div
                      role="radiogroup"
                      aria-labelledby="wrk30-step1-label"
                      className="space-y-3"
                    >
                      {TRAINING_LOCATION_OPTIONS.map((option) => {
                        const isSelected = trainingLocation === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => handleLocationSelect(option.id)}
                            className={`w-full min-h-[54px] rounded-xl border px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#1E3B2F] text-[#FAF8F5] border-[#1E3B2F] shadow-sm'
                                : 'bg-[#FAF8F5] text-[#18181B] border-[#1E3B2F]/20 hover:border-[#1E3B2F]'
                            }`}
                          >
                            <span className="text-sm sm:text-base font-semibold leading-snug">
                              {option.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-[#C6E24A] border-[#C6E24A] text-[#18181B]'
                                  : 'border-[#1E3B2F]/35 bg-[#FFFFFF]'
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleWrk30Submit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="wrk30-first-name"
                        className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1E3B2F] mb-1.5"
                      >
                        First Name *
                      </label>
                      <input
                        id="wrk30-first-name"
                        type="text"
                        required
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Your first name"
                        className="w-full min-h-[48px] bg-[#FAF8F5] border border-[#1E3B2F]/20 rounded-xl px-4 py-3 text-sm sm:text-base text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#1E3B2F] focus:border-[#1E3B2F]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="wrk30-email"
                        className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1E3B2F] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="wrk30-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.co.nz"
                        className="w-full min-h-[48px] bg-[#FAF8F5] border border-[#1E3B2F]/20 rounded-xl px-4 py-3 text-sm sm:text-base text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#1E3B2F] focus:border-[#1E3B2F]"
                      />
                    </div>

                    {submitStatus === 'error' && submitError && (
                      <p
                        role="alert"
                        className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-800"
                      >
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      className="w-full min-h-[54px] bg-[#C6E24A] hover:brightness-95 text-[#18181B] border border-[#1E3B2F]/20 px-6 py-3.5 text-sm sm:text-base font-bold rounded-xl transition-all shadow-sm cursor-pointer disabled:opacity-60"
                    >
                      {submitStatus === 'submitting'
                        ? 'Sending Your Free WRK30 Access...'
                        : 'Send My Free WRK30 Access →'}
                    </button>

                    <p className="text-xs sm:text-sm text-[#3F3F46] text-center leading-relaxed pt-1">
                      No spam, no card required. You&apos;ll go straight to your WRK training app
                      setup page and get a backup link by email.
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>

          <p className="mt-5 text-center text-xs text-[#3F3F46] leading-relaxed flex items-center justify-center gap-1.5">
            <ShieldCheck
              className="w-4 h-4 text-[#1E3B2F] shrink-0 hidden sm:inline"
              aria-hidden="true"
            />
            <span>
              Free to join • No card required • Home workout alternatives included • General fitness
              coaching only, not medical advice.
            </span>
          </p>
        </div>
      </section>

      {/* SECTION 11: MINIMAL FOOTER TRUST BAND */}
      <section
        aria-label="WRK30 coaching scope"
        className="bg-[#1E3B2F] text-[#FAF8F5]/85 py-6 px-4 sm:px-6 border-t border-[#FAF8F5]/10 text-center text-xs space-y-1"
      >
        <p className="font-semibold text-[#FAF8F5]">
          WRK Personal Training • Christchurch, NZ &amp; Online Worldwide
        </p>
        <p>General fitness and habit coaching only. Not medical or dietetic advice.</p>
      </section>

      {/* MOBILE-ONLY STICKY BOTTOM BAR (Shown past Hero, hidden when #join-wrk30 is in view) */}
      {showMobileStickyCta && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1E3B2F]/95 backdrop-blur-md border-t border-[#FAF8F5]/15 px-4 py-2">
          <a
            href="#join-wrk30"
            onClick={(e) => scrollToSection(e, 'join-wrk30')}
            className="w-full inline-flex items-center justify-center bg-[#C6E24A] hover:brightness-95 text-[#18181B] border border-[#1E3B2F]/20 min-h-[44px] py-2.5 px-4 text-sm font-bold rounded-lg shadow-sm transition-all"
          >
            Start WRK30 Free →
          </a>
        </div>
      )}
    </div>
  );
};
