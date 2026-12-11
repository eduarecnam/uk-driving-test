import { Card } from './ui/Card';
import QuestionHeader from './QuestionHeader';
import QuestionText from './QuestionText';
import AnswerOptions from './AnswerOptions';
import MediaDisplay from './MediaDisplay';
import NavigationControls from './NavigationControls';
const QuestionView = ({
    question,
    currentQuestion,
    totalQuestions,
    selectedAnswer,
    onAnswer,
    timeLeft,
    dispatch,
}) => {
    return (
        <Card>
            <QuestionHeader
                currentQuestion={currentQuestion}
                totalQuestions={totalQuestions} 
                timeLeft={timeLeft}
            />

            <div style={{ display: "flex", gap: "1rem", flexDirection: "row"}}>
                <div style={{ flex: 1}}>
                    <QuestionText
                        text={question.question}
                        as = "p"
                    />
                    <AnswerOptions
                        options={question.options}
                        selectedIndex={selectedAnswer}
                        onSelect={onAnswer}
                    />
                </div>
                {(question.type === "image" || question.type === "video") && (
                    <MediaDisplay
                        key={question.id}
                        type={question.type}
                        image={question.image}
                        video={question.video}
                    />
                )}
            </div>
            <NavigationControls
                currentQuestion={currentQuestion}
                totalQuestions={totalQuestions}
                dispatch={dispatch}
            />
        </Card>
    );
};

export default QuestionView;