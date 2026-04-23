import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Flame, Droplet, Lightbulb, BookOpen, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReactionMechanism from '@/components/ReactionMechanism';
import pb from '@/lib/pocketbaseClient';
import { getReactionType, getReactionTypeClass } from '@/lib/reactionUtils';

const ReactionDetailPage = () => {
    const { id } = useParams();
    const [reaction, setReaction] = useState(null);
    const [relatedReactions, setRelatedReactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReaction = async () => {
            setLoading(true);
            try {
                const record = await pb.collection('reactions').getOne(id, { $autoCancel: false });
                setReaction(record);

                // Fetch related reactions of similar class level
                const related = await pb.collection('reactions').getList(1, 3, {
                    filter: `class_level = ${record.class_level} && id != "${record.id}"`,
                    sort: '@random',
                    $autoCancel: false
                });
                setRelatedReactions(related.items);
            } catch (error) {
                console.error('Failed to fetch reaction:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchReaction();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-muted-foreground font-medium">Loading reaction details...</p>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    if (!reaction) {
        return (
            <div className="min-h-screen flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-2 text-foreground">Reaction not found</h2>
                        <p className="text-muted-foreground mb-6">This reaction could not be found in our database.</p>
                        <Button asChild>
                            <Link to="/reactions">Back to Reactions</Link>
                        </Button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const reactionType = getReactionType(reaction.name);
    const badgeClass = getReactionTypeClass(reactionType);

    return (
        <>
            <Helmet>
                <title>{`${reaction.name} - ChemLab Reactions`}</title>
                <meta name="description" content={`Step by step mechanism for ${reaction.name}. ${reaction.equation}.`} />
            </Helmet>

            <div className="min-h-screen flex flex-col bg-background">
                <Header />

                <main className="flex-1 py-12">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">

                        <Button asChild variant="ghost" className="mb-6 -ml-4 text-muted-foreground hover:text-foreground">
                            <Link to="/reactions">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Reactions
                            </Link>
                        </Button>

                        {/* Header section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="mb-10"
                        >
                            <div className="flex flex-col gap-4 mb-4">
                                <div className="flex items-center gap-3 flex-wrap">
                                    <div className={`badge-base ${badgeClass} text-sm px-3 py-1`}>
                                        {reactionType}
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm font-medium">
                                        <Flame className="w-4 h-4" />
                                        Class {reaction.class_level}
                                    </div>
                                </div>
                                <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
                                    {reaction.name}
                                </h1>
                            </div>
                        </motion.div>

                        {/* Visual Equation Box */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="mb-12 bg-card rounded-3xl p-8 border border-border shadow-sm overflow-x-auto"
                        >
                            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 min-w-max mx-auto py-4">
                                <div className="text-2xl font-mono font-bold text-foreground whitespace-nowrap">
                                    {reaction.reactants.split(',').join(' + ')}
                                </div>

                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-semibold text-primary mb-1 uppercase tracking-wider text-center max-w-[200px]">
                                        {reaction.conditions || 'Reagants / Catalyst'}
                                    </span>
                                    <div className="w-32 h-px bg-primary relative flex items-center justify-end">
                                        <div className="w-3 h-3 border-t-2 border-r-2 border-primary transform rotate-45 -mr-1" />
                                    </div>
                                </div>

                                <div className="text-2xl font-mono font-bold text-secondary whitespace-nowrap">
                                    {reaction.products.split(',').join(' + ')}
                                </div>
                            </div>
                        </motion.div>

                        {/* Mechanism Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mb-12"
                        >
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-foreground">
                                <BookOpen className="w-6 h-6 text-primary" />
                                Reaction Mechanism
                            </h2>
                            <ReactionMechanism
                                explanation={reaction.explanation}
                                conditions={reaction.conditions}
                            />
                        </motion.div>

                        {/* Applications */}
                        {reaction.applications && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="mb-16 bg-accent/5 rounded-2xl p-8 border border-accent/20"
                            >
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-accent-foreground">
                                    <Lightbulb className="w-5 h-5" />
                                    Real-World Applications
                                </h2>
                                <p className="text-foreground leading-relaxed">
                                    {reaction.applications}
                                </p>
                            </motion.div>
                        )}

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mb-16 text-center bg-card border border-border p-10 rounded-3xl"
                        >
                            <Droplet className="w-12 h-12 text-primary mx-auto mb-4" />
                            <h3 className="text-2xl font-bold mb-3">Practice makes perfect</h3>
                            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                                Test your knowledge by assembling the reactants for this reaction in our virtual lab.
                            </p>
                            <Button asChild size="lg" className="rounded-xl">
                                <Link to="/lab">Open Interactive Lab</Link>
                            </Button>
                        </motion.div>

                        {/* Related Reactions */}
                        {relatedReactions.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="border-t border-border pt-12"
                            >
                                <h2 className="text-2xl font-bold mb-6 text-foreground">Explore Related Reactions</h2>
                                <div className="grid md:grid-cols-3 gap-6">
                                    {relatedReactions.map(related => {
                                        const rType = getReactionType(related.name);
                                        return (
                                            <Link
                                                key={related.id}
                                                to={`/reactions/${related.id}`}
                                                className="group bg-card border border-border rounded-xl p-5 hover:border-primary transition-colors block"
                                            >
                                                <div className="text-xs text-muted-foreground mb-2">{rType}</div>
                                                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{related.name}</h4>
                                                <div className="mt-3 flex items-center text-sm font-medium text-primary">
                                                    Read more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                                </div>
                                            </Link>
                                        )
                                    })}
                                </div>
                            </motion.div>
                        )}

                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default ReactionDetailPage;