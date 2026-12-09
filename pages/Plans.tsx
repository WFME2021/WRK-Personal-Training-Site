import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { AppPreviewStrip } from '../components/AppPreviewStrip';
import { getAppScreens } from '../src/data/appScreens';
import {
  PLAN_GROUPS,
  SELF_GUIDED_PLANS,
  SelfGuidedPlan,
} from '../src/data/selfGuidedPlans';
import {
  trackDiyProgrammeClick,
  trackGlp1ToolkitClick,
  trackWrkAppClick,
} from '../utils/analytics';

const PlanArtwork: React.FC<{ plan: SelfGuidedPlan }> = ({ plan }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-quiet px-6 text-center">
        <span className="font-serif text-xl text-forest font-semibold">
          {plan.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={plan.imageUrl}
      alt={plan.title}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-contain block"
    />
  );
};

export const Plans: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cream text-forest min-h-screen font-sans selection:bg-forest selection:text-cream overflow-x-clip">
      <SeoHead
        title="Self-Guided Training Plans | WRK Training App NZ"
        description="Ten self-guided training plans in The WRK Training App across Running, Home, Gym, Strength and Running, and Over 60."
      />

      <PageHeroBanner
        imageSrc="/images/banner-plans.jpg"
        imageAlt="Everyday adult performing a dumbbell split squat in a calm sunlit home gym"
        eyebrow="SELF-GUIDED PLANS · WRK TRAINING APP"
        title="Self-Guided Training Plans for Any Schedule."
        subtitle="Practical 6- to 12-week app programmes with video demos, example meal swaps, and weekly notes."
        ctaLabel="Browse All 10 Plans"
        ctaHref="#plan-catalogue"
        microTrust="One-time payment ($42 to $84 NZD). Delivered in The WRK Training App."
      />

      <div id="plan-catalogue" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12 md:space-y-14 scroll-mt-24">
        <div className="bg-quiet rounded-2xl border border-forest/15 p-6 sm:p-8 shadow-sm max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-semibold text-forest/75 block mb-2">
            HOW SELF-GUIDED PLANS WORK
          </span>
          <p className="text-sm sm:text-base text-forest/85 leading-relaxed">
            Practical 6- to 12-week programmes built from 20+ years on the gym floor. Every plan is capped at 3 or 4 sessions per week, delivered via The WRK Training App, with video demos, a 7-day example meal plan with swaps, and scheduled weekly guidance notes.
          </p>
          <p className="text-sm sm:text-base text-forest/85 leading-relaxed mt-3">
            <a
              href="https://wrkpersonaltraining.mypthub.net/p/234622"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWrkAppClick({ destination: 'free_7_core_combos' })}
              className="font-semibold underline underline-offset-2 hover:opacity-80"
            >
              Free: 7 Core Combos
            </a>
          </p>
        </div>
        {PLAN_GROUPS.map((group) => {
          const groupPlans = SELF_GUIDED_PLANS.filter((plan) => plan.group === group);
          const groupId = group.toLowerCase().replace(/[^a-z0-9]+/g, '-');

          return (
            <section key={group} aria-labelledby={groupId}>
              <h2
                id={groupId}
                className="font-serif text-2xl sm:text-3xl text-forest tracking-tight mb-6 pb-3 border-b border-forest/15"
              >
                {group}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {groupPlans.map((plan) => (
                  <article
                    key={plan.slug}
                    className="bg-quiet rounded-2xl border border-forest/15 overflow-hidden shadow-sm flex flex-col justify-between hover:border-forest/35 transition-colors"
                  >
                    <div>
                      <Link
                        to={`/plans/${plan.slug}`}
                        target="_self"
                        onClick={() => trackDiyProgrammeClick(plan.title)}
                        className="block aspect-video w-full bg-cream border-b border-forest/10 overflow-hidden"
                      >
                        <PlanArtwork plan={plan} />
                      </Link>

                      <div className="p-5 sm:p-6 pb-4">
                        <Link
                          to={`/plans/${plan.slug}`}
                          target="_self"
                          onClick={() => trackDiyProgrammeClick(plan.title)}
                          className="font-serif text-xl sm:text-2xl text-forest font-semibold leading-snug hover:opacity-80 transition-opacity block"
                        >
                          {plan.title}
                        </Link>

                        <p className="text-sm font-semibold text-forest tabular-nums mt-1.5">
                          {plan.price}
                        </p>

                        <p className="text-sm text-forest/85 leading-relaxed mt-3">
                          {plan.shortText}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-forest/10">
                      <Link
                        to={`/plans/${plan.slug}`}
                        target="_self"
                        onClick={() => trackDiyProgrammeClick(plan.title)}
                        className="w-full inline-flex items-center justify-center bg-citron text-forest hover:brightness-95 border border-forest/20 px-4 py-3 text-xs font-semibold uppercase tracking-wider rounded-md transition-all shadow-sm whitespace-nowrap"
                      >
                        View package
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5 shrink-0" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        {/* Inside The WRK Training App Preview */}
        <section
          aria-label="Inside The WRK Training App"
          className="pt-8 border-t border-forest/15"
        >
          <AppPreviewStrip
            eyebrow="THE WRK TRAINING APP"
            title="What you open after choosing a plan."
            subtitle="Every self-guided package runs cleanly inside the WRK app with structured workouts, progress logging, and a 7-day example meal plan with swaps."
            items={getAppScreens(['programme-library', 'strength-log', 'nutrition-plans'])}
            columns={3}
            variant="site"
          />
        </section>

        {/* Existing Live GLP-1 Toolkit Link + Single Coaching Line */}
        <section
          aria-label="Additional WRK support"
          className="pt-8 border-t border-forest/15 space-y-6"
        >
          <div className="bg-quiet rounded-2xl border border-forest/15 p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs uppercase tracking-widest font-semibold text-forest/75 block">
                GLP-1 Toolkit · $29 NZD
              </span>
              <p className="font-serif text-xl sm:text-2xl text-forest font-semibold">
                The GLP-1 Muscle Defence Tool Kit
              </p>
              <p className="text-sm text-forest/85 leading-relaxed">
                Workout routines and low-appetite protein guidance inside the WRK Training App.
              </p>
            </div>
            <Link
              to="/toolkit"
              target="_self"
              onClick={() => trackGlp1ToolkitClick()}
              className="shrink-0 inline-flex items-center justify-center bg-forest text-cream hover:bg-forest-deep rounded-md px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              View GLP-1 Toolkit
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 shrink-0" />
            </Link>
          </div>

          <p className="text-sm sm:text-base text-forest/85 leading-relaxed">
            If you ever want 1-on-1 coaching with WRK, it is available{' '}
            <Link
              to="/online-coaching"
              target="_self"
              className="underline font-semibold text-forest hover:opacity-75 transition-opacity"
            >
              online
            </Link>{' '}
            or{' '}
            <Link
              to="/personal-training"
              target="_self"
              className="underline font-semibold text-forest hover:opacity-75 transition-opacity"
            >
              in person
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
};
