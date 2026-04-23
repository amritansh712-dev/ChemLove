import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getReactionType, getReactionTypeClass } from '@/lib/reactionUtils';

const ReactionCard = ({ reaction, index }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/reactions/${reaction.id}`);
    };

    const reactionType = getReactionType(reaction.name);
    const badgeClass = getReactionTypeClass(reactionType);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={handleClick}
            className="group cursor-pointer flex flex-col h-full bg-card rounded-2xl p-6 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
            <div className="flex items-start justify-between mb-4 gap-4">
                <h3 className="text-xl font-semibold text-balance group-hover:text-primary transition-colors line-clamp-2">
                    {reaction.name}
                </h3>
                <div className={`badge-base ${badgeClass} shrink-0`}>
                    {reactionType}
                </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-4 mb-4 border border-border/50 flex-grow">
                <div className="flex items-center gap-3 justify-center flex-wrap">
                    <span className="text-sm font-mono font-semibold text-foreground/80 text-center">{reaction.reactants}</span>
                    <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-mono font-semibold text-primary text-center">{reaction.products}</span>
                </div>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                    <Flame className="w-3.5 h-3.5" />
                    Class {reaction.class_level}
                </div>
                <div className="flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
                    View details
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </motion.div>
    );
};

export default ReactionCard;