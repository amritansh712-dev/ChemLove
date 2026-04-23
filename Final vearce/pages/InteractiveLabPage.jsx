import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, RotateCcw, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ElementCard from '@/components/ElementCard';
import ReactionAnimation from '@/components/ReactionAnimation';
import { useInteractiveLabLogic } from '@/hooks/useInteractiveLabLogic';
import { useReactionLab } from '@/hooks/useReactionLab';
import { getReactionType, getReactionTypeClass } from '@/lib/reactionUtils';

const AVAILABLE_ELEMENTS = [
    { symbol: 'CH₄', name: 'Methane', formula: 'CH₄', type: 'compound' },
    { symbol: 'C₆H₆', name: 'Benzene', formula: 'C₆H₆', type: 'compound' },
    { symbol: 'C₆H₅OH', name: 'Phenol', formula: 'C₆H₅OH', type: 'compound' },
    { symbol: 'C₆H₅NH₂', name: 'Aniline', formula: 'C₆H₅NH₂', type: 'compound' },
    { symbol: 'CH₃Cl', name: 'Methyl Chloride', formula: 'CH₃Cl', type: 'compound' },
    { symbol: 'CH₃COCl', name: 'Acetyl Chloride', formula: 'CH₃COCl', type: 'compound' },
    { symbol: 'CHCl₃', name: 'Chloroform', formula: 'CHCl₃', type: 'compound' },
    { symbol: 'HCHO', name: 'Formaldehyde', formula: 'HCHO', type: 'compound' },
    { symbol: 'CH₃CHO', name: 'Acetaldehyde', formula: 'CH₃CHO', type: 'compound' },
    { symbol: 'CH₃COCH₃', name: 'Acetone', formula: 'CH₃COCH₃', type: 'compound' },
    { symbol: 'O₂', name: 'Oxygen', formula: 'O₂', type: 'nonmetal' },
    { symbol: 'Cl₂', name: 'Chlorine', formula: 'Cl₂', type: 'nonmetal' },
    { symbol: 'Br₂', name: 'Bromine', formula: 'Br₂', type: 'nonmetal' },
    { symbol: 'I₂', name: 'Iodine', formula: 'I₂', type: 'nonmetal' },
    { symbol: 'Na', name: 'Sodium', formula: 'Na', type: 'metal' },
    { symbol: 'Zn', name: 'Zinc', formula: 'Zn', type: 'metal' },
    { symbol: 'Cu', name: 'Copper', formula: 'Cu', type: 'metal' },
    { symbol: 'Ag', name: 'Silver', formula: 'Ag', type: 'metal' },
    { symbol: 'HCl', name: 'Hydrochloric Acid', formula: 'HCl', type: 'acid' },
    { symbol: 'HNO₂', name: 'Nitrous Acid', formula: 'HNO₂', type: 'acid' },
    { symbol: 'H₂SO₄', name: 'Sulfuric Acid', formula: 'H₂SO₄', type: 'acid' },
    { symbol: 'NaOH', name: 'Sodium Hydroxide', formula: 'NaOH', type: 'base' },
    { symbol: 'KOH', name: 'Potassium Hydroxide', formula: 'KOH', type: 'base' },
    { symbol: 'NaNO₂', name: 'Sodium Nitrite', formula: 'NaNO₂', type: 'compound' },
    { symbol: 'AgNO₃', name: 'Silver Nitrate', formula: 'AgNO₃', type: 'compound' },
    { symbol: 'NaI', name: 'Sodium Iodide', formula: 'NaI', type: 'compound' },
    { symbol: 'H₂O', name: 'Water', formula: 'H₂O', type: 'compound' },
    { symbol: 'CO₂', name: 'Carbon Dioxide', formula: 'CO₂', type: 'compound' },
    { symbol: 'AlCl₃', name: 'Aluminium Chloride', formula: 'AlCl₃', type: 'compound' },
    { symbol: 'K₂Cr₂O₇', name: 'Potassium Dichromate', formula: 'K₂Cr₂O₇', type: 'compound' }
];

const InteractiveLabPage = () => {
    const { loading, logAttempt } = useInteractiveLabLogic();
    const { state, addElement, removeElement, resetLab, matchReaction } = useReactionLab();

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        try {
            const data = e.dataTransfer.getData('application/json');
            if (!data) return;

            const element = JSON.parse(data);
            const newElements = addElement(element);
            await matchReaction(newElements);
        } catch (err) {
            console.error('Drop error:', err);
        }
    };

    const handleRemove = async (instanceId) => {
        const remainingElements = removeElement(instanceId);
        await matchReaction(remainingElements);
    };

    // Log successful attempts
    useEffect(() => {
        if (state.reactionStatus === 'success' && state.matchedReaction) {
            logAttempt(state.matchedReaction.id, true);
        }
    }, [state.reactionStatus, state.matchedReaction, logAttempt]);

    let dropZoneClasses = "drop-zone-idle";
    if (state.reactionStatus === 'active' || state.reactionStatus === 'partial') dropZoneClasses = "drop-zone-active";
    if (state.reactionStatus === 'invalid') dropZoneClasses = "drop-zone-error";
    if (state.reactionStatus === 'success') dropZoneClasses = "drop-zone-success";

    return (
        <>
            <Helmet>
                <title>Virtual Lab - ChemLab</title>
                <meta name="description" content="Drag and drop chemical elements to see how they react in our interactive virtual laboratory." />
            </Helmet>

            <div className="min-h-screen flex flex-col bg-background">
                <Header />

                <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="mb-8 text-center max-w-2xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance text-foreground tracking-tight">
                            Virtual Lab
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Combine elements from the shelf to perform chemical reactions.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 space-y-4">
                            <Beaker className="w-10 h-10 text-primary animate-pulse" />
                            <p className="text-muted-foreground font-medium">Preparing laboratory...</p>
                        </div>
                    ) : (
                        <div className="grid xl:grid-cols-12 gap-8 items-start">

                            {/* Left Column: Element Shelf */}
                            <div className="xl:col-span-4">
                                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm sticky top-24">
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                                            <Beaker className="w-5 h-5 text-primary" />
                                            Chemical Shelf
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 max-h-[65vh] overflow-y-auto pr-2 pb-2 scroll-smooth">
                                        {AVAILABLE_ELEMENTS.map((el) => (
                                            <ElementCard key={el.symbol} element={el} />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Experiment Zone */}
                            <div className="xl:col-span-8 space-y-6">

                                {/* Drop Zone */}
                                <div
                                    onDragOver={handleDragOver}
                                    onDrop={handleDrop}
                                    className={`relative min-h-[350px] rounded-3xl border-2 transition-all duration-300 flex flex-col items-center justify-center p-8 ${dropZoneClasses}`}
                                >
                                    {/* Action Bar */}
                                    <div className="absolute top-4 right-4 flex gap-2">
                                        {state.droppedElements.length > 0 && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={resetLab}
                                                className="bg-background/80 backdrop-blur hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-colors duration-200"
                                            >
                                                <RotateCcw className="w-4 h-4 mr-2" />
                                                Clear Flask
                                            </Button>
                                        )}
                                    </div>

                                    {/* Empty State */}
                                    {state.droppedElements.length === 0 && (
                                        <div className="text-center pointer-events-none opacity-60 mt-8">
                                            <Beaker className="w-20 h-20 mx-auto mb-6 text-muted-foreground animate-molecule-float" />
                                            <h3 className="text-xl font-bold text-muted-foreground mb-2">Ready for Experiment</h3>
                                            <p className="text-base text-muted-foreground max-w-sm">
                                                Drag elements from the shelf into this flask to combine them.
                                            </p>
                                        </div>
                                    )}

                                    {/* Selected Elements */}
                                    {state.droppedElements.length > 0 && state.reactionStatus !== 'success' && (
                                        <div className="flex flex-col items-center w-full">
                                            <div className="text-sm font-medium text-muted-foreground mb-6">
                                                {state.droppedElements.length} element{state.droppedElements.length !== 1 ? 's' : ''} in flask
                                            </div>
                                            <div className="flex flex-wrap justify-center gap-4 mb-8">
                                                <AnimatePresence>
                                                    {state.droppedElements.map((el, i) => (
                                                        <motion.div
                                                            key={el.instanceId}
                                                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                                            exit={{ opacity: 0, scale: 0.8, y: -20 }}
                                                            className="flex items-center gap-2"
                                                        >
                                                            <div className="relative group px-6 py-4 bg-background border-2 border-primary/20 shadow-sm rounded-xl font-bold text-2xl text-foreground transition-all hover:border-destructive/50">
                                                                {el.symbol}
                                                                <button
                                                                    onClick={() => handleRemove(el.instanceId)}
                                                                    className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:scale-110"
                                                                    aria-label="Remove element"
                                                                >
                                                                    <X className="w-3 h-3" />
                                                                </button>
                                                            </div>
                                                            {i < state.droppedElements.length - 1 && (
                                                                <span className="text-2xl font-bold text-muted-foreground">+</span>
                                                            )}
                                                        </motion.div>
                                                    ))}
                                                </AnimatePresence>
                                            </div>
                                        </div>
                                    )}

                                    {/* Feedback Messages */}
                                    <AnimatePresence mode="wait">
                                        {state.feedback && state.reactionStatus !== 'success' && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className={`mt-4 px-6 py-3 rounded-full flex items-center gap-2 text-sm font-medium shadow-sm ${state.reactionStatus === 'invalid'
                                                        ? 'bg-destructive/10 text-destructive border border-destructive/20'
                                                        : 'bg-background border border-border text-foreground'
                                                    }`}
                                            >
                                                {state.reactionStatus === 'invalid' && <AlertTriangle className="w-4 h-4" />}
                                                {state.feedback}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Success State */}
                                    <AnimatePresence>
                                        {state.reactionStatus === 'success' && state.matchedReaction && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="w-full mt-8"
                                            >
                                                <div className="text-center mb-8">
                                                    <span className="inline-flex items-center gap-2 px-5 py-2 bg-secondary/15 text-secondary-foreground border border-secondary/30 rounded-full text-base font-bold shadow-sm">
                                                        <CheckCircle2 className="w-5 h-5" />
                                                        {state.feedback}
                                                    </span>
                                                </div>

                                                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm mb-8 text-center">
                                                    <div className="flex justify-center mb-3">
                                                        <div className={`badge-base ${getReactionTypeClass(getReactionType(state.matchedReaction.name))}`}>
                                                            {getReactionType(state.matchedReaction.name)}
                                                        </div>
                                                    </div>
                                                    <h2 className="text-2xl font-bold mb-2 text-foreground">{state.matchedReaction.name}</h2>
                                                    {state.matchedReaction.conditions && (
                                                        <p className="text-sm text-muted-foreground font-medium">Conditions: {state.matchedReaction.conditions}</p>
                                                    )}
                                                </div>

                                                <ReactionAnimation reaction={state.matchedReaction} />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                            </div>
                        </div>
                    )}
                </main>

                <Footer />
            </div>
        </>
    );
};

export default InteractiveLabPage;