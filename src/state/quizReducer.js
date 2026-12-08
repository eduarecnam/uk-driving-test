export function quizReducer(state, action, questionsLength) {
    switch (action.type) {
        case 'ANSWER':
            const updatedAnswers = [...state.answers];
            updatedAnswers[state.currentQuestion] = action.payload;
            return { ...state, answers: updatedAnswers };
        
        case 'NEXT':
            return { 
                ...state, 
                currentQuestion: Math.min(
                    state.currentQuestion + 1, 
                    questionsLength - 1
                ), };
        
        case 'PREV':
            return { 
                ...state, 
                currentQuestion: Math.max(state.currentQuestion - 1, 0), 
            };
        case 'SUBMIT':
            return { 
                ...state, 
                submitted: true, 
            };
        case 'TICK':
            return { 
                ...state, 
                timeLeft: Math.max(state.timeLeft - 1, 0), 
            };
        default:
            return state;
    }
}