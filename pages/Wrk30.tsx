import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Dumbbell,
  Home,
  Loader2,
  Play,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import {
  WRK30_ONBOARDING_URL,
  WRK30_PUBLIC_RELEASE,
  WRK30_WALKTHROUGH_VIDEO_URL,
  isCheckoutUrlConfigured,
} from '../constants';
import { APP_SCREENS, AppScreenId, AppScreenItem } from '../src/data/appScreens';
import { WRK30_FAQS, buildWrk30Schema } from '../src/data/seoSchemas';

type WorkoutTrack = 'home' | 'gym';
type GoalOption = 'routine' | 'strength' | 'weight_loss' | 'beginner';

interface BentoPromptItem {
  tag: string;
  title: string;
  copy: string;
  screenId: AppScreenId;
}

interface WalkthroughStep {
  time: string;
  label: string;
  title: string;
  caption: string;
}

const TYPICAL_CHALLENGES = [
  'Miss one day and feel like you failed',
  'Punishing 60-minute workouts that leave you wrecked',
  'Strict calorie math, food guilt, and weekly weigh-ins',
  '"Double up tomorrow" to make up for missed sessions',
];

const WRK30_SYSTEM_POINTS = [
  'Built-in flexibility — miss a day and carry straight on',
  '30 minutes of manageable movement at your current level',
  '1 positive nutrition choice a day — zero calorie counting',
  'Zero resets to Day 1 — progress at a pace you can keep',
];

const BENTO_PROMPTS: BentoPromptItem[] = [
  {
    tag: 'TRAINING',
    title: '30-Min Guided Movement',
    copy: 'Home or gym sessions at your level with clear exercise demos—or swap for a 30-minute walk when life gets hectic.',
    screenId: 'strength-log',
  },
  {
    tag: 'NUTRITION',
    title: '1 Positive Nutrition Choice',
    copy: "Make one supportive food choice a day—guided by today's note and optional whole-food recipes with zero calorie math.",
    screenId: 'nutrition-plans',
  },
  {
    tag: 'HYDRATION & RECOVERY',
    title: 'Water Target & 30-Min Wind-Down',
    copy: 'Tick off your daily water goal and a 30-minute screen-free wind-down before sleep—with zero weigh-ins or body photos.',
    screenId: 'habits-macros',
  },
  {
    tag: 'MINDSET',
    title: '2-Minute Daily Lessons',
    copy: 'Short coaching notes to keep you steady and adaptable through busy, imperfect weeks.',
    screenId: 'daily-hub',
  },
];

const BentoCardImage: React.FC<{ screen: AppScreenItem; fallbackTitle: string }> = ({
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
      <div className="w-full h-full bg-gradient-to-br from-[#F5F0E7] to-[#E2E8F0] flex flex-col items-center justify-center p-6 text-center">
        <Smartphone className="w-7 h-7 text-[#059669] mb-2" aria-hidden="true" />
        <span className="font-serif text-base font-semibold text-[#0F172A]">
          {fallbackTitle}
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
        className="w-full h-full object-cover block"
      />
    </div>
  );
};

const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    time: '0:00',
    label: '01. Open Session',
    title: 'Your 30-minute workout is ready',
    caption: 'Pick Home or Gym—or swap for a 30-minute walk when life gets hectic.',
  },
  {
    time: '0:20',
    label: '02. Positive Choice',
    title: 'Make 1 positive nutrition choice',
    caption: 'Guided by a quick daily note and optional whole-food recipes with zero calorie math.',
  },
  {
    time: '0:42',
    label: '03. Water & Wind-Down',
    title: 'Tick water, screen-free wind-down & 2-min lesson',
    caption: 'Check off hydration, 30-minute evening wind-down, and your short lesson—zero weigh-ins.',
  },
  {
    time: '1:05',
    label: '04. Flexible Pace',
    title: 'Miss a day? Carry straight on',
    caption: 'Zero resets back to Day 1 and no doubling up on missed workouts.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Pick Your Starting Level (Home or Gym)',
    copy: 'Enter your details below to unlock your free account in the WRK training app, choose Home or Gym, and log your quick Day-1 baseline.',
  },
  {
    number: '02',
    title: 'Keep Five Small Daily Promises',
    copy: "Complete your 30 minutes of movement, make one positive nutrition choice, hit your water target, take a 30-minute screen-free wind-down, and read today's 2-minute lesson. Miss a day? Carry straight on tomorrow.",
  },
  {
    number: '03',
    title: 'Repeat Day 1 on Day 30',
    copy: 'Finish by repeating your exact Day-1 movement benchmark on Day 30 so you can feel—and measure—your progress without stepping on a scale.',
  },
];

const WHO_ITS_FOR_ITEMS = [
  {
    lead: "You're coming back after time off:",
    detail: "You want a steady, joint-friendly on-ramp that doesn't leave you too sore to walk up stairs on Day 3.",
  },
  {
    lead: "You're juggling work, kids, and real life:",
    detail: 'You have 30 minutes a day—not two hours—and need a plan that bends without breaking when life gets busy.',
  },
  {
    lead: "You're focusing on healthy weight loss or taking a GLP-1 medication:",
    detail: 'You want simple movement and positive nutrition habits that support energy and muscle retention, while keeping all clinical decisions with your GP or prescriber.',
  },
  {
    lead: "You're tired of scale obsession:",
    detail: 'You want to measure consistency by real-world strength, sleep, and energy—not daily bathroom scale fluctuations.',
  },
];

const GOAL_OPTIONS: { value: GoalOption; label: string }[] = [
  { value: 'routine', label: 'Get back into a consistent routine' },
  { value: 'strength', label: 'Build strength, fitness & daily energy' },
  { value: 'weight_loss', label: 'Support healthy weight loss & protect muscle' },
  { value: 'beginner', label: 'Start fresh as a beginner' },
];

export const Wrk30: React.FC = () => {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [activeTourStep, setActiveTourStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Sticky Mobile Bar Visibility
  const heroRef = useRef<HTMLElement | null>(null);
  const joinRef = useRef<HTMLElement | null>(null);
  const [showMobileStickyCta, setShowMobileStickyCta] = useState(false);

  // Opt-In Form State
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [track, setTrack] = useState<WorkoutTrack>('home');
  const [goal, setGoal] = useState<GoalOption>('routine');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAppPlaceholderHint, setShowAppPlaceholderHint] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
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

  const isOnboardingUrlReady = isCheckoutUrlConfigured(WRK30_ONBOARDING_URL);
  const isWalkthroughUrlReady = isCheckoutUrlConfigured(WRK30_WALKTHROUGH_VIDEO_URL);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const trimmedName = firstName.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      setSubmitError('Please enter your first name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/wrk30-join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: trimmedName,
          email: trimmedEmail,
          mobile: mobile.trim(),
          track,
          goal,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data?.success) {
        setSubmitError(
          data?.error || 'We could not save your details right now. Please try again.'
        );
        return;
      }
      setIsSubmitted(true);
    } catch {
      setSubmitError('Network error while sending your details. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const trackLabel = track === 'home' ? 'Home' : 'Gym';
  const currentTourStep = WALKTHROUGH_STEPS[activeTourStep];

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] min-h-screen font-sans selection:bg-[#0F172A] selection:text-[#F8FAFC]">
      <SeoHead
        title="WRK30 | Free 30-Day Workout & Habit Plan for Busy Schedules"
        description="A 30-day routine built for busy weeks, not perfect ones. Get 30-minute home or gym workouts, positive nutrition ideas, hydration, and recovery habits free—zero resets if you miss a day."
        schema={buildWrk30Schema()}
        noIndex={!WRK30_PUBLIC_RELEASE}
      />

      {/* SECTION 2: HERO SECTION */}
      <section
        ref={heroRef}
        aria-labelledby="wrk30-hero-heading"
        className="bg-[#0F172A] text-[#F8FAFC] pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-8 border-b border-[#F8FAFC]/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-[#34D399] text-xs font-semibold tracking-[0.16em] uppercase mb-4">
              BUILT FOR BUSY SCHEDULES • ZERO GUILT
            </p>

            <h1
              id="wrk30-hero-heading"
              className="text-[#F8FAFC] font-serif text-[2.25rem] sm:text-5xl md:text-[3.35rem] leading-[1.09] tracking-tight text-balance mb-5"
            >
              A 30-Day Routine Built for Busy Weeks—Not Perfect Ones.
            </h1>

            <p className="text-[#E2E8F0] text-base sm:text-lg leading-relaxed max-w-[58ch] mb-8">
              Five small daily habits inside the WRK training app: 30 minutes of movement at your
              level, one positive nutrition choice, daily hydration, a 30-minute screen-free
              wind-down, and a 2-minute coaching note. If life gets in the way and you miss a day,
              there&apos;s no reset to Day 1 and no doubling up—you carry straight on.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 mb-6">
              <a
                href="#join-wrk30"
                onClick={(e) => scrollToSection(e, 'join-wrk30')}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#10B981] hover:bg-[#059669] text-[#052E16] hover:text-[#FFFFFF] px-7 py-3.5 min-h-[48px] text-sm font-bold tracking-tight rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                Start WRK30 Free →
              </a>

              <a
                href="#inside-app"
                onClick={(e) => scrollToSection(e, 'inside-app')}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-4 py-3 text-sm font-medium text-[#E2E8F0] hover:text-[#34D399] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                See How It Works
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#CBD5E1] border-t border-[#F8FAFC]/15 pt-4">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                100% Free — No Card Needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                30 Mins a Day (Home or Gym)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                Miss a Day? Carry Straight On
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PROBLEM & SOLUTION ("BENDS WITH YOUR SCHEDULE") */}
      <section
        aria-labelledby="wrk30-enemy-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F8FAFC] border-b border-[#0F172A]/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#059669] mb-2">
              WHY MOST 30-DAY PLANS FAIL BY WEEK TWO
            </p>
            <h2
              id="wrk30-enemy-heading"
              className="font-serif text-3xl sm:text-4xl text-[#0F172A] tracking-tight text-balance mb-4"
            >
              A 30-Day Plan That Bends With Your Schedule—Instead of Breaking.
            </h2>
            <p className="text-[#334155] text-base sm:text-lg leading-relaxed max-w-[65ch]">
              Most fitness plans demand 30 straight days of perfection. The moment work runs late, a
              kid gets sick, or you miss Tuesday&apos;s session, you feel like you&apos;ve blown
              it—and quit until next month. WRK30 is built for real life. Every day is designed to
              fit around an ordinary, busy week—and if life interrupts, you pick straight back up
              the next day with zero punishment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Card A — Typical 30-Day Challenges */}
            <div className="rounded-2xl bg-[#F5F5F4] border border-[#0F172A]/10 p-6 sm:p-8 flex flex-col">
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#64748B] mb-2">
                ALL-OR-NOTHING PLANS
              </p>
              <h3 className="font-serif text-2xl text-[#0F172A] font-semibold tracking-tight mb-5">
                Typical 30-Day Challenges
              </h3>
              <ul className="space-y-4 text-sm sm:text-base text-[#475569]">
                {TYPICAL_CHALLENGES.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-md bg-[#E2E8F0] text-[#64748B] flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card B — The WRK30 System */}
            <div className="rounded-2xl bg-[#FFFFFF] border-2 border-[#10B981]/60 p-6 sm:p-8 flex flex-col shadow-sm">
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#059669] mb-2">
                FLEXIBLE PACE • NO RESETS
              </p>
              <h3 className="font-serif text-2xl text-[#0F172A] font-semibold tracking-tight mb-5">
                The WRK30 System
              </h3>
              <ul className="space-y-4 text-sm sm:text-base text-[#0F172A]">
                {WRK30_SYSTEM_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-md bg-[#059669] text-[#FFFFFF] flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-relaxed font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT'S INCLUDED (#inside-app — CONDENSED 2x2 BENTO GRID) */}
      <section
        id="inside-app"
        aria-labelledby="wrk30-stack-heading"
        className="scroll-mt-20 md:scroll-mt-24 py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F5F5F4] border-b border-[#0F172A]/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#059669] mb-2">
              INSIDE THE WRK TRAINING APP
            </p>
            <h2
              id="wrk30-stack-heading"
              className="font-serif text-3xl sm:text-4xl text-[#0F172A] tracking-tight text-balance"
            >
              Five Simple Habits. Zero Guesswork.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {BENTO_PROMPTS.map((card) => {
              const screen = APP_SCREENS[card.screenId];
              return (
                <article
                  key={card.tag}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#0F172A]/10 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#0F172A]/10">
                    <BentoCardImage screen={screen} fallbackTitle={card.title} />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-start">
                    <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#059669] mb-2">
                      {card.tag}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0F172A] font-semibold tracking-tight leading-snug mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                      {card.copy}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: 60-SECOND APP WALKTHROUGH VIDEO PLACEHOLDER */}
      <section
        aria-labelledby="wrk30-tour-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F8FAFC] border-b border-[#0F172A]/10"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#059669] mb-2">
              60-SECOND TOUR
            </p>
            <h2
              id="wrk30-tour-heading"
              className="font-serif text-3xl sm:text-4xl text-[#0F172A] tracking-tight text-balance"
            >
              See How Simple a Day Inside WRK30 Actually Looks
            </h2>
          </div>

          {isWalkthroughUrlReady ? (
            <div className="rounded-2xl overflow-hidden border border-[#0F172A]/15 bg-[#0F172A] aspect-video shadow-md">
              <iframe
                src={WRK30_WALKTHROUGH_VIDEO_URL}
                title="Watch 75-Second Walkthrough of the WRK Training App (Captions Included)"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rounded-2xl overflow-hidden border border-[#0F172A]/15 bg-[#0F172A] text-[#F8FAFC] aspect-video shadow-md relative flex items-center justify-center p-6 sm:p-10">
              {!isTourOpen ? (
                <button
                  type="button"
                  onClick={() => setIsTourOpen(true)}
                  className="group flex flex-col items-center justify-center text-center gap-4 max-w-md cursor-pointer focus:outline-none"
                >
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#10B981] group-hover:bg-[#059669] text-[#052E16] group-hover:text-[#FFFFFF] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" aria-hidden="true" />
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-[#F8FAFC] leading-snug">
                    Watch 75-Second Walkthrough of the WRK Training App (Captions Included)
                  </span>
                </button>
              ) : (
                <div className="w-full h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#CBD5E1]">
                    <span className="font-semibold text-[#34D399] tabular-nums">
                      Walkthrough Preview • {currentTourStep.time}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsTourOpen(false)}
                      className="min-h-[36px] px-3 py-1 rounded-md border border-[#F8FAFC]/20 text-[#F8FAFC] hover:bg-[#1E293B] text-xs"
                    >
                      Close preview
                    </button>
                  </div>

                  <div className="my-auto py-2 max-w-xl">
                    <h3 className="font-serif text-xl sm:text-3xl text-[#F8FAFC] mb-2">
                      {currentTourStep.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      {currentTourStep.caption}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {WALKTHROUGH_STEPS.map((step, idx) => (
                      <button
                        key={step.time}
                        type="button"
                        onClick={() => setActiveTourStep(idx)}
                        className={`min-h-[40px] rounded-lg px-3 py-2 text-left text-xs border transition-colors ${
                          idx === activeTourStep
                            ? 'bg-[#10B981] text-[#052E16] border-[#10B981] font-bold'
                            : 'bg-[#1E293B] text-[#E2E8F0] border-[#F8FAFC]/15 hover:border-[#F8FAFC]/35'
                        }`}
                      >
                        <span className="block truncate">{step.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="text-center text-sm sm:text-base text-[#475569] mt-5 max-w-[60ch] mx-auto leading-relaxed">
            No clutter, no complicated spreadsheets—just today&apos;s 30-minute session, one
            positive nutrition choice, water, wind-down, and one short lesson.
          </p>
        </div>
      </section>

      {/* SECTION 6: HOW IT WORKS (3-STEP HORIZONTAL PROGRESSION) */}
      <section
        aria-labelledby="wrk30-how-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F5F5F4] border-b border-[#0F172A]/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#059669] mb-2">
              HOW IT WORKS
            </p>
            <h2
              id="wrk30-how-heading"
              className="font-serif text-3xl sm:text-4xl text-[#0F172A] tracking-tight text-balance"
            >
              Three Simple Steps Across 30 Days
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className="bg-[#FFFFFF] rounded-2xl border border-[#0F172A]/10 p-6 sm:p-7 flex flex-col gap-4"
              >
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-lg bg-[#059669] text-[#FFFFFF] font-sans text-sm font-bold flex items-center justify-center tabular-nums"
                >
                  {step.number}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#0F172A] font-semibold tracking-tight leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: TRANSPARENT "WHY IT'S FREE" TRUST CALLOUT (DARK SLATE) */}
      <section
        aria-labelledby="wrk30-why-free-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#0F172A] text-[#F8FAFC]"
      >
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl bg-[#1E293B] border border-[#F8FAFC]/10 p-7 sm:p-10 md:p-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#34D399] mb-3">
              NO CATCH • NO HIDDEN SUBSCRIPTION
            </p>
            <h2
              id="wrk30-why-free-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F8FAFC] tracking-tight text-balance mb-6"
            >
              Why Am I Giving Away a Complete 30-Day System for Free?
            </h2>

            <blockquote className="space-y-4 text-[#E2E8F0] text-base sm:text-lg leading-relaxed max-w-[65ch]">
              <p>
                &ldquo;Simple math. Most personal trainers spend thousands on ads trying to convince
                strangers to trust them. Instead, I put my foundational 30-day training, nutrition,
                recovery, and habit system inside the WRK training app for free so you can
                experience how I coach first.
              </p>
              <p>
                About 1 in 5 people who complete WRK30 ask me to build their custom 90-day coaching
                plan afterward—and that pays for everyone else who uses WRK30 for free. If you
                finish Day 30 and want help with your next chapter, we can chat then. If not, keep
                the habits for life with zero obligation.&rdquo;
              </p>
            </blockquote>

            <p className="mt-6 pt-5 border-t border-[#F8FAFC]/10 text-sm font-semibold text-[#F8FAFC]">
              — Hayden Richards, Founder of WRK Personal Training (Christchurch &amp; Online)
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8: WHO IT'S FOR */}
      <section
        aria-labelledby="wrk30-who-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F8FAFC] border-b border-[#0F172A]/10"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#059669] mb-2">
              BUILT FOR ORDINARY WEEKS
            </p>
            <h2
              id="wrk30-who-heading"
              className="font-serif text-3xl sm:text-4xl text-[#0F172A] tracking-tight text-balance"
            >
              WRK30 Is Built for People Starting—or Starting Again.
            </h2>
          </div>

          <ul className="lg:col-span-7 space-y-4">
            {WHO_ITS_FOR_ITEMS.map((item) => (
              <li
                key={item.lead}
                className="flex items-start gap-3.5 bg-[#FFFFFF] rounded-xl border border-[#0F172A]/10 p-5"
              >
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-md bg-[#059669] text-[#FFFFFF] flex items-center justify-center shrink-0 mt-0.5"
                >
                  <Check className="w-3.5 h-3.5" />
                </span>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  <strong className="font-semibold text-[#0F172A]">{item.lead}</strong>{' '}
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 9: FREQUENTLY ASKED QUESTIONS (INTERACTIVE ACCORDION) */}
      <section
        aria-labelledby="wrk30-faq-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-[#F5F5F4]"
      >
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 md:mb-10">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#059669] mb-2">
              COMMON QUESTIONS
            </p>
            <h2
              id="wrk30-faq-heading"
              className="font-serif text-3xl sm:text-4xl text-[#0F172A] tracking-tight text-balance"
            >
              Questions about WRK30
            </h2>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl border border-[#0F172A]/10 px-5 sm:px-8 divide-y divide-[#0F172A]/10">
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
                    className="w-full min-h-[48px] py-5 flex items-center justify-between text-left gap-4 group"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#0F172A] group-hover:opacity-80 transition-opacity">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-[#0F172A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5 text-sm sm:text-base text-[#475569] leading-relaxed max-w-[65ch]"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: HIGH-CONVERTING OPT-IN FORM (#join-wrk30) */}
      <section
        ref={joinRef}
        id="join-wrk30"
        aria-labelledby="wrk30-join-heading"
        className="scroll-mt-20 md:scroll-mt-24 bg-[#1E293B] text-[#F8FAFC] py-16 md:py-24 px-4 sm:px-6 md:px-8 border-t border-[#F8FAFC]/10"
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[#34D399] text-xs font-semibold tracking-[0.18em] uppercase mb-3">
              FREE ACCESS • STARTS IMMEDIATELY
            </p>
            <h2
              id="wrk30-join-heading"
              className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] text-[#F8FAFC] tracking-tight text-balance mb-3"
            >
              Ready for 30 Days That Fit Your Real Schedule?
            </h2>
            <p className="text-[#E2E8F0] text-base sm:text-lg leading-relaxed max-w-[54ch] mx-auto">
              Enter your details below and we&apos;ll send your free WRK training app setup link
              straight to your inbox so you can start at your own pace.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] text-[#0F172A] border border-[#0F172A]/10 p-6 sm:p-10 shadow-xl">
            {isSubmitted ? (
              <div className="text-center space-y-5 py-2">
                <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] border border-[#059669]/25 text-[#059669] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#059669]">
                    YOU&apos;RE IN • CHECK YOUR INBOX
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
                    Welcome to WRK30, {firstName.trim()}!
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] max-w-md mx-auto leading-relaxed">
                    We&apos;ve sent your free WRK training app setup link for the{' '}
                    <strong className="font-semibold text-[#0F172A]">{trackLabel}</strong> track to{' '}
                    <strong className="font-semibold text-[#0F172A]">{email.trim()}</strong>. Open
                    the email, create your free account in 60 seconds, and tick off Day 1 whenever
                    you&apos;re ready.
                  </p>
                </div>

                <div className="pt-2">
                  {isOnboardingUrlReady ? (
                    <a
                      href={WRK30_ONBOARDING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center bg-[#059669] hover:bg-[#047857] text-[#FFFFFF] px-7 py-4 min-h-[52px] text-sm font-bold rounded-lg transition-colors shadow-sm"
                    >
                      Open WRK Training App Sign-Up →
                    </a>
                  ) : (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowAppPlaceholderHint((prev) => !prev)}
                        className="w-full sm:w-auto inline-flex items-center justify-center bg-[#059669] hover:bg-[#047857] text-[#FFFFFF] px-7 py-4 min-h-[52px] text-sm font-bold rounded-lg transition-colors shadow-sm cursor-pointer"
                      >
                        Open WRK Training App Sign-Up →
                      </button>
                      {showAppPlaceholderHint && (
                        <p className="mt-3 text-xs text-[#475569] max-w-sm mx-auto">
                          Check your inbox for your personal setup link, or{' '}
                          <Link to="/contact" className="underline text-[#059669] font-semibold">
                            message Hayden
                          </Link>{' '}
                          if you need it resent.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#0F172A]/10">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setSubmitError('');
                    }}
                    className="text-xs font-medium text-[#64748B] hover:text-[#0F172A] underline underline-offset-4"
                  >
                    Register another person
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {submitError && (
                  <div
                    role="alert"
                    className="rounded-lg bg-[#FEF2F2] border border-[#DC2626]/30 px-4 py-3 text-sm text-[#991B1B]"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="wrk30-first-name"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      First Name <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="wrk30-first-name"
                      name="firstName"
                      type="text"
                      required
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Sarah"
                      className="w-full min-h-[46px] rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-[#059669]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wrk30-email"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Email Address <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="wrk30-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[46px] rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-[#059669]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wrk30-mobile"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="wrk30-mobile"
                    name="mobile"
                    type="tel"
                    autoComplete="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="e.g. 021 123 4567"
                    className="w-full min-h-[46px] rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-[#059669]"
                  />
                  <p className="mt-1 text-xs text-[#64748B]">
                    Optional — for your instant app setup link
                  </p>
                </div>

                <fieldset>
                  <legend className="block text-sm font-semibold text-[#0F172A] mb-2">
                    Preferred Workout Track <span className="text-[#991B1B]">*</span>
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label
                      className={`min-h-[60px] flex items-center gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                        track === 'home'
                          ? 'bg-[#ECFDF5] border-[#059669] ring-1 ring-[#059669]'
                          : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#64748B]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="track"
                        value="home"
                        checked={track === 'home'}
                        onChange={() => setTrack('home')}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          track === 'home'
                            ? 'bg-[#059669] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#0F172A] border border-[#CBD5E1]'
                        }`}
                      >
                        <Home className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#0F172A] leading-snug">
                        Home Workouts{' '}
                        <span className="block text-xs font-normal text-[#475569]">
                          Minimal or no equipment
                        </span>
                      </span>
                    </label>

                    <label
                      className={`min-h-[60px] flex items-center gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                        track === 'gym'
                          ? 'bg-[#ECFDF5] border-[#059669] ring-1 ring-[#059669]'
                          : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#64748B]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="track"
                        value="gym"
                        checked={track === 'gym'}
                        onChange={() => setTrack('gym')}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          track === 'gym'
                            ? 'bg-[#059669] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#0F172A] border border-[#CBD5E1]'
                        }`}
                      >
                        <Dumbbell className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#0F172A] leading-snug">
                        Gym Workouts{' '}
                        <span className="block text-xs font-normal text-[#475569]">
                          Full gym access
                        </span>
                      </span>
                    </label>
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="wrk30-goal"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    What&apos;s Your Main Goal Right Now?{' '}
                    <span className="text-[#991B1B]">*</span>
                  </label>
                  <select
                    id="wrk30-goal"
                    name="goal"
                    required
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as GoalOption)}
                    className="w-full min-h-[46px] rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-[#059669]"
                  >
                    {GOAL_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center bg-[#059669] hover:bg-[#047857] disabled:opacity-65 text-[#FFFFFF] px-6 py-4 min-h-[52px] text-sm sm:text-base font-bold rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                      Sending your WRK30 access...
                    </>
                  ) : (
                    <>Unlock My Free WRK30 Access →</>
                  )}
                </button>

                <p className="text-center text-xs text-[#64748B] leading-relaxed flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 hidden sm:inline" aria-hidden="true" />
                  <span>
                    100% free • No credit card required • Unsubscribe anytime • General fitness
                    coaching only, not medical advice.
                  </span>
                </p>
              </form>
            )}
          </div>

          {isOnboardingUrlReady && !isSubmitted && (
            <div className="mt-6 text-center">
              <a
                href={WRK30_ONBOARDING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#CBD5E1] hover:text-[#34D399] underline underline-offset-4 transition-colors"
              >
                Already enrolled? Log in to WRK30 in the WRK training app
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 11: MINIMAL FOOTER TRUST BAND */}
      <section
        aria-label="WRK30 coaching scope"
        className="bg-[#0F172A] text-[#CBD5E1] py-6 px-4 sm:px-6 border-t border-[#F8FAFC]/10 text-center text-xs space-y-1"
      >
        <p className="font-semibold text-[#F8FAFC]">
          WRK Personal Training • Christchurch, NZ &amp; Online Worldwide
        </p>
        <p>General fitness and habit coaching only. Not medical or dietetic advice.</p>
      </section>

      {/* MOBILE-ONLY STICKY BOTTOM BAR (Shown past Hero, hidden when #join-wrk30 is in view) */}
      {showMobileStickyCta && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F172A]/95 backdrop-blur-md border-t border-[#F8FAFC]/15 px-4 py-2">
          <a
            href="#join-wrk30"
            onClick={(e) => scrollToSection(e, 'join-wrk30')}
            className="w-full inline-flex items-center justify-center bg-[#10B981] hover:bg-[#059669] text-[#052E16] hover:text-[#FFFFFF] min-h-[44px] py-2.5 px-4 text-sm font-bold rounded-lg shadow-sm transition-colors"
          >
            Start WRK30 Free →
          </a>
        </div>
      )}
    </div>
  );
};
