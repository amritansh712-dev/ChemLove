import { useReducer, useCallback } from 'react';
import { reactionReducer, initialState } from './reactionReducer';
import { ReactionMatcher } from '@/lib/reactionUtils';
import pb from '@/lib/pocketbaseClient';

export const useReactionLab = () => {
    const [state, dispatch] = useReducer(reactionReducer, initialState);

    const addElement = useCallback((element) => {
        const newElement = { ...element, instanceId: Date.now() + Math.random().toString(36).substring(7) };
        dispatch({ type: 'ELEMENT_DROPPED', payload: newElement });
        return [...state.droppedElements, newElement];
    }, [state.droppedElements]);

    const removeElement = useCallback((instanceId) => {
        dispatch({ type: 'REMOVE_ELEMENT', payload: instanceId });
        return state.droppedElements.filter(e => e.instanceId !== instanceId);
    }, [state.droppedElements]);

    const resetLab = useCallback(() => {
        dispatch({ type: 'RESET_LAB' });
    }, []);

    const matchReaction = useCallback(async (currentElements) => {
        if (!currentElements || currentElements.length === 0) {
            dispatch({ type: 'RESET_LAB' });
            return;
        }

        try {
            // Fetch reactions from PocketBase to match against
            const result = await pb.collection('reactions').getList(1, 100, { $autoCancel: false });
            const reactions = result.items || [];

            let exactMatch = null;
            let isPartial = false;

            for (const rxn of reactions) {
                const matchResult = ReactionMatcher(currentElements, rxn);
                if (matchResult.isMatch) {
                    exactMatch = rxn;
                    break;
                } else if (matchResult.isPartial) {
                    isPartial = true;
                }
            }

            if (exactMatch) {
                const products = exactMatch.products.split(',').map(p => p.trim());
                dispatch({
                    type: 'REACTION_COMPLETED',
                    payload: {
                        reaction: exactMatch,
                        products,
                        feedback: 'Reaction found! Creating products...'
                    }
                });
            } else if (isPartial) {
                dispatch({
                    type: 'PARTIAL_MATCH',
                    payload: 'Good start! Add more reactants to complete the equation.'
                });
            } else {
                dispatch({
                    type: 'INVALID_COMBINATION',
                    payload: "These elements don't react together in this combination."
                });
            }
        } catch (error) {
            console.error("Error matching reaction:", error);
            dispatch({
                type: 'INVALID_COMBINATION',
                payload: "Error checking reaction database."
            });
        }
    }, []);

    return {
        state,
        dispatch,
        addElement,
        removeElement,
        resetLab,
        matchReaction
    };
};