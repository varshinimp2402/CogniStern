import { SiteNav } from "@/components/landing/site-nav";
import { HeroSection } from "@/components/landing/hero-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { SolutionSection } from "@/components/landing/solution-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { ImpactSection } from "@/components/landing/impact-section";
import { DemoSection } from "@/components/landing/demo-section";
import { DashboardShowcase } from "@/components/landing/dashboard-showcase";
import { StudentSection } from "@/components/landing/student-section";
import { TrustSection } from "@/components/landing/trust-section";
import { VisionSection } from "@/components/landing/vision-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FinalCta } from "@/components/landing/final-cta";
import { SiteFooter } from "@/components/landing/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <ImpactSection />
        <DemoSection />
        <DashboardShowcase />
        <StudentSection />
        <TrustSection />
        <VisionSection />
        <PricingSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
