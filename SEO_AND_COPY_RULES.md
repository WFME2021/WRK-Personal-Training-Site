# WRK Personal Training - SEO, Hero Banner & Copy Rules (`wrkpersonaltraining.co.nz`)

This document is the single source of truth for hero architecture, semantic HTML, SEO metadata, URL canonicalisation, and brand/legal copy standards across all 30 routes on `wrkpersonaltraining.co.nz`.

---

## 1. Strict Hero Banner Architecture (All Pages)

Every page hero above the fold must be uncluttered, scannable, and capped at **35 to 45 words total**. Multi-paragraph explanations, secondary buttons, check-bullet lists, stat cards, and floating pills belong in **Section 2** below the fold, never inside the hero.

Every hero must render **strictly these 4 elements**:
1. **Eyebrow Tag**: Uppercase, wide letter-spacing, Citron/Lime `#C6E24A` accent styling (`text-[#C6E24A]`).
2. **Single Semantic `<h1>` Tag**: One `<h1>` per page containing the assigned target keyword naturally.
3. **Subheadline**: Clean sans-serif, maximum 20 words, concise enough to wrap cleanly to at most 2 lines on mobile.
4. **Primary Action + Micro-Trust**: Exactly one high-contrast Primary CTA button (`#C6E24A` Citron fill with dark forest ink) plus one single-line micro-trust statement underneath.

---

## 2. Brand, Legal & Tone Rules

- **New Zealand English Only**: Always use NZ spelling (`optimise`, `personalised`, `individualised`, `fibre`, `kilograms`, `programmes`, `practice` vs `practise` accurately).
- **Zero Em Dashes (`—`)**: Never use em dashes anywhere in copy, titles, meta descriptions, FAQs, or schema descriptions. Use commas `,` or standard hyphens `-` instead.
- **Strictly Non-Clinical Coaching Scope**:
  - WRK Personal Training provides exercise coaching, strength conditioning, and practical everyday food and habit guidance.
  - Never imply medical care, clinical diagnosis, prescribing, or clinical nutrition/dietetic therapy.
  - Remove clinical-sounding labels (e.g., use `strict confidentiality` instead of `clinical privacy`, `1-on-1 Coaching Review` instead of `Clinical Triage`, `Fit & Coaching Scope` instead of `Fit & Clinical Scope`).
  - Keep clear non-medical disclaimers alongside calculators, assessments, and healthcare referrer pages stating that all medical decisions remain with the client's GP or prescribing clinician.
- **No Public 1:1 Pricing**: Never publish per-session pricing for 1-on-1 studio or online coaching anywhere on the website. (Fixed-price digital app toolkits, cohort intakes, self-guided plans, and corporate pilot tiers are priced transparently.)

---

## 3. Canonical URLs & 301 Redirects

Do not duplicate pages under two URLs or index deprecated aliases in `sitemap.xml` or `prerender.ts`. All internal `<Link>` targets across navigation, footer, cards, and interactive tools must point directly to the canonical URLs:

| Deprecated Alias | 301 Redirect Target (Canonical) |
| :--- | :--- |
| `/studio` | `/personal-training` |
| `/online` | `/online-coaching` |
| `/glp1-toolkit` | `/toolkit` |
| `/articles` | `/blog` |
| `/articles/:slug` | `/blog/:slug` |
| `/glp1` | `/glp-1` |
| `/corporate` | `/corporate-wellness` |
| `/workplace-wellness-program-nz` | `/corporate-wellness` |
| `/referrers`, `/clinicians`, `/healthcare` | `/for-referrers` |

---

## 4. Target Keyword & Route Matrix (30 Canonical Routes)

### Primary Pages (20 Routes)

