import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Beaker, BookOpen, Sparkles, Zap, ArrowRight, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const HomePage = () => {
    const features = [
        {
            icon: Beaker,
            title: 'Comprehensive Reactions Database',
            description: 'Access 18+ chemistry reactions covering Class 9-12 curriculum with detailed explanations, conditions, and real-world applications.'
        },
        {
            icon: FlaskConical,
            title: 'Interactive Virtual Lab',
            description: 'Practice chemistry through drag-and-drop experiments. Combine elements, watch reactions happen in real-time, and learn by doing.'
        },
        {
            icon: BookOpen,
            title: 'Step-by-Step Learning',
            description: 'Every reaction includes detailed mechanisms, visual descriptions, and easy-to-understand explanations tailored for students.'
        }
    ];

    return (
        <>
            <Helmet>
                <title>ChemLab - Remove Fear from Chemistry | Interactive Learning for Class 9-12</title>
                <meta name="description" content="Make chemistry fun and accessible with ChemLab. Interactive virtual lab, comprehensive reactions database, and step-by-step explanations for Class 9-12 students." />
            </Helmet>

            <div className="min-h-screen flex flex-col">
                <Header />

                {/* Hero Section */}
                <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1676044439159-0effccaac4ed"
                            alt="Chemistry laboratory with colorful reactions and scientific equipment"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-4xl mx-auto text-center"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 border border-primary/20">
                                <Sparkles className="w-4 h-4 text-primary" />
                                <span className="text-sm font-medium text-primary">For Class 9-12 Students</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                                Remove Fear from{' '}
                                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                    Chemistry
                                </span>
                            </h1>

                            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                                Make chemistry fun and interactive. Learn reactions through hands-on experiments, visual explanations, and real-world applications.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button asChild size="lg" className="text-lg px-8 py-6 rounded-xl group">
                                    <Link to="/reactions">
                                        Explore Reactions
                                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                                <Button asChild variant="secondary" size="lg" className="text-lg px-8 py-6 rounded-xl group">
                                    <Link to="/lab">
                                        <Zap className="w-5 h-5 mr-2" />
                                        Try Interactive Lab
                                    </Link>
                                </Button>
                            </div>

                            <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary mb-1">18+</div>
                                    <div className="text-sm text-muted-foreground">Reactions</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-secondary mb-1">4</div>
                                    <div className="text-sm text-muted-foreground">Grade Levels</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-accent mb-1">100%</div>
                                    <div className="text-sm text-muted-foreground">Interactive</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-24 bg-muted">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                                Why choose ChemLab?
                            </h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                                Designed specifically for Indian students following NCERT curriculum
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.2 }}
                                        className="flex gap-6 items-start group"
                                    >
                                        <div className="flex-shrink-0 p-4 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl group-hover:scale-105 transition-transform duration-200">
                                            <Icon className="w-8 h-8 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold mb-2 text-balance">{feature.title}</h3>
                                            <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl mx-auto text-center bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-12 border border-primary/20"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                                Ready to start learning?
                            </h2>
                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                Join students who are making chemistry their favorite subject
                            </p>
                            <Button asChild size="lg" className="text-lg px-8 py-6 rounded-xl">
                                <Link to="/lab">
                                    Launch Interactive Lab
                                    <Beaker className="w-5 h-5 ml-2" />
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    );
};

export default HomePage;