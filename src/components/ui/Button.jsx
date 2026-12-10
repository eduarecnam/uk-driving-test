import "./Button.css";

export const Button = ({ children, selected, onClick }) => {
  //Combine base class with variant and select/outline classes
  const className = `button ${selected ? "selected" : "outline"}`;
  return (
    <button
      className={className}  
      onClick={onClick}
    >
      {children}
    </button>
  );
};