const AnswerFeedback = ({ options, correctAnswer, userAnswer}) => {
    return (  
        <div>
            {options.map((option, index) => {
                //Determine if the current option matches user's selected
                const isUserAnswer = userAnswer === index;
                //Determine the current option is the correct answer
                const isCorrectAnswer = correctAnswer === index;
                //Determine if the current option is the user's answer and it's incorrect
                const isWrongAnswer = isUserAnswer && !isCorrectAnswer;
                return (
                    <div
                        key={index}
                        style={{
                            backgroundColor: isCorrectAnswer
                            ? "#d4edda"
                            : isWrongAnswer
                            ? "#f8d7da"
                            : "transparent", 
                            //Set the text color for the wrong answer
                            color: isWrongAnswer ? "#721c24" : "inherit",
                            padding: "0.5rem 1rem",
                            borderRadius: "8px",
                            marginBottom: "0.5rem",
                            //Apply a border to highlight the user's selected answer
                            border: isUserAnswer ? "1px solid #007bff" : "1px solid #ccc",
                            // Preserve whitespaces and line breaks within the optino text
                            whiteSpace: "pre-wrap",
                        }}
                    >
                        {option}
                        {/* Display checkmark if it's the correct answer */}
                        {isCorrectAnswer ? "✓" : ""} {""}
                        {isWrongAnswer ? "✕" : ""}{""}
                    </div>
                )
            })}
        </div>
    );
}
 
export default AnswerFeedback;