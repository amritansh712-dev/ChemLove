export const getReactionType = (name) => {
    const n = name.toLowerCase();

    if (n.includes('condensation') || n.includes('aldol') || n.includes('benzoin') || n.includes('perkin')) return 'Condensation';
    if (n.includes('substitution') || n.includes('finkelstein') || n.includes('balz') || n.includes('swarts')) return 'Substitution';
    if (n.includes('rearrangement') || n.includes('fries') || n.includes('hofmann')) return 'Rearrangement';
    if (n.includes('oxidation') || n.includes('etard') || n.includes('iodoform')) return 'Oxidation';
    if (n.includes('reduction') || n.includes('clemmensen') || n.includes('rosenmund') || n.includes('mendius')) return 'Reduction';
    if (n.includes('esterification')) return 'Esterification';
    if (n.includes('coupling') || n.includes('wurtz') || n.includes('fittig') || n.includes('sandmeyer') || n.includes('gattermann') || n.includes('kolbe') || n.includes('reimer')) return 'Coupling';
    if (n.includes('diazotization')) return 'Diazotization';
    if (n.includes('decarboxylation') || n.includes('hunsdicker')) return 'Decarboxylation';
    if (n.includes('elimination')) return 'Elimination';
    if (n.includes('addition')) return 'Addition';
    if (n.includes('isomerization')) return 'Isomerization';

    return 'Other';
};

export const getReactionTypeClass = (type) => {
    const normalized = type.toLowerCase().replace(/[^a-z]/g, '');
    return `badge-${normalized}`;
};

export const REACTION_TYPES = [
    'Condensation', 'Substitution', 'Rearrangement', 'Oxidation',
    'Reduction', 'Addition', 'Elimination', 'Esterification',
    'Coupling', 'Diazotization', 'Decarboxylation', 'Isomerization'
];

export const ReactionMatcher = (droppedElements, reaction) => {
    if (!droppedElements || droppedElements.length === 0) {
        return { isMatch: false, isPartial: false, score: 0 };
    }

    const selectedSymbols = droppedElements.map(e => e.formula);
    const rxnReactants = reaction.reactants.split(',').map(s => s.trim());

    const rxnCount = {};
    rxnReactants.forEach(s => {
        rxnCount[s] = (rxnCount[s] || 0) + 1;
    });

    const selCount = {};
    selectedSymbols.forEach(s => {
        selCount[s] = (selCount[s] || 0) + 1;
    });

    let validSubset = true;
    let matchScore = 0;

    for (const [sym, count] of Object.entries(selCount)) {
        if (!rxnCount[sym] || count > rxnCount[sym]) {
            validSubset = false;
            break;
        }
        matchScore += count;
    }

    if (validSubset) {
        if (selectedSymbols.length === rxnReactants.length) {
            return { isMatch: true, isPartial: false, score: 100 };
        }
        return { isMatch: false, isPartial: true, score: (matchScore / rxnReactants.length) * 100 };
    }

    return { isMatch: false, isPartial: false, score: 0 };
};