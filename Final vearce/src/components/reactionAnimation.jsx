import React, { useEffect, useState } from 'react';
import { ArrowRight, FlaskConical } from 'lucide-react';

const ReactionAnimation = ({ reaction }) => {
    const [stage, setStage] = useState('start'); // 'start', 'transforming', 'complete'

    useEffect(() => {
        if (!reaction) return;

        setStage('start');

        const transformTimer = setTimeout(() => {
            setStage('transforming');
        }, 800);

        const completeTimer = setTimeout(() => {
            setStage('complete');
        }, 2000);

        return () => {
            clearTimeout(transformTimer);
            clearTimeout(completeTimer);
        };
    }, [reaction]);

    if (!reaction) return null;

    const reactants = reaction.reactants.split(',').map(r => r.trim());
    const products = reaction.products.split(',').map(p => p.trim());

    return (
        <div className="w-full py-6 flex flex-col items-center animate-fade-in-down">
            <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap w-full max-w-3xl mx-auto mb-8 bg-card border border-border p-8 rounded-2xl shadow-sm">

                {/* Reactants */}
                <div className="flex items-center gap-3">
                    {reactants.map((reactant, idx) => (
                        <React.Fragment key={`reactant-${idx}`}>
                            <div
                                className={`flex items-center justify-center min-w-[4rem] px-4 py-3 bg-muted rounded-xl border border-border transition-all duration-700 ${stage === 'transforming' ? 'animate-fade-out-up opacity-0' : 'opacity-100'
                                    } ${stage === 'complete' ? 'hidden' : ''}`}
                            >
                                <span className="text-xl font-bold text-foreground">{reactant}</span>
                            </div>
                            {idx < reactants.length - 1 && stage !== 'complete' && (
                                <span className="text-xl font-semibold text-muted-foreground">+</span>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Arrow / Transformation state */}
                <div className="flex flex-col items-center mx-2">
                    {stage === 'start' && (
                        <ArrowRight className="w-8 h-8 text-muted-foreground" />
                    )}
                    {stage === 'transforming' && (
                        <div className="animate-reaction-pulse relative">
                            <FlaskConical className="w-10 h-10 text-primary animate-bounce-subtle" />
                            <div className="absolute inset-0 rounded-full animate-glow mix-blend-screen pointer-events-none" />
                        </div>
                    )}
                    {stage === 'complete' && (
                        <ArrowRight className="w-8 h-8 text-secondary" />
                    )}
                </div>

                {/* Products */}
                <div className="flex items-center gap-3">
                    {products.map((product, idx) => (
                        <React.Fragment key={`product-${idx}`}>
                            <div
                                className={`flex items-center justify-center min-w-[4rem] px-4 py-3 bg-secondary/10 rounded-xl border border-secondary/30 transition-all duration-700 ${stage === 'complete' ? 'animate-fade-in-down opacity-100 shadow-sm' : 'opacity-0 scale-90 hidden'
                                    }`}
                            >
                                <span className="text-xl font-bold text-secondary-foreground">{product}</span>
                            </div>
                            {idx < products.length - 1 && stage === 'complete' && (
                                <span className="text-xl font-semibold text-muted-foreground">+</span>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Balanced Equation & Details (Only visible when complete) */}
            <div className={`w-full max-w-3xl transition-all duration-500 ${stage === 'complete' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20 space-y-4">
                    <div>
                        <h3 className="text-sm font-semibold text-primary mb-1 uppercase tracking-wider">Balanced Equation</h3>
                        <div className="text-2xl font-mono font-bold text-foreground">
                            {reaction.equation}
                        </div>
                    </div>

                    <div className="h-px w-full bg-border" />

                    <div>
                        <h3 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">What Happened</h3>
                        <p className="text-foreground leading-relaxed">
                            {reaction.explanation}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReactionAnimation;