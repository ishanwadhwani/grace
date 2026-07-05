import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { ProblemStatement } from "@/components/landing/problem-statement";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ProductTour } from "@/components/landing/product-tour";
import { Differentiation } from "@/components/landing/differentiation";
import { Pricing } from "@/components/landing/pricing";
import { FullCapabilities } from "@/components/landing/full-capabilities";
import { Faq } from "@/components/landing/faq";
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
        <ProductTour />
        <Differentiation />
        <Pricing />
        <FullCapabilities />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
