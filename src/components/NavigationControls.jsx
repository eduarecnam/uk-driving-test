const NavigationControls = ({ onNext, onPrevious, isFirstQuestion, isLastQuestion }) => {
  return (
    <div className="navigation-controls">
        <button onClick={onPrevious} disabled={isFirstQuestion}>
            Previous
        </button>
        <button onClick={onNext} disabled={isLastQuestion}>
            Next
        </button>
    </div>
  );
};

export default NavigationControls;  