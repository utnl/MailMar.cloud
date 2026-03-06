"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Check,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PricingContent() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const plans = [
    {
      name: "Starter",
      price: 29,
      description: "Perfect for small businesses getting started",
      subscribers: "Up to 5,000",
      emails: "10,000/month",
      features: [
        "Email campaign builder",
        "Basic templates",
        "Up to 10,000 emails/month",
        "Basic analytics",
        "Email support",
        "Standard integrations",
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Professional",
      price: 79,
      description: "Best for growing businesses",
      subscribers: "Up to 25,000",
      emails: "Unlimited",
      features: [
        "Everything in Starter",
        "Advanced templates",
        "Unlimited emails",
        "Advanced analytics",
        "Priority email support",
        "Automation workflows",
        "A/B testing",
        "50+ integrations",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: null,
      description: "For large-scale operations",
      subscribers: "Unlimited",
      emails: "Unlimited",
      features: [
        "Everything in Professional",
        "Dedicated account manager",
        "Custom integrations",
        "API access",
        "24/7 phone support",
        "Training & onboarding",
        "Custom features",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  const faqs = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we will prorate your billing accordingly.",
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes! Start with our free plan and upgrade whenever you are ready. No credit card required to get started.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express) and offer annual billing with a 20% discount.",
    },
    {
      question: "Is there a contract?",
      answer: "No contracts required. You can cancel your subscription anytime with just one click. No hidden fees or penalties.",
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee if you are not satisfied with our service. No questions asked.",
    },
    {
      question: "Can I get a custom plan?",
      answer: "Absolutely! Contact our sales team to discuss custom plans tailored to your specific needs and budget.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navigation />

      {/* Page Header */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-accent/5 rounded-full blur-[100px]" />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
              Flexible Plans
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 font-heading tracking-tight leading-[1.1]">
              Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Choose the plan that fits your business needs. No hidden fees. No surprises.
              Upgrade or downgrade anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 md:py-32 relative z-10">
        <div className="container">
          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-start"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, scale: 0.95, y: 30 },
                  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
                }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card
                  className={`relative p-10 h-full border transition-all duration-500 flex flex-col rounded-[2.5rem] ${
                    plan.highlighted
                      ? "border-primary shadow-[0_30px_60px_rgba(37,99,235,0.15)] bg-white ring-4 ring-primary/5 z-10"
                      : "border-slate-200 hover:shadow-xl bg-white/80 backdrop-blur-sm"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-lg">
                      Most Popular
                    </div>
                  )}

                  <div className="flex flex-col gap-8 flex-1">
                    <div>
                      <h3 className="text-2xl font-black text-foreground mb-3 font-heading tracking-tight underline decoration-primary/20 decoration-4 underline-offset-4">
                        {plan.name}
                      </h3>
                      <p className="text-slate-500 font-medium">
                        {plan.description}
                      </p>
                    </div>

                    <div className="py-8 border-y border-slate-100">
                      {plan.price ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-black text-foreground tracking-tighter">
                            ${plan.price}
                          </span>
                          <span className="text-slate-400 font-bold">/month</span>
                        </div>
                      ) : (
                        <div className="text-3xl font-black text-foreground tracking-tighter">
                          Custom Pricing
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Subscribers</span>
                        <span className="text-sm font-black text-foreground">{plan.subscribers}</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Emails</span>
                        <span className="text-sm font-black text-foreground">{plan.emails}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 group/feat">
                          <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/feat:bg-emerald-500/20 transition-colors">
                            <Check className="text-emerald-600" size={12} strokeWidth={3} />
                          </div>
                          <span className="text-slate-600 text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    className={`w-full mt-10 h-16 rounded-2xl font-black text-lg shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] ${
                      plan.highlighted
                        ? "bg-primary text-white shadow-primary/30"
                        : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-3" size={20} strokeWidth={3} />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6 font-heading tracking-tight">
              Got Questions? <span className="text-primary italic">We've got answers.</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Everything you need to know about our plans, billing, and services.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={false}
              >
                <Card
                  className={`border transition-all duration-300 overflow-hidden ${
                    expandedFaq === index 
                      ? "border-primary shadow-xl shadow-primary/5 ring-1 ring-primary/10" 
                      : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                  } rounded-2xl`}
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 flex items-center justify-between transition-colors text-left"
                  >
                    <span className={`text-lg font-bold ${expandedFaq === index ? "text-primary" : "text-foreground"}`}>
                      {faq.question}
                    </span>
                    <div className={`p-2 rounded-full transition-transform duration-300 ${expandedFaq === index ? "bg-primary/10 rotate-180" : "bg-slate-100"}`}>
                      <ChevronDown className={expandedFaq === index ? "text-primary" : "text-slate-500"} size={20} />
                    </div>
                  </button>

                  <AnimatePresence>
                    {expandedFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-2 text-slate-500 leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Dark Premium */}
      <section className="py-24 md:py-32 bg-slate-50 overflow-hidden">
        <div className="container">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#0f172a] rounded-[3rem] p-12 md:p-24 text-center border border-slate-800 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-linear-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -top-32 -right-32 w-80 h-80 bg-primary/20 rounded-full blur-[100px]"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-32 -left-32 w-80 h-80 bg-accent/20 rounded-full blur-[100px]"
            />

            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-4xl flex items-center justify-center mb-10 border border-white/10"
              >
                <Zap className="text-primary fill-primary" size={40} />
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-black text-white mb-8 font-heading tracking-tight leading-[1.1] max-w-4xl">
                Ready to transform your <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Email Marketing?</span>
              </h2>
              
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                No credit card required. Start your 14-day free trial today and experience the power of MailMar.cloud.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button className="bg-primary hover:bg-primary/90 text-white text-xl h-20 px-16 rounded-4xl font-black shadow-2xl shadow-primary/40 transition-all hover:scale-105 active:scale-95 group">
                  Get Started Now
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={28} />
                </Button>
                <Button
                  variant="outline"
                  className="text-white border-slate-700 bg-white/5 hover:bg-white/10 text-xl h-20 px-12 rounded-4xl font-bold backdrop-blur-sm transition-all"
                >
                  Contact Sales
                </Button>
              </div>

              <p className="mt-10 text-sm text-slate-500 font-bold uppercase tracking-widest">
                Trusted by 5,000+ businesses globally
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
