import fs from 'fs';
import path from 'path';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore/lite';
import firebaseConfig from './firebase-applet-config.json' assert { type: 'json' };

import { WRK30_PUBLIC_RELEASE } from './src/config/campaigns.ts';

if (!WRK30_PUBLIC_RELEASE) {
  process.env.WRK30_DISABLE_PREVIEW = 'true';
}

// We need to import the built App and renderToString
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import React from 'react';
import { SELF_GUIDED_PLANS } from './src/data/selfGuidedPlans.ts';
import { BLOG_SEO_OVERRIDES } from './src/data/blogSeoOverrides.ts';
import { getRoutePageSchema } from './src/data/seoSchemas.ts';

const getCachedContent = async () => {
  try {
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
    const [blogsSnapshot, pagesSnapshot] = await Promise.all([
      getDocs(collection(db, 'blogs')),
      getDocs(collection(db, 'pages')),
    ]);
    const blogPosts: any[] = [];
    blogsSnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.status !== 'draft' && data.slug) {
        blogPosts.push(data);
      }
    });
    const pages: Record<string, any> = {};
    pagesSnapshot.forEach((doc) => {
      pages[doc.id] = doc.data();
    });
    return { blogs: blogPosts, pages };
  } catch (err) {
    console.error("Error fetching from Firestore:", err);
    return { blogs: [], pages: undefined };
  }
};

