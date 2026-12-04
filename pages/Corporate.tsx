import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  Dumbbell,
  FileText,
  Loader2,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AppPreviewStrip } from '../components/AppPreviewStrip';
import { APP_SCREENS, getAppScreens } from '../src/data/appScreens';
import { trackEvent } from '../utils/analytics';

interface ComparisonRow {
  criterion: string;
  gym: string;
  eap: string;
  wrk: string;
}

interface CorporateFaq {
  question: string;
  answer: string;
}

const PAIN_CARDS = [
  {
    stat: '6.7 days',
    copy: 'Average sick days per NZ employee in 2024, up from 5.5 in 2022. Highest ever recorded.',
  },
  {
    stat: '402 days',
    copy: 'Lost days a year for a 60-person team, before overtime and cover.',
  },
  {
    stat: '$4.17B',
    copy: 'National cost of absence in NZ in 2024. Source: Southern Cross + BusinessNZ Workplace Wellness Report 2025.',
  },
];

const SOLUTION_PILLARS = [
  {
    icon: Dumbbell,
    title: 'A Complete Programme Library',
    copy: 'Staff pick the exact plan that fits their body, gear, and starting point, from Home & Gym Beginner tracks and Desk Mobility to Strength & Running, Couch to 5K, and Strong for Life 60+. Every plan includes workouts, automated weekly check-ins, and straightforward nutrition and training guides.',
  },
  {
    icon: Users,
    title: 'Private Company Community & Weekly Q&A',
    copy: 'Your business gets its own private space inside the WRK Health App. Every week I jump in to answer staff questions directly, drop on-demand video workshops, and run quarterly team challenges that bring office, field, and remote branches together.',
  },
  {
    icon: BarChart3,
    title: 'Clear Team Numbers, Strict Staff Privacy',
    copy: 'You get a simple monthly summary showing how many staff have joined, how active they are, and which programmes they are using, so you can compare it against your sick-leave numbers each quarter. Managers never see individual weights, photos, or personal notes.',
  },
];

const MONTHLY_SUMMARY_METRICS = [
  { label: 'Staff Joined', value: '76%' },
  { label: 'Weekly Active', value: '64%' },
  { label: 'Most Popular Track', value: 'Field Strength (42%)' },
  { label: 'Individual Health Data Shared', value: 'Zero' },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 'Step 1',
    title: 'Join in 15 minutes',
    copy: 'Staff sign up to your private company hub in the WRK Health App using one link or QR code and complete a quick baseline check on their energy, work pattern, and current fitness level.',
  },
  {
    step: 'Step 2',
    title: 'Pick a plan that fits',
    copy: 'Employees choose a realistic 20 to 30 minute programme, 3x per week (gym, living room, or site-friendly), with automated weekly messages and simple nutrition guides built in.',
  },
  {
    step: 'Step 3',
    title: 'Stay backed by a real coach',
    copy: 'Weekly Q&A inside your private company feed, on-demand video workshops, and quarterly team challenges keep people consistent across cities and shifts.',
  },
  {
    step: 'Step 4',
    title: 'See how the team is tracking',
    copy: 'Receive a simple monthly summary showing team sign-ups, weekly activity, and top Q&A topics, with zero extra work for you.',
  },
];

const PILOT_CHECKLIST = [
  'Fast self-serve sign-up for all staff, including new starters during the pilot',
  'Full access to the WRK Programme Library in the WRK Health App (beginner to advanced, home or gym)',
  'Automated weekly coaching messages, training guides, and nutrition docs inside every plan',
  'Private company-only community space with weekly coach Q&A',
  'Quarterly team challenge to keep momentum high across departments',
  '1 x launch video workshop pinned inside your company community (on-demand for all shifts, locations, and new starters)',
  'Simple monthly team activity summary to compare against your sick-leave trends',
  'One GST invoice, one point of contact, zero chasing staff',
];

const LAUNCH_PACK_ITEMS = [
  'A copy-and-paste All-Staff Launch Email & Teams/Slack message',
  'A printable Breakroom & Depot QR Poster (so field and warehouse staff can join in 60 seconds without needing a work email)',
  'A 1-page Business Case Summary if you need quick sign-off from leadership',
];

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Typical Cost',
    gym: '$65 to $105+ / staff / month',
    eap: '$4 to $8 / staff / month (reactive only)',
    wrk: '$8.65 to $15.00 / staff / month ($2.00-$3.50/wk)',
  },
  {
    criterion: 'Who actually uses it',
    gym: 'The already-fit 15-20%',
    eap: 'Staff already in crisis',
    wrk: 'Beginners to regular trainers across office & field',
  },
  {
    criterion: 'Guidance & Structure',
    gym: 'None, left to figure it out alone',
    eap: 'Short-term counselling only',
    wrk: 'Step-by-step plans, weekly check-ins & nutrition guides',
  },
  {
    criterion: 'Accountability & Community',
    gym: 'Zero',
    eap: 'Zero',
    wrk: 'Private company community, weekly Q&A & quarterly challenges',
  },
  {
    criterion: 'Multi-Site & Team Visibility',
    gym: 'Local only; swipe-card stats at best',
    eap: 'Broad annual usage %',
    wrk: 'Works anywhere; simple monthly team activity summary',
  },
];

