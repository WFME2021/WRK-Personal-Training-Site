import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { Dna, Droplet, Calculator, ArrowRight, Sparkles } from 'lucide-react';
import { trackAssessmentCtaClick } from '../utils/analytics';

export const ToolsIndex: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const comingSoonTools = [
    "Strength Benchmarks",
    "Injection-Day Fatigue Pacing",
    "Satiety Index Frameworks",
    "Lean Mass Retention Scoring",
    "Weaning Habit Blueprints"
  ];

  return (
    <>
      <SeoHead
        title="GLP-1 Nutrition & TDEE Calculators | WRK Personal Training"
        description="Free GLP-1 nutrition calculators to estimate daily protein targets, hydration needs, and baseline calories and macros."
      />
      <div className="bg-cream text-forest min-h-screen font-sans selection:bg-forest selection:text-cream">
        
        {/* 1. Hero Header (Strict 4 Elements) */}
        <PageHeroBanner
          imageSrc="/images/banner-tools.jpg"
          imageAlt="Kettlebells, carafe of water, and notebook in a calm sunlit studio"
          align="center"
          eyebrow="PRACTICAL TOOLS · STARTING TARGETS"
          title="GLP-1 Nutrition and Energy Calculators."
          subtitle="Simple starting estimates for daily protein, hydration, and calories while your appetite and routine shift."
          ctaLabel="Choose a Calculator"
          ctaHref="#calculator-suite"
          microTrust="Free tools · Evidence-informed starting points, not medical prescriptions."
        />

        {/* 2. The 3 Core Calculators */}
        <section id="calculator-suite" className="py-14 px-6 max-w-6xl mx-auto scroll-mt-24">
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
            <p className="text-sm sm:text-base text-forest/80 leading-relaxed">
              Objective starting points to help you safeguard lean muscle, resting metabolic rate, and physical capability while your appetite and weekly routine adjust.
            </p>
            <p className="inline-block bg-quiet border border-forest/15 rounded-lg px-4 py-2 text-xs text-forest/80 font-medium">
              Note: These calculators provide evidence-informed starting estimates, not medical prescriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Protein Target Calculator */}
            <div className="bg-quiet rounded-2xl p-8 border border-forest/15 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-wider text-forest font-semibold bg-cream border border-forest/10 px-2.5 py-1 rounded">
                    NUTRITION & MUSCLE
                  </span>
                  <div className="w-8 h-8 rounded-full bg-cream border border-forest/10 text-forest flex items-center justify-center">
                    <Dna size={16} />
                  </div>
                </div>

                <h3 className="font-serif text-2xl text-forest mb-1">
                  Protein Target Calculator
                </h3>
                <span className="text-xs text-forest/65 italic mb-4 block">
                  How much protein do you actually need?
                </span>

                <p className="text-sm text-forest/75 leading-relaxed mb-6">
                  Calculate your daily baseline to safeguard lean tissue and metabolic health while eating in an energy deficit.
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {["Protein Intake", "Muscle Retention", "Low-Appetite Targets"].map((tag, i) => (
                    <span
                      key={i}
                      className="bg-cream text-forest/80 border border-forest/10 px-2.5 py-1 rounded-full text-[11px] font-medium inline-block"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/tools/protein-calculator"
                className="bg-forest text-cream hover:bg-forest-deep w-full py-3 rounded-md text-xs uppercase tracking-wider font-semibold text-center block transition-colors shadow-sm"
              >
                Calculate Your Protein →
              </Link>
            </div>

            {/* Card 2: Hydration & Electrolytes */}
            <div className="bg-quiet rounded-2xl p-8 border border-forest/15 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-wider text-forest font-semibold bg-cream border border-forest/10 px-2.5 py-1 rounded">
                    DIGESTION & FLUIDS
                  </span>
                  <div className="w-8 h-8 rounded-full bg-cream border border-forest/10 text-forest flex items-center justify-center">
                    <Droplet size={16} />
                  </div>
                </div>

                <h3 className="font-serif text-2xl text-forest mb-1">
                  Hydration & Electrolyte Guide
                </h3>
                <span className="text-xs text-forest/65 italic mb-4 block">
                  Are you drinking enough for delayed digestion?
                </span>

                <p className="text-sm text-forest/75 leading-relaxed mb-6">
                  Estimate fluid benchmarks and explore when sodium/electrolyte support is beneficial based on activity and medication.
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {["Daily Fluid Needs", "Electrolyte Timing", "GI Support"].map((tag, i) => (
                    <span
                      key={i}
                      className="bg-cream text-forest/80 border border-forest/10 px-2.5 py-1 rounded-full text-[11px] font-medium inline-block"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/tools/hydration-calculator"
                className="bg-forest text-cream hover:bg-forest-deep w-full py-3 rounded-md text-xs uppercase tracking-wider font-semibold text-center block transition-colors shadow-sm"
              >
                Check Hydration Needs →
              </Link>
            </div>

            {/* Card 3: Energy & TDEE */}
            <div className="bg-quiet rounded-2xl p-8 border border-forest/15 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-wider text-forest font-semibold bg-cream border border-forest/10 px-2.5 py-1 rounded">
                    METABOLIC BASELINE
                  </span>
                  <div className="w-8 h-8 rounded-full bg-cream border border-forest/10 text-forest flex items-center justify-center">
                    <Calculator size={16} />
                  </div>
                </div>

                <h3 className="font-serif text-2xl text-forest mb-1">
                  GLP-1 Calorie & Macro Calculator
                </h3>
                <span className="text-xs text-forest/65 italic mb-4 block">
                  What are your estimated daily energy needs?
                </span>

                <p className="text-sm text-forest/75 leading-relaxed mb-6">
                  Determine your Total Daily Energy Expenditure (TDEE) and establish sustainable nutrition parameters as your weight drops.
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {["TDEE Estimation", "Macro Ratios", "Energy Deficit"].map((tag, i) => (
                    <span
                      key={i}
                      className="bg-cream text-forest/80 border border-forest/10 px-2.5 py-1 rounded-full text-[11px] font-medium inline-block"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/tools/tdee-calculator"
                className="bg-forest text-cream hover:bg-forest-deep w-full py-3 rounded-md text-xs uppercase tracking-wider font-semibold text-center block transition-colors shadow-sm"
              >
                Calculate Your TDEE →
              </Link>
            </div>

          </div>
        </section>

        {/* 3. Library Growth Band / Coming Soon */}
        <section className="bg-quiet py-12 px-6 border-y border-forest/10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-widest font-semibold text-forest block mb-2">
              CONTINUOUS DEVELOPMENT
            </span>
            <h3 className="font-serif text-2xl text-forest mb-3">
              More Tools & Protocols Coming Soon
            </h3>
            <p className="text-xs text-forest/75 mb-5">
              We are regularly expanding our interactive resource suite across:
            </p>

            <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
              {comingSoonTools.map((tool, idx) => (
                <span
                  key={idx}
                  className="bg-cream border border-forest/15 px-3.5 py-1.5 rounded-full text-xs text-forest font-medium shadow-xs"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. The Bridge Band: Tools vs. Coaching */}
        <section className="bg-cream py-20 px-6 max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest text-forest font-semibold mb-3 block">
            FROM NUMBERS TO REAL LIFE
          </span>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-forest mb-4 tracking-tight">
            Tools Are a Starting Point. Coaching Makes Them Personal.
          </h2>
          
          <p className="text-forest/80 max-w-2xl mx-auto text-base mb-8 leading-relaxed">
            A calculator gives you a number. It cannot show you how that number integrates into your family dinners, your busy schedule, or your low-energy injection days. WRK combines personalised programming, nutrition strategy, and ongoing accountability to safeguard lean muscle, resting metabolic rate, and physical capability alongside medical weight management.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <Link
              to="/assessment"
              onClick={() => trackAssessmentCtaClick()}
              className="bg-citron text-forest hover:brightness-95 border border-forest/20 px-6 py-3.5 rounded-md font-semibold text-xs uppercase tracking-wider text-center transition-all shadow-sm"
            >
              Take the Free GLP-1 Assessment
            </Link>
            <Link
              to="/programs"
              className="border border-forest/25 text-forest hover:bg-quiet px-6 py-3.5 rounded-md font-semibold text-xs uppercase tracking-wider text-center transition-colors"
            >
              Explore the 12-Week Programmes
            </Link>
          </div>
        </section>

      </div>
    </>
  );
};
