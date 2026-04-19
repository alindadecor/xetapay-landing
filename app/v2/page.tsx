'use client';

import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  Menu, 
  X, 
  ArrowRight,
  Layers,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

type Language = 'TH' | 'EN';

const V2Page = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<Language>('TH');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    TH: {
      nav: ["ฟีเจอร์", "วิธีการใช้งาน", "ค่าธรรมเนียม", "ติดต่อเรา"],
      heroTitle: "แพลตฟอร์มรับเงิน",
      heroHighlight: "ข้ามพรมแดน.",
      heroSub: "Payment Gateway ยุคใหม่สำหรับธุรกิจไทย เชื่อมต่อระบบชำระเงินทั่วภูมิภาค ASEAN รองรับ PromptPay ทันที พร้อมระบบจัดการหลังบ้านที่ทรงพลัง",
      ctaAgent: "เริ่มต้นใช้งาน",
      ctaDemo: "ติดต่อฝ่ายขาย",
      poweredBy: "The standard for cross-border payments",
      stats: [
        { label: "ประเทศที่รองรับ", value: "5+" },
        { label: "ความเร็วโอนเงิน", value: "T+1" },
        { label: "ความเสถียรระบบ", value: "99.99%" },
        { label: "ระดับ Commission", value: "4x" }
      ],
      featuresHeader: "ฟีเจอร์ที่ใช่",
      featuresTitle: "ทุกสิ่งที่คุณต้องการ\nไม่มีสิ่งที่คุณไม่จำเป็น",
      features: [
        { title: "PromptPay QR Integration", desc: "สร้าง QR Code ที่รองรับการสแกนจ่ายข้ามพรมแดนจากแอปพลิเคชันธนาคารชั้นนำทั่ว ASEAN ให้ลูกค้าจ่ายเงินได้ง่ายที่สุด", icon: <Smartphone className="w-8 h-8" /> },
        { title: "Smart Commission Split", desc: "ระบบแบ่งคอมมิชชั่นอัตโนมัติสูงสุด 4 ระดับ โปร่งใส ตรวจสอบได้แบบ Real-time เหมาะสำหรับตัวแทนและองค์กร", icon: <Layers className="w-8 h-8" /> },
        { title: "Real-time Ops & Webhooks", desc: "รับการแจ้งเตือนการชำระเงินแบบเสี้ยววินาที พร้อมระบบ API ที่นักพัฒนาสามารถเชื่อมต่อกับระบบหลังบ้านได้ทันที", icon: <Zap className="w-8 h-8" /> },
        { title: "Enterprise Security", desc: "รับประกันความปลอดภัยมาตรฐานสูงสุด ป้องกันการทุจริต สนับสนุนโดยเทคโนโลยีระดับโลกจาก LianLian Global", icon: <ShieldCheck className="w-8 h-8" /> }
      ],
      howItWorksHeader: "วิธีการทำงาน",
      howItWorksTitle: "3 ขั้นตอน.\nสู่ความเป็นไปได้ไม่รู้จบ.",
      howItWorksSub: "สร้างโอกาสทางธุรกิจในตลาดอาเซียนได้ง่ายกว่าที่เคย",
      steps: [
        { t: "สร้างและแชร์ Smart QR", d: "ระบุยอดเงินและสร้าง QR Code ผ่านระบบของ XetaPay ส่งให้ลูกค้าได้ทุกช่องทาง" },
        { t: "ลูกค้าสแกนจ่ายจากประเทศต้นทาง", d: "ลูกค้ารองรับการใช้แอปธนาคารของประเทศตนเอง สแกนจ่ายด้วยสกุลเงินท้องถิ่นได้ทันที" },
        { t: "รับเงินอัตโนมัติ", d: "ระบบประมวลผล จัดสรรคอมมิชชั่น และเตรียมโอนเข้าบัญชีธนาคารไทยของคุณในวันทำการถัดไป (T+1)" }
      ]
    },
    EN: {
      nav: ["Features", "Workflow", "Pricing", "Contact"],
      heroTitle: "The platform",
      heroHighlight: "to scale.",
      heroSub: "Next-generation payment gateway for Thai businesses. Connect your cross-border payments across ASEAN with instant PromptPay support and powerful backend infrastructure.",
      ctaAgent: "Start for free",
      ctaDemo: "Contact sales",
      poweredBy: "The standard for cross-border payments",
      stats: [
        { label: "Countries Supported", value: "5+" },
        { label: "Settlement Speed", value: "T+1" },
        { label: "System Uptime", value: "99.99%" },
        { label: "Commission Tiers", value: "4x" }
      ],
      featuresHeader: "Platform Features",
      featuresTitle: "Everything you need.\nNothing you don't.",
      features: [
        { title: "PromptPay QR Integration", desc: "Generate cross-border compatible QR codes scanned directly by leading ASEAN mobile banking applications.", icon: <Smartphone className="w-8 h-8" /> },
        { title: "Smart Commission Split", desc: "Automated commission distribution up to 4 levels. Transparent and trackable in real-time for agents and enterprises.", icon: <Layers className="w-8 h-8" /> },
        { title: "Real-time Ops & Webhooks", desc: "Receive sub-second payment notifications with developer-friendly APIs ready for seamless backend integration.", icon: <Zap className="w-8 h-8" /> },
        { title: "Enterprise Security", desc: "Bank-grade security and fraud prevention protocols, powered by world-class infrastructure from LianLian Global.", icon: <ShieldCheck className="w-8 h-8" /> }
      ],
      howItWorksHeader: "Workflow",
      howItWorksTitle: "Three steps.\nInfinite possibilities.",
      howItWorksSub: "Expand your business into the ASEAN market easier than ever before.",
      steps: [
        { t: "Generate Smart QR", d: "Specify the amount and generate a cross-border QR code via XetaPay to share with your customers anywhere." },
        { t: "Customer Scans & Pays", d: "Customers use their local mobile banking apps to scan and pay in their native currency instantly." },
        { t: "Automated Settlement", d: "The system processes, distributes commissions, and prepares funds for your Thai bank account by next business day." }
      ]
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white" style={{ fontFamily: "'Inter', 'Sarabun', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Sarabun:wght@300;400;500;600;700&display=swap');
        
        .dotted-bg {
          background-image: radial-gradient(#d1d5db 1px, transparent 1px);
          background-size: 24px 24px;
        }
      `}</style>

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center max-w-7xl">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-tighter text-black">
              XetaPay<span className="text-gray-400">.</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {t.nav.map((item: string, idx: number) => (
              <a key={idx} href={`#${idx}`} className="text-sm font-medium text-gray-500 hover:text-black transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => setLang(lang === 'TH' ? 'EN' : 'TH')}
              className="text-xs font-semibold text-gray-400 hover:text-black transition-colors"
            >
              {lang === 'TH' ? 'EN' : 'TH'}
            </button>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Sign in</a>
            <button className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all">
              {lang === 'TH' ? 'ติดต่อฝ่ายขาย' : 'Get started'}
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(true)} className="md:hidden text-black">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-[100] p-8 flex flex-col">
          <div className="flex justify-between items-center mb-12">
             <span className="text-2xl font-bold tracking-tighter">XetaPay.</span>
             <button onClick={() => setIsMenuOpen(false)} className="text-gray-500 hover:text-black"><X className="w-8 h-8" /></button>
          </div>
          <div className="flex flex-col space-y-8">
            {t.nav.map((item: string, idx: number) => (
              <a key={idx} href={`#${idx}`} className="text-3xl font-medium tracking-tight text-gray-400 hover:text-black" onClick={() => setIsMenuOpen(false)}>{item}</a>
            ))}
            <div className="pt-8 flex flex-col gap-4">
              <button className="bg-black text-white py-4 rounded-full text-lg font-medium">
                 {lang === 'TH' ? 'เริ่มต้นใช้งาน' : 'Get started'}
              </button>
              <button 
                onClick={() => { setLang(lang === 'TH' ? 'EN' : 'TH'); setIsMenuOpen(false); }}
                className="py-4 text-gray-500 font-medium"
              >
                Switch to {lang === 'TH' ? 'English' : 'Thai'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] dotted-bg opacity-30 -z-10 rounded-full blur-[2px] translate-x-1/3 -translate-y-1/4"></div>
        
        <div className="relative z-10 max-w-4xl">
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-[1px] w-8 bg-gray-300"></div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{t.poweredBy}</span>
          </div>
          
          <h1 className="text-6xl md:text-[6.5rem] font-medium leading-[1.05] tracking-tighter mb-8 text-black">
            {t.heroTitle} <br className="hidden md:block" />
            <span className="text-gray-400">{t.heroHighlight}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed">
            {t.heroSub}
          </p>
          
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <button className="w-full sm:w-auto bg-black text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 group">
              <span>{t.ctaAgent}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-white text-black border border-gray-200 px-8 py-3.5 rounded-full text-sm font-medium hover:border-gray-400 transition-all flex items-center justify-center space-x-2">
              <span>{t.ctaDemo}</span>
            </button>
          </div>
        </div>
      </section>

      {/* STATS STRIP (CLEAN) */}
      <div className="border-y border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row">
          {t.stats.map((stat: { label: string; value: string }, idx: number) => (
            <div key={idx} className={`flex-1 py-8 md:py-12 ${idx !== 0 ? 'border-t md:border-t-0 md:border-l border-gray-200' : ''} md:pl-12 first:pl-0`}>
              <div className="text-4xl md:text-5xl font-medium tracking-tighter mb-2">{stat.value}</div>
              <div className="text-xs font-medium text-gray-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES - CLEAN LIST */}
      <section id="0" className="py-24 md:py-40 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-1/3">
            <div className="flex items-center space-x-4 mb-8">
              <div className="h-[1px] w-8 bg-gray-300"></div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{t.featuresHeader}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tighter leading-tight whitespace-pre-line">
              {t.featuresTitle}
            </h2>
          </div>
          
          <div className="lg:w-2/3">
            <div className="flex flex-col gap-16">
              {t.features.map((f: { title: string; desc: string; icon: React.ReactNode }, idx: number) => (
                <div key={idx} className="flex flex-col md:flex-row gap-6 md:gap-12 group">
                  <div className="flex-shrink-0 text-gray-300 group-hover:text-black transition-colors duration-500">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-medium tracking-tight mb-3 text-black">{f.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-base max-w-lg">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - DARK SECTION FOR CONTRAST */}
      <section id="1" className="py-24 md:py-40 bg-[#0A0A0A] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="lg:w-1/2">
              <div className="flex items-center space-x-4 mb-8">
                <div className="h-[1px] w-8 bg-gray-700"></div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{t.howItWorksHeader}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-medium tracking-tighter leading-tight mb-6 whitespace-pre-line text-white">
                {t.howItWorksTitle}
              </h2>
              <p className="text-gray-400 text-lg">
                {t.howItWorksSub}
              </p>
            </div>

            <div className="lg:w-1/2">
              <div className="flex flex-col gap-12">
                {t.steps.map((item: { t: string; d: string }, idx: number) => (
                  <div key={idx} className="relative pl-8 md:pl-12 border-l border-gray-800 hover:border-gray-500 transition-colors duration-500">
                    <span className="absolute -left-3 top-0 text-xs font-mono text-gray-500 bg-[#0A0A0A] py-1">{`0${idx + 1}`}</span>
                    <h4 className="text-xl md:text-2xl font-medium tracking-tight mb-3">{item.t}</h4>
                    <p className="text-gray-400 leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERFORMANCE / TRUST SECTION */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-12 border-b border-gray-100">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/2">
             <div className="flex items-center space-x-4 mb-8">
              <div className="h-[1px] w-8 bg-gray-300"></div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Global by default</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tighter mb-6">
              Performance you <br/>can measure.
            </h2>
            <p className="text-gray-500 max-w-md mb-12">
              {lang === 'TH' 
                ? 'ระบบประมวลผลการทำธุรกรรมด้วยความเร็วสูงสุด โอนย้ายข้อมูลผ่านโครงข่ายที่เสถียร รองรับปริมาณการใช้งานระดับประเทศ' 
                : 'Process transactions at maximum speed. Route data through stable networks designed for national-level volumes.'}
            </p>
            
            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              <div>
                <div className="text-4xl font-medium tracking-tighter mb-2">23ms</div>
                <div className="text-xs text-gray-500">Average response time</div>
              </div>
              <div>
                <div className="text-4xl font-medium tracking-tighter mb-2">2.8M+</div>
                <div className="text-xs text-gray-500">API requests today</div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 border border-gray-200 rounded-3xl p-8 md:p-12 bg-gray-50">
             <h3 className="text-lg font-medium mb-8">Service Status</h3>
             <div className="space-y-6">
                {[
                  { region: 'Thailand (BKK)', status: 'Operational', ping: '12ms' },
                  { region: 'Singapore (SIN)', status: 'Operational', ping: '24ms' },
                  { region: 'Vietnam (SGN)', status: 'Operational', ping: '31ms' },
                  { region: 'Myanmar (RGN)', status: 'Operational', ping: '45ms' }
                ].map((r: { region: string; status: string; ping: string }, i: number) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="font-medium text-sm">{r.region}</span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-500">
                      <span className="hidden sm:inline">{r.status}</span>
                      <span className="font-mono text-xs">{r.ping}</span>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* PRICING / TIERS (CLEAN) */}
      <section id="2" className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tighter mb-4">Plans for any scale.</h2>
            <p className="text-gray-500">Start for free, scale effortlessly as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
             {[
               { name: "Agent", desc: "For individuals", price: "Free", perks: ["Standard Commission", "Merchant Dashboard", "Email Support"] },
               { name: "Master", desc: "For growing teams", price: "Custom", perks: ["Override Commissions", "Agent Management API", "Priority Support"], dark: true },
               { name: "Super", desc: "For enterprises", price: "Volume", perks: ["Top-level Spread", "White-label Integration", "Dedicated Account Manager"] }
             ].map((tier: { name: string; desc: string; price: string; perks: string[]; dark?: boolean }, idx: number) => (
               <div key={idx} className={`p-8 md:p-10 rounded-3xl border transition-all ${tier.dark ? 'bg-black text-white border-black shadow-xl' : 'bg-white text-black border-gray-200 hover:border-gray-400'}`}>
                 <h3 className="text-2xl font-medium tracking-tight mb-2">{tier.name}</h3>
                 <p className={`text-sm mb-8 ${tier.dark ? 'text-gray-400' : 'text-gray-500'}`}>{tier.desc}</p>
                 <div className="text-3xl font-medium mb-10 pb-10 border-b border-opacity-20 border-gray-500">{tier.price}</div>
                 <ul className="space-y-4 mb-12">
                   {tier.perks.map((p: string, i: number) => (
                     <li key={i} className="flex items-center space-x-3 text-sm">
                       <CheckCircle2 className={`w-4 h-4 ${tier.dark ? 'text-white' : 'text-black'}`} />
                       <span className={tier.dark ? 'text-gray-300' : 'text-gray-600'}>{p}</span>
                     </li>
                   ))}
                 </ul>
                 <button className={`w-full py-3.5 rounded-full text-sm font-medium transition-all ${tier.dark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}>
                   {lang === 'TH' ? 'เลือกแผนนี้' : 'Get started'}
                 </button>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="3" className="py-24 md:py-32 bg-gray-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mb-8 leading-tight">
            Built by business. <br/>For business.
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            {lang === 'TH' 
              ? 'ออกแบบและพัฒนามาอย่างพิถีพิถันเพื่อตอบโจทย์ผู้ประกอบการที่ต้องการสเกลธุรกิจ' 
              : 'Thoughtfully designed to help ambitious businesses scale globally.'}
          </p>
          <div className="flex justify-center">
             <button className="bg-black text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-gray-800 transition-all shadow-xl shadow-black/10 flex items-center space-x-2">
               <span>{lang === 'TH' ? 'ติดต่อฝ่ายขาย' : 'Contact Sales'}</span>
               <ArrowUpRight className="w-4 h-4" />
             </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <span className="text-xl font-bold tracking-tighter block mb-4">XetaPay.</span>
              <p className="text-gray-500 text-sm max-w-xs">
                The next-generation payment gateway infrastructure for modern ASEAN businesses.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium text-sm mb-6">Resources</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-black transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Status</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-sm mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 text-xs text-gray-400">
            <p>© 2026 XetaPay Inc. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 font-medium">
              <span>TH</span>
              <span>MM</span>
              <span>LA</span>
              <span>KH</span>
              <span>VN</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default V2Page;
