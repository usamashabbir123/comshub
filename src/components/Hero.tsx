"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden bg-white dark:bg-slate-950">
            {/* Animated Background Elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="text-left max-w-3xl flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 font-semibold text-sm mb-8 dark:bg-primary-950/30 dark:border-primary-900/50 dark:text-primary-300 shadow-sm"
                        >
                            <Sparkles size={16} className="text-primary-500" />
                            <span>Transforming Digital Communication</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="text-6xl md:text-8xl font-black tracking-tight text-secondary-950 dark:text-white mb-8 leading-tight"
                        >
                            Build <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-500">Better</span> <br />
                            Connections
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-xl md:text-2xl text-secondary-900/80 dark:text-secondary-400 mb-12 leading-relaxed max-w-xl font-medium"
                        >
                            We deliver cutting-edge VoIP, AI chatbots, and full-stack web solutions to elevate your business communication.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-wrap gap-6"
                        >
                            <Link href="#contact">
                                <Button size="lg" className="group h-16 px-10 text-lg">
                                    Get Started
                                    <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />
                                </Button>
                            </Link>
                            <Link href="#services">
                                <Button variant="outline" size="lg" className="h-16 px-10 text-lg border-secondary-200 dark:border-slate-800">
                                    View Services
                                </Button>
                            </Link>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.2, type: 'spring' }}
                        className="flex-1 relative hidden lg:block"
                    >
                        <div className="relative w-full aspect-square max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-[4rem] blur-2xl opacity-20 animate-pulse-slow" />
                            <div className="relative h-full w-full glass-card rounded-[3rem] overflow-hidden p-1 bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl shadow-2xl flex items-center justify-center">
                                <div className="text-center p-12">
                                    <div className="w-24 h-24 bg-primary-600 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-lg shadow-primary-500/40">
                                        <Sparkles size={48} className="text-white" />
                                    </div>
                                    <div className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">10x Experience</div>
                                    <div className="text-secondary-600 dark:text-secondary-400">Premium Digital Performance</div>
                                </div>
                            </div>
                        </div>

                        {/* Floating elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute -top-10 -right-10 glass-card p-6 rounded-2xl shadow-xl flex items-center gap-4 border-white/50"
                        >
                            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                                <ArrowRight size={24} />
                            </div>
                            <div className="font-bold text-secondary-900 dark:text-white">Live RTC</div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
