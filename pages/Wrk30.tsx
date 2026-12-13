import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronDown, Info, Smartphone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AppPreviewStrip } from '../components/AppPreviewStrip';
import { APP_SCREENS, AppScreenItem } from '../src/data/appScreens';
import { WRK30_ONBOARDING_URL, isCheckoutUrlConfigured } from '../constants';

interface FaqItem {
  question: string;
  answer: string;
}

const WRK30_STEPS = [
  {
    number: '1',
    title: 'Choose your starting level',
    description:
      'Pick a home or gym option inside the WRK training app that fits where you are right now. Each day asks for 30 minutes of manageable movement.',
  },
  {
    number: '2',
    title: 'Keep four small daily promises',
    description:
      'Complete your 30 minutes of movement, use a simple whole-food meal idea, practise one small habit, and read a short lesson. Aim for 25 green days out of 30.',
  },
  {
    number: '3',
    title: 'Repeat Day 1 on Day 30',
    description:
      'Finish by repeating the same simple Day 1 movement check-in on Day 30 so you can see what a month of showing up builds, with no body photos or measurements.',
  },
];

const WRK30_FAQS: FaqItem[] = [
  {
    question: 'Is every day hard?',
    answer:
      'No. Each day is scaled to your starting point and designed to fit around work and family life. Thirty minutes of steady movement at your own level is enough to build a habit without leaving you exhausted.',
  },
  {
    question: 'Do I have to go to a gym?',
    answer:
      'No. When you set up in the WRK training app, you can choose a home option or a gym option depending on the space and equipment you have.',
  },
  {
    question: 'What happens on Day 30?',
    answer:
      'On Day 30, you repeat the same simple benchmark from Day 1 so you can notice your own consistency in real life. There are no body photos and no body measurements.',
  },
  {
    question: 'Can I join now?',
    answer:
      'Yes. WRK30 is a free 30-day pilot inside the WRK training app with no card or payment required. Select Start WRK30 Free to set up your plan and choose your level.',
  },
];

const WRK30_APP_SHOWCASE_ITEMS: AppScreenItem[] = [
  {
    ...APP_SCREENS['daily-hub'],
    alt: 'Daily schedule, movement check-ins, and quick actions inside the WRK training app',
    title: '30-Minute Guided Movement',
    caption: 'Home or gym options with clear exercise demos and daily sessions.',
  },
  {
    ...APP_SCREENS['habits-macros'],
    alt: 'Daily habit check-ins for water, sleep routine, and daily movement inside the WRK training app',
    title: 'One-Tap Green Day Check-In',
    caption: 'Track your 25 green days with daily habit prompts and zero weigh-ins.',
  },
  {
    ...APP_SCREENS['shopping-list-flatlay'],
    alt: 'Whole-food shopping list surrounded by everyday supermarket foods inside the WRK training app',
    title: 'Simple Whole-Food Ideas',
    caption: 'Practical meal and grocery inspiration without calorie math.',
  },
];

interface OnboardingCtaProps {
  align?: 'left' | 'center';
}

