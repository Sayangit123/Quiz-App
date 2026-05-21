import { useState } from "react";
import "./Quiz.css";

function QUIZ() {

  const questions = [
    {
      question: "Which language is used in React?",
      options: ["Python", "JavaScript", "PHP", "Java"],
      answer: "JavaScript",
    },
    {
      question: "Which hook is used for state management?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      answer: "useState",
    },
    {
      question: "What does CSS stand for?",
      options: [
        "Creative Style Sheet",
        "Cascading Style Sheets",
        "Computer Style System",
        "Colorful Style Sheet",
      ],
      answer: "Cascading Style Sheets",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {

    setSelectedAnswer(option);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {

    setSelectedAnswer("");

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }

    else {
      setShowResult(true);
    }
  };

  const current = questions[currentQuestion];

  return (

    <div className="quiz-page">

      <div className="quiz-container">

        <h1 className="quiz-title">
          Quiz App
        </h1>

        {
          showResult ? (

            <div className="result-box">

              <h2 className="result-title">
                Quiz Completed
              </h2>

              <p className="result-score">
                Your Score: {score} / {questions.length}
              </p>

            </div>

          ) : (

            <>

              <div className="quiz-header">

                <p>
                  Question {currentQuestion + 1} of {questions.length}
                </p>

                <p>
                  Score: {score}
                </p>

              </div>

              <h2 className="quiz-question">
                {current.question}
              </h2>

              <div className="quiz-options">

                {
                  current.options.map((option, index) => (

                    <button
                      key={index}
                      onClick={() => handleAnswer(option)}
                      disabled={selectedAnswer !== ""}
                      className={`option-btn

                        ${
                          selectedAnswer === option &&
                          option !== current.answer
                            ? "wrong-option"
                            : selectedAnswer === option &&
                              option === current.answer
                            ? "correct-option"
                            : "default-option"
                        }
                      `}
                    >

                      {option}

                    </button>
                  ))
                }

              </div>

              {
                selectedAnswer && (

                  <button
                    onClick={handleNext}
                    className="next-btn"
                  >

                    {
                      currentQuestion === questions.length - 1
                        ? "Show Result"
                        : "Next Question"
                    }

                  </button>
                )
              }

            </>
          )
        }

      </div>

    </div>
  );
}

export default QUIZ;