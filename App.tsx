import React from 'react';
import { Routes, Route, useLocation, useParams, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Assessment } from './pages/Assessment';
import { Programs } from './pages/Programs';
import { Services } from './pages/Services';
import { Resources } from './pages/Resources';
import { Results } from './pages/Results';
import { Contact } from './pages/Contact';
import { Toolkit } from './pages/Toolkit';
import { PersonalTraining } from './pages/PersonalTraining';
import { OnlineCoaching } from './pages/OnlineCoaching';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { TdeeCalculator } from './pages/TdeeCalculator';
import { ProteinTargeter } from './pages/ProteinTargeter';
import { HydrationCalculator } from './pages/HydrationCalculator';
import { ToolsIndex } from './pages/ToolsIndex';
import { Admin } from './pages/Admin';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { HealthDisclaimer } from './pages/HealthDisclaimer';
import { Refunds } from './pages/Refunds';
import { NotFound } from './pages/NotFound';
import { About } from './pages/About';
import { ForReferrers } from './pages/ForReferrers';
import { SummerMomentum } from './pages/SummerMomentum';
import { Plans } from './pages/Plans';
import { PlanDetail } from './pages/PlanDetail';
import { Glp1Hub } from './pages/Glp1Hub';
import { Corporate } from './pages/Corporate';
import { Wrk30 } from './pages/Wrk30';
import { ENABLE_SUMMER_MOMENTUM, ENABLE_SELF_GUIDED_PLANS, IS_WRK30_PREVIEW_ACTIVE, WRK30_PUBLIC_RELEASE } from './constants';
import { ContentProvider } from './context/ContentContext';
import { ThemeProvider } from './context/ThemeContext';
import { initAnalytics, trackPageView } from './utils/analytics';

const RouteTracker: React.FC = () => {
  const { pathname, search } = useLocation();
  const isWrk30PreviewOnlyRoute =
    !WRK30_PUBLIC_RELEASE && (pathname === '/wrk30' || pathname.startsWith('/wrk30/'));

  React.useEffect(() => {
    if (isWrk30PreviewOnlyRoute) return;
    initAnalytics();
  }, [isWrk30PreviewOnlyRoute]);

  React.useEffect(() => {
    if (isWrk30PreviewOnlyRoute) return;
    trackPageView(`${pathname}${search}`);
  }, [pathname, search, isWrk30PreviewOnlyRoute]);

  return null;
};

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  
  React.useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

const RedirectArticleToBlog: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/blog/${slug}` : '/blog'} replace />;
};

const App: React.FC<{ initialData?: any }> = ({ initialData }) => {
console.log("App mounted, initialData length:", initialData?.blogs?.length);
  return (
    <ThemeProvider>
      <ContentProvider initialData={initialData}>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/for-referrers" element={<ForReferrers />} />
            <Route path="/referrers" element={<Navigate to="/for-referrers" replace />} />
            <Route path="/clinicians" element={<Navigate to="/for-referrers" replace />} />
            <Route path="/healthcare" element={<Navigate to="/for-referrers" replace />} />
            <Route path="/glp-1" element={<Glp1Hub />} />
            <Route path="/glp1" element={<Navigate to="/glp-1" replace />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/coaching" element={<Programs />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/results" element={<Results />} />
            <Route path="/assessment/result/:token" element={<Results />} />
            <Route path="/tools" element={<ToolsIndex />} />
            <Route path="/tools/tdee-calculator" element={<TdeeCalculator />} />
            <Route path="/tools/protein-calculator" element={<ProteinTargeter />} />
            <Route path="/tools/hydration-calculator" element={<HydrationCalculator />} />
            
            {/* Redirects for old tool URLs */}
            <Route path="/tdee-calculator" element={<Navigate to="/tools/tdee-calculator" replace />} />
            <Route path="/protein-calculator" element={<Navigate to="/tools/protein-calculator" replace />} />
            <Route path="/hydration-calculator" element={<Navigate to="/tools/hydration-calculator" replace />} />
            
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<Contact />} />
            <Route
              path="/summer-momentum"
              element={ENABLE_SUMMER_MOMENTUM ? <SummerMomentum /> : <Navigate to="/" replace />}
            />
            <Route
              path="/wrk30"
              element={IS_WRK30_PREVIEW_ACTIVE ? <Wrk30 /> : <NotFound />}
            />
            <Route
              path="/plans"
              element={ENABLE_SELF_GUIDED_PLANS ? <Plans /> : <Navigate to="/" replace />}
            />
            <Route
              path="/plans/:slug"
              element={ENABLE_SELF_GUIDED_PLANS ? <PlanDetail /> : <Navigate to="/" replace />}
            />
            
            {/* Canonical service & content routes + duplicate redirects */}
            <Route path="/personal-training" element={<PersonalTraining />} />
            <Route path="/online-coaching" element={<OnlineCoaching />} />
            <Route path="/studio" element={<Navigate to="/personal-training" replace />} />
            <Route path="/online" element={<Navigate to="/online-coaching" replace />} />
            <Route path="/corporate-wellness" element={<Corporate />} />
            <Route path="/corporate" element={<Navigate to="/corporate-wellness" replace />} />
            
            <Route path="/personal-trainer-christchurch" element={<Navigate to="/personal-training" replace />} />
            <Route path="/online-personal-training-nz" element={<Navigate to="/online-coaching" replace />} />
            <Route path="/personal-training-christchurch-philosophy" element={<Navigate to="/about" replace />} />
            <Route path="/services" element={<Services />} />
            <Route path="/toolkit" element={<Toolkit />} />
            <Route path="/glp1-toolkit" element={<Navigate to="/toolkit" replace />} />
            
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/articles" element={<Navigate to="/blog" replace />} />
            <Route path="/articles/:slug" element={<RedirectArticleToBlog />} />
            
            
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/health-disclaimer" element={<HealthDisclaimer />} />
            <Route path="/refunds" element={<Refunds />} />

            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
        <RouteTracker />
      </ContentProvider>
    </ThemeProvider>
  );
};
export default App;
