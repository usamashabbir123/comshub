"use client";

import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import ContactForm from "@/components/ContactForm";
import Link from 'next/link';
import { Button } from "@/components/Button";
import { Code, Bot, Phone, Database, CheckCircle, ArrowRight, Layers, Shield, Zap, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const services = [
    {
      icon: Code,
      title: "Full-Stack Web Development",
      description: "Custom, high-performance web applications built with Next.js, React, and Node.js. Scalable and secure."
    },
    {
      icon: Bot,
      title: "AI Automation & Chatbots",
      description: "Intelligent agents that automate support and workflows. Powered by LLMs and seamless integration."
    },
    {
      icon: Phone,
      title: "VoIP & WebRTC Solutions",
      description: "Crystal clear voice and video communication integrated directly into your web platforms."
    },
    {
      icon: Database,
      title: "Backend & Systems Integration",
      description: "Robust APIs and microservices architecture. Connecting your disparate systems into a unified whole."
    }
  ];

  return (
    <div className="flex flex-col gap-0 pb-20 overflow-hidden">
      <Hero />

      {/* Services Section */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding relative">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="text-center mb-16 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-secondary-950 to-secondary-600 dark:from-white dark:to-secondary-400 mb-6"
          >
            Capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto leading-relaxed"
          >
            End-to-end digital solutions designed to accelerate your growth and operational excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {services.map((service, index) => (
            <FeatureCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </section>

      {/* Value Proposition / About Section */}
      <section id="about" className="bg-secondary-50 dark:bg-slate-900/40 py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-primary-600 dark:text-primary-400 font-bold tracking-widest uppercase text-sm mb-4">About Us</div>
              <h2 className="text-4xl md:text-5xl font-black text-secondary-950 dark:text-white mb-8 leading-tight">
                Engineering Trust Through <br />
                <span className="text-primary-600">Pure Innovation</span>
              </h2>
              <p className="text-xl text-secondary-600 dark:text-secondary-400 mb-10 leading-relaxed">
                We are a dedicated team of engineers who value clean code, clear communication, and realistic delivery. Our mission is to transform complex challenges into stable, high-performance digital assets.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {[
                  { icon: Layers, title: "Agile Workflow", desc: "Iterative development with transparency." },
                  { icon: Shield, title: "Security First", desc: "Enterprise-grade protection by default." },
                  { icon: Zap, title: "Ultra Performance", desc: "Optimized for speed and 10x scalability." },
                  { icon: Headphones, title: "24/7 Support", desc: "Dedicated experts always on standby." }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className="flex gap-4"
                  >
                    <div className="mt-1">
                      <item.icon size={22} className="text-primary-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-secondary-600 dark:text-secondary-400 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl bg-secondary-900 flex items-center justify-center p-8 group"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 to-primary-600/20 mix-blend-multiply" />

              <div className="relative z-10 text-white text-center">
                <div className="text-[10rem] font-black mb-0 tracking-tighter leading-none opacity-20">10x</div>
                <div className="text-3xl font-bold tracking-wide -mt-8">Precision & Scale</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding relative">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="text-center mb-16 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-secondary-950 dark:text-white mb-6"
          >
            How We Work
          </motion.h2>
          <div className="w-24 h-2 bg-primary-600 mx-auto rounded-full mb-8 shadow-lg shadow-primary-500/20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {[
            {
              step: "01",
              title: "Requirement Understanding",
              desc: "We discuss your goals, expectations, and technical needs clearly."
            },
            {
              step: "02",
              title: "Planning & Architecture",
              desc: "We design a scalable solution aligned with your budget and future growth."
            },
            {
              step: "03",
              title: "Development & Testing",
              desc: "Structured development with regular testing and clean implementation."
            },
            {
              step: "04",
              title: "Delivery & Support",
              desc: "Fully functional delivery with guidance and support for minor revisions."
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative p-10 rounded-[2.5rem] glass-card hover:bg-white/10 dark:hover:bg-slate-800/80 transition-all duration-500 group"
            >
              <div className="text-7xl font-black text-primary-500/20 absolute top-6 right-8 leading-none group-hover:text-primary-500/30 transition-colors">
                {item.step}
              </div>
              <h3 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4 relative z-10 group-hover:text-primary-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 relative z-10 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="bg-secondary-950 text-white py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_var(--tw-gradient-stops))] from-primary-900/30 via-transparent to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="text-primary-500 font-bold tracking-widest uppercase text-sm mb-6">Our Stack</div>
              <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[1.2] py-2">
                Mastery Over <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-400"> Modern Tools</span>
              </h2>
              <p className="text-secondary-400 text-xl mb-16 leading-relaxed max-w-lg">
                We use the latest industry-standard tools and frameworks to ensure your solution is fast, secure, and future-proof.
              </p>

              <div className="grid grid-cols-2 gap-y-12 gap-x-12">
                {[
                  { label: "Frontend", items: ["React", "Angular", "Next.js"] },
                  { label: "Backend", items: ["Node.js", "Nest.js", "Java Spring Boot"] },
                  { label: "Databases", items: ["MySQL", "MongoDB", "PostgreSQL", "Supabase"] },
                  { label: "VoIP & RTC", items: ["FreeSWITCH", "FusionPBX", "WebRTC"] }
                ].map((group, idx) => (
                  <div key={idx}>
                    <h4 className="text-primary-500 font-bold uppercase tracking-widest text-sm mb-6 border-l-2 border-primary-500 pl-4">{group.label}</h4>
                    <ul className="space-y-4">
                      {group.items.map((item, i) => (
                        <li key={i} className="text-secondary-300 text-lg flex items-center gap-3 hover:text-white transition-colors cursor-default group/item">
                          <span className="w-2 h-2 rounded-full bg-primary-500 group-hover/item:scale-150 transition-transform" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square glass-card rounded-[4rem] animate-pulse-slow p-20 flex items-center justify-center border-white/5">
                <div className="text-center">
                  <Database className="w-32 h-32 text-primary-500 mx-auto mb-10 opacity-80" />
                  <div className="text-4xl font-black tracking-tight mb-4 relative z-10">Enterprise Ready</div>
                  <div className="text-secondary-400 text-lg relative z-10">Architecture & Scalability</div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-10 -left-10 w-40 h-40 border-2 border-primary-500/20 rounded-full animate-spin-slow" style={{ animationDuration: '20s' }} />
              <div className="absolute -bottom-10 -right-10 w-60 h-60 border-2 border-white/5 rounded-full animate-spin-slow" style={{ animationDuration: '30s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding relative">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-secondary-950 dark:text-white mb-6"
          >
            Let's Build Together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto leading-relaxed"
          >
            Have a project in mind? Reach out and let's discuss how we can help you scale.
          </motion.p>
        </div>

        <ContactForm />
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="relative rounded-[3rem] overflow-hidden bg-primary-600 px-6 py-20 md:px-16 md:py-24 text-center shadow-2xl shadow-primary-500/20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />

          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
              Ready to elevate your <br /> digital presence?
            </h2>
            <p className="text-primary-100 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Join visionary companies building the future with DigitalCommsHub. Experience digital engineering at its finest.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="#contact">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50 shadow-2xl h-16 px-12 text-lg font-bold border-none">
                  Start Your Project
                  <ArrowRight size={22} />
                </Button>
              </Link>
              <Link href="#contact">
                <Button variant="glass" size="lg" className="backdrop-blur-2xl border-white/30 h-16 px-12 text-lg font-bold text-white hover:bg-white/10">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <p className="text-center text-secondary-500 text-sm mt-12 opacity-40 max-w-2xl mx-auto">
          Disclaimer: This website is a portfolio and demonstration platform created to showcase technical capabilities and services only.
        </p>
      </section>
    </div>
  );
}
