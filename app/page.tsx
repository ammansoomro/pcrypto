import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Generator } from "@/components/generator";
import { HowItWorks } from "@/components/how-it-works";
import { OutputFormat } from "@/components/output-format";
import { IntegrationGuide } from "@/components/integration-guide";
import { SecurityFeatures } from "@/components/security-features";
import { SelfTest } from "@/components/self-test";
import { TechnicalDocs } from "@/components/technical-docs";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <Generator />
        <HowItWorks />
        <OutputFormat />
        <IntegrationGuide />
        <SecurityFeatures />
        <SelfTest />
        <TechnicalDocs />
      </main>
      <Footer />
    </>
  );
}
