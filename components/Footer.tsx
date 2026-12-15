import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND_NAME } from '../constants';
import { trackAssessmentCtaClick } from '../utils/analytics';

export const Footer: React.FC = () => {
  const { pathname } = useLocation();
  const isWrk30Route = pathname === '/wrk30' || pathname === '/wrk30/';
  return (
    <footer className="bg-forest text-cream relative overflow-hidden pt-16 md:pt-20 pb-24 md:pb-12 border-t border-forest-deep">
      {/* Massive Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[28vw] font-serif font-bold text-cream/[0.03] pointer-events-none select-none leading-none tracking-tighter">
        WRK
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Contact / Phase Inquiries Portal */}
        <div className="md:col-span-7 lg:col-span-6">
          <div className="bg-forest-deep/75 border border-cream/15 p-8 rounded-2xl backdrop-blur-sm">
            <h3 className="font-serif text-lg text-cream font-semibold mb-3">Have a Question?</h3>
            <p className="text-sm text-cream/80 mb-6 leading-relaxed">
              Not sure where to start? Let me know what phase you're currently in and we can figure out the best approach together.
            </p>
            
            <form className="space-y-4" onSubmit={(e) => { 
              e.preventDefault(); 
              const phase = new FormData(e.currentTarget as HTMLFormElement).get('phase');
              if (phase) {
                window.location.href=`/contact?phase=${encodeURIComponent(phase as string)}`;
              } else {
                window.location.href='/contact';
              }
            }}>
              <div className="relative">
                <select name="phase" defaultValue="" className="w-full bg-forest-deep border border-cream/25 text-cream placeholder:text-cream/45 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-citron appearance-none cursor-pointer">
                  <option value="" disabled className="bg-forest-deep text-cream/75">Select your current phase...</option>
                  {isWrk30Route ? (
                    <>
                      <option value="Getting started again / building 40+ strength" className="bg-forest-deep text-cream">Getting started again / building 40+ strength</option>
                      <option value="General personal training enquiry" className="bg-forest-deep text-cream">General personal training enquiry</option>
                      <option value="I am currently in the active weight loss phase (GLP-1)" className="bg-forest-deep text-cream">I am currently in the active weight loss phase (GLP-1)</option>
                      <option value="I am preparing to transition or wean off medication" className="bg-forest-deep text-cream">I am preparing to transition or wean off medication</option>
                      <option value="I am post-medication and looking to maintain my habits" className="bg-forest-deep text-cream">I am post-medication and looking to maintain my habits</option>
                    </>
                  ) : (
                    <>
                      <option value="I am currently in the active weight loss phase" className="bg-forest-deep text-cream">I am currently in the active weight loss phase</option>
                      <option value="I am preparing to transition/wean off medication" className="bg-forest-deep text-cream">I am preparing to transition/wean off medication</option>
                      <option value="I am post-medication and looking to maintain my habits" className="bg-forest-deep text-cream">I am post-medication and looking to maintain my habits</option>
                      <option value="General personal training enquiry" className="bg-forest-deep text-cream">General personal training enquiry</option>
                    </>
                  )}
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-cream/70">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
              </div>
              <button type="submit" className="w-full bg-citron text-forest hover:brightness-95 font-semibold text-xs uppercase tracking-wider rounded-md px-4 py-2.5 transition-all">
                Send a Message
              </button>
            </form>
          </div>
        </div>

        {/* Address & Navigation */}
        <div className="md:col-span-5 lg:col-span-5 lg:col-start-8 space-y-8 flex flex-col justify-center">
          <div>
            <h4 className="font-serif text-lg text-cream font-semibold mb-3">Explore WRK</h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              <Link to="/coaching" className="text-sm text-cream/80 hover:text-citron transition-colors">Coaching</Link>
              <Link to="/plans" className="text-sm text-cream/80 hover:text-citron transition-colors">Plans</Link>
              <Link to="/glp-1" className="text-sm text-cream/80 hover:text-citron transition-colors">GLP-1 Support</Link>
              <Link to="/assessment" onClick={() => trackAssessmentCtaClick()} className="text-sm text-cream/80 hover:text-citron transition-colors">GLP-1 Assessment</Link>
              <Link to="/blog" className="text-sm text-cream/80 hover:text-citron transition-colors">Articles</Link>
              <Link to="/for-referrers" className="text-sm text-cream/80 hover:text-citron transition-colors">For Referrers</Link>
              <Link to="/book" className="text-sm text-cream/80 hover:text-citron transition-colors">Book a Chat</Link>
              <Link to="/corporate-wellness" className="text-sm text-cream/80 hover:text-citron transition-colors">Corporate</Link>
              <Link to="/about" className="text-sm text-cream/80 hover:text-citron transition-colors">About Hayden</Link>
              <Link to="/tools" className="text-sm text-cream/80 hover:text-citron transition-colors">Calculators &amp; Tools</Link>
            </div>
          </div>
          <div>
            <h4 className="font-serif text-lg text-cream font-semibold mb-2">Studio</h4>
            <p className="text-sm text-cream/80 leading-relaxed">
              1/12 Show Place, Addington (inside Get Me Fitter), Christchurch 8024 · Mon–Fri 6:00 AM – 2:00 PM
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-cream font-semibold mb-2">Legal &amp; Privacy</h4>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/privacy" className="text-sm text-cream/80 hover:text-citron transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-sm text-cream/80 hover:text-citron transition-colors">Terms of Service</Link>
              <Link to="/health-disclaimer" className="text-sm text-cream/80 hover:text-citron transition-colors">Health Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 text-xs text-cream/65 border-t border-cream/15 pt-6 mt-12 text-center relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>
          &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
        </p>
        <div className="flex items-center space-x-6">
           <span>Addington, Christchurch &amp; Online</span>
           <span className="text-citron">•</span>
           <span>20+ Years Coaching</span>
        </div>
      </div>
    </footer>
  );
};
