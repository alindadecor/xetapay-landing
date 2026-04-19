import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import Stats from '@/components/stats';
import HowItWorks from '@/components/how-it-works';
import Features from '@/components/features';
import Commission from '@/components/commission';
import Pricing from '@/components/pricing';
import Trust from '@/components/trust';
import CTA from '@/components/cta';
import Footer from '@/components/footer';
import { WordReveal } from '@/components/ui/word-reveal';
import { CommissionCalculator } from '@/components/commission-picker';
import { BreakEvenCalculator } from '@/components/break-even-calculator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        {/* Word Reveal Section */}
        <section className="py-32 px-8 max-w-5xl mx-auto">
          <WordReveal text="รับเงินจากทั่ว ASEAN ผ่าน PromptPay ไทย ด้วยระบบ Commission อัตโนมัติ 4 ระดับ Settlement T+1 ทุกวันทำการ" />
        </section>
        <HowItWorks />
        <Features />
        <Commission />
        {/* Commission Calculator with iOS Picker */}
        <CommissionCalculator />
        <Pricing />
        {/* Break-even Calculator */}
        <BreakEvenCalculator />
        <Trust />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
