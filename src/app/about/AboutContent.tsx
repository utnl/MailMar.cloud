"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Heart,
  Lightbulb,
  Shield,
  Zap,
  ArrowRight,
  Linkedin,
  Twitter,
  Users,
  Target,
  Award,
} from "lucide-react";

import { motion } from "framer-motion";

export default function AboutContent() {
  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "We listen to our customers and build features based on real needs. Your success is our top priority.",
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      icon: Lightbulb,
      title: "Simplicity",
      description: "We believe powerful tools should be easy to use. Every design focuses on a minimalist experience.",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: Shield,
      title: "Reliability",
      description: "Your emails are important. We commit to 99.9% uptime and enterprise-grade security infrastructure.",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We continuously improve and update new features to keep up with technology trends.",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
  ];

  const team = [
    {
      name: "John Smith",
      role: "Founder & CEO",
      bio: "Email Marketing expert with over 15 years of experience. Passionate about bringing marketing tools to everyone.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    },
    {
      name: "Sarah Williams",
      role: "Product Director",
      bio: "Strategist focused on user experience. Leading the team in constant development and innovation.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    },
    {
      name: "Michael Brown",
      role: "Technical Director",
      bio: "Full-stack engineer specialized in large-scale systems. Ensuring the platform is always stable and high-performance.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    },
    {
      name: "Emily Davis",
      role: "Head of Customer Success",
      bio: "Always accompanying and supporting customers to achieve the most effective marketing goals.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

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
              Our Journey
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-foreground mb-6 font-heading tracking-tight leading-[1.1]">
              About <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">MailMar.cloud</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Empowering businesses with email marketing excellence since 2020. 
              We build tools that make communication powerful and simple.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              <div className="w-16 h-1 bg-primary rounded-full" />
              <h2 className="text-3xl md:text-5xl font-black text-foreground font-heading tracking-tight">
                Our Story
              </h2>
              <div className="flex flex-col gap-6 text-slate-500 text-lg leading-relaxed font-medium">
                <p>
                  MailMar.cloud was founded in 2020 with a simple mission: to make professional email marketing accessible to everyone. We believe powerful tools shouldn't require a PhD to operate or cost a fortune.
                </p>
                <p>
                  Starting as a small team of email marketing enthusiasts, we have grown to serve thousands of businesses worldwide. From startups to enterprises, everyone trusts MailMar to deliver their most important messages.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="flex flex-col gap-2">
                  <span className="text-4xl font-black text-primary">2020</span>
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Year Founded</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-4xl font-black text-accent">5000+</span>
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Clients</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0, scale: 0.9 }}
              whileInView={{ x: 0, opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-linear-to-tr from-primary/10 to-accent/10 rounded-4xl blur-2xl -z-10" />
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663387629428/eSpHQteGenWzyiq3joXXPz/about-section-dgxyG2mBSJNwWkQbkNS4xp.webp"
                alt="Our Story"
                className="w-full h-auto rounded-4xl shadow-2xl relative z-10 border-8 border-white"
              />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white rounded-3xl shadow-xl z-20 hidden md:flex items-center justify-center border border-slate-100">
                < Award className="text-primary" size={60} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-slate-50 relative">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-heading tracking-tight">
              Our Core <span className="text-primary italic">Values</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
              The principles that guide everything we build and every decision we make.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card
                    className="p-10 border border-slate-200 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 bg-white h-full rounded-4xl group"
                  >
                    <div className="flex flex-col gap-6">
                      <div className={`w-14 h-14 rounded-2xl ${value.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                        <Icon className={value.color} size={28} />
                      </div>
                      <h3 className="text-2xl font-black text-foreground font-heading tracking-tight">
                        {value.title}
                      </h3>
                      <p className="text-slate-500 leading-relaxed font-medium">
                        {value.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-heading tracking-tight">
              Meet Our <span className="text-accent italic">Experts</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
              A diverse team of designers, engineers, and strategists working together.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card
                  className="p-8 border border-slate-200 hover:shadow-2xl transition-all duration-500 bg-white text-center rounded-4xl group overflow-hidden relative"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col gap-6">
                    <div className="relative mx-auto">
                      <div className="absolute inset-0 bg-primary/10 rounded-full scale-110 group-hover:scale-125 transition-transform" />
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-32 h-32 rounded-full mx-auto relative z-10 ring-4 ring-white"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-foreground font-heading tracking-tight mb-1">
                        {member.name}
                      </h3>
                      <p className="text-primary font-black text-xs uppercase tracking-[0.2em] mb-4">
                        {member.role}
                      </p>
                      <p className="text-slate-500 text-sm leading-relaxed font-medium mb-6">
                        {member.bio}
                      </p>
                    </div>
                    <div className="flex gap-4 justify-center">
                      <a href="#" className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/10 transition-all">
                        <Linkedin size={20} />
                      </a>
                      <a href="#" className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/10 transition-all">
                        <Twitter size={20} />
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Dark Mode */}
      <section className="py-24 md:py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Happy Customers", value: "5K+", icon: Users },
              { label: "Emails Sent", value: "1B+", icon: Zap },
              { label: "Growth Years", value: "4+", icon: Target },
              { label: "Team Members", value: "50+", icon: Award },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-2">
                   <stat.icon className="text-primary" size={24} />
                </div>
                <p className="text-4xl md:text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-linear-to-b from-white to-white/50">
                  {stat.value}
                </p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Premium CTA */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-4xl p-12 md:p-20 text-center relative overflow-hidden border border-slate-100"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full -ml-32 -mb-32 blur-3xl" />

              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-heading tracking-tight relative z-10">
                Ready to talk? <span className="text-primary underline decoration-primary/20 decoration-8 underline-offset-8">We're here.</span>
              </h2>
              <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto font-medium relative z-10 leading-relaxed">
                Have any questions? We are always ready to listen and support you. 
                Our experts are available 24/7 to help you grow.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 relative z-10">
                <div className="p-8 rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Support Email</p>
                  <a href="mailto:support@mailmar.cloud" className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                    support@mailmar.cloud
                  </a>
                </div>
                <div className="p-8 rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Consultation Hotline</p>
                  <a href="tel:0123456789" className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                    0123.456.789
                  </a>
                </div>
              </div>

              <div className="flex justify-center relative z-10">
                <Button className="bg-primary hover:bg-primary/90 text-white text-xl h-20 px-16 rounded-2xl font-black shadow-2xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 group">
                  Send Message Now
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={28} strokeWidth={3} />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