const Wrk30OnboardingCta: React.FC<OnboardingCtaProps> = ({ align = 'left' }) => {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);
  const isUrlReady = isCheckoutUrlConfigured(WRK30_ONBOARDING_URL);
  const alignmentClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignmentClass}`}>
      {isUrlReady ? (
        <a
          href={WRK30_ONBOARDING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center bg-[#D6ED45] text-[#16281C] hover:brightness-95 border border-[#16281C]/15 px-7 py-3.5 min-h-[48px] text-sm font-bold tracking-tight rounded-lg transition-all shadow-sm whitespace-nowrap"
        >
          Start WRK30 Free
          <ArrowUpRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setShowPlaceholderNotice((prev) => !prev)}
          aria-expanded={showPlaceholderNotice}
          className="w-full sm:w-auto inline-flex items-center justify-center bg-[#D6ED45] text-[#16281C] hover:brightness-95 border border-[#16281C]/15 px-7 py-3.5 min-h-[48px] text-sm font-bold tracking-tight rounded-lg transition-all shadow-sm whitespace-nowrap cursor-pointer"
        >
          Start WRK30 Free
          <ArrowUpRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
        </button>
      )}

      <p className="text-xs text-cream/85 mt-3 leading-relaxed">
        Opens your free setup in the WRK training app &bull; No card or payment required
      </p>

      {!isUrlReady && showPlaceholderNotice && (
        <div
          role="status"
          className="mt-3 inline-flex items-start gap-2.5 rounded-lg border border-cream/25 bg-forest-deep/85 px-4 py-3 text-xs text-cream/90 max-w-md text-left leading-relaxed"
        >
          <Info className="w-4 h-4 text-[#D6ED45] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Preview mode: add the live invite URL in{' '}
            <code className="font-mono text-[#D6ED45]">WRK30_ONBOARDING_URL</code> to launch your
            free setup in the WRK training app.
          </span>
        </div>
      )}
    </div>
  );
};

export const Wrk30: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handleScrollToHowItWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('how-it-works');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const heroAppScreen = APP_SCREENS['strength-log'];

  return (
    <div className="bg-cream text-forest min-h-screen font-sans selection:bg-forest selection:text-cream">
      <SeoHead
        title="WRK30 | Free 30-Day Movement Pilot | WRK Personal Training"
        description="Get back into a routine with 30 minutes of movement at your level, a simple meal idea, a small habit and a short lesson. Start WRK30 free inside the WRK training app."
        noIndex
      />

      {/* Hero Split using existing WRK Training App asset */}
      <section
        aria-labelledby="wrk30-hero-heading"
        className="bg-forest text-cream pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-8 border-b border-cream/10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-[#D6ED45] text-xs font-semibold tracking-[0.18em] uppercase mb-4">
              WRK30 | Free pilot
            </p>

            <h1
              id="wrk30-hero-heading"
              className="text-cream font-serif text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.08] tracking-tight text-balance mb-6"
            >
              Prove you can show up.
            </h1>

            <p className="text-cream/90 text-base sm:text-lg md:text-xl leading-relaxed max-w-[56ch] mb-8">
              Starting again can be harder than the workout itself. WRK30 gives you a simple plan
              for 30 days: 30 minutes of movement at your level, a whole-food meal idea, one small
              habit and a short lesson. The goal is to keep a promise to yourself, one day at a
              time.
            </p>

            <div className="space-y-4">
              <Wrk30OnboardingCta align="left" />

              <div>
                <a
                  href="#how-it-works"
                  onClick={handleScrollToHowItWorks}
                  className="inline-flex items-center min-h-[44px] py-2 text-sm font-medium text-cream/90 hover:text-[#D6ED45] underline underline-offset-4 transition-colors"
                >
                  See how it works
                  <ArrowDown className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-2xl bg-cream text-forest border border-cream/20 p-4 sm:p-5 shadow-xl">
              <div className="rounded-xl overflow-hidden bg-cream border border-forest/10 aspect-[4/3]">
                {heroImageFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <Smartphone className="w-7 h-7 text-forest/60 mb-2" aria-hidden="true" />
                    <p className="font-serif text-base font-semibold text-forest">
                      The WRK training app
                    </p>
                  </div>
                ) : (
                  <img
                    src={heroAppScreen.src}
                    alt="Phone on a wooden desk running a guided workout log inside the WRK training app"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageFailed(true)}
                    className="w-full h-full object-cover block"
                  />
                )}
              </div>
              <figcaption className="pt-3.5 flex items-center justify-between gap-4 text-xs text-forest/80">
                <span className="font-semibold text-forest">The WRK training app</span>
                <span>30-day pilot &bull; Home or gym</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Shared Site App Preview Showcase */}
      <section
        aria-labelledby="wrk30-showcase-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-cream border-b border-forest/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-8 md:mb-10">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-forest/75 mb-2">
              INSIDE THE WRK TRAINING APP
            </p>
            <h2
              id="wrk30-showcase-heading"
              className="font-serif text-3xl sm:text-4xl text-forest tracking-tight text-balance mb-3"
            >
              See What Happens Inside the App
            </h2>
            <p className="text-forest/85 text-base sm:text-lg leading-relaxed max-w-[60ch]">
              Everything stays straightforward inside the WRK training app, so you open today&apos;s
              plan and know exactly what to do.
            </p>
          </div>

          <AppPreviewStrip
            items={WRK30_APP_SHOWCASE_ITEMS}
            columns={3}
            variant="site"
          />
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        aria-labelledby="wrk30-how-heading"
        className="scroll-mt-20 md:scroll-mt-24 py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-quiet border-b border-forest/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-forest/75 mb-2">
              HOW IT WORKS
            </p>
            <h2
              id="wrk30-how-heading"
              className="font-serif text-3xl sm:text-4xl text-forest tracking-tight text-balance mb-3"
            >
              Three steps across 30 days
            </h2>
            <p className="text-forest/85 text-base sm:text-lg leading-relaxed max-w-[62ch]">
              Everything lives inside the WRK training app so each day feels clear, calm, and
              doable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WRK30_STEPS.map((step) => (
              <article
                key={step.number}
                className="bg-cream rounded-2xl border border-forest/15 p-6 sm:p-7 flex flex-col gap-4"
              >
                <div
                  aria-hidden="true"
                  className="w-9 h-9 rounded-lg bg-forest text-cream font-serif text-lg font-semibold flex items-center justify-center tabular-nums"
                >
                  {step.number}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-forest font-semibold tracking-tight leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-forest/85 leading-relaxed">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section
        aria-labelledby="wrk30-who-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-cream border-b border-forest/10"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-forest/75 mb-2">
              WHO IT&apos;S FOR
            </p>
            <h2
              id="wrk30-who-heading"
              className="font-serif text-3xl sm:text-4xl text-forest tracking-tight text-balance"
            >
              Built for people starting, or starting again.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-forest/90 text-base sm:text-lg leading-relaxed max-w-[65ch]">
            <p>
              If you&apos;re beginning or getting back into exercise, WRK30 gives you a steady
              framework you can keep up alongside work, family, and ordinary weeks.
            </p>
            <p>
              If life gets in the way and you miss a day, there is no reset back to Day 1 and no
              doubling up tomorrow. You carry straight on from where you left off.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        aria-labelledby="wrk30-faq-heading"
        className="py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-quiet"
      >
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 md:mb-10">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-forest/75 mb-2">
              COMMON QUESTIONS
            </p>
            <h2
              id="wrk30-faq-heading"
              className="font-serif text-3xl sm:text-4xl text-forest tracking-tight text-balance"
            >
              Questions about WRK30
            </h2>
          </div>

          <div className="bg-cream rounded-2xl border border-forest/15 px-5 sm:px-8 divide-y divide-forest/10">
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
                    <span className="font-serif text-lg sm:text-xl text-forest group-hover:opacity-80 transition-opacity">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-forest transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5 text-sm sm:text-base text-forest/85 leading-relaxed max-w-[65ch]"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing Callout */}
      <section
        aria-labelledby="wrk30-closing-heading"
        className="bg-forest text-cream py-16 md:py-20 px-4 sm:px-6 md:px-8 border-t border-cream/10"
      >
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="space-y-3">
            <p className="text-[#D6ED45] text-xs font-semibold tracking-[0.18em] uppercase">
              WRK30 | FREE PILOT
            </p>
            <h2
              id="wrk30-closing-heading"
              className="font-serif text-3xl sm:text-4xl text-cream tracking-tight text-balance"
            >
              Ready for 30 days of showing up?
            </h2>
            <p className="text-cream/85 text-base sm:text-lg leading-relaxed max-w-[54ch] mx-auto">
              Start at your own pace inside the WRK training app and choose the home or gym option
              that fits your week.
            </p>
          </div>

          <div className="pt-2">
            <Wrk30OnboardingCta align="center" />
          </div>
        </div>
      </section>
    </div>
  );
};
