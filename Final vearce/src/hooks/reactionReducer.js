export const initialState = {
    droppedElements: [],
    matchedReaction: null,
    products: [],
    reactionStatus: 'idle', // 'idle', 'active', 'success', 'invalid', 'partial'
    feedback: '',
    attemptCount: 0
};

export const reactionReducer = (state, action) => {
    switch (action.type) {
        case 'ELEMENT_DROPPED':
            return {
                ...state,
                droppedElements: [...state.droppedElements, action.payload],
                reactionStatus: 'active',
                feedback: ''
            };
        case 'REMOVE_ELEMENT': {
            const newElements = state.droppedElements.filter(e => e.instanceId !== action.payload);
            return {
                ...state,
                droppedElements: newElements,
                reactionStatus: newElements.length === 0 ? 'idle' : 'active',
                matchedReaction: null,
                products: [],
                feedback: ''
            };
        }
        case 'REACTION_COMPLETED':
            return {
                ...state,
                matchedReaction: action.payload.reaction,
                products: action.payload.products,
                reactionStatus: 'success',
                feedback: action.payload.feedback || 'Reaction successful!',
                attemptCount: state.attemptCount + 1
            };
        case 'INVALID_COMBINATION':
            return {
                ...state,
                reactionStatus: 'invalid',
                feedback: action.payload || 'Invalid combination.',
                attemptCount: state.attemptCount + 1
            };
        case 'PARTIAL_MATCH':
            return {
                ...state,
                reactionStatus: 'partial',
                feedback: action.payload || 'Keep adding elements...'
            };
        case 'RESET_LAB':
            return initialState;
        default:
            return state;
    }
};