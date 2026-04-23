import React from 'react';
import { Link } from 'react-router-dom';
import { Beaker, Mail, Github, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="border-t border-border bg-muted text-muted-foreground">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-xl">
                                <Beaker className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                ChemLab
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed max-w-md">
                            Making chemistry education fun and accessible for Class 9-12 students through interactive learning experiences.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link to="/reactions" className="hover:text-foreground transition-colors">Reactions</Link>
                            </li>
                            <li>
                                <Link to="/lab" className="hover:text-foreground transition-colors">Interactive Lab</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-foreground transition-colors">Study Materials</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-foreground transition-colors">Video Tutorials</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-foreground transition-colors">Practice Tests</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border/50 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm">
                        © 2026 ChemLab. All rights reserved.
                    </p>

                    <div className="flex items-center gap-4">
                        <a href="#" className="hover:text-foreground transition-colors">
                            <Mail className="w-5 h-5" />
                        </a>
                        <a href="#" className="hover:text-foreground transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="#" className="hover:text-foreground transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>

                    <div className="flex gap-4 text-sm">
                        <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;