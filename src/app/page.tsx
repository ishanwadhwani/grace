import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { ProblemStatement } from "@/components/landing/problem-statement";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Differentiation } from "@/components/landing/differentiation";
import { SocialProof } from "@/components/landing/social-proof";
import { Pricing } from "@/components/landing/pricing";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <ProblemStatement />
        <Features />
        <HowItWorks />
        <Differentiation />
        <SocialProof />
        <Pricing />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
