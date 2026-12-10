
/* =========================
   SCRIPTURE MEMORIZATION
========================= */

document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ELEMENTS
    // =========================

    const memorizationChallenge = document.getElementById("memorization-challenge");
    const memorizationAnswer = document.getElementById("memorization-answer");
    const memorizationFeedback = document.getElementById("memorization-feedback");
    const memorizationInstructions = document.getElementById("memorization-instructions");
    const scriptureStudyCard = document.getElementById("scripture-study-card");
    const toggleScriptureButton = document.getElementById("toggle-scripture");

    const checkAnswerButton = document.getElementById("check-answer");
    const showAnswerButton = document.getElementById("show-answer");
    const getHintButton = document.getElementById("get-hint");

    const difficultyButtons = document.querySelectorAll("[data-difficulty]");

    function getScriptureText(passage) {
        return (passage?.fullText || passage?.keyPhrase || "")
            .replace(/\\+n/g, "\n");
    }


    // =========================
    // STATE
    // =========================

    let selectedDifficulty = "easy";
    let hiddenWords = [];
    let shownHints = [];
    let progressiveLevel = 0;

    const progressivePercentages = [0.25, 0.4, 0.6, 0.8, 1];

    function saveMemorizationProgress(passage, completed) {
        if (!passage) return;

        let progress = {};
        try {
            progress = JSON.parse(
                localStorage.getItem("memorizationProgress")
            ) || {};
        } catch (error) {
            progress = {};
        }

        const current = progress[passage.id] || {
            attempts: 0,
            completed: 0,
            bestProgressiveLevel: 0
        };

        current.attempts++;
        if (completed) current.completed++;
        if (selectedDifficulty === "progressive") {
            current.bestProgressiveLevel = Math.max(
                current.bestProgressiveLevel,
                progressiveLevel + 1
            );
        }

        progress[passage.id] = current;
        localStorage.setItem("memorizationProgress", JSON.stringify(progress));
    }


    // =========================
    // GENERATE MEMORIZATION CHALLENGE
    // =========================

    function generateMemorizationChallenge(passage) {

        if (!passage || !memorizationChallenge) return;

        const scripture = getScriptureText(passage);
        const words = scripture.split(/(\s+)/);

        hiddenWords = [];
        shownHints = [];

        let percentage;

        switch (selectedDifficulty) {
            case "easy":
                percentage = 0.15;
                break;

            case "medium":
                percentage = 0.35;
                break;

            case "hard":
                percentage = 1;
                break;

            case "progressive":
                percentage = progressivePercentages[progressiveLevel];
                break;

            default:
                percentage = 0.15;
        }

        const wordIndexes = [];

        words.forEach((word, index) => {
            if (word.trim() !== "" && !/^\d+$/.test(word.trim())) {
                wordIndexes.push(index);
            }
        });

        const numberToHide = Math.max(
            1,
            Math.ceil(wordIndexes.length * percentage)
        );

        const shuffledIndexes = [...wordIndexes].sort(
            () => Math.random() - 0.5
        );

        hiddenWords = shuffledIndexes
            .slice(0, numberToHide)
            .sort((a, b) => a - b);

        const challengeWords = words.map((word, index) => {

            if (hiddenWords.includes(index)) {
                return `<span class="missing-word">________</span>`;
            }

            return word;
        });

        memorizationChallenge.innerHTML = challengeWords.join("");

        if (memorizationInstructions) {
            memorizationInstructions.textContent =
                `Difficulty: ${selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}. Fill in the missing words in order.`;
        }

        if (memorizationAnswer) {
            memorizationAnswer.value = "";
        }

        if (memorizationFeedback) {
            memorizationFeedback.textContent = "";
        }
    }


    // =========================
    // CHECK ANSWER
    // =========================

    function checkMemorizationAnswer(passage) {

        if (!passage || !memorizationAnswer || !memorizationFeedback) {
            return;
        }

        const scriptureWords = getScriptureText(passage).split(/(\s+)/);

        const userAnswers = memorizationAnswer.value.trim().split(/\s+/);

        const normalizeWord = (word) => {
            return word
                .replace(/[.,!?;:'"“”‘’]/g, "")
                .toLowerCase();
        };

        let correct = true;

        hiddenWords.forEach((wordIndex, answerIndex) => {

            const correctWord = normalizeWord(scriptureWords[wordIndex]);

            const userWord = normalizeWord(userAnswers[answerIndex] || "");

            if (correctWord !== userWord) {
                correct = false;
            }
        });

        if (correct) {
            saveMemorizationProgress(passage, true);
            memorizationFeedback.textContent = "Correct! Great job memorizing this scripture!";
            memorizationFeedback.style.color = "green";

            if (
                selectedDifficulty === "progressive" &&
                progressiveLevel < progressivePercentages.length - 1
            ) {
                progressiveLevel++;
                memorizationFeedback.textContent =
                    "Correct! The next Progressive challenge will be harder.";

                window.setTimeout(() => {
                    if (window.currentMemorizationPassage) {
                        generateMemorizationChallenge(
                            window.currentMemorizationPassage
                        );
                    }
                }, 800);
            }
        } else {
            memorizationFeedback.textContent = "Not quite! Try again or use a hint.";
            memorizationFeedback.style.color = "red";
        }
    }


    // =========================
    // SHOW FULL ANSWER
    // =========================

    function showMemorizationAnswer(passage) {

        if (!passage || !memorizationChallenge) return;

        if (!confirm("Show the complete answer?")) return;

        memorizationChallenge.textContent = getScriptureText(passage);

        if (memorizationFeedback) {
            memorizationFeedback.textContent = "Here's the complete scripture.";
            memorizationFeedback.style.color = "";
        }
    }


    // =========================
    // GET HINT
    // =========================

    function getMemorizationHint(passage) {

        if (!passage || !memorizationFeedback) return;

        const availableHints = hiddenWords.filter(
            index => !shownHints.includes(index)
        );

        if (availableHints.length === 0) {
            memorizationFeedback.textContent = "You've revealed all the hints!";
            return;
        }

        const nextHintIndex = availableHints[0];

        shownHints.push(nextHintIndex);

        const words = getScriptureText(passage).split(/(\s+)/);

        const word = words[nextHintIndex];

        memorizationFeedback.textContent =
            `Hint: One missing word starts with "${word.charAt(0)}".`;

        memorizationFeedback.style.color = "";
    }


    // =========================
    // DIFFICULTY BUTTONS
    // =========================

    difficultyButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedDifficulty = button.dataset.difficulty;

            if (selectedDifficulty === "progressive") {
                progressiveLevel = 0;
            }

            difficultyButtons.forEach(otherButton => {
                otherButton.classList.remove("active");
            });

            button.classList.add("active");

            // Once practice begins, hide the scripture and its supporting
            // information so the learner must recall the material.
            if (scriptureStudyCard) {
                scriptureStudyCard.hidden = true;
            }
            if (toggleScriptureButton) {
                toggleScriptureButton.textContent = "Show Scripture Information";
            }

            if (window.currentMemorizationPassage) {
                generateMemorizationChallenge(
                    window.currentMemorizationPassage
                );
            }
        });

    });


    // =========================
    // BUTTON EVENTS
    // =========================

    if (checkAnswerButton) {
        checkAnswerButton.addEventListener("click", () => {

            if (window.currentMemorizationPassage) {
                checkMemorizationAnswer(
                    window.currentMemorizationPassage
                );
            }

        });
    }

    if (showAnswerButton) {
        showAnswerButton.addEventListener("click", () => {

            if (window.currentMemorizationPassage) {
                showMemorizationAnswer(
                    window.currentMemorizationPassage
                );
            }

        });
    }

    if (getHintButton) {
        getHintButton.addEventListener("click", () => {

            if (window.currentMemorizationPassage) {
                getMemorizationHint(
                    window.currentMemorizationPassage
                );
            }

        });
    }


    // =========================
    // SHARE FUNCTIONS
    // =========================

    window.ScriptureMemorization = {
        generateMemorizationChallenge,
        checkMemorizationAnswer,
        showMemorizationAnswer,
        getMemorizationHint,

        getDifficulty() {
            return selectedDifficulty;
        }
    };

});
