
/* =========================
   SCRIPTURE REVIEW
========================= */

function initializeReview() {

    if (window.ScriptureReview) return;

    // =========================
    // ELEMENTS
    // =========================

    const reviewScreen = document.getElementById("review-screen");
    const studyMenu = document.getElementById("study-menu");

    const reviewTypes = document.getElementById("review-types");
    const reviewQuestion = document.getElementById("review-question");
    const reviewContent = document.getElementById("review-content");
    const reviewFeedback = document.getElementById("review-feedback");
    const reviewCounter = document.getElementById("review-counter");

    const nextReviewQuestionButton = document.getElementById("next-review-question");
    const backFromReviewButton = document.getElementById("back-from-review");


    // =========================
    // STATE
    // =========================

    let reviewPassages = [];
    let currentReviewType = "identify";
    let currentReviewIndex = 0;
    let currentReviewPassage = null;
    let reviewAnswered = false;
    let reviewQuestions = [];


    // =========================
    // SHUFFLE ARRAY
    // =========================

    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }


    // =========================
    // REVIEW ANSWER BANK
    // =========================

    const reviewAnswerBank = {
        "God's Plan": [
            "God's work is to bring about the immortality and eternal life of His children.",
            "We lived with God before coming to earth.",
            "God has a plan for each of His children."
        ],

        "Creation": [
            "God created mankind in His own image.",
            "Families are part of God's plan.",
            "The earth was created by the power of God."
        ],

        "The Fall": [
            "The Fall made it possible for mankind to experience mortality.",
            "Adam and Eve were placed in the Garden of Eden.",
            "God's plan allows us to learn and grow."
        ],

        "Atonement": [
            "Jesus Christ suffered for our sins and sorrows.",
            "Through Christ, we can be forgiven and healed.",
            "The Savior understands our challenges."
        ],

        "Faith": [
            "We should trust in the Lord with all our hearts.",
            "God can guide us when we put our trust in Him.",
            "Faith means relying on Jesus Christ."
        ],

        "Repentance": [
            "Through Jesus Christ, we can become clean from sin.",
            "Repentance allows us to change and return to God.",
            "God invites us to turn away from sin."
        ],

        "Covenants": [
            "Covenants help us make and keep promises with God.",
            "God's promises are available to His children.",
            "We can choose to follow Jesus Christ."
        ],

        "Prophets": [
            "God speaks to His children through prophets.",
            "Prophets teach us God's commandments.",
            "God has called prophets throughout history."
        ],

        "Service": [
            "We should care for and serve those around us.",
            "God asks us to help people in need.",
            "Following Christ includes loving others."
        ],

        "The Sabbath": [
            "The Sabbath is a day to remember and worship God.",
            "We can draw closer to God through Sabbath worship.",
            "Keeping the Sabbath holy shows our love for God."
        ],

        "The Second Coming": [
            "Jesus Christ will return to the earth.",
            "We should prepare ourselves for the Savior's return.",
            "God's promises will be fulfilled."
        ],

        "Family": [
            "Families are central to God's plan.",
            "Family relationships can continue beyond this life.",
            "God wants families to be together forever."
        ]
    };


    // =========================
    // GET RANDOM PASSAGE
    // =========================

    function getRandomReviewPassage() {

        if (reviewPassages.length === 0) {
            return null;
        }

        return reviewPassages[
            Math.floor(Math.random() * reviewPassages.length)
        ];
    }


    // =========================
    // START REVIEW
    // =========================

    function startReview(passages, reviewType = "identify") {

        if (!Array.isArray(passages) || passages.length === 0) {
            if (reviewFeedback) {
                reviewFeedback.textContent =
                    "There are no scriptures available to review.";
            }
            return;
        }

        reviewPassages = [...passages];
        currentReviewType = reviewType;
        currentReviewIndex = 0;
        reviewAnswered = false;

        reviewQuestions = shuffleArray(reviewPassages);

        if (reviewScreen) {
            reviewScreen.hidden = false;
        }

        if (studyMenu) {
            studyMenu.hidden = true;
        }

        if (reviewTypes) {
            reviewTypes.querySelectorAll("[data-review-type]").forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.reviewType === currentReviewType
                );
            });
        }

        displayReviewQuestion();
    }


    // =========================
    // DISPLAY REVIEW QUESTION
    // =========================

    function displayReviewQuestion() {

        if (!reviewQuestions.length) return;

        currentReviewPassage =
            reviewQuestions[currentReviewIndex % reviewQuestions.length];

        reviewAnswered = false;

        if (reviewFeedback) {
            reviewFeedback.textContent = "";
            reviewFeedback.className = "";
        }

        if (reviewCounter) {
            reviewCounter.textContent =
                `Question ${currentReviewIndex + 1}`;
        }

        if (nextReviewQuestionButton) {
            nextReviewQuestionButton.hidden = true;
        }

        if (reviewContent) {
            reviewContent.innerHTML = "";
        }

        switch (currentReviewType) {

            case "identify":
                displayIdentifyQuestion();
                break;

            case "complete":
                displayCompleteQuestion();
                break;

            case "meaning":
                displayMeaningQuestion();
                break;

            default:
                displayIdentifyQuestion();
        }
    }


    // =========================
    // IDENTIFY SCRIPTURE
    // =========================

    function displayIdentifyQuestion() {

        if (!currentReviewPassage) return;

        if (reviewQuestion) {
            reviewQuestion.textContent =
                `Which scripture matches this phrase: "${currentReviewPassage.keyPhrase}"?`;
        }

        const incorrectPassages = shuffleArray(
            reviewPassages.filter(
                passage => passage.id !== currentReviewPassage.id
            )
        ).slice(0, 3);

        const options = shuffleArray([
            currentReviewPassage,
            ...incorrectPassages
        ]);

        options.forEach(passage => {

            const button = document.createElement("button");

            button.textContent = passage.reference;
            button.classList.add("review-option");

            button.addEventListener("click", () => {

                checkReviewAnswer(
                    passage.id === currentReviewPassage.id,
                    button
                );

            });

            reviewContent.appendChild(button);

        });
    }


    // =========================
    // COMPLETE SCRIPTURE
    // =========================

    function displayCompleteQuestion() {

        if (!currentReviewPassage) return;

        const words = currentReviewPassage.fullText.split(/\s+/);

        const wordIndex = Math.floor(Math.random() * words.length);

        const correctWord = words[wordIndex];

        const cleanWord = correctWord.replace(/[.,!?;:'"“”‘’]/g, "");

        const displayWords = [...words];

        displayWords[wordIndex] = "________";

        if (reviewQuestion) {
            reviewQuestion.textContent =
                `Complete this scripture: ${currentReviewPassage.reference}`;
        }

        const scriptureText = document.createElement("p");

        scriptureText.textContent = displayWords.join(" ");

        reviewContent.appendChild(scriptureText);

        const answerInput = document.createElement("input");

        answerInput.type = "text";
        answerInput.placeholder = "Type the missing word...";
        answerInput.classList.add("review-answer-input");

        reviewContent.appendChild(answerInput);

        const submitButton = document.createElement("button");

        submitButton.textContent = "Check Answer";
        submitButton.classList.add("review-submit");

        submitButton.addEventListener("click", () => {

            const userAnswer = answerInput.value
                .trim()
                .replace(/[.,!?;:'"“”‘’]/g, "")
                .toLowerCase();

            const answer = cleanWord.toLowerCase();

            checkReviewAnswer(userAnswer === answer, submitButton);

        });

        reviewContent.appendChild(submitButton);

        answerInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                submitButton.click();
            }
        });
    }


    // =========================
    // SCRIPTURE MEANING
    // =========================

    function displayMeaningQuestion() {

        if (!currentReviewPassage) return;

        if (reviewQuestion) {
            reviewQuestion.textContent =
                `What does ${currentReviewPassage.reference} teach us?`;
        }

        const correctMeaning =
            currentReviewPassage.explanation;

        const topicAnswers =
            reviewAnswerBank[currentReviewPassage.doctrinalTopic] || [];

        let incorrectAnswers = topicAnswers.filter(
            answer => answer !== correctMeaning
        );

        if (incorrectAnswers.length < 3) {

            incorrectAnswers = incorrectAnswers.concat(
                reviewPassages
                    .filter(passage => passage.id !== currentReviewPassage.id)
                    .map(passage => passage.explanation)
            );

        }

        incorrectAnswers = shuffleArray(incorrectAnswers).slice(0, 3);

        const options = shuffleArray([
            correctMeaning,
            ...incorrectAnswers
        ]);

        options.forEach(answer => {

            const button = document.createElement("button");

            button.textContent = answer;
            button.classList.add("review-option");

            button.addEventListener("click", () => {

                checkReviewAnswer(
                    answer === correctMeaning,
                    button
                );

            });

            reviewContent.appendChild(button);

        });
    }


    // =========================
    // CHECK REVIEW ANSWER
    // =========================

    function checkReviewAnswer(isCorrect, selectedButton) {

        if (reviewAnswered) return;

        reviewAnswered = true;

        const buttons = reviewContent.querySelectorAll("button");

        buttons.forEach(button => {
            button.disabled = true;
        });

        if (isCorrect) {

            selectedButton.classList.add("correct");

            if (reviewFeedback) {
                reviewFeedback.textContent = "Correct! Great work!";
                reviewFeedback.className = "correct-feedback";
            }

        } else {

            selectedButton.classList.add("incorrect");

            if (reviewFeedback) {
                reviewFeedback.textContent =
                    `Not quite! The correct answer is ${currentReviewPassage.reference}.`;

                reviewFeedback.className = "incorrect-feedback";
            }

            if (currentReviewType === "complete" && reviewFeedback) {
                reviewFeedback.textContent =
                    `Not quite! The correct scripture is ${currentReviewPassage.fullText}`;
            }

            if (currentReviewType === "meaning" && reviewFeedback) {
                reviewFeedback.textContent =
                    `Not quite! ${currentReviewPassage.explanation}`;
            }
        }

        if (nextReviewQuestionButton) {
            nextReviewQuestionButton.hidden = false;
        }
    }


    // =========================
    // NEXT REVIEW QUESTION
    // =========================

    function nextReviewQuestion() {

        if (!reviewAnswered) return;

        currentReviewIndex++;

        displayReviewQuestion();
    }


    // =========================
    // CHANGE REVIEW TYPE
    // =========================

    function changeReviewType(type) {

        if (!["identify", "complete", "meaning"].includes(type)) {
            return;
        }

        startReview(reviewPassages, type);
    }


    // =========================
    // RETURN TO STUDY MENU
    // =========================

    function returnToStudyMenu() {

        if (reviewScreen) {
            reviewScreen.hidden = true;
        }

        if (studyMenu) {
            studyMenu.hidden = false;
        }
    }


    // =========================
    // BUTTON EVENTS
    // =========================

    if (reviewTypes) {

        reviewTypes.querySelectorAll("[data-review-type]").forEach(button => {

            button.addEventListener("click", () => {
                changeReviewType(button.dataset.reviewType);
            });

        });

    }

    if (nextReviewQuestionButton) {
        nextReviewQuestionButton.addEventListener(
            "click",
            nextReviewQuestion
        );
    }

    if (backFromReviewButton) {
        backFromReviewButton.addEventListener(
            "click",
            returnToStudyMenu
        );
    }


    // =========================
    // SHARE FUNCTIONS
    // =========================

    window.ScriptureReview = {
        startReview,
        displayReviewQuestion,
        nextReviewQuestion,
        getRandomReviewPassage,

        getCurrentPassage() {
            return currentReviewPassage;
        },

        getReviewType() {
            return currentReviewType;
        }
    };

}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeReview, { once: true });
} else {
    initializeReview();
}
