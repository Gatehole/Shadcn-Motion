import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
  Shield,
  Lock,
  Trash2,
  Globe as GlobeIcon,
  CreditCard,
  ArrowRight,
  Menu,
  X,
  Fingerprint,
  FileCheck,
  RefreshCw,
  Repeat,
  Timer,
  Plus,
  Wallet,
  Zap,
  CircleDollarSign,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import heroImage from "@assets/stock_images/cityscape_aerial_vie_62a8b75c.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 0.8;
      setIsScrolled(scrollY > heroHeight);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white border-b border-border shadow-sm" 
          : ""
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <a href="#" className="flex items-center gap-2" data-testid="link-logo">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isScrolled 
                ? "bg-[#2D5A4A]" 
                : "bg-white/10 backdrop-blur-sm border border-white/20"
            }`}>
              <CreditCard className="w-4 h-4 text-white" />
            </div>
            <span className={`text-lg font-semibold transition-colors ${
              isScrolled ? "text-foreground" : "text-white"
            }`}>ShadowSpend</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-features">Features</a>
            <a href="#how-it-works" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-how-it-works">How It Works</a>
            <a href="#pricing" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-pricing">Pricing</a>
            <a href="#faq" className={`text-sm transition-colors ${
              isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
            }`} data-testid="link-faq">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className={isScrolled ? "" : "text-white hover:bg-white/10"} 
              data-testid="button-login"
            >
              Log In
            </Button>
            <Button 
              size="sm" 
              className={isScrolled 
                ? "bg-[#2D5A4A] text-white hover:bg-[#2D5A4A]/90" 
                : "bg-white text-black hover:bg-white/90"
              } 
              data-testid="button-get-started"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className={`md:hidden ${isScrolled ? "" : "text-white hover:bg-white/10"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden pb-6 pt-4 rounded-md mt-2 ${
              isScrolled ? "bg-white border border-border" : "bg-black/80 backdrop-blur-lg"
            }`}
          >
            <div className="flex flex-col gap-4 px-4">
              <a href="#features" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-features-mobile">Features</a>
              <a href="#how-it-works" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-how-it-works-mobile">How It Works</a>
              <a href="#pricing" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-pricing-mobile">Pricing</a>
              <a href="#faq" className={`text-sm transition-colors ${
                isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/80 hover:text-white"
              }`} onClick={() => setIsMenuOpen(false)} data-testid="link-faq-mobile">FAQ</a>
              <div className="flex flex-col gap-2 mt-2">
                <Button variant="outline" className={`w-full ${isScrolled ? "" : "border-white/20 text-white"}`} data-testid="button-login-mobile">Log In</Button>
                <Button className={`w-full ${isScrolled ? "bg-[#2D5A4A] text-white" : "bg-white text-black"}`} data-testid="button-get-started-mobile">Go to Dashboard</Button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6 text-white"
          >
            Private virtual cards
            <br />
            for crypto
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Privacy when you want it. Compliance when you need it.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto text-base px-8 bg-white text-black hover:bg-white/90" data-testid="button-hero-cta">
              Create Your Card
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 border-white/30 text-white hover:bg-white/10" data-testid="button-hero-secondary">
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm text-muted-foreground mb-4">About</p>
            <FeatureGrid />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:pt-8"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight" data-testid="text-about-headline">
              ShadowSpend is a privacy-first virtual card platform purpose-built for crypto users.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Create disposable virtual cards from your crypto in minutes. We combine privacy-first verification and selective disclosure to let you spend crypto without oversharing personal data.
            </p>
            
            <SmallIconRow />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeatureGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const blocks = [
    { size: "col-span-2 row-span-2", bg: "bg-[#7BC9A6]", content: <Fingerprint className="w-12 h-12 text-white" /> },
    { size: "col-span-1", bg: "bg-[#8B8B4B]", content: <Shield className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#111]", content: <Lock className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#111]", content: <FileCheck className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#8B8B4B]", content: <RefreshCw className="w-8 h-8 text-white" /> },
    { size: "col-span-1", bg: "bg-[#2D5A4A]", content: <Trash2 className="w-8 h-8 text-white" /> },
  ];

  return (
    <div ref={containerRef} className="grid grid-cols-3 gap-1">
      {blocks.map((block, index) => {
        const start = index * 0.08;
        const end = start + 0.15;
        
        return (
          <ScrollBlock
            key={index}
            scrollYProgress={scrollYProgress}
            start={start}
            end={end}
            className={`${block.size} ${block.bg} aspect-square flex items-center justify-center`}
            testId={`block-feature-${index}`}
          >
            {block.content}
          </ScrollBlock>
        );
      })}
    </div>
  );
}

function ScrollBlock({ 
  scrollYProgress, 
  start, 
  end, 
  className, 
  children, 
  testId 
}: { 
  scrollYProgress: any; 
  start: number; 
  end: number; 
  className: string; 
  children: React.ReactNode; 
  testId: string;
}) {
  const opacity = useTransform(scrollYProgress, [start, end, 0.7, 0.85], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [start, end, 0.7, 0.85], [0.8, 1, 1, 0.8]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className={className}
      data-testid={testId}
    >
      {children}
    </motion.div>
  );
}

function SmallIconRow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const icons = [
    { bg: "bg-[#2D5A4A]", icon: <Fingerprint className="w-6 h-6 text-white" /> },
    { bg: "bg-[#2D5A4A]", icon: <Shield className="w-6 h-6 text-white" /> },
    { bg: "bg-[#7BC9A6]", icon: <Lock className="w-6 h-6 text-white" /> },
    { bg: "bg-[#0066FF]", icon: <FileCheck className="w-6 h-6 text-white" /> },
    { bg: "bg-[#111]", icon: <CreditCard className="w-6 h-6 text-white" /> },
  ];

  return (
    <div ref={containerRef} className="grid grid-cols-5 gap-2">
      {icons.map((item, index) => {
        const start = index * 0.1;
        const end = start + 0.2;
        
        return (
          <ScrollBlock
            key={index}
            scrollYProgress={scrollYProgress}
            start={start}
            end={end}
            className={`aspect-square ${item.bg} flex items-center justify-center`}
            testId={`icon-feature-${index}`}
          >
            {item.icon}
          </ScrollBlock>
        );
      })}
    </div>
  );
}

function FeaturesDetailSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const features = [
    {
      icon: Fingerprint,
      title: "Selective Disclosure",
      description: "Prove only what's needed — 'over 18', 'country resident', or 'passed verification' — without sharing full identity documents.",
      color: "bg-[#7BC9A6]",
    },
    {
      icon: Shield,
      title: "Zero-Knowledge Attestations",
      description: "Optional ZK-based proofs where trusted attesters provide cryptographic evidence of compliance without revealing personal information.",
      color: "bg-[#2D5A4A]",
    },
    {
      icon: FileCheck,
      title: "Verifiable Identity Tokens",
      description: "Short-lived, revocable tokens confirm your status and limits without re-sharing documents. Privacy-aware verification.",
      color: "bg-[#0066FF]",
    },
    {
      icon: Lock,
      title: "Non-Custodial Flow",
      description: "Funds remain in a smart contract escrow until card issuance. The platform never holds users' private keys.",
      color: "bg-[#111]",
    },
    {
      icon: Trash2,
      title: "Disposable Proofs",
      description: "We store no raw PII. Only minimal verification metadata and revocation status are kept.",
      color: "bg-[#8B8B4B]",
    },
    {
      icon: RefreshCw,
      title: "Fail-Safe Refunds",
      description: "If issuance fails due to any check, automatic refund workflows trigger immediately.",
      color: "bg-[#FF6B35]",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm text-muted-foreground mb-4">Features</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Everything you need for
            <br />
            private spending
          </h2>
        </motion.div>

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const start = 0.1 + index * 0.06;
            const end = start + 0.12;
            
            return (
              <FeatureCard
                key={index}
                scrollYProgress={scrollYProgress}
                start={start}
                end={end}
                feature={feature}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ 
  scrollYProgress, 
  start, 
  end, 
  feature, 
  index 
}: { 
  scrollYProgress: any; 
  start: number; 
  end: number; 
  feature: { icon: any; title: string; description: string; color: string }; 
  index: number;
}) {
  const opacity = useTransform(scrollYProgress, [start, end, 0.7, 0.85], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [start, end], [30, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="group"
      data-testid={`card-feature-${index}`}
    >
      <div className={`w-12 h-12 ${feature.color} flex items-center justify-center mb-4`}>
        <feature.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold mb-2" data-testid={`text-feature-title-${index}`}>
        {feature.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`text-feature-desc-${index}`}>
        {feature.description}
      </p>
    </motion.div>
  );
}

function StatsSection() {
  const stats = [
    { icon: Repeat, value: "1000+", label: "Transactions per second" },
    { icon: Timer, value: "<1s", label: "Block times" },
    { icon: GlobeIcon, value: "180+", label: "Countries supported" },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="text-sm text-muted-foreground mb-4">Designed for crypto</p>
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  data-testid={`stat-${index}`}
                >
                  <div className="w-10 h-10 border border-border flex items-center justify-center mb-4">
                    <stat.icon className="w-5 h-5 text-foreground" strokeWidth={2.5} />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-1" data-testid={`text-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-3 gap-1 h-full min-h-[300px]">
              <div className="bg-[#F5F5F5] col-span-2 row-span-2 flex items-center justify-center">
                <span className="text-6xl md:text-7xl font-bold text-[#2D5A4A]">0$</span>
              </div>
              <div className="bg-[#2D5A4A] row-span-3"></div>
              <div className="bg-[#2D5A4A] col-span-2 flex items-center justify-center py-6">
                <span className="text-white text-lg">USD transfer fees</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const tiers = [
    {
      name: "Basic",
      subtitle: "Perfect for trying out",
      description: "No verification required. Get started instantly with low limits.",
      singleCardLimit: "Up to $250",
      monthlyCap: "$750",
      fee: "0.75%",
      feeExtra: "+ $0.50",
      features: [
        { text: "Single-card limit: Up to $250", included: true },
        { text: "Monthly cap: $750", included: true },
        { text: "No verification required", included: true },
        { text: "7-day card validity", included: true },
        { text: "Apple/Google Pay", included: true },
        { text: "Priority support", included: false },
      ],
      highlighted: false,
      badge: null,
    },
    {
      name: "Standard",
      subtitle: "Most popular choice",
      description: "Selective disclosure for higher limits with privacy preserved.",
      singleCardLimit: "Up to $5,000",
      monthlyCap: "$25,000",
      fee: "0.40%",
      feeExtra: "+ $0.30",
      features: [
        { text: "Single-card limit: Up to $5,000", included: true },
        { text: "Monthly cap: $25,000", included: true },
        { text: "Selective disclosure only", included: true },
        { text: "30-day card validity", included: true },
        { text: "Apple/Google Pay", included: true },
        { text: "Priority support", included: true },
      ],
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      subtitle: "For high-volume users",
      description: "Custom limits with multi-attestor verification for maximum trust.",
      singleCardLimit: "Custom",
      monthlyCap: "Custom",
      fee: "Volume",
      feeExtra: "pricing",
      features: [
        { text: "Custom single-card limits", included: true },
        { text: "Custom monthly cap", included: true },
        { text: "Threshold attestations", included: true },
        { text: "Flexible card validity", included: true },
        { text: "Apple/Google Pay", included: true },
        { text: "Dedicated account manager", included: true },
      ],
      highlighted: false,
      badge: null,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-md ${tier.highlighted ? "bg-[#2D5A4A] text-white ring-2 ring-[#2D5A4A] ring-offset-4" : "bg-white"}`}
              data-testid={`card-pricing-${tier.name.toLowerCase()}`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#FF6B35] text-white text-xs font-semibold px-4 py-1 rounded-full">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2" data-testid={`text-pricing-name-${tier.name.toLowerCase()}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-4 ${tier.highlighted ? "text-white/80" : "text-muted-foreground"}`}>
                  {tier.subtitle}
                </p>
                <p className={`text-sm ${tier.highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                  {tier.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold" data-testid={`text-pricing-fee-${tier.name.toLowerCase()}`}>
                    {tier.fee}
                  </span>
                  <span className={`text-lg ${tier.highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                    {tier.feeExtra}
                  </span>
                </div>
                <p className={`text-sm mt-2 ${tier.highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                  per card issuance
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      feature.included 
                        ? tier.highlighted ? "bg-white/20" : "bg-[#2D5A4A]/10"
                        : "bg-gray-200"
                    }`}>
                      {feature.included ? (
                        <svg className={`w-3 h-3 ${tier.highlighted ? "text-white" : "text-[#2D5A4A]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm ${
                      feature.included 
                        ? tier.highlighted ? "text-white" : "text-foreground"
                        : "text-muted-foreground line-through"
                    }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                size="lg"
                className={`w-full ${tier.highlighted ? "bg-white text-[#2D5A4A] hover:bg-white/90" : "bg-[#2D5A4A] text-white hover:bg-[#2D5A4A]/90"}`}
                data-testid={`button-pricing-${tier.name.toLowerCase()}`}
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="bg-white p-6 rounded-md inline-block">
            <p className="text-sm text-muted-foreground mb-2">
              <span className="font-semibold text-foreground">Example calculation:</span>
            </p>
            <p className="text-lg">
              Create a $100 Basic card: $100 x 0.75% + $0.50 = <span className="font-bold text-[#2D5A4A]">$1.25 total</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function GlobeSection() {
  const [activeMarker, setActiveMarker] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const regions = [
    {
      id: "north-america",
      name: "North America",
      x: 25, y: 35,
      icons: [
        { icon: CreditCard, color: "#2D5A4A", bg: "#E8F5E9" },
        { icon: Wallet, color: "#0066FF", bg: "#E3F2FD" },
        { icon: Shield, color: "#FF6B35", bg: "#FFF3E0" },
        { icon: Zap, color: "#8B8B4B", bg: "#F9FBE7" },
      ],
    },
    {
      id: "europe",
      name: "Europe",
      x: 52, y: 28,
      icons: [
        { icon: Lock, color: "#2D5A4A", bg: "#E8F5E9" },
        { icon: CircleDollarSign, color: "#7BC9A6", bg: "#E0F2F1" },
        { icon: KeyRound, color: "#FF6B35", bg: "#FFF3E0" },
        { icon: ShieldCheck, color: "#0066FF", bg: "#E3F2FD" },
      ],
    },
    {
      id: "mena",
      name: "MENA",
      x: 58, y: 42,
      icons: [
        { icon: CreditCard, color: "#2D5A4A", bg: "#E8F5E9" },
        { icon: Fingerprint, color: "#0066FF", bg: "#E3F2FD" },
        { icon: Wallet, color: "#8B8B4B", bg: "#F9FBE7" },
        { icon: RefreshCw, color: "#FF6B35", bg: "#FFF3E0" },
        { icon: Shield, color: "#7BC9A6", bg: "#E0F2F1" },
      ],
    },
    {
      id: "asia",
      name: "Asia Pacific",
      x: 78, y: 35,
      icons: [
        { icon: Zap, color: "#FF6B35", bg: "#FFF3E0" },
        { icon: Lock, color: "#2D5A4A", bg: "#E8F5E9" },
        { icon: CreditCard, color: "#0066FF", bg: "#E3F2FD" },
        { icon: KeyRound, color: "#8B8B4B", bg: "#F9FBE7" },
      ],
    },
    {
      id: "south-america",
      name: "South America",
      x: 32, y: 65,
      icons: [
        { icon: Wallet, color: "#7BC9A6", bg: "#E0F2F1" },
        { icon: Shield, color: "#FF6B35", bg: "#FFF3E0" },
        { icon: CircleDollarSign, color: "#2D5A4A", bg: "#E8F5E9" },
      ],
    },
  ];

  useEffect(() => {
    if (!isDragging && !activeMarker) {
      const interval = setInterval(() => {
        setRotation((r) => (r + 0.5) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isDragging, activeMarker]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const delta = e.clientX - startX;
      setRotation((r) => r + delta * 0.5);
      setStartX(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMarkerClick = (region: typeof regions[0]) => {
    setActiveMarker(activeMarker === region.id ? null : region.id);
  };

  const activeRegion = regions.find((r) => r.id === activeMarker);

  return (
    <section id="global" className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm text-muted-foreground mb-4">Global Reach</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Global Reach.<br />
              <span className="text-[#2D5A4A]">Real Impact.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              ShadowSpend cards are accepted in 180+ countries. Click the markers to explore our presence in each region.
            </p>
            
            {activeRegion && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-white p-6 rounded-md border border-border shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-lg font-semibold">{activeRegion.name}</h3>
                  <X 
                    className="w-4 h-4 text-[#2D5A4A] cursor-pointer ml-auto" 
                    onClick={() => setActiveMarker(null)}
                    data-testid="button-close-region"
                  />
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {activeRegion.icons.map((item, idx) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={idx}
                        className="aspect-square flex items-center justify-center rounded-md"
                        style={{ backgroundColor: item.bg }}
                        data-testid={`icon-region-${activeRegion.id}-${idx}`}
                      >
                        <IconComponent className="w-6 h-6" style={{ color: item.color }} strokeWidth={2} />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] md:h-[600px] flex items-center justify-center"
          >
            <div
              ref={containerRef}
              className="relative w-[450px] h-[450px] md:w-[500px] md:h-[500px] cursor-grab active:cursor-grabbing select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              data-testid="globe-container"
            >
              <div 
                className="absolute inset-0 rounded-full"
                style={{
                  background: "radial-gradient(circle at 30% 30%, #e8f5e9 0%, #c8e6c9 30%, #81c784 60%, #4caf50 100%)",
                  boxShadow: "inset -30px -30px 60px rgba(0,0,0,0.15), 0 0 80px rgba(45,90,74,0.3)",
                }}
              />
              
              <svg 
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                style={{ transform: `rotateY(${rotation}deg)`, transformStyle: "preserve-3d" }}
              >
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(45,90,74,0.2)" strokeWidth="0.3"/>
                  </pattern>
                </defs>
                <circle cx="50" cy="50" r="49" fill="url(#grid)" />
                
                <ellipse cx="50" cy="50" rx="49" ry="49" fill="none" stroke="rgba(45,90,74,0.3)" strokeWidth="0.5" />
                <ellipse cx="50" cy="50" rx="35" ry="49" fill="none" stroke="rgba(45,90,74,0.2)" strokeWidth="0.3" />
                <ellipse cx="50" cy="50" rx="20" ry="49" fill="none" stroke="rgba(45,90,74,0.2)" strokeWidth="0.3" />
                <line x1="1" y1="50" x2="99" y2="50" stroke="rgba(45,90,74,0.2)" strokeWidth="0.3" />
                <line x1="50" y1="1" x2="50" y2="99" stroke="rgba(45,90,74,0.2)" strokeWidth="0.3" />
                
                <path d="M 15 25 Q 20 20 30 22 L 35 30 Q 32 40 25 45 L 18 38 Q 12 32 15 25" fill="rgba(200,230,201,0.8)" stroke="rgba(45,90,74,0.4)" strokeWidth="0.5"/>
                <path d="M 20 55 Q 25 52 30 58 L 35 70 Q 30 78 22 75 L 18 65 Q 17 60 20 55" fill="rgba(200,230,201,0.8)" stroke="rgba(45,90,74,0.4)" strokeWidth="0.5"/>
                <path d="M 45 20 Q 55 18 60 25 L 55 35 Q 48 38 42 32 L 45 20" fill="rgba(200,230,201,0.8)" stroke="rgba(45,90,74,0.4)" strokeWidth="0.5"/>
                <path d="M 50 45 Q 58 42 65 48 L 60 55 Q 52 58 48 52 L 50 45" fill="rgba(200,230,201,0.8)" stroke="rgba(45,90,74,0.4)" strokeWidth="0.5"/>
                <path d="M 65 25 Q 78 22 85 35 L 80 50 Q 72 55 65 48 L 62 35 Q 62 28 65 25" fill="rgba(200,230,201,0.8)" stroke="rgba(45,90,74,0.4)" strokeWidth="0.5"/>
                <path d="M 40 75 Q 55 72 65 80 L 55 88 Q 45 90 40 85 L 40 75" fill="rgba(200,230,201,0.8)" stroke="rgba(45,90,74,0.4)" strokeWidth="0.5"/>
              </svg>

              {regions.map((region) => (
                <button
                  key={region.id}
                  className={`absolute w-8 h-8 rounded-md flex items-center justify-center cursor-pointer transition-all duration-200 shadow-lg ${
                    activeMarker === region.id 
                      ? "bg-[#FF6B35] scale-110" 
                      : "bg-[#2D5A4A] hover:scale-110"
                  }`}
                  style={{
                    left: `${region.x}%`,
                    top: `${region.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMarkerClick(region);
                  }}
                  data-testid={`marker-${region.id}`}
                >
                  <Plus className="w-4 h-4 text-white" strokeWidth={3} />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      question: "How does verification work?",
      answer: "Basic tier requires no verification for low limits. For higher limits, we use selective disclosure — you prove only what's needed (e.g., 'over 18' or 'resident of country X') without sharing full documents. Verifiable Identity Tokens confirm your status without re-sharing data.",
    },
    {
      question: "Will you keep my documents?",
      answer: "No. Raw documents are never stored. Only minimal verification metadata and revocation status are kept by the compliance provider as required by law. We fuse privacy with compliance — you control your data.",
    },
    {
      question: "Does the platform hold my funds?",
      answer: "No. Funds are locked in a smart contract escrow until issuance. The platform does not store users' private keys or custody funds long-term. Automatic refunds trigger if issuance cannot complete.",
    },
    {
      question: "How long are cards valid?",
      answer: "Default validity is 7 days. A single-use option is also available for maximum privacy and minimal traceability.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm text-muted-foreground mb-4">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="multiple" defaultValue={["item-0", "item-1", "item-2", "item-3"]} className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border bg-white px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5" data-testid={`accordion-faq-${index}`}>
                  <span className="font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type NewsletterFormData = z.infer<typeof newsletterSchema>;

function CTASection() {
  const { toast } = useToast();
  
  const form = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: NewsletterFormData) => {
      return apiRequest("POST", "/api/newsletter", data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been added to our early access list.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: NewsletterFormData) {
    subscribeMutation.mutate(data);
  }

  return (
    <section className="py-20 md:py-32 bg-[#2D5A4A]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hidden lg:block">
            <div className="grid grid-cols-4 gap-1 h-64">
              <div className="bg-[#7BC9A6] col-span-2 row-span-2"></div>
              <div className="bg-[#8B8B4B]"></div>
              <div className="bg-[#2D5A4A] border border-white/20"></div>
              <div className="bg-[#FF6B35]"></div>
              <div className="bg-[#0066FF]"></div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <p className="text-sm text-white/70 mb-4">Where Money Moves</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Sign up for early access
            </h2>
            <p className="text-white/80 mb-2">
              Get regular updates and in-depth research on privacy-first crypto spending.
            </p>
            <p className="text-white font-medium mb-6">
              Never spammed, never shared, just the info you need to stay ahead.
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          placeholder="Enter your email"
                          className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white"
                          data-testid="input-newsletter-email"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="h-12 px-8 bg-white text-[#2D5A4A] hover:bg-white/90"
                  disabled={subscribeMutation.isPending}
                  data-testid="button-newsletter-submit"
                >
                  {subscribeMutation.isPending ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            </Form>

            <p className="text-xs text-white/50 mt-4">
              By submitting this form I have read and acknowledged the <a href="#" className="underline">Privacy Policy</a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = {
    Products: ["Virtual Cards", "API Access", "Documentation"],
    About: ["Company", "Careers", "Brand Kit"],
    Learn: ["Learn Center", "Blog", "FAQs"],
    Legal: ["Privacy Policy", "Terms of Use", "Cookie Settings"],
  };

  return (
    <footer className="py-16 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-[#2D5A4A] flex items-center justify-center">
                <CreditCard className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold">ShadowSpend</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Privacy-first virtual cards for crypto.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-muted-foreground">All systems operational</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-medium mb-4 text-sm">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${category.toLowerCase()}-${link.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2025 ShadowSpend. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesDetailSection />
        <StatsSection />
        <GlobeSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
