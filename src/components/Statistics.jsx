function Statistics({ option, onLeaveFeedback }) {
  return (
    <div>
      {option.map((btn) => {
        return (
          <button type="button" key={btn} onClick={() => onLeaveFeedback(btn)}>
            {btn}
          </button>
        );
      })}
    </div>
  );
}

export default Statistics;
