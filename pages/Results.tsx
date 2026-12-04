import React, { useEffect } from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { SeoHead } from '../components/SeoHead';
import { PageHeroBanner } from '../components/PageHeroBanner';

export const Results: React.FC = () => {
  const location = useLocation();
  const state = location.state as { answers?: Record<string, string>; name?: string; riskProfile?: string };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!state?.name) {
    if (typeof window === 'undefined') return null;
    return <Navigate to="/assessment" replace />;
  }

  const { name, answers, riskProfile = 'Medium' } = state;

  let riskLevel = riskProfile;
  let riskDescription = 'Your routine has good elements, but without consistently challenging your muscles, your body starts breaking down muscle tissue instead of fat.';
  
  if (riskProfile === 'High') {
    riskDescription = 'Warning: Your answers show a high risk of losing muscle and bone strength. When weight drops fast without the right lifting routine, your body burns through muscle tissue for fuel.';
  } else if (riskProfile === 'Low') {
    riskDescription = 'Your current tracking trends match well with recommended sports science frameworks designed to help keep lean skeletal framework structures protected during metabolic updates. Consistency is key to long-term preservation.';
  }

  return (
    <>
      <SeoHead 
        title="Your Muscular Preservation Report | WRK"
        description="Your assessment results and actionable movement guide for muscle preservation during weight loss."
      />
      
      <div className="flex flex-col w-full min-h-screen bg-cream text-forest pb-12 relative">
        <PageHeroBanner
          imageSrc="/images/banner-tools.jpg"
          imageAlt="Kettlebells and training journal in a sunlit studio"
          align="center"
          compact
          eyebrow="MUSCULAR PRESERVATION REPORT"
          title="Assessment Complete"
          subtitle={`Thank you, ${name}. Here is your customised Muscular Preservation guide.`}
          ctaLabel="Explore Coaching Options"
          ctaTo="/coaching"
          microTrust="General exercise guidance only. Consult your doctor for medical advice."
        />

        <div className="max-w-[800px] w-full mx-auto px-5 md:px-12 pt-12 space-y-12">

          {/* Risk Score */}
          <div className="bg-quiet border border-forest/15 rounded-[24px] p-8 shadow-sm">
            <h2 className={`font-display text-[28px] uppercase mb-4 ${riskProfile === 'High' ? 'text-red-800' : 'text-forest'}`}>
              Muscular Preservation Risk Indicator: {riskLevel}
            </h2>
            <p className="font-sans text-[16px] text-forest/85 leading-[1.6]">
              {riskDescription}
            </p>
          </div>

          {/* Protein Metrics */}
          <div className="bg-quiet border border-forest/15 rounded-[24px] p-8 shadow-sm">
            <h2 className="font-display text-[28px] uppercase mb-4 text-forest">General Protein Thresholds</h2>
            <p className="font-sans text-[16px] text-forest/85 leading-[1.6] mb-4">
              During rapid weight loss, baseline protein recommendations may be insufficient. To estimate your general daily requirement:
            </p>
            <ul className="list-disc pl-5 font-sans text-[16px] text-forest/85 space-y-2">
              <li><strong>Target:</strong> Published sports nutrition research suggests 1.6g to 2.2g of protein per kilogram of your <em>target</em> body weight.</li>
              <li><strong>Action:</strong> Distributing this across 3-4 meals may help support muscle protein synthesis throughout the day.</li>
              <li><strong>Why:</strong> Medication-induced appetite suppression often leads to severe under-eating, which may force the body to break down muscle for essential amino acids.</li>
            </ul>
          </div>

          {/* 3-Step Guide */}
          <div className="bg-quiet border border-forest/15 rounded-[24px] p-8 shadow-sm">
            <h2 className="font-display text-[28px] uppercase mb-6 text-forest">3-Step Actionable Movement Guide</h2>
            <div className="space-y-6 font-sans text-[16px] text-forest/85 leading-[1.6]">
              <div>
                <h3 className="font-bold text-forest text-[18px]">1. Prioritise Compound Movements</h3>
                <p>Consider shifting focus toward structurally loading exercises like goblet squats, assisted pull-ups, and hinges, which are indicated to stimulate muscle retention more effectively than excessive cardio.</p>
              </div>
              <div>
                <h3 className="font-bold text-forest text-[18px]">2. Auto-Regulate Intensity</h3>
                <p>On high-fatigue days, sports science guidance suggests stimulating muscle tissue safely. Leaving a few reps in the tank can retain lean tone without unnecessarily exhausting your central nervous system.</p>
              </div>
              <div>
                <h3 className="font-bold text-forest text-[18px]">3. Implement Progressive Overload Safely</h3>
                <p>Gradually aim to increase the weight or reps each week. Since your centre of gravity may be changing rapidly, prioritising form perfection before adding load is critical to help protect your joints.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-forest text-cream rounded-[24px] p-10 border border-forest-deep shadow-lg">
            <h2 className="font-display text-[32px] md:text-[40px] uppercase mb-4 text-cream">Continue With Support</h2>
            <p className="font-sans text-[16px] text-cream/85 mb-8 max-w-[600px] mx-auto">
              If you want a structured, evidence-based programme that handles the programming, progressive overload, and weekly pacing for you, let's work together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/coaching">
                <Button size="lg" className="w-full sm:w-auto">Explore Coaching Services</Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-cream/35 text-cream hover:bg-forest-deep hover:border-cream/60">Get in Touch</Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
