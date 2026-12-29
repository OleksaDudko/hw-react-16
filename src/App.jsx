import "./App.css";
import { useState } from "react";
import Statistics from "./components/Statistics";
import FeedbackOption from "./components/FeedbackOptions";


function App() {
  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const handleCounterFeedback = (type) => {
    setFeedback((prev) => {
      return {
        ...prev,
        [type]: prev[type] + 1,
      };
    });
  };

  const countTotalFeedback = () => {
    const { good, neutral, bad } = feedback;
    return good + neutral + bad;
  };

  const countPositiveFeedbackPercentage = () => {
    const { good } = feedback;
    const positive = (good / countTotalFeedback()) * 100;
    return Math.floor(positive);
  };

  const option = Object.keys(feedback);

  return (
    <>
      <section>
        <h1>Plz leave feedback</h1>
        <Statistics option={option} onLeaveFeedback={handleCounterFeedback} />
      </section>

      <section>
        <h2>Statistics</h2>
        {countTotalFeedback() > 0 && (
          <FeedbackOption
            good={feedback.good}
            neutral={feedback.neutral}
            bad={feedback.bad}
            total={countTotalFeedback()}
            positivePercentage={countPositiveFeedbackPercentage()}
          />
        )}
      </section>
    </>
  );
}

export default App;
