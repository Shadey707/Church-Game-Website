
/* =========================
   SCRIPTURE QUIZ
========================= */

function initializeQuiz() {

    if (window.ScriptureQuiz) return;

    // =========================
    // ELEMENTS
    // =========================

    const quizScreen = document.getElementById("quiz-screen");
    const studyMenu = document.getElementById("study-menu");

    const quizQuestion = document.getElementById("quiz-question");
    const quizOptions = document.getElementById("quiz-options");
    const quizFeedback = document.getElementById("quiz-feedback");
    const quizCounter = document.getElementById("quiz-counter");

    const nextQuizQuestionButton = document.getElementById("next-quiz-question");
    const backFromQuizButton = document.getElementById("back-from-quiz");


    // =========================
    // STATE
    // =========================

    let quizPassages = [];
    let quizQuestions = [];
    let currentQuizIndex = 0;
    let quizScore = 0;
    let quizAnswered = false;
    let missedQuestions = [];
    const quizMissed = document.getElementById("quiz-missed");


    // =========================
    // SHUFFLE ARRAY
    // =========================

    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }


    // =========================
    // GENERATE QUIZ QUESTIONS
    // =========================

    function generateQuizQuestions() {

        quizQuestions = [];

        quizPassages.forEach(passage => {

            const incorrectAnswers = shuffleArray(
                quizPassages.filter(
                    otherPassage => otherPassage.id !== passage.id
                )
            ).slice(0, 3);

            const options = shuffleArray([
                passage,
                ...incorrectAnswers
            ]);

            quizQuestions.push({
                question: passage.keyPhrase,
                correctAnswer: passage.reference,
                correctId: passage.id,
                options: options.map(option => ({
                    reference: option.reference,
                    id: option.id
                }))
            });

        });

        quizQuestions = shuffleArray(quizQuestions);
    }


    // =========================
    // START QUIZ
    // =========================

    function startQuiz(passages) {

        if (!Array.isArray(passages) || passages.length === 0) {
            if (quizFeedback) {
                quizFeedback.textContent = "There are no scriptures available for this quiz.";
            }
            return;
        }

        quizPassages = [...passages];

        currentQuizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        missedQuestions = [];

        generateQuizQuestions();

        if (quizScreen) {
            quizScreen.hidden = false;
        }

        if (studyMenu) {
            studyMenu.hidden = true;
        }

        displayQuizQuestion();
    }


    // =========================
    // DISPLAY QUIZ QUESTION
    // =========================

    function displayQuizQuestion() {

        if (!quizQuestions.length) return;

        const currentQuestion = quizQuestions[currentQuizIndex];

        quizAnswered = false;

        if (quizQuestion) {
            quizQuestion.textContent =
                `Which scripture matches this key phrase? "${currentQuestion.question}"`;
        }

        if (quizOptions) {
            quizOptions.innerHTML = "";
        }

        if (quizFeedback) {
            quizFeedback.textContent = "";
            quizFeedback.className = "";
        }

        if (quizCounter) {
            quizCounter.textContent =
                `Question ${currentQuizIndex + 1} of ${quizQuestions.length}`;
        }

        if (nextQuizQuestionButton) {
            nextQuizQuestionButton.hidden = true;
        }

        currentQuestion.options.forEach(option => {

            const button = document.createElement("button");

            button.textContent = option.reference;
            button.classList.add("quiz-option");

            button.addEventListener("click", () => {
                checkQuizAnswer(option, button);
            });

            quizOptions.appendChild(button);

        });
    }


    // =========================
    // CHECK QUIZ ANSWER
    // =========================

    function checkQuizAnswer(selectedOption, selectedButton) {

        if (quizAnswered) return;

        quizAnswered = true;

        const currentQuestion = quizQuestions[currentQuizIndex];

        const optionButtons = quizOptions.querySelectorAll("button");

        optionButtons.forEach(button => {
            button.disabled = true;

            if (button.textContent === currentQuestion.correctAnswer) {
                button.classList.add("correct");
            }
        });

        if (selectedOption.id === currentQuestion.correctId) {

            quizScore++;

            if (quizFeedback) {
                quizFeedback.textContent = "Correct! Great job!";
                quizFeedback.className = "correct-feedback";
            }

        } else {

            missedQuestions.push(currentQuestion);

            selectedButton.classList.add("incorrect");

            if (quizFeedback) {
                quizFeedback.textContent =
                    `Not quite! The correct answer is ${currentQuestion.correctAnswer}.`;

                quizFeedback.className = "incorrect-feedback";
            }

        }

        if (nextQuizQuestionButton) {
            nextQuizQuestionButton.hidden = false;

            nextQuizQuestionButton.textContent =
                currentQuizIndex === quizQuestions.length - 1
                    ? "See Results"
                    : "Next Question";
        }
    }


    // =========================
    // NEXT QUESTION
    // =========================

    function nextQuizQuestion() {

        if (!quizAnswered) return;

        currentQuizIndex++;

        if (currentQuizIndex < quizQuestions.length) {

            displayQuizQuestion();

        } else {

            displayQuizResults();

        }
    }


    // =========================
    // DISPLAY QUIZ RESULTS
    // =========================

    function displayQuizResults() {

        const percentage = Math.round(
            (quizScore / quizQuestions.length) * 100
        );

        if (quizQuestion) {
            quizQuestion.textContent = "Quiz Complete!";
        }

        if (quizOptions) {
            quizOptions.innerHTML = `
                <h2>${quizScore} out of ${quizQuestions.length} correct</h2>
                <p>${percentage}%</p>
            `;
        }

        if (quizMissed) {
            quizMissed.hidden = missedQuestions.length === 0;
            quizMissed.innerHTML = missedQuestions.length
                ? `<h3>Review These Scriptures</h3><ul>${missedQuestions
                    .map(question => `<li>${question.correctAnswer}</li>`)
                    .join("")}</ul>`
                : "";
        }

        if (quizFeedback) {

            if (percentage === 100) {
                quizFeedback.textContent =
                    "Perfect score! You know these scriptures so well!";
            } else if (percentage >= 80) {
                quizFeedback.textContent =
                    "Excellent work! You're doing amazing!";
            } else if (percentage >= 60) {
                quizFeedback.textContent =
                    "Good job! Keep practicing and you'll get there!";
            } else {
                quizFeedback.textContent =
                    "Keep studying! Every time you practice, you'll improve!";
            }

            quizFeedback.className = "";
        }

        if (quizCounter) {
            quizCounter.textContent = "Quiz Finished";
        }

        if (nextQuizQuestionButton) {
            nextQuizQuestionButton.hidden = true;
        }
    }


    // =========================
    // RETURN TO STUDY MENU
    // =========================

    function returnToStudyMenu() {

        if (quizScreen) {
            quizScreen.hidden = true;
        }

        if (studyMenu) {
            studyMenu.hidden = false;
        }
    }


    // =========================
    // BUTTON EVENTS
    // =========================

    if (nextQuizQuestionButton) {
        nextQuizQuestionButton.addEventListener(
            "click",
            nextQuizQuestion
        );
    }

    if (backFromQuizButton) {
        backFromQuizButton.addEventListener(
            "click",
            returnToStudyMenu
        );
    }


    // =========================
    // SHARE FUNCTIONS
    // =========================

    window.ScriptureQuiz = {
        startQuiz,
        generateQuizQuestions,
        displayQuizQuestion,
        nextQuizQuestion,

        getScore() {
            return quizScore;
        },

        getQuestions() {
            return quizQuestions;
        }
    };

}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeQuiz, { once: true });
} else {
    initializeQuiz();
}
