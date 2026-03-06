"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Mail,
  Zap,
  Users,
  BarChart3,
  Plug,
  Headphones,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import { motion } from "framer-motion";

export default function ServicesContent() {
  const services = [
    {
      icon: Mail,
      title: "Email Campaign Management",
      description: "Create and send professional email campaigns with an intuitive platform. Design beautiful emails without coding knowledge.",
      features: [
        "Drag-and-drop editor",
        "500+ customizable templates",
        "Mobile-responsive designs",
        "Automated scheduling",
        "Bulk email capabilities",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Zap,
      title: "Marketing Automation",
      description: "Automate your marketing workflows and nurture leads automatically. Set it once, run it forever.",
      features: [
        "Automated email sequences",
        "Behavior-based campaigns",
        "Lead scoring metrics",
        "User behavior tracking",
        "Multi-step workflows",
      ],
      color: "from-teal-500 to-teal-600",
    },
    {
      icon: Users,
      title: "List Management",
      description: "Manage and segment your email lists easily. Keep subscriber data clean and organized.",
      features: [
        "Subscriber management",
        "Advanced segmentation",
        "List cleaning tools",
        "Flexible Import/Export",
        "Data security compliance",
      ],
      color: "from-cyan-500 to-cyan-600",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Get detailed insights into campaign performance. Make decisions based on real data.",
      features: [
        "Real-time analytics",
        "Detailed performance reports",
        "Conversion tracking",
        "Custom dashboards",
        "Various export formats",
      ],
      color: "from-indigo-500 to-indigo-600",
    },
    {
      icon: Plug,
      title: "Integration & API",
      description: "Connect MailMar.cloud with your favorite tools via a powerful API system.",
      features: [
        "100+ native integrations",
        "Robust REST API",
        "Webhook support",
        "Custom integration options",
        "Developer documentation",
      ],
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Headphones,
      title: "Priority Support",
      description: "Get expert help whenever you need it. Our support team is always ready 24/7.",
      features: [
        "24/7 email support",
        "Fast response times",
        "Dedicated account manager",
        "Online training sessions",
        "Strategy consultation",
      ],
      color: "from-pink-500 to-pink-600",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navigation />

      {/* Page Header */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-white">
        {/* Decorative background blobs */}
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
              Scale Your Success
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 font-heading tracking-tight leading-[1.1]">
              Our Premium <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Experience the future of email marketing with our comprehensive suite of tools 
              designed to drive engagement and maximize ROI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                  }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Card
                    className="p-10 h-full border border-slate-200 bg-white hover:bg-white transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] hover:border-primary/20 relative overflow-hidden rounded-4xl flex flex-col"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500" />
                    
                    <div className="flex flex-col gap-8 flex-1 relative z-10">
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-xl group-hover:rotate-6 transition-transform duration-300`}>
                        <Icon className="text-white" size={32} />
                      </div>

                      {/* Content */}
                      <div className="flex flex-col gap-4">
                        <h3 className="text-2xl font-bold text-foreground font-heading">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="space-y-4 pt-8 border-t border-slate-100 mt-auto">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <CheckCircle className="text-primary" size={12} />
                            </div>
                            <span className="text-slate-700 text-sm font-semibold">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white mt-10 h-14 rounded-2xl font-bold shadow-lg transition-all group/btn">
                      Get Started
                      <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={20} />
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Trust Blocks */}
      <section className="py-24 bg-slate-100">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="p-10 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm flex gap-6 items-start"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-blue-600">
                <Plug size={30} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight">Scalable Infrastructure</h3>
                <p className="text-slate-500 leading-relaxed">Our system scales with your business. Whether you send 100 or 1 million emails, we ensure absolute speed and stability.</p>
              </div>
            </motion.div>

            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="p-10 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm flex gap-6 items-start"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-600">
                <CheckCircle size={30} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight">Inbox Delivery Guarantee</h3>
                <p className="text-slate-500 leading-relaxed">We maintain close relationships with ISPs to ensure your messages reach the inbox, not the spam folder.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#0f172a] rounded-[3rem] p-12 md:p-24 text-center border border-slate-800 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-linear-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10 flex flex-col items-center">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 font-heading tracking-tight leading-[1.1]">
                Join the <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Future</span> of Marketing
              </h2>
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                Take your business to the next level with MailMar.cloud. Start your 14-day free trial today.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-white text-xl h-20 px-16 rounded-4xl font-bold shadow-2xl shadow-primary/40 transition-all hover:scale-105 active:scale-95 group">
                Start My Free Trial
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={28} />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
