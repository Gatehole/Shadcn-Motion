import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
  Zap,
  Shield,
  Lock,
  Trash2,
  Globe,
  Wallet,
  CreditCard,
  Send,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Clock,
  Key,
  ShoppingCart,
  Eye,
  Fingerprint,
  FileCheck,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
};

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-white/10"
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <a href="#" className="flex items-center gap-2" data-testid="link-logo">
            <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-black" />
            </div>
            <span className="text-lg md:text-xl font-bold tracking-tight">ShadowSpend</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">How It Works</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">Pricing</a>
            <a href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" data-testid="button-login">
              Log In
            </Button>
            <Button size="sm" data-testid="button-get-started">
              Get Started
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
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
            className="md:hidden pb-6 border-t border-white/10 pt-4"
          >
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)} data-testid="link-features-mobile">Features</a>
              <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)} data-testid="link-how-it-works-mobile">How It Works</a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)} data-testid="link-pricing-mobile">Pricing</a>
              <a href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)} data-testid="link-faq-mobile">FAQ</a>
              <div className="flex flex-col gap-2 mt-2">
                <Button variant="outline" className="w-full" data-testid="button-login-mobile">Log In</Button>
                <Button className="w-full" data-testid="button-get-started-mobile">Get Started</Button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
}

function HeroSection() {
  const keyValueItems = [
    { icon: Eye, text: "Verify only what's necessary" },
    { icon: Key, text: "Non-custodial: your keys stay in your wallet" },
    { icon: Wallet, text: "Add to Apple/Google Pay instantly" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-32">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-xs tracking-wide">
              <Sparkles className="w-3 h-3 mr-2" />
              Privacy-First Virtual Cards
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6"
          >
            Private virtual cards for crypto{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              verify only what matters
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Privacy when you want it. Compliance when you need it. Create disposable virtual cards 
            from your crypto without oversharing personal data.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button size="lg" className="w-full sm:w-auto text-base px-8" data-testid="button-hero-cta">
              Create Your Card
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 backdrop-blur-md bg-white/5 border-white/20" data-testid="button-hero-secondary">
              How It Works
            </Button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8"
          >
            {keyValueItems.map((item, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                className="flex items-center justify-center gap-3 p-4 rounded-md bg-white/5 border border-white/10"
                data-testid={`card-value-${index}`}
              >
                <item.icon className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <span className="text-sm text-muted-foreground" data-testid={`text-value-${index}`}>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Fingerprint,
      title: "Selective Disclosure",
      description: "Prove only what's needed — 'over 18', 'country resident', or 'passed verification' — without sharing full identity documents. Privacy-preserving verification for higher limits.",
    },
    {
      icon: Shield,
      title: "Zero-Knowledge Attestations",
      description: "Optional ZK-based proofs where trusted attesters provide cryptographic evidence of compliance without revealing underlying personal information.",
    },
    {
      icon: FileCheck,
      title: "Verifiable Identity Tokens",
      description: "Short-lived, revocable tokens (VIT) confirm your status and limits without re-sharing documents. Privacy-aware verification that respects your data.",
    },
    {
      icon: Lock,
      title: "Non-Custodial Flow",
      description: "Funds remain in a smart contract escrow until card issuance. The platform never holds users' private keys or stores raw personal documents.",
    },
    {
      icon: Trash2,
      title: "Disposable Proofs",
      description: "We store no raw PII. Only minimal verification metadata and revocation status are kept — the absolute minimum required for compliance.",
    },
    {
      icon: RefreshCw,
      title: "Fail-Safe Refunds",
      description: "If issuance fails due to any check, automatic refund workflows trigger immediately. You're always notified with clear next steps.",
    },
  ];

  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-900/5 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="secondary" className="mb-4">
              Features
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            Everything you need for{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              private spending
            </span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Built for privacy-conscious users who want the flexibility of crypto with the convenience of traditional payments.
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="h-full border-white/10 bg-card/50 backdrop-blur-sm hover:border-white/20 transition-colors group" data-testid={`card-feature-${index}`}>
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-md bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <CardTitle className="text-lg font-semibold" data-testid={`text-feature-title-${index}`}>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${index}`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: CreditCard,
      title: "Choose amount",
      description: "Pick the card value and funding method (wallet / USDC).",
    },
    {
      number: "02",
      icon: Send,
      title: "Send payment",
      description: "Complete the on-chain transfer as instructed.",
    },
    {
      number: "03",
      icon: CheckCircle,
      title: "On-chain confirmation",
      description: "Smart contract locks funds and emits an issuance event.",
    },
    {
      number: "04",
      icon: Sparkles,
      title: "Issuance",
      description: "The issuing partner mints a tokenized PAN and encrypted details are delivered to your session.",
    },
    {
      number: "05",
      icon: ShoppingCart,
      title: "Spend",
      description: "Use the card instantly online or add to your mobile wallet.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/5 via-transparent to-blue-900/5" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="secondary" className="mb-4">
              Process
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            From crypto to spendable card in 5 simple steps
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="relative"
        >
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative"
              >
                <div className="flex flex-col items-center text-center p-6 rounded-md bg-card/30 border border-white/10 hover:border-purple-500/30 transition-colors h-full" data-testid={`card-step-${index}`}>
                  <div className="relative mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
                      <step.icon className="w-7 h-7 text-purple-400" />
                    </div>
                    <span className="absolute -top-2 -right-2 text-xs font-bold text-purple-400 bg-background px-2 py-0.5 rounded-full border border-purple-500/30" data-testid={`text-step-number-${index}`}>
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2" data-testid={`text-step-title-${index}`}>{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-step-desc-${index}`}>
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                    <ArrowRight className="w-4 h-4 text-purple-400/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  const benefits = [
    {
      icon: Clock,
      title: "Fast",
      description: "Issuance target under 2 minutes",
      highlight: "< 2 min",
    },
    {
      icon: Lock,
      title: "Secure",
      description: "End-to-end encryption for viewing card data",
      highlight: "E2E",
    },
    {
      icon: CreditCard,
      title: "Practical",
      description: "Spend crypto without selling on exchanges",
      highlight: "Direct",
    },
    {
      icon: Eye,
      title: "Controlled",
      description: "Transparent limits to prevent misuse",
      highlight: "Clear",
    },
  ];

  return (
    <section className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="border-white/10 bg-gradient-to-br from-purple-500/5 to-transparent hover:from-purple-500/10 transition-colors h-full" data-testid={`card-benefit-${index}`}>
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-7 h-7 text-purple-400" />
                  </div>
                  <Badge variant="outline" className="mb-3 text-purple-400 border-purple-400/30" data-testid={`badge-benefit-${index}`}>
                    {benefit.highlight}
                  </Badge>
                  <h3 className="font-semibold mb-2" data-testid={`text-benefit-title-${index}`}>{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-benefit-desc-${index}`}>{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PricingSection() {
  const tiers = [
    {
      name: "Basic",
      subtitle: "No verification",
      singleCardLimit: "Up to $250",
      monthlyCap: "$750",
      fee: "0.75% + $0.50",
      wallet: true,
      refund: "Standard processing fee",
      verification: "None",
      highlighted: false,
    },
    {
      name: "Standard",
      subtitle: "Selective disclosure",
      singleCardLimit: "Up to $5,000",
      monthlyCap: "$25,000",
      fee: "0.40% + $0.30",
      wallet: true,
      refund: "Standard processing fee",
      verification: "Minimal claims only",
      highlighted: true,
    },
    {
      name: "Enterprise",
      subtitle: "Multi-attestor",
      singleCardLimit: "Custom",
      monthlyCap: "Custom",
      fee: "Volume pricing",
      wallet: true,
      refund: "Custom SLA",
      verification: "Threshold attestations",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-900/5 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="secondary" className="mb-4">
              Pricing
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Choose the tier that fits your needs. No hidden fees.
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {tiers.map((tier, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className={`h-full border-white/10 relative overflow-hidden ${tier.highlighted ? "border-purple-500/50 bg-gradient-to-b from-purple-500/10 to-transparent" : "bg-card/50"}`} data-testid={`card-pricing-${tier.name.toLowerCase()}`}>
                {tier.highlighted && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
                )}
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-xl" data-testid={`text-pricing-name-${tier.name.toLowerCase()}`}>{tier.name}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {tier.subtitle}
                    </Badge>
                  </div>
                  <div className="text-3xl font-bold text-purple-400" data-testid={`text-pricing-fee-${tier.name.toLowerCase()}`}>
                    {tier.fee}
                  </div>
                  <p className="text-sm text-muted-foreground">per issuance</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-sm text-muted-foreground">Single-card limit</span>
                      <span className="text-sm font-medium" data-testid={`text-pricing-limit-${tier.name.toLowerCase()}`}>{tier.singleCardLimit}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-sm text-muted-foreground">Monthly cap</span>
                      <span className="text-sm font-medium" data-testid={`text-pricing-cap-${tier.name.toLowerCase()}`}>{tier.monthlyCap}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-sm text-muted-foreground">Add-to-wallet</span>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-sm text-muted-foreground">Verification</span>
                      <span className="text-sm font-medium" data-testid={`text-pricing-verification-${tier.name.toLowerCase()}`}>{tier.verification}</span>
                    </div>
                  </div>
                  <Button 
                    className={`w-full mt-4 ${tier.highlighted ? "" : "variant-outline"}`}
                    variant={tier.highlighted ? "default" : "outline"}
                    data-testid={`button-pricing-${tier.name.toLowerCase()}`}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 p-6 rounded-md bg-card/30 border border-white/10 text-center"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Example:</span> Create a $100 Basic card → fee: $100 × 0.75% + $0.50 = <span className="text-purple-400 font-semibold">$1.25 total</span>
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Issuing partner settlement fees may apply depending on fiat pair and volume. All fees are shown before you confirm payment.
          </p>
        </motion.div>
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
    <section id="faq" className="py-24 md:py-32 relative">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="secondary" className="mb-4">
              FAQ
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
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
                className="border border-white/10 rounded-md px-6 data-[state=open]:bg-card/50"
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

  const onSubmit = (data: NewsletterFormData) => {
    subscribeMutation.mutate(data);
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-pink-900/10 to-purple-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 text-center">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Ready to try?{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Create your first virtual card now
            </span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Fast, private, and instantly usable. Join thousands of users who've already made the switch.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button size="lg" className="w-full sm:w-auto text-base px-8" data-testid="button-cta-create">
              Create Your Card
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 backdrop-blur-md bg-white/5 border-white/20" data-testid="button-cta-beta">
              Join Beta
            </Button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="max-w-md mx-auto"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Or sign up for early access updates:
            </p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          className="bg-white/5 border-white/20"
                          data-testid="input-newsletter-email"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  disabled={subscribeMutation.isPending}
                  data-testid="button-newsletter-submit"
                >
                  {subscribeMutation.isPending ? "..." : "Subscribe"}
                </Button>
              </form>
            </Form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "FAQ", href: "#faq" },
    ],
    company: [
      { name: "About", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Careers", href: "#" },
    ],
    legal: [
      { name: "Terms & Conditions", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "Support", href: "#" },
    ],
  };

  return (
    <footer className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4" data-testid="link-footer-logo">
              <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-black" />
              </div>
              <span className="text-lg font-bold tracking-tight">ShadowSpend</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Privacy-first virtual cards powered by crypto. Non-custodial, disposable, and compliant.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid={`link-footer-product-${link.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid={`link-footer-company-${link.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid={`link-footer-legal-${link.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 ShadowSpend — Privacy-first virtual cards.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter" data-testid="link-social-twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Discord" data-testid="link-social-discord">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub" data-testid="link-social-github">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <BenefitsSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
