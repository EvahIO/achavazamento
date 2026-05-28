import { Clients } from "@/components/Clients";
import { ContactBlock } from "@/components/ContactBlock";
import { Coverage } from "@/components/Coverage";
import { CTAFinal } from "@/components/CTAFinal";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Payment } from "@/components/Payment";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { TrustStrip } from "@/components/TrustStrip";
import { WaveDivider } from "@/components/WaveDivider";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { WhyUs } from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <Clients />
        <WaveDivider variant="brand" />
        <Coverage />
        <WaveDivider variant="brand" flip />
        <Payment />
        <FAQ />
        <ContactBlock />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
