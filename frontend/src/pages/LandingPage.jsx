import React, { useEffect, useState } from 'react';
import './LandingPage.css';
import { Navbar } from '../components/landing/Navbar';
import { HeroSection } from '../components/landing/HeroSection';
import { ProblemSection } from '../components/landing/ProblemSection';
import { SolutionSection } from '../components/landing/SolutionSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { ProductPreviewSection } from '../components/landing/ProductPreviewSection';
import { TechArchitectureSection } from '../components/landing/TechArchitectureSection'; 
import { GapReportSection } from '../components/landing/GapReportSection';
import { RevisionPlanSection } from '../components/landing/RevisionPlanSection';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { AudienceSection } from '../components/landing/AudienceSection';
import { FaqSection } from '../components/landing/FaqSection';
import { Footer } from '../components/landing/Footer';
import { OnboardingModal } from '../components/landing/OnboardingModal';

export const LandingPage = () => {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const sections = document.querySelectorAll(
      '.landing-page main > section, .landing-page > footer'
    );
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    sections.forEach((section) => {
      section.classList.add('landing-reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenOnboarding = () => {
    setIsOnboardingOpen(true);
  };

  const handleCloseOnboarding = () => {
    setIsOnboardingOpen(false);
  };

  return (
    <div className="landing-page min-h-screen bg-white text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
                                   
      <Navbar onOpenOnboarding={handleOpenOnboarding} />

                                   
      <main className="flex-1">
                               
        <HeroSection onOpenOnboarding={handleOpenOnboarding} />

                                  
        <ProblemSection />

                                   
        <SolutionSection onOpenOnboarding={handleOpenOnboarding} />

                                       
        <HowItWorksSection />

                                          
        <ProductPreviewSection onOpenOnboarding={handleOpenOnboarding} />

                                              
        <TechArchitectureSection />

                                               
        <GapReportSection onOpenOnboarding={handleOpenOnboarding} />

                                                     
        <RevisionPlanSection onOpenOnboarding={handleOpenOnboarding} />

                                   
        <BenefitsSection />

                                           
        <AudienceSection onOpenOnboarding={handleOpenOnboarding} />

                                         
        <FaqSection />

      </main>

                    
      <Footer />

                                                     
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={handleCloseOnboarding}
      />
    </div>
  );
};
