"use client";

import { motion } from 'framer-motion';
import { Button } from './Button';
import { Send } from 'lucide-react';

export default function ContactForm() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-2xl mx-auto glass-card p-8 md:p-12 rounded-[2.5rem]"
        >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-secondary-700 dark:text-secondary-300 ml-1">Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full h-14 px-6 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-secondary-200 dark:border-slate-800 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all placeholder:text-secondary-400"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-secondary-700 dark:text-secondary-300 ml-1">Email</label>
                        <input
                            type="email"
                            placeholder="john@example.com"
                            className="w-full h-14 px-6 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-secondary-200 dark:border-slate-800 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all placeholder:text-secondary-400"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary-700 dark:text-secondary-300 ml-1">Service Interested In</label>
                    <select className="w-full h-14 px-6 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-secondary-200 dark:border-slate-800 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all appearance-none cursor-pointer text-secondary-700 dark:text-secondary-300">
                        <option>Full-Stack Web Development</option>
                        <option>VoIP & WebRTC Solutions</option>
                        <option>AI Automation & Chatbots</option>
                        <option>Backend Systems Integration</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary-700 dark:text-secondary-300 ml-1">Message</label>
                    <textarea
                        rows={5}
                        placeholder="Tell us about your project..."
                        className="w-full px-6 py-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-secondary-200 dark:border-slate-800 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all placeholder:text-secondary-400 resize-none"
                    />
                </div>

                <Button className="w-full h-16 text-lg font-bold shadow-xl shadow-primary-500/20 group">
                    Send Message
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
            </form>
        </motion.div>
    );
}
