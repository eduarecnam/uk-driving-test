import { useReducer } from 'react';
import { quizReducer } from "./state/quizReducer";
import questions from './data/questions';
import './App.css'
import QuestionView from './components/QuestionView';
import ProgessBar from './components/ProgressBar';
import AppBanner from './components/AppBanner';
import ResultView from './components/ResultView';

const initialState = {
  //start at the first question (index 0)
  currentQuestion: 0,
  /*Create an array with one null value per question
  to hold the users's answer */
  answers: Array(questions.length).fill(null),
  //Track whether the user has completed the quiz or no
  submitted: false,
  //Total time allowed for the quiz in seconds (57 mins)
  timeLeft: 57 * 60,
};

const App = () => {
  const [state, dispatch] = useReducer(
    (state, action) => quizReducer(state, action, questions.length),
    initialState
  );

  //get the current question object based on the currentQuestion index
  const currentQuestion = questions[state.currentQuestion];

  //Handler user selecting an answer
  const handleAnswer = (index) => {
    //Dispatch an ANSWER action with selected index
    dispatch({type: "ANSWER", payload: index})
  };

  // Create the question view while quiz is ongoing
  const questionView = (
    <QuestionView
      question={currentQuestion}
      currentQuestion={state.currentQuestion}
      totalQuestions={questions.length}
      selectedAnswer={state.answers[state.currentQuestion]}
      timeLeft={state.timeLeft}
      onAnswer={handleAnswer}
      dispatch={dispatch}
    />
  );

  //Calculate the total score by comparing user answers to correct answers
  const score = state.answers.reduce((acc, answer, idx) =>{
    return answer === questions[idx].correctAnswer ? acc + 1 : acc; 
    }, 0);

  //Create the result view when the quiz is done.
  const resultView = (
    <ResultView
      score={score}
      questions={questions}
      answers={state.answers}
    />
  );

  return (
    <div className="app-container">

      {/*Progress  bar at the top */}
      <ProgessBar
        current={state.currentQuestion}
        total={questions.length}
      />

      {/* App info banner */}
      <AppBanner />

      {/*Main content switches based on submission.*/}
      <div className="quiz-content">
        {state.submitted ? resultView : questionView}
      </div>
    </div>
  );
};

export default App;