const run = async () => {
  const [{ default: App }, { ENABLE_SUMMER_MOMENTUM, ENABLE_SELF_GUIDED_PLANS, IS_WRK30_PREVIEW_ACTIVE }] = await Promise.all([
    import('./App.tsx'),
    import('./constants.ts'),
  ]);

  const { blogs: initialBlogs, pages: initialPages } = await getCachedContent();
  const initialData = { blogs: initialBlogs, ...(initialPages ? { pages: initialPages } : {}) };
  
  const templateHtml = fs.readFileSync(path.resolve("dist/index.html"), "utf-8");
  
  // Save a copy of the generic Vite template as the fallback for Vercel
  // This prevents the homepage's canonical tag from bleeding into un-prerendered dynamic routes
  fs.writeFileSync(path.resolve("dist/fallback.html"), templateHtml);
  
  const routes = [
    '/',
    '/for-referrers',
    '/glp-1',
    '/coaching',
    '/programs',
    '/personal-training',
    '/online-coaching',
    '/corporate-wellness',
    '/toolkit',
    '/assessment',
    '/results',
    '/book',
    '/contact',
    '/about',
    '/resources',
    '/tools',
    '/tools/tdee-calculator',
    '/tools/protein-calculator',
    '/tools/hydration-calculator',
    '/blog',
    ...(IS_WRK30_PREVIEW_ACTIVE ? ['/wrk30'] : []),
    ...(ENABLE_SUMMER_MOMENTUM ? ['/summer-momentum'] : []),
    ...(ENABLE_SELF_GUIDED_PLANS ? ['/plans', ...SELF_GUIDED_PLANS.map(p => `/plans/${p.slug}`)] : [])
  ];
  
  // Add blog routes
  initialBlogs.forEach(blog => {
    routes.push(`/blog/${blog.slug}`);
  });
  
  for (const url of routes) {
    let title = "WRK Personal Training | Addington Christchurch & Online Coaching";
    let desc = "Calm, joint-friendly personal training in Addington, Christchurch and online across NZ. Build strength, energy, and lasting confidence without crowded gyms or burnout.";
    let matchedBlogPost: any = null;
    let matchedBlogHeadline = '';
    let matchedPlan: (typeof SELF_GUIDED_PLANS)[number] | undefined = undefined;
    
    if (url === '/coaching') {
      title = "1:1 Personal Coaching | Studio & Online | WRK Personal Training";
      desc = "Choose 1:1 personal coaching in our quiet Addington studio or online via the WRK app. Individualised strength and habit support built for real life.";
    } else if (url === '/programs') {
      title = "Training Programmes | 1:1 & App Plans | WRK Personal Training";
      desc = "Explore WRK training programmes: 1:1 coaching in Christchurch, remote online support, and self-guided strength plans inside the WRK Training App.";
    } else if (url === '/toolkit') {
      title = "GLP-1 Workout Toolkit ($29 NZD) | WRK Training App";
      desc = "Download the $29 NZD GLP-1 Workout Toolkit inside the WRK app. Home and gym strength sessions, HD demos, and simple low-appetite protein guides.";
    } else if (url === '/online-coaching') {
      title = "Online Personal Training NZ | 1:1 Strength Coaching | WRK";
      desc = "Personalised online personal training across NZ. Custom strength plans built around your home or gym gear, energy, and weekly check-ins via the WRK app.";
    } else if (url === '/personal-training') {
      title = "Personal Trainer Christchurch | Quiet Addington Coaching | WRK";
      desc = "Work 1-on-1 with an experienced personal trainer in Addington, Christchurch. Quiet coaching space, joint-friendly strength work, and free parking outside.";
    } else if (url === '/for-referrers') {
      title = "Exercise Referral Partner for Clinicians | WRK Personal Training";
      desc = "Practical, joint-friendly resistance coaching and everyday protein habits for your patients on weight management plans in Christchurch and online across NZ.";
    } else if (url === '/assessment') {
      title = "GLP-1 Fitness Assessment | Free 2-Minute Check | WRK";
      desc = "Take the free 2-minute GLP-1 Fitness Assessment to check your lifting habits, protein baseline, and recovery, plus get a practical 7-day focus plan.";
    } else if (url === '/book') {
      title = "Book Personal Training Intro Chat | WRK Christchurch & Online";
      desc = "Book a free 15-minute personal training intro chat with Hayden in Christchurch or online. Honest advice on studio, online, or app options with zero sales pitch.";
    } else if (url === '/contact') {
      title = "Contact WRK Personal Training | Addington, Christchurch & Online";
      desc = "Get in touch with WRK Personal Training in Addington, Christchurch or online across NZ. Message Hayden directly about coaching, hours, or getting started.";
    } else if (url === '/about') {
      title = "About Hayden Richards Personal Trainer | WRK Christchurch";
      desc = "Meet Hayden Richards, Christchurch personal trainer with 20+ years on the gym floor helping adults build strength, energy, and confidence without hype.";
    } else if (url === '/resources') {
      title = "Strength & Nutrition Research Sources | WRK Personal Training";
      desc = "Review the peer-reviewed sports science and nutrition studies behind WRK Personal Training's strength and protein guidance.";
    } else if (url === '/tools') {
      title = "GLP-1 Nutrition & TDEE Calculators | WRK Personal Training";
      desc = "Free GLP-1 nutrition calculators for daily protein, hydration, and baseline calorie needs. Practical starting estimates to help protect muscle and energy.";
    } else if (url.includes('/tdee-calculator')) {
      title = "GLP-1 Calorie & Macro Calculator | WRK Personal Training";
      desc = "Calculate your daily calorie and macro targets on a GLP-1. Practical energy and protein starting points built around muscle protection and sustainable fat loss.";
    } else if (url.includes('/protein-calculator')) {
      title = "GLP-1 Protein Calculator | Daily Muscle Targets | WRK";
      desc = "Use the free WRK GLP-1 Protein Calculator to estimate daily protein targets in grams based on your target bodyweight and resistance training routine.";
    } else if (url.includes('/hydration-calculator')) {
      title = "GLP-1 Hydration Calculator | Daily Fluid Guide | WRK";
      desc = "Estimate your daily fluid needs on a GLP-1 with our hydration calculator. Practical water and electrolyte benchmarks for training, appetite shifts, and recovery.";
    } else if (url.includes('/results') || url.includes('/assessment/result')) {
      title = "Your Muscle Protection Report | WRK Personal Training";
      desc = "Review your GLP-1 Fitness Assessment results and personalised training recommendation to protect lean muscle and strength.";
    } else if (url === '/glp-1') {
      title = "GLP-1 Strength Training & Muscle Support | WRK Personal Training";
      desc = "Protect lean muscle and daily energy during GLP-1 weight loss. Practical strength coaching and simple protein habits in Christchurch and online across NZ.";
    } else if (url.match(/\/blog\/([^\/]+)/)) {
      const slug = url.match(/\/blog\/([^\/]+)/)![1];
      const post = initialBlogs.find(p => p.slug === slug);
      const blogOverride = BLOG_SEO_OVERRIDES[slug];
      matchedBlogPost = post || { slug };
      if (blogOverride) {
        title = blogOverride.seoTitle;
        desc = blogOverride.seoDescription;
        matchedBlogHeadline = blogOverride.h1;
      } else if (post) {
        title = post.seoTitle || post.title || (slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) + " | WRK");
        desc = post.seoDescription || post.excerpt || ("Read our latest insights on " + title + " from WRK Personal Training.");
        matchedBlogHeadline = post.title || title;
      } else {
        title = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) + " | WRK";
        desc = "Read our latest insights on " + title + " from WRK Personal Training.";
        matchedBlogHeadline = title;
      }
    } else if (url === '/blog') {
      title = "Strength, Nutrition & GLP-1 Articles | WRK Personal Training";
      desc = "Read plain-English guides from WRK Personal Training on strength training, lean muscle preservation, everyday protein habits, and sustainable weight loss.";
    } else if (url === '/wrk30') {
      title = "WRK30 | Free 30-Day Workout & Habit Plan for Real Life";
      desc = "Keep the promises you make to yourself, 30 minutes at a time. Get a realistic 30-day plan inside the WRK training app—built-in home workout alternatives, zero weigh-ins, and no resets if you miss a day.";
    } else if (url === '/summer-momentum') {
      title = "GLP-1 Summer Training Plan | 6-Week Intake | WRK";
      desc = "A calm 6-week GLP-1 summer training plan from 30 Nov to 8 Jan. Maintain strength, manage holiday BBQs, and stay steady for $149 NZD.";
    } else if (url === '/plans') {
      title = "Self-Guided Training Plans | WRK Training App NZ";
      desc = "Browse 10 self-guided strength and running plans in the WRK Training App. Structured 6 to 12 week programmes for home, gym, and adults over 60.";
    } else if (url.startsWith('/plans/')) {
      const planSlug = url.replace('/plans/', '');
      const planMatch = SELF_GUIDED_PLANS.find(p => p.slug === planSlug);
      matchedPlan = planMatch;
      if (planMatch) {
        title = `${planMatch.title} Training Plan | WRK Training App NZ`;
        desc = planMatch.shortText;
      }
    } else if (url === '/corporate-wellness') {
      title = "Corporate Wellness Christchurch & NZ | 12-Week Team Pilot | WRK";
      desc = "Cut employee sick leave and boost team energy across Christchurch and NZ. 12-week corporate wellness pilots from $1,490 + GST in the WRK Training App.";
    }
    
    let html = templateHtml.replace(
      /<title>(.*?)<\/title>/,
      `<title>${title}</title>`
    );
    html = html.replace(
      /<meta name="description" content="(.*?)" \/>/,
      `<meta name="description" content="${desc}" />`
    );
    
    // Open graph tags
    let ogTags = `
      <link rel="canonical" href="https://www.wrkpersonaltraining.co.nz${url === '/' ? '' : url}" />
      <meta property="og:title" content="${title}" />
      <meta property="og:description" content="${desc}" />
      <meta property="og:url" content="https://www.wrkpersonaltraining.co.nz${url}" />
      <meta property="og:image" content="https://www.wrkpersonaltraining.co.nz/images/wrk-social-preview.jpg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="${title}" />
      <meta name="twitter:description" content="${desc}" />
    `;
    const routeSchema = getRoutePageSchema(url, {
      planFaqs: matchedPlan?.faqs,
      blogPost: matchedBlogPost
        ? {
            slug: matchedBlogPost.slug,
            headline: matchedBlogHeadline || title,
            description: desc,
            imageUrl: matchedBlogPost.image?.url,
            isoDate: matchedBlogPost.isoDate,
            authorName: matchedBlogPost.author?.name,
            faqMarkdown: matchedBlogPost.faq,
          }
        : undefined,
    });
    if (routeSchema) {
      ogTags += `\n    <script type="application/ld+json" data-seo-head="true">${JSON.stringify(routeSchema).replace(/</g, '\\u003c')}</script>`;
    }
    html = html.replace('</title>', `</title>\n${ogTags}`);
    
    try {
      const appHtml = renderToString(
        React.createElement(
          StaticRouter,
          { location: url },
          React.createElement(App, { initialData })
        )
      );
      
      const finalHtml = html.replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div><script>window.__INITIAL_DATA__ = ${JSON.stringify(initialData).replace(/</g, '\\u003c')};</script>`
      );
      
      let filePath;
      if (url === '/') {
        filePath = 'dist/index.html';
      } else {
        const dirPath = path.dirname(`dist${url}`);
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }
        filePath = `dist${url}.html`;
      }
      fs.writeFileSync(filePath, finalHtml);
      console.log(`Pre-rendered: ${url}`);
    } catch (e) {
      console.error(`Error pre-rendering ${url}:`, e);
    }
  }
};

run().then(() => {
  console.log('Prerendering complete!');
  process.exit(0);
});