const CORPORATE_FAQS: CorporateFaq[] = [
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
      'Yes. Everything runs inside the WRK Health App, with weekly Q&A, on-demand video workshops pinned inside your company community page, and self-paced programmes, so teams in Christchurch, Auckland, Sydney, or London get the exact same experience.',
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

const formatNzd = (amount: number): string => {
  const absFormatted = new Intl.NumberFormat('en-NZ', {
    style: 'currency',
    currency: 'NZD',
    maximumFractionDigits: 0,
  }).format(Math.abs(Math.round(amount)));
  return amount < 0 ? `-${absFormatted}` : absFormatted;
};

export const Corporate: React.FC = () => {
  const [staffCountInput, setStaffCountInput] = useState<number>(60);
  const [sickDaysPerYear, setSickDaysPerYear] = useState<number>(6.7);
  const [costPerSickDay, setCostPerSickDay] = useState<number>(400);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [hubPreviewFailed, setHubPreviewFailed] = useState(false);

  // Discovery call form state
  const [name, setName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [staffBand, setStaffBand] = useState('50-99');
  const [primaryFocus, setPrimaryFocus] = useState('Reducing sick days / absenteeism');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // 2027 Introductory Rates
  const monthlyRate =
    staffCountInput >= 250
      ? 8.65
      : staffCountInput >= 100
      ? 10.8
      : staffCountInput >= 50
      ? 13.0
      : 15.0;
  const weeklyRate =
    staffCountInput >= 250
      ? 2.0
      : staffCountInput >= 100
      ? 2.5
      : staffCountInput >= 50
      ? 3.0
      : 3.5;

  const currentAnnualAbsenceCost = staffCountInput * sickDaysPerYear * costPerSickDay;
  const valueOfOneDaySaved = staffCountInput * costPerSickDay;
  const annualProgramInvestment = staffCountInput * monthlyRate * 12;
  const netAnnualGain = valueOfOneDaySaved - annualProgramInvestment;

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDiscoverySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = workEmail.trim();
    const cleanCompany = company.trim();

    if (!cleanName || !cleanCompany || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormStatus('error');
      setFormError('Please enter your name, a valid work email, and your company name.');
      return;
    }

    setFormStatus('submitting');
    setFormError('');

    const messageSummary = [
      'Corporate Health & Performance Program - 15-min Discovery Call Request',
      `Company: ${cleanCompany}`,
      `Staff count: ${staffBand}`,
      `Primary focus: ${primaryFocus}`,
      `ROI Calculator Snapshot: ${staffCountInput} staff | ${sickDaysPerYear.toFixed(1)} sick days/yr | $${costPerSickDay}/day | Est. net annual gain (1 day saved): ${formatNzd(netAnnualGain)}`,
    ].join('\n');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: '',
          interest: `Corporate Health & Performance Program (${primaryFocus})`,
          referralSource: `Corporate Wellness Landing Page (/corporate-wellness) | Company: ${cleanCompany} | Staff: ${staffBand}`,
          message: messageSummary,
        }),
      });

      if (!response.ok) {
        throw new Error(
          'Unable to send your booking request right now. Please email info@wrkpersonaltraining.co.nz directly.'
        );
      }

      trackEvent('corporate_discovery_call', {
        event_category: 'corporate_lead',
        staff_band: staffBand,
        primary_focus: primaryFocus,
      });

      setFormStatus('success');
    } catch (err: any) {
      setFormStatus('error');
      setFormError(
        err?.message ||
          'Something went wrong sending your request. Please email info@wrkpersonaltraining.co.nz.'
      );
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#18181B] font-sans text-[17px] leading-relaxed selection:bg-[#1E3B2F] selection:text-[#FAF8F5]">
      <SeoHead
        title="Corporate Wellness NZ | WRK Workplace Health & Performance"
        description="A personal trainer in every employee's pocket. Less sick leave, more energy. 12-week corporate wellness pilot delivered via the WRK Health App for teams of 15 to 300+ staff."
      />

      {/* 1. HERO BANNER */}
      <section
        id="top"
        className="relative bg-[#1E3B2F] text-[#FFFFFF] overflow-hidden pt-24 pb-14 md:pt-32 md:pb-20 px-4 sm:px-6 lg:px-8"
      >
        {!heroImgFailed && (
          <img
            src="/images/banner-coaching.jpg"
            alt="Coach guiding strength training movement mechanics inside the WRK Personal Training studio"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-35 z-0"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1E3B2F]/95 via-[#1E3B2F]/85 to-[#1E3B2F]/70 z-10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-20 max-w-5xl mx-auto">
          <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#C6E24A] mb-4">
            CORPORATE WELLNESS NZ · WRK HEALTH APP
          </p>

          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-[3.5rem] text-[#FFFFFF] leading-[1.08] tracking-tight text-balance max-w-4xl mb-6">
            Corporate Wellness That Staff Actually Use.
          </h1>

          <p className="text-[17px] sm:text-lg text-[#FAF8F5]/90 max-w-2xl leading-relaxed mb-8">
            A personal trainer in every employee's pocket, helping NZ teams cut sick leave and boost energy.
          </p>

          <div className="mb-4">
            <button
              type="button"
              onClick={() => scrollToSection('discovery-call')}
              className="bg-[#C6E24A] text-[#18181B] hover:brightness-95 font-bold text-base px-7 py-4 rounded-lg transition-all shadow-sm inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
            >
              Book a 15-min Discovery Call
              <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
            </button>
          </div>

          <p className="text-sm font-medium text-[#FAF8F5]/90">
            12-week pilot available. One GST invoice. No gym needed.
          </p>
        </div>
      </section>

      {/* 2. PAIN SECTION */}
      <section className="bg-[#1E3B2F] border-t border-[#FAF8F5]/15 text-[#FAF8F5] py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#162C22]/90 border border-[#FAF8F5]/15 rounded-xl p-5 sm:p-6 mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[15px] sm:text-base text-[#FAF8F5]/90 leading-relaxed">
                Your team gets full access to practical training and habit programmes in the WRK Health App, matched to where they are starting, plus a private company community with weekly coach Q&amp;A and quarterly on-demand video workshops. Private for staff. Simple for you.
              </p>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/80 tabular-nums">
                <span className="font-medium text-[#FFFFFF]">
                  6.7 sick days per NZ employee in 2024
                </span>{' '}
                |{' '}
                <span className="font-medium text-[#FFFFFF]">
                  7.5 days for manual workers
                </span>{' '}
                |{' '}
                <span className="font-medium text-[#FFFFFF]">
                  $1,319 median direct cost per employee
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FFFFFF]/15 border border-[#FAF8F5]/30 hover:border-[#FAF8F5]/60 font-semibold text-sm px-5 py-3 rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap cursor-pointer shrink-0"
            >
              See How The 12-Week Pilot Works
            </button>
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-[2.65rem] text-[#FAF8F5] leading-[1.12] tracking-tight text-balance mb-4">
            Sick days are your biggest hidden cost.
          </h2>
          <p className="text-[17px] sm:text-lg text-[#FAF8F5]/85 max-w-3xl leading-relaxed mb-10">
            It is not just the wages. It is the overtime, the cover, the rescheduling, and the good people left picking up the slack.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {PAIN_CARDS.map((card) => (
              <div
                key={card.stat}
                className="bg-[#162C22] border border-[#FAF8F5]/15 rounded-xl p-6 sm:p-7"
              >
                <p className="font-serif font-bold text-3xl sm:text-4xl text-[#C6E24A] tabular-nums mb-3">
                  {card.stat}
                </p>
                <p className="text-[15px] sm:text-base text-[#FAF8F5]/90 leading-relaxed">
                  {card.copy}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[17px] text-[#FAF8F5]/90 leading-relaxed max-w-4xl">
            Office staff get run down from desk stiffness, stress, and sitting all day. Field and trade staff get worn down from physical load, shift fatigue, and niggles that turn into strains, sprains, and lost-time injuries. A generic gym membership or a 4-week step challenge ignores where people are actually starting. That is why most staff stop using them by week 3.
          </p>
        </div>
      </section>

      {/* 3. SOLUTION SECTION + VISUAL PREVIEW SHOWCASE */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-10">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#18181B] leading-[1.12] tracking-tight text-balance mb-3.5">
              One platform. Every starting point. Every location.
            </h2>
            <p className="text-[17px] sm:text-lg text-[#52525B] leading-relaxed">
              Real coaching and structured plans, built by a Kiwi trainer with 20+ years on the gym floor.
            </p>
            <div className="mt-4 bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl px-4 py-3.5 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1E3B2F] shrink-0 mt-0.5" />
              <p className="text-[15px] sm:text-base font-medium text-[#18181B] leading-relaxed">
                Built to support both attendance and Health &amp; Safety: stronger, better-recovered staff mean fewer preventable strains, sharper focus on shift, and proactive support for stress and burnout.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SOLUTION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-6 sm:p-7 shadow-xs flex flex-col"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#FAF8F5] border border-[#E4E4E7] text-[#1E3B2F] flex items-center justify-center mb-5 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans font-bold text-xl text-[#18181B] mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[16px] text-[#52525B] leading-relaxed">
                    {pillar.copy}
                  </p>
                </div>
              );
            })}
          </div>

          {/* VISUAL PREVIEW SHOWCASE */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mt-10">
            {/* Left Card: What Your Staff See on Their Phone */}
            <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF8F5] border border-[#E4E4E7] text-[#1E3B2F] flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-[#18181B]">
                    What Your Staff See on Their Phone
                  </h3>
                </div>

                {/* Real WRK Health App Daily Hub Preview */}
                <div className="bg-[#FAF8F5] rounded-2xl p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#1E3B2F]">
                        WRK Health App
                      </p>
                      <p className="text-sm font-semibold text-[#18181B]">
                        Daily Hub, Workouts &amp; Wearable Sync
                      </p>
                    </div>
                    <span className="text-xs font-bold bg-[#C6E24A] text-[#18181B] px-2.5 py-1 rounded-md">
                      Ready to start
                    </span>
                  </div>

                  <div className="rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#E4E4E7] aspect-[4/3]">
                    {hubPreviewFailed ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                        <Smartphone className="w-7 h-7 text-[#1E3B2F]/60 mb-2" />
                        <p className="text-sm font-semibold text-[#18181B]">
                          {APP_SCREENS['daily-hub'].title}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={APP_SCREENS['daily-hub'].src}
                        alt={APP_SCREENS['daily-hub'].alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setHubPreviewFailed(true)}
                        className="w-full h-full object-contain block p-2"
                      />
                    )}
                  </div>

                  <div className="bg-[#1E3B2F] text-[#FAF8F5] rounded-xl p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#C6E24A] mb-1.5">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Private Company Community · Weekly Q&amp;A</span>
                    </div>
                    <p className="text-sm font-semibold text-[#FFFFFF] mb-1">
                      Hayden Richards (Coach)
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#FAF8F5]/85 leading-relaxed">
                      "Good question on lower-back stiffness after long drives on the road. Try the 6-minute hip hinge warm-up before Tuesday's session and swap heavy deadlifts for goblet squats this week."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: What You Get Each Month */}
            <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF8F5] border border-[#E4E4E7] text-[#1E3B2F] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-[#18181B]">
                    What You Get Each Month
                  </h3>
                </div>

                <p className="text-[15px] text-[#52525B] leading-relaxed mb-6">
                  One clean executive summary each month showing team sign-ups and activity trends, with zero individual health records exposed.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                  {MONTHLY_SUMMARY_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-[#FAF8F5] rounded-xl p-4"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1.5">
                        {metric.label}
                      </p>
                      <p className="font-serif font-bold text-xl sm:text-2xl text-[#1E3B2F] tabular-nums leading-snug">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1E3B2F] text-[#FAF8F5] rounded-xl p-4 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#C6E24A] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#FAF8F5]/90 leading-relaxed">
                  <strong>Sample Quarterly Note:</strong> Field &amp; Depot teams accounted for 42% of active sessions. Top Q&amp;A themes: shift-work sleep habits and shoulder mobility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-24 py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-y border-[#E4E4E7] bg-[#FFFFFF]"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#18181B] leading-[1.12] tracking-tight mb-10">
            How it works in 12 weeks
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#FAF8F5] border border-[#E4E4E7] rounded-xl p-6 flex flex-col"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E3B2F] mb-2 block">
                  {item.step}
                </span>
                <h3 className="font-sans font-bold text-lg text-[#18181B] mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#52525B] leading-relaxed">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-12 border-t border-[#E4E4E7]">
            <AppPreviewStrip
              eyebrow="INSIDE THE WRK HEALTH APP"
              title="Practical tools staff actually open"
              subtitle="Built for office desks, site vehicles, and shift rosters alike. Clear programmes, daily habit check-ins, and straightforward meal guides in one place."
              items={getAppScreens(['programme-library', 'habits-macros', 'nutrition-plans'])}
              columns={3}
              variant="corporate"
            />
          </div>
        </div>
      </section>

      {/* 5. WHAT YOU GET + 15-MINUTE LAUNCH PACK */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#18181B] leading-[1.12] tracking-tight mb-2">
            What your business gets in the pilot
          </h2>

          <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-6 sm:p-8 shadow-xs">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {PILOT_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px] text-[#18181B]">
                  <span className="w-5 h-5 rounded-full bg-[#C6E24A] text-[#18181B] flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Highlighted Box: The 15-Minute Launch Pack - Done For You */}
          <div className="bg-[#1E3B2F] text-[#FAF8F5] rounded-2xl p-6 sm:p-8 shadow-xs">
            <h3 className="font-serif font-bold text-2xl sm:text-[1.65rem] text-[#FFFFFF] leading-snug mb-2">
              The 15-Minute Launch Pack - Done For You
            </h3>
            <p className="text-[16px] text-[#FAF8F5]/90 leading-relaxed mb-5">
              You do not need to build anything or explain the app to your team. On Day 1 we hand you:
            </p>
            <ul className="space-y-3">
              {LAUNCH_PACK_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px] text-[#FAF8F5]">
                  <span className="w-5 h-5 rounded-full bg-[#C6E24A] text-[#18181B] flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE ROI CALCULATOR */}
      <section
        id="roi-calculator"
        className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] border-y border-[#E4E4E7]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-10">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#18181B] leading-[1.12] tracking-tight mb-3.5">
              What is 1 fewer sick day worth to you?
            </h2>
            <p className="text-[17px] sm:text-lg text-[#52525B] leading-relaxed">
              The $197 per day figure in national data covers base wages only. Once you add temp cover, overtime, and lost work, one sick day usually costs $350 to $550.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-xs space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sliders (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="corp-staff-slider"
                      className="text-sm font-semibold text-[#18181B]"
                    >
                      Eligible staff
                    </label>
                    <span className="font-bold text-base text-[#1E3B2F] tabular-nums bg-[#FFFFFF] border border-[#E4E4E7] px-3 py-1 rounded-md">
                      {staffCountInput} staff
                    </span>
                  </div>
                  <input
                    id="corp-staff-slider"
                    type="range"
                    min={15}
                    max={300}
                    step={1}
                    value={staffCountInput}
                    onChange={(e) => setStaffCountInput(Number(e.target.value))}
                    className="w-full accent-[#1E3B2F] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[#52525B] mt-1 tabular-nums">
                    <span>15</span>
                    <span>150</span>
                    <span>300</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="corp-sickdays-slider"
                      className="text-sm font-semibold text-[#18181B]"
                    >
                      Current sick days per person / year
                    </label>
                    <span className="font-bold text-base text-[#1E3B2F] tabular-nums bg-[#FFFFFF] border border-[#E4E4E7] px-3 py-1 rounded-md">
                      {sickDaysPerYear.toFixed(1)} days
                    </span>
                  </div>
                  <input
                    id="corp-sickdays-slider"
                    type="range"
                    min={3.0}
                    max={10.0}
                    step={0.1}
                    value={sickDaysPerYear}
                    onChange={(e) => setSickDaysPerYear(Number(e.target.value))}
                    className="w-full accent-[#1E3B2F] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[#52525B] mt-1 tabular-nums">
                    <span>3.0</span>
                    <span>6.7 (NZ avg)</span>
                    <span>10.0</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="corp-daycost-slider"
                      className="text-sm font-semibold text-[#18181B]"
                    >
                      True cost per sick day
                    </label>
                    <span className="font-bold text-base text-[#1E3B2F] tabular-nums bg-[#FFFFFF] border border-[#E4E4E7] px-3 py-1 rounded-md">
                      ${costPerSickDay} / day
                    </span>
                  </div>
                  <input
                    id="corp-daycost-slider"
                    type="range"
                    min={200}
                    max={800}
                    step={25}
                    value={costPerSickDay}
                    onChange={(e) => setCostPerSickDay(Number(e.target.value))}
                    className="w-full accent-[#1E3B2F] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[#52525B] mt-1 tabular-nums">
                    <span>$200</span>
                    <span>$400</span>
                    <span>$800</span>
                  </div>
                </div>
              </div>

              {/* Output Cards (7 cols) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2">
                    Current annual cost of absence
                  </p>
                  <p className="font-serif font-bold text-3xl text-[#18181B] tabular-nums">
                    {formatNzd(currentAnnualAbsenceCost)}
                  </p>
                  <p className="text-xs text-[#52525B] mt-1.5 tabular-nums">
                    {staffCountInput} staff x {sickDaysPerYear.toFixed(1)} days x ${costPerSickDay}/day
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2">
                    Value of saving 1 sick day per person
                  </p>
                  <p className="font-serif font-bold text-3xl text-[#18181B] tabular-nums">
                    {formatNzd(valueOfOneDaySaved)}
                  </p>
                  <p className="text-xs text-[#52525B] mt-1.5 tabular-nums">
                    {staffCountInput} staff x ${costPerSickDay}/day
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2">
                    Annual program investment
                  </p>
                  <p className="font-serif font-bold text-3xl text-[#18181B] tabular-nums">
                    {formatNzd(annualProgramInvestment)}
                  </p>
                  <p className="text-xs font-medium text-[#1E3B2F] mt-1.5 tabular-nums">
                    Applied tier rate: ${monthlyRate.toFixed(2)}/staff/mo (${weeklyRate.toFixed(2)}/wk)
                  </p>
                </div>

                <div className="bg-[#1E3B2F] text-[#FAF8F5] border border-[#1E3B2F] rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]/80 mb-2">
                      Net annual gain if 1 day saved
                    </p>
                    <p className="font-serif font-bold text-3xl text-[#FAF8F5] tabular-nums">
                      {netAnnualGain >= 0 ? `+${formatNzd(netAnnualGain)}` : formatNzd(netAnnualGain)}
                    </p>
                  </div>
                  <div className="mt-3">
                    <span className="inline-flex items-center bg-[#C6E24A] text-[#18181B] text-xs font-bold px-2.5 py-1 rounded-md tabular-nums">
                      {netAnnualGain >= 0 ? 'Positive ROI at 1 day saved' : 'Adjust staff or day cost'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed border-t border-[#E4E4E7] pt-5">
              At $2.00 to $3.50 per employee per week, preventing less than half a sick day per person per year pays for the entire program, before counting lower turnover, fewer niggles, and better energy on the job.
            </p>
          </div>
        </div>
      </section>

      {/* 7. PILOT OFFER + PRICING */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-10">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#18181B] leading-[1.12] tracking-tight text-balance mb-3.5">
              Start with a 12-week pilot. See it work first.
            </h2>
            <p className="text-[17px] sm:text-lg text-[#52525B] leading-relaxed">
              Less than a flat white per employee per week, and roughly 80% less than subsidised gym memberships that go unused.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mb-6">
            {/* Pilot Card - Most Popular */}
            <div className="bg-[#FFFFFF] border-2 border-[#1E3B2F] rounded-2xl p-7 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center bg-[#C6E24A] text-[#18181B] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
                    Most Popular
                  </span>
                </div>

                <h3 className="font-serif font-bold text-2xl sm:text-[1.75rem] text-[#18181B] leading-tight mb-2">
                  12-Week Team Pilot (15 to 60 staff)
                </h3>

                <p className="text-xl font-bold text-[#1E3B2F] tabular-nums mb-1.5">
                  From $1,490 + GST flat
                </p>

                <p className="text-sm font-medium text-[#52525B] tabular-nums mb-3">
                  $1,490 + GST for 15-35 staff | $2,250 + GST for 36-60 staff
                </p>

                <p className="text-sm font-semibold text-[#1E3B2F] bg-[#FAF8F5] border border-[#E4E4E7] rounded-lg px-3.5 py-2 mb-4">
                  Easy sign-off: no 12-month lock-in or board approval needed to test.
                </p>

                <p className="text-[16px] text-[#52525B] leading-relaxed mb-6">
                  Includes full staff onboarding via link or QR poster, complete programme library in the WRK Health App, private company community with weekly Q&amp;A, on-demand launch video workshop, and 3 monthly team summaries. Setup fee ($500) waived when you continue.
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('discovery-call')}
                className="w-full bg-[#C6E24A] text-[#18181B] hover:brightness-95 font-bold text-base px-6 py-4 rounded-lg transition-all shadow-sm inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
              >
                Book a 15-min Discovery Call
                <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
              </button>
            </div>

            {/* Core Card */}
            <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-7 sm:p-8 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="font-serif font-bold text-2xl sm:text-[1.75rem] text-[#18181B] leading-tight mb-2 mt-1">
                  Ongoing Company-Wide Rollout
                </h3>

                <p className="text-xl font-bold text-[#1E3B2F] tabular-nums mb-4">
                  From $2.00 to $3.50 per employee / week + GST
                </p>

                <p className="text-[16px] text-[#52525B] leading-relaxed">
                  ($8.65 to $15.00/month based on team size, minimum 15 staff, billed quarterly). Includes full programme library, weekly community Q&amp;A, quarterly team challenges, quarterly on-demand video workshops uploaded straight to your community hub, and monthly team summaries across all locations.
                </p>
              </div>
            </div>
          </div>

          {/* Dedicated Horizontal Executive Add-On Card */}
          <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-6 sm:p-7 shadow-xs mb-6">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#18181B] leading-snug mb-2">
              Optional Add-On: WRK Executive &amp; Leadership Coaching ($250 + GST / month per leader)
            </h3>
            <p className="text-[16px] text-[#52525B] leading-relaxed">
              For business owners, senior leaders, or key return-to-work staff who want 1-on-1 custom coaching alongside the team rollout. Includes a 30-minute 1-on-1 baseline call, 100% tailored training built around travel and work hours, personal nutrition targets, fortnightly video check-ins, and direct priority messaging in the WRK Health App. Billed on the same company invoice.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-5 sm:p-6 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#1E3B2F] shrink-0 mt-1" />
            <p className="text-[15px] sm:text-base text-[#18181B] leading-relaxed">
              <strong>Pilot Promise:</strong> If fewer than 60% of your team join the app after week 2, we run a free re-launch push for your staff at no extra cost.
            </p>
          </div>
        </div>
      </section>

      {/* 8. COMPARISON TABLE */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] border-y border-[#E4E4E7]">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#18181B] leading-[1.12] tracking-tight mb-10">
            Why this works when gym memberships and EAPs sit unused
          </h2>

          {/* Desktop 4-Column Comparison Grid */}
          <div className="hidden md:block border border-[#E4E4E7] rounded-2xl overflow-hidden shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E4E4E7]">
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#52525B] w-1/5">
                    Comparison
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[#18181B] w-[26%]">
                    Subsidised Gym
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[#18181B] w-[26%]">
                    Standard EAP
                  </th>
                  <th className="py-4 px-5 text-sm font-bold bg-[#1E3B2F] text-[#FAF8F5] w-[28%]">
                    WRK Corporate Program
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion} className="border-b border-[#E4E4E7] last:border-0">
                    <td className="py-4 px-5 text-sm font-bold text-[#18181B] align-top bg-[#FAF8F5]/50">
                      {row.criterion}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#52525B] align-top tabular-nums">
                      {row.gym}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#52525B] align-top tabular-nums">
                      {row.eap}
                    </td>
                    <td className="py-4 px-5 text-sm font-semibold text-[#18181B] bg-[#C6E24A]/20 align-top tabular-nums">
                      {row.wrk}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Comparison Stack */}
          <div className="md:hidden space-y-4">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.criterion}
                className="bg-[#FAF8F5] border border-[#E4E4E7] rounded-xl p-5 space-y-3"
              >
                <h3 className="font-sans font-bold text-base text-[#18181B] border-b border-[#E4E4E7] pb-2">
                  {row.criterion}
                </h3>
                <div className="space-y-2 text-sm tabular-nums">
                  <div>
                    <span className="font-semibold text-[#52525B] block text-xs uppercase tracking-wider">
                      Subsidised Gym
                    </span>
                    <p className="text-[#52525B]">{row.gym}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-[#52525B] block text-xs uppercase tracking-wider">
                      Standard EAP
                    </span>
                    <p className="text-[#52525B]">{row.eap}</p>
                  </div>
                  <div className="bg-[#1E3B2F] text-[#FAF8F5] rounded-lg p-3">
                    <span className="font-semibold text-[#C6E24A] block text-xs uppercase tracking-wider">
                      WRK Corporate Program
                    </span>
                    <p className="font-medium mt-0.5">{row.wrk}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#18181B] leading-[1.12] tracking-tight mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-5 sm:p-8 shadow-xs">
            {CORPORATE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#E4E4E7] last:border-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                  >
                    <span className="font-sans font-bold text-base sm:text-lg text-[#18181B] group-hover:opacity-75 transition-opacity pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-[#1E3B2F] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-96 opacity-100 pb-5' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[16px] text-[#52525B] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA SECTION */}
      <section
        id="discovery-call"
        className="scroll-mt-24 bg-[#1E3B2F] text-[#FAF8F5] py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#FAF8F5] leading-[1.12] tracking-tight">
              Want to see how a 12-week pilot would look for your team?
            </h2>
            <p className="text-[17px] text-[#FAF8F5]/85 leading-relaxed">
              Book a quick 15-minute chat. We will look at your team mix, your locations, and your sick-day numbers to see if a pilot makes sense. No pressure, and no 12-month lock-in to start.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] text-[#18181B] rounded-2xl p-6 sm:p-8 border border-[#E4E4E7] shadow-lg">
            {formStatus === 'success' ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#C6E24A] text-[#18181B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-[#18181B]">
                  Discovery call request received.
                </h3>
                <p className="text-[16px] text-[#52525B] leading-relaxed max-w-md mx-auto">
                  Thanks, {name}. Hayden will follow up with you at {workEmail} shortly to lock in a quick 15-minute time for {company}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDiscoverySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="corp-name"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="corp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#E4E4E7] bg-[#FAF8F5] text-[#18181B] text-base focus:outline-none focus:ring-2 focus:ring-[#1E3B2F]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="corp-email"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="corp-email"
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="you@company.co.nz"
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#E4E4E7] bg-[#FAF8F5] text-[#18181B] text-base focus:outline-none focus:ring-2 focus:ring-[#1E3B2F]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="corp-company"
                    className="block text-sm font-semibold text-[#18181B] mb-1.5"
                  >
                    Company
                  </label>
                  <input
                    id="corp-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organisation name"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#E4E4E7] bg-[#FAF8F5] text-[#18181B] text-base focus:outline-none focus:ring-2 focus:ring-[#1E3B2F]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="corp-staff-band"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Staff count
                    </label>
                    <select
                      id="corp-staff-band"
                      value={staffBand}
                      onChange={(e) => setStaffBand(e.target.value)}
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#E4E4E7] bg-[#FAF8F5] text-[#18181B] text-base focus:outline-none focus:ring-2 focus:ring-[#1E3B2F]"
                    >
                      <option value="15-49">15-49</option>
                      <option value="50-99">50-99</option>
                      <option value="100-199">100-199</option>
                      <option value="200+">200+</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="corp-primary-focus"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Primary focus
                    </label>
                    <select
                      id="corp-primary-focus"
                      value={primaryFocus}
                      onChange={(e) => setPrimaryFocus(e.target.value)}
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#E4E4E7] bg-[#FAF8F5] text-[#18181B] text-base focus:outline-none focus:ring-2 focus:ring-[#1E3B2F]"
                    >
                      <option value="Reducing sick days / absenteeism">
                        Reducing sick days / absenteeism
                      </option>
                      <option value="Multi-site / hybrid team engagement">
                        Multi-site / hybrid team engagement
                      </option>
                      <option value="Field fatigue & physical resilience">
                        Field fatigue &amp; physical resilience
                      </option>
                      <option value="H&S wellbeing initiative">
                        H&amp;S wellbeing initiative
                      </option>
                    </select>
                  </div>
                </div>

                {formStatus === 'error' && formError && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-[#C6E24A] text-[#18181B] hover:brightness-95 font-bold text-base px-6 py-4 rounded-lg transition-all shadow-sm inline-flex items-center justify-center cursor-pointer disabled:opacity-60"
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending request...
                    </>
                  ) : (
                    <>
                      Book My 15-min Discovery Call
                      <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
                    </>
                  )}
                </button>

                <p className="text-xs text-[#52525B] text-center pt-1">
                  Capped at 2 new pilot companies per quarter to keep weekly coaching quality high.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. CORPORATE ATTRIBUTION & PRIVACY BAR */}
      <section className="bg-[#18181B] text-[#FAF8F5] py-8 px-4 sm:px-6 lg:px-8 border-t border-[#FAF8F5]/10">
        <div className="max-w-5xl mx-auto space-y-2.5 text-sm">
          <p className="font-medium text-[#FAF8F5]">
            WRK Personal Training - Corporate Health &amp; Performance | Hayden Richards | Christchurch, New Zealand |{' '}
            <Link to="/" className="underline hover:text-[#C6E24A] transition-colors">
              wrkpersonaltraining.co.nz
            </Link>
          </p>
          <p className="text-[#FAF8F5]/75 leading-relaxed">
            Scope &amp; Privacy: Non-clinical strength, conditioning &amp; habit coaching. Individual staff health data stays strictly private; employer reporting is anonymised.
          </p>
        </div>
      </section>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div
        role="region"
        aria-label="Corporate discovery call action"
        className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-[#FAF8F5]/95 backdrop-blur border-t border-[#E4E4E7] px-4 py-2.5 shadow-lg"
      >
        <button
          type="button"
          onClick={() => scrollToSection('discovery-call')}
          className="w-full bg-[#C6E24A] text-[#18181B] hover:brightness-95 font-bold text-sm px-5 py-3 rounded-lg transition-all shadow-sm inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
        >
          Book a 15-min Discovery Call
          <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
        </button>
      </div>
    </div>
  );
};