| Route | Component File | Target Keyword | Meta Title |
| :--- | :--- | :--- | :--- |
| `/` | `pages/Home.tsx` | Personal Training Christchurch | `WRK Personal Training \| Addington Christchurch & Online Coaching` |
| `/personal-training` | `pages/PersonalTraining.tsx` | Personal Trainer Christchurch | `Personal Trainer Christchurch \| Quiet Addington Coaching \| WRK` |
| `/online-coaching` | `pages/OnlineCoaching.tsx` + `OnlineCoachingClient.tsx` | Online Personal Training NZ | `Online Personal Training NZ \| 1:1 Strength Coaching \| WRK` |
| `/coaching` | `pages/Programs.tsx` | 1:1 Personal Coaching | `1:1 Personal Coaching \| Studio & Online \| WRK Personal Training` |
| `/programs` | `pages/Programs.tsx` | WRK Training Programmes | `Training Programmes \| 1:1 & App Plans \| WRK Personal Training` |
| `/glp-1` | `pages/Glp1Hub.tsx` | GLP-1 Strength Training | `GLP-1 Strength Training & Muscle Support \| WRK Personal Training` |
| `/toolkit` | `pages/Toolkit.tsx` | GLP-1 Workout Toolkit | `GLP-1 Workout Toolkit ($29 NZD) \| WRK Training App` |
| `/corporate-wellness` | `pages/Corporate.tsx` | Corporate Wellness Christchurch | `Corporate Wellness Christchurch & NZ \| 12-Week Team Pilot \| WRK` |
| `/for-referrers` | `pages/ForReferrers.tsx` | Exercise Referral Partner | `Exercise Referral Partner for Clinicians \| WRK Personal Training` |
| `/summer-momentum` | `pages/SummerMomentum.tsx` | GLP-1 Summer Training Plan | `GLP-1 Summer Training Plan \| 6-Week Intake \| WRK` |
| `/book` | `pages/Contact.tsx` | Book Personal Training Intro Chat | `Book Personal Training Intro Chat \| WRK Christchurch & Online` |
| `/contact` | `pages/Contact.tsx` | Contact WRK Personal Training | `Contact WRK Personal Training \| Addington, Christchurch & Online` |
| `/about` | `pages/About.tsx` | Hayden Richards Personal Trainer | `About Hayden Richards Personal Trainer \| WRK Christchurch` |
| `/assessment` | `pages/Assessment.tsx` | GLP-1 Fitness Assessment | `GLP-1 Fitness Assessment \| Free 2-Minute Check \| WRK` |
| `/tools` | `pages/ToolsIndex.tsx` | GLP-1 Nutrition Calculators | `GLP-1 Nutrition & TDEE Calculators \| WRK Personal Training` |
| `/tools/tdee-calculator` | `pages/TdeeCalculator.tsx` | GLP-1 Calorie Calculator | `GLP-1 Calorie & Macro Calculator \| WRK Personal Training` |
| `/tools/protein-calculator` | `pages/ProteinTargeter.tsx` | GLP-1 Protein Calculator | `GLP-1 Protein Calculator \| Daily Muscle Targets \| WRK` |
| `/tools/hydration-calculator` | `pages/HydrationCalculator.tsx` | GLP-1 Hydration Calculator | `GLP-1 Hydration Calculator \| Daily Fluid Guide \| WRK` |
| `/blog` | `pages/Blog.tsx` | WRK Fitness Articles | `Strength, Nutrition & GLP-1 Articles \| WRK Personal Training` |
| `/plans` | `pages/Plans.tsx` | Self-Guided Training Plans | `Self-Guided Training Plans \| WRK Training App NZ` |

### Self-Guided Plan Pages (10 Routes via `pages/PlanDetail.tsx` & `src/data/selfGuidedPlans.ts`)

1. `/plans/couch-to-5k` - `Couch to 5K Training Plan`
2. `/plans/home-beginner-phase-one` - `Home Beginner Phase One Training Plan`
3. `/plans/home-beginner-phase-two` - `Home Beginner Phase Two Training Plan`
4. `/plans/home-beginner-phase-three` - `Home Beginner Phase Three Training Plan`
5. `/plans/gym-beginner-phase-one` - `Gym Beginner Phase One Training Plan`
6. `/plans/gym-beginner-phase-two` - `Gym Beginner Phase Two Training Plan`
7. `/plans/gym-beginner-phase-three` - `Gym Beginner Phase Three Training Plan`
8. `/plans/strength-and-running` - `Strength and Running Training Plan`
9. `/plans/5k-to-half-marathon` - `5K to Half Marathon Training Plan`
10. `/plans/strong-for-life-60-plus` - `Strong for Life 60+ Training Plan`

---

## 5. Top 11 GSC Blog Post Targets & Inline `BlogCtaBox` Mappings

Managed centrally in `/src/data/blogSeoOverrides.ts` and rendered via `/components/BlogCtaBox.tsx` (mid-article after the first major educational section and at the bottom of the post) in `#1E3B2F` Deep Forest Green, `#FAF8F5` Warm Cream, and `#C6E24A` Citron/Lime:

