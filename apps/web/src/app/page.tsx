import { AppPreview } from "@/components/home/app-preview";
import { CollectSection } from "@/components/home/collect-section";
import { ContactSection } from "@/components/home/contact-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ImpactSection } from "@/components/home/impact-section";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteNav } from "@/components/home/site-nav";
import { Testimonials } from "@/components/home/testimonials";
import { TrustStrip } from "@/components/home/trust-strip";
import { WhySection } from "@/components/home/why-section";

export default function Home() {
  return (
    <div className="overflow-hidden bg-bg text-text">
      <SiteNav />
      <main>
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <CollectSection />
        <WhySection />
        <ImpactSection />
        <AppPreview />
        <Testimonials />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
