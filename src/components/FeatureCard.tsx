"use client";

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    delay?: number;
}

export default function FeatureCard({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="p-8 rounded-3xl glass-card hover:bg-white/10 dark:hover:bg-slate-800/80 transition-all duration-500 hover:-translate-y-2 group"
        >
            <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icon size={30} className="text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3">{title}</h3>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
                {description}
            </p>
        </motion.div>
    );
}