| Route (`/blog/:slug`) | Target Keyword | Meta Title | H1 Heading | Inline `BlogCtaBox` Target |
| :--- | :--- | :--- | :--- | :--- |
| `/blog/can-you-lose-weight-drink-alcohol-glp-1` | Can You Drink Alcohol on GLP-1 Medications | `Can You Drink Alcohol on GLP-1 Medications? \| Weight Loss & Habits` | `Can You Drink Alcohol on GLP-1 Medications and Still Lose Weight?` | `Get the NZ$29 GLP-1 Toolkit` -> `/toolkit` |
| `/blog/glp1-protein-intake-guide` | How Much Protein Do You Need on GLP-1s | `How Much Protein Do You Need on GLP-1s? \| Daily Gram Guide` | `How Much Protein Do You Need on GLP-1s? (Daily Gram Guide)` | `Open the GLP-1 Protein Calculator` -> `/tools/protein-calculator` |
| `/blog/glp-1-strength-training` | GLP-1 Strength Training | `GLP-1 Strength Training \| Protect Lean Muscle While Losing Weight` | `GLP-1 Strength Training: How to Protect Muscle While Losing Weight` | `Start the Free Assessment` -> `/assessment` |
| `/blog/kj-to-calories` | Kilojoules to Calories Converter | `Kilojoules to Calories Converter & NZ Food Label Guide \| WRK` | `Kilojoules to Calories Converter & NZ Nutrition Label Guide` | `Use the TDEE Calorie Calculator` -> `/tools/tdee-calculator` |
| `/blog/calorie-calculator` | How Many Calories to Lose Weight Without Losing Muscle | `How Many Calories to Lose Weight Without Losing Muscle? \| WRK` | `How Many Calories Should You Eat to Lose Weight Without Losing Muscle?` | `Calculate Your Calories Now` -> `/tools/tdee-calculator` |
| `/blog/tdee-vs-bmr` | TDEE vs BMR Explained | `TDEE vs BMR Explained \| How Many Calories You Actually Burn` | `TDEE vs BMR Explained: How Many Calories You Actually Burn` | `Open the TDEE Calculator` -> `/tools/tdee-calculator` |
| `/blog/menopause-nutrition` | Menopause Nutrition NZ | `Menopause Nutrition NZ \| Protein, Strength & Eating After 40` | `Menopause Nutrition NZ: Protein, Strength & Everyday Eating After 40` | `Explore Over-40 Coaching` -> `/coaching` |
| `/blog/strength-training-during-menopause` | Strength Training During Menopause | `Strength Training During Menopause \| Muscle, Bones & Energy NZ` | `Strength Training During Menopause: Protecting Muscle, Bones & Energy` | `Book a Free 15-Min Intro Chat` -> `/book` |
| `/blog/how-often-should-you-train-for-fat-loss` | How Often Should You Train for Fat Loss | `How Often Should You Train for Fat Loss? \| Realistic Weekly Plan` | `How Often Should You Train for Fat Loss? (Realistic Weekly Plan)` | `Browse All 10 Programmes` -> `/plans` |
| `/blog/personal-trainer-christchurch-what-to-look-for` | Personal Trainer in Christchurch | `How to Choose a Personal Trainer in Christchurch \| 2026 Buyer Guide` | `How to Choose a Personal Trainer in Christchurch (What Actually Matters)` | `Explore 1-on-1 Training in Christchurch` -> `/personal-training` |
| `/blog/is-a-personal-trainer-worth-it` | Is a Personal Trainer Worth It | `Is a Personal Trainer Worth It? \| Honest Cost vs Results Breakdown` | `Is a Personal Trainer Worth It? Honest Cost vs Results Breakdown` | `Book a Free 15-Min Chat` -> `/book` |

---

## 6. Planned Q1 2027 B2B Corporate Wellness Article Targets

These four New Zealand B2B articles are logged as planned Q1 2027 editorial targets supporting `/corporate-wellness` (using unified `WRK Training App` naming, NZ English, zero em dashes, and non-clinical scope):

| Planned Route (`/blog/:slug`) | Focus Topic | Primary CTA Target |
| :--- | :--- | :--- |
| `/blog/reduce-employee-sick-days-nz-workplace-wellness` | Reducing employee absenteeism and sick-day costs across NZ teams | `/corporate-wellness` |
| `/blog/workplace-wellness-trades-field-staff-nz` | Practical strength and injury-resilience routines for trades and field crews | `/corporate-wellness` |
| `/blog/corporate-wellness-programmes-christchurch-2027` | Christchurch workplace strength and wellbeing programmes for local employers | `/corporate-wellness` |
| `/blog/health-and-safety-wellbeing-initiatives-nz` | Supporting workplace Health & Safety and fatigue reduction without generic gym perks | `/corporate-wellness` |

