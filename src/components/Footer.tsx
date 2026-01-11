import Link from 'next/link';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-secondary-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent mb-4">
                            DigitalCommsHub
                        </h3>
                        <p className="text-secondary-400 leading-relaxed">
                            Empowering businesses with next-generation digital communication solutions and AI-driven automation.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-6">Services</h4>
                        <ul className="space-y-3 text-secondary-400">
                            <li><Link href="#services" className="hover:text-primary-400 transition-colors">Web Development</Link></li>
                            <li><Link href="#services" className="hover:text-primary-400 transition-colors">VoIP Solutions</Link></li>
                            <li><Link href="#services" className="hover:text-primary-400 transition-colors">AI Automation</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-6">Company</h4>
                        <ul className="space-y-3 text-secondary-400">
                            <li><Link href="#about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
                            <li><Link href="#contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-6">Connect</h4>
                        <div className="flex space-x-4 mb-6">
                            <a href="#" className="p-2 rounded-full bg-secondary-800 hover:bg-primary-600 transition-colors text-white">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-secondary-800 hover:bg-primary-600 transition-colors text-white">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-secondary-800 hover:bg-primary-600 transition-colors text-white">
                                <Github size={20} />
                            </a>
                        </div>
                        <div className="flex items-center text-secondary-400">
                            <Mail size={16} className="mr-2" />
                            <span>contact@digitalcommshub.com</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-secondary-800 pt-8 flex flex-col md:flex-row justify-between items-center text-secondary-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} DigitalCommsHub. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
                <p className="text-center text-secondary-600 text-xs mt-8 opacity-60">
                    Disclaimer: This website is a portfolio and demonstration platform created to showcase technical capabilities and services only.
                </p>
            </div>
        </footer>
    );
}
