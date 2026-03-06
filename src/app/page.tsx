"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Mail,
  BarChart3,
  Zap,
  Shield,
  Smartphone,
  Users,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: Mail,
      title: "Easy-to-Use Editor",
      description: "Drag-and-drop interface for creating stunning emails with pre-built templates.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Track opens, clicks, and conversions with detailed performance insights.",
    },
    {
      icon: Zap,
      title: "Smart Automation",
      description: "Automated workflows and trigger-based campaigns for personalization at scale.",
    },
    {
      icon: Shield,
      title: "Reliable Delivery",
      description: "99.9% uptime guarantee with enterprise-grade infrastructure.",
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive",
      description: "All emails look perfect on every device and screen size.",
    },
    {
      icon: Users,
      title: "List Management",
      description: "Advanced segmentation and subscriber management tools.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStart Inc.",
      quote: "MailFlow transformed how we manage our email campaigns. It's intuitive and powerful.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    },
    {
      name: "Michael Chen",
      company: "Growth Co.",
      quote: "The automation features alone have saved us hours every week. Highly recommended!",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    },
    {
      name: "Emma Rodriguez",
      company: "Creative Agency",
      quote: "Best email marketing platform we've used. Great support and continuous improvements.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20 pb-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.4, 0.3],
              x: [0, 30, 0],
              y: [0, 20, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1.1, 1, 1.1],
              opacity: [0.4, 0.5, 0.4],
              x: [0, -30, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px]" 
          />
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col gap-8 max-w-2xl"
            >
              <div className="flex flex-col gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 w-fit"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  <span className="text-xs font-bold text-primary tracking-wider uppercase">Next-Gen Email Marketing</span>
                </motion.div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tighter font-heading">
                  Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Marketing</span> to the Cloud
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Join 5,000+ businesses using MailMar.cloud to create stunning campaigns, automate workflows, and drive unprecedented growth.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-white text-lg h-14 px-10 rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105 group">
                  Start free trial
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
                <Button
                  variant="outline"
                  className="text-foreground border-border hover:bg-muted/50 text-lg h-14 px-10 rounded-2xl backdrop-blur-sm transition-all"
                >
                  Watch Demo
                </Button>
              </div>

              {/* Stats/Trust */}
              <div className="flex items-center gap-6 pt-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden shadow-lg">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="User" />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-white bg-accent flex items-center justify-center text-white text-xs font-bold shadow-lg">
                    +5k
                  </div>
                </div>
                <div className="h-10 w-[1px] bg-border mx-2" />
                <div className="flex flex-col">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span key={i} className="text-accent text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Trusted by global startups</p>
                </div>
              </div>
            </motion.div>

            {/* Right Image / Visual */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, rotate: 5 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 p-4"
              >
                <img
                  src="/hero-main.png"
                  alt="MailMar Cloud Platform"
                  className="w-full h-auto drop-shadow-[0_20px_50px_rgba(37,99,235,0.3)] rounded-3xl"
                />
              </motion.div>

              {/* Decorative Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-10 z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 hidden xl:flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">99% Delivery</p>
                  <p className="text-[10px] text-muted-foreground">Enterprise standard</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -right-6 z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 hidden xl:flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Real-time Analytics</p>
                  <p className="text-[10px] text-muted-foreground">Live tracking</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -ml-64 -mb-64" />

        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-primary uppercase bg-primary/10 rounded-full"
            >
              Our Core Features
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 font-heading tracking-tight"
            >
              Why Choose MailMar.cloud?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              We provide the most comprehensive suite of tools to help you build, 
              send, and scale your email marketing campaigns.
            </motion.p>
          </div>

          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                  }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Card
                    className="p-10 h-full border border-slate-200 bg-white/50 backdrop-blur-sm hover:bg-white transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:border-primary/20 relative overflow-hidden rounded-3xl"
                  >
                    {/* Hover Decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500" />
                    
                    <div className="flex flex-col gap-6 relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform duration-300">
                        <Icon className="text-white" size={32} />
                      </div>
                      
                      <div className="flex flex-col gap-3">
                        <h3 className="text-2xl font-bold text-foreground font-heading">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>

                      <div className="mt-auto pt-6 border-t border-slate-100/50 flex items-center text-primary font-bold text-sm group/btn cursor-pointer">
                        Learn more 
                        <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading">
              Loved by Our Customers
            </h2>
            <p className="text-lg text-muted-foreground">
              See what businesses are saying about MailMar.cloud
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 border border-border bg-gradient-to-br from-white to-muted/20 hover:shadow-lg transition-all"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span key={i} className="text-accent text-lg">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-foreground italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - Dark Highlight */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        {/* Animated Background Glows */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-accent/20 rounded-full blur-[100px]" />
        
        <div className="container relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Active Customers", value: "5K+" },
              { label: "Emails Sent", value: "1B+" },
              { label: "Uptime", value: "99.9%" },
              { label: "Support", value: "24/7" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-2"
              >
                <p className="text-4xl md:text-6xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-linear-to-b from-white to-white/50">
                  {stat.value}
                </p>
                <p className="text-sm md:text-base font-medium text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white overflow-hidden">
        <div className="container">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-linear-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] rounded-[3rem] p-12 md:p-24 text-center border border-slate-800 shadow-2xl relative overflow-hidden group"
          >
            {/* Animated Gradient Background Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            {/* Decorative Floating Elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/20 rounded-full blur-[80px]"
            />

            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-10 border border-white/10"
              >
                <Zap className="text-primary fill-primary" size={40} />
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 font-heading tracking-tight max-w-4xl leading-[1.1]">
                Ready to elevate your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Email Marketing?</span>
              </h2>
              
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                Join 5,000+ businesses using MailMar.cloud to create stunning campaigns, automate workflows, and drive unprecedented growth.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button className="bg-primary hover:bg-primary/90 text-white text-lg h-16 px-12 rounded-2xl font-bold shadow-2xl shadow-primary/40 transition-all hover:scale-105 active:scale-95 group">
                  Start your 14-day free trial
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
                </Button>
                <Button
                  variant="outline"
                  className="text-white border-slate-700 bg-white/5 hover:bg-white/10 text-lg h-16 px-12 rounded-2xl font-semibold backdrop-blur-sm transition-all"
                >
                  Schedule a Demo
                </Button>
              </div>

              <p className="mt-8 text-sm text-slate-500 font-medium">
                No credit card required. Cancel anytime.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
