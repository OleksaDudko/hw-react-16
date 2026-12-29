function FeedbackOption({good, neutral, bad, total, positivePercentage}) {
  return (
    <>
      <p>Good: {good}</p>
      <p>Neutral: {neutral}</p>
      <p>Bad: {bad}</p>
      <p>Total: {total}</p>
      <p>
        Positive feedback:
        {good > 0 ? positivePercentage : 0}%
      </p>
    </>
  );
}

export default FeedbackOption;
