import React from 'react';
import { motion } from 'framer-motion';
import { Beaker, Thermometer, FlaskConical } from 'lucide-react';

const ReactionMechanism = ({ explanation, conditions }) => {
    // Split explanation into logical steps if it's a long paragraph
    const sentences = explanation.split(/(?<=\.)\s+/).filter(s => s.trim().length > 0);

    // Extract key conditions to explain them if possible
    const conditionTerms = conditions ? conditions.toLowerCase() : '';
    const conditionReasons = [];

    if (conditionTerms.includes('heat') || conditionTerms.includes('temp') || conditionTerms.includes('°c') || conditionTerms.includes('k')) {
        conditionReasons.push({ term: 'Temperature', reason: 'Provides the activation energy required to break initial bonds.' });
    }
    if (conditionTerms.includes('acid') || conditionTerms.includes('h+') || conditionTerms.includes('h2so4') || conditionTerms.includes('hcl')) {
        conditionReasons.push({ term: 'Acidic Medium', reason: 'Acts as a catalyst to protonate intermediates, making them better electrophiles or leaving groups.' });
    }
    if (conditionTerms.includes('base') || conditionTerms.includes('oh-') || conditionTerms.includes('naoh') || conditionTerms.includes('koh')) {
        conditionReasons.push({ term: 'Basic Medium', reason: 'Deprotonates the reactant to form a stronger nucleophile (like an enolate or phenoxide).' });
    }
    if (conditionTerms.includes('anhydrous') || conditionTerms.includes('alcl3') || conditionTerms.includes('fecl3')) {
        conditionReasons.push({ term: 'Lewis Acid Catalyst', reason: 'Generates a strong electrophile by complexing with the halogen.' });
    }
    if (conditionTerms.includes('pd') || conditionTerms.includes('pt') || conditionTerms.includes('ni')) {
        conditionReasons.push({ term: 'Metal Catalyst', reason: 'Provides a surface area for gases (like H₂) to adsorb and react with organic molecules.' });
    }

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            {/* Steps List */}
            <div className="lg:col-span-2 space-y-6 relative">
                {sentences.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.15 }}
                        className="relative flex gap-6"
                    >
                        {/* Timeline Line */}
                        {index < sentences.length - 1 && (
                            <div className="mechanism-line" />
                        )}

                        {/* Step Node */}
                        <div className="mechanism-node">
                            {index + 1}
                        </div>

                        {/* Content */}
                        <div className="flex-1 bg-card border border-border rounded-xl p-5 shadow-sm">
                            <p className="text-foreground leading-relaxed text-sm md:text-base">
                                {step}
                            </p>
                            {/* Artificial intermediate visualization for aesthetics */}
                            {index < sentences.length - 1 && index % 2 === 0 && (
                                <div className="mt-4 py-3 px-4 bg-muted rounded-lg border border-border/50 text-xs font-mono text-muted-foreground flex items-center gap-2">
                                    <FlaskConical className="w-4 h-4 text-primary/60" />
                                    Intermediate complex formed
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Conditions Box */}
            <div className="lg:col-span-1">
                <div className="sticky top-24 bg-secondary/5 border border-secondary/20 rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4 text-secondary-foreground">
                        <Thermometer className="w-5 h-5" />
                        <h3 className="font-semibold text-lg">Why these conditions?</h3>
                    </div>

                    <div className="bg-background rounded-xl p-4 border border-border mb-6">
                        <p className="text-sm font-medium text-foreground mb-1">Required Environment:</p>
                        <p className="text-sm text-muted-foreground">{conditions || 'Standard lab conditions'}</p>
                    </div>

                    {conditionReasons.length > 0 ? (
                        <div className="space-y-4">
                            {conditionReasons.map((cr, idx) => (
                                <div key={idx} className="border-l-2 border-secondary pl-4">
                                    <h4 className="text-sm font-semibold text-foreground mb-1">{cr.term}</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">{cr.reason}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-sm text-muted-foreground leading-relaxed">
                            This reaction proceeds straightforwardly without requiring complex catalytic activation.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReactionMechanism;