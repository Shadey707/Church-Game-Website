
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTS
    // =====================================

    const get = id => document.getElementById(id);

    const mainMenu = get("main-menu");
    const collectionMenu = get("collection-menu");
    const studyMenu = get("study-menu");
    const studyCardScreen = get("study-card-screen");
    const progressScreen = get("progress-screen");
    const quizScreen = get("quiz-screen");
    const matchScreen = get("match-screen");
    const applyScreen = get("apply-screen");
    const reviewScreen = get("review-screen");
    const masteryScreen = get("mastery-screen");
    const myScripturesScreen = get("my-scriptures-screen");

    const startStudyButton = get("start-study");
    const backButton = get("back");
    const backToCollectionsButton = get("back-to-collections");
    const collectionContainer = get("collection-container");
    const collectionTitle = get("collection-title");
    const collectionSearch = get("collection-search");

    const scriptureReference = get("scripture-reference");
    const scriptureCounter = get("scripture-counter");
    const scriptureProgressBar = get("scripture-progress-bar");
    const scriptureText = get("scripture-text");
    const doctrinalTopic = get("doctrinal-topic");
    const scriptureExplanation = get("scripture-explanation");
    const keyWords = get("key-words");
    const scriptureApplication = get("scripture-application");
    const reflectionQuestion = get("reflection-question");

    const previousScriptureButton = get("previous-scripture");
    const nextScriptureButton = get("next-scripture");
    const backToStudyMenuButton = get("back-to-study-menu");
    const markStudiedButton = get("mark-studied");
    const randomScriptureButton = get("random-scripture");
    const toggleScriptureButton = get("toggle-scripture");
    const scriptureStudyCard = get("scripture-study-card");
    const favoriteScriptureButton = get("favorite-scripture");

    const matchPhrases = get("match-phrases");
    const matchReferences = get("match-references");
    const matchFeedback = get("match-feedback");
    const backFromMatchButton = get("back-from-match");

    const applyReference = get("apply-reference");
    const applyScripture = get("apply-scripture");
    const applyScenario = get("apply-scenario");
    const applyFeedback = get("apply-feedback");
    const applyQuestion = get("apply-question");
    const showApplicationButton = get("show-application");
    const nextApplicationButton = get("next-application");
    const backFromApplyButton = get("back-from-apply");

    const reviewTypes = get("review-types");
    const reviewQuestion = get("review-question");
    const reviewContent = get("review-content");
    const reviewFeedback = get("review-feedback");
    const reviewCounter = get("review-counter");
    const backFromReviewButton = get("back-from-review");
    const nextReviewQuestionButton = get("next-review-question");

    const masteryQuiz = get("mastery-quiz");
    const masteryResults = get("mastery-results");
    const masteryCounter = get("mastery-counter");
    const masteryQuestion = get("mastery-question");
    const masteryOptions = get("mastery-options");
    const masteryFeedback = get("mastery-feedback");
    const nextMasteryQuestionButton = get("next-mastery-question");
    const retakeMasteryTestButton = get("retake-mastery-test");
    const backFromMasteryButton = get("back-from-mastery");
    const masteryScore = get("mastery-score");

    const progressSummary = get("progress-summary");
    const myProgressButton = get("my-progress");
    const backFromProgressButton = get("back-from-progress");

    // =====================================
    // CHECK SCRIPTURE DATA
    // =====================================

    if (typeof scripturePassages === "undefined") {
        console.error(
            "Scripture data was not found. Make sure scriptures-data.js loads before scriptures.js."
        );
        return;
    }

    // =====================================
    // COLLECTIONS AND STATE
    // =====================================

    const collections = [
        "Book of Mormon",
        "New Testament",
        "Old Testament",
        "Doctrine and Covenants",
        "My Collection",
        "Favorites",
        "All Collections"
    ];

    let selectedCollection = "";
    let availablePassages = [];
    let currentPassageIndex = 0;
    let currentApplicationIndex = 0;
    let collectionSearchTerm = "";

    function getStoredObject(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || {};
        } catch (error) {
            return {};
        }
    }

    function saveLastPosition() {
        if (!selectedCollection || availablePassages.length === 0) return;

        const positions = getStoredObject("scriptureLastPosition");
        positions[selectedCollection] = currentPassageIndex;
        localStorage.setItem("scriptureLastPosition", JSON.stringify(positions));
    }

    function getLastPosition() {
        const positions = getStoredObject("scriptureLastPosition");
        const saved = Number(positions[selectedCollection]);
        return Number.isInteger(saved) && saved >= 0 ? saved : 0;
    }

    function getFavorites() {
        return JSON.parse(localStorage.getItem("favoriteScriptures")) || [];
    }

    function isFavorite(scriptureId) {
        return getFavorites().includes(scriptureId);
    }

    let matchPairs = [];
    let selectedPhrase = null;
    let selectedReference = null;
    let matchedPairs = 0;
    let remainingMatchPairs = [];
    let totalMatchedPairs = 0;

    let masteryQuestions = [];
    let currentMasteryIndex = 0;
    let masteryTestScore = 0;
    let masteryAnswered = false;

    // Make the current collection available to other scripts.
    window.selectedScriptureCollection = selectedCollection;

    // =====================================
    // SCREEN NAVIGATION
    // =====================================

    const screens = [
        mainMenu,
        collectionMenu,
        studyMenu,
        studyCardScreen,
        progressScreen,
        quizScreen,
        matchScreen,
        applyScreen,
        reviewScreen,
        masteryScreen,
        myScripturesScreen
    ].filter(Boolean);

    function showScreen(screen) {
        if (!screen) return;

        screens.forEach(currentScreen => {
            currentScreen.hidden = true;
        });

        screen.hidden = false;
    }

    // =====================================
    // MY SCRIPTURES
    // =====================================

    function getMyScriptures() {
        if (
            window.MyScriptures &&
            typeof window.MyScriptures.getMyScriptures === "function"
        ) {
            return window.MyScriptures.getMyScriptures();
        }

        try {
            return JSON.parse(localStorage.getItem("myScriptures")) || [];
        } catch (error) {
            console.error("Could not load personal scriptures:", error);
            return [];
        }
    }

    function getPassagesForCollection(collection) {
        const personalScriptures = getMyScriptures();

        const allPassages = [
            ...scripturePassages,
            ...personalScriptures
        ];

        let passages;

        if (collection === "All Collections") {
            passages = allPassages;
        } else if (collection === "My Collection") {
            passages = personalScriptures;
        } else if (collection === "Favorites") {
            const favoriteIds = getFavorites();
            passages = allPassages.filter(passage =>
                favoriteIds.includes(passage.id)
            );
        } else {
            passages = allPassages.filter(
                passage => passage.collection === collection
            );
        }

        if (!collectionSearchTerm) return passages;

        return passages.filter(passage =>
            `${passage.reference} ${passage.doctrinalTopic}`
                .toLowerCase()
                .includes(collectionSearchTerm)
        );
    }

    // =====================================
    // DISPLAY SCRIPTURE
    // =====================================

    function displayScripture(passage) {
        if (!passage) return;

        if (scriptureReference) {
            scriptureReference.textContent = passage.reference;
        }

        if (scriptureText) {
            scriptureText.textContent =
                passage.fullText || passage.keyPhrase || "";
            // Preserve the verse breaks from the original single-file version
            // without inserting unsanitized user text as HTML.
            scriptureText.style.whiteSpace = "pre-line";
        }

        if (doctrinalTopic) {
            doctrinalTopic.textContent =
                passage.doctrinalTopic || "Doctrinal Topic";
        }

        if (scriptureExplanation) {
            scriptureExplanation.textContent =
                passage.explanation || "Explanation coming soon.";
        }

        if (keyWords) {
            keyWords.textContent = Array.isArray(passage.keyWords)
                ? passage.keyWords.length > 0
                    ? passage.keyWords.join(", ")
                    : "Key words coming soon."
                : passage.keyWords || "Key words coming soon.";
        }

        if (scriptureApplication) {
            scriptureApplication.textContent =
                passage.application || "Application coming soon.";
        }

        if (reflectionQuestion) {
            reflectionQuestion.textContent =
                passage.reflectionQuestion || "Reflection question coming soon.";
        }

        if (scriptureCounter) {
            scriptureCounter.textContent =
                `Scripture ${currentPassageIndex + 1} of ${availablePassages.length}`;
        }

        if (scriptureProgressBar) {
            const percentage = availablePassages.length
                ? ((currentPassageIndex + 1) / availablePassages.length) * 100
                : 0;

            scriptureProgressBar.style.width = `${percentage}%`;
        }

        if (markStudiedButton) {
            const studied = window.ScriptureProgress
                ? window.ScriptureProgress.isStudied(passage.id)
                : (JSON.parse(localStorage.getItem("studiedScriptures")) || [])
                    .includes(passage.id);

            markStudiedButton.textContent = studied
                ? "✓ Already Studied"
                : "Mark as Studied";
        }

        if (favoriteScriptureButton) {
            favoriteScriptureButton.textContent = isFavorite(passage.id)
                ? "Remove from Favorites"
                : "Add to Favorites";
        }

        saveLastPosition();

        // Let the memorization module know which scripture is selected.
        window.currentMemorizationPassage = passage;

        if (
            window.ScriptureMemorization &&
            typeof window.ScriptureMemorization.generateMemorizationChallenge === "function"
        ) {
            window.ScriptureMemorization.generateMemorizationChallenge(passage);
        }
    }

    // =====================================
    // COLLECTIONS
    // =====================================

    function displayCollections() {
        if (!collectionContainer) return;

        collectionContainer.innerHTML = "";

        collections.forEach(collection => {
            const button = document.createElement("button");
            button.textContent = collection;

            button.addEventListener("click", () => {
                selectedCollection = collection;
                window.selectedScriptureCollection = collection;

                if (collectionTitle) {
                    collectionTitle.textContent = collection;
                }

                showScreen(studyMenu);
            });

            const passages = getPassagesForCollection(collection);
            const matchesSearch = !collectionSearchTerm || passages.length > 0;

            if (matchesSearch) {
                collectionContainer.appendChild(button);
            }
        });

        if (!collectionContainer.children.length) {
            collectionContainer.textContent = "No matching collections found.";
        }
    }

    // =====================================
    // GET CURRENT COLLECTION PASSAGES
    // =====================================

    function loadAvailablePassages() {
        availablePassages =
            getPassagesForCollection(selectedCollection);

        // Make the selected passages accessible to feature modules.
        window.availableScripturePassages = availablePassages;

        return availablePassages;
    }

    // =====================================
    // PROGRESS
    // =====================================

    function displayProgress() {
        if (!progressSummary) return;

        const studiedScriptures = window.ScriptureProgress
            ? window.ScriptureProgress.getStudiedScriptures()
            : JSON.parse(localStorage.getItem("studiedScriptures")) || [];

        const totalScriptures = scripturePassages.length;
        const studiedCount = studiedScriptures.length;

        const percentage = totalScriptures === 0
            ? 0
            : Math.round((studiedCount / totalScriptures) * 100);

        progressSummary.innerHTML = `
            <h3>${studiedCount} of ${totalScriptures} Scriptures Studied</h3>
            <p>${percentage}% Complete</p>
            <div class="progress-container">
                <div style="
                    width: ${percentage}%;
                    height: 100%;
                    background: #c9a44c;
                "></div>
            </div>
        `;
    }

    // =====================================
    // MATCH GAME
    // =====================================

    function generateMatchPairs() {
        const shuffled = [...availablePassages]
            .filter(passage => passage.keyPhrase && passage.reference)
            .sort(() => Math.random() - 0.5);

        matchPairs = shuffled.slice(0, 5);
        remainingMatchPairs = shuffled.slice(5);

        matchedPairs = 0;
        totalMatchedPairs = 0;

        displayMatchGame();
    }

    function loadNextMatchBatch() {
        matchPairs = remainingMatchPairs.splice(0, 5);
        matchedPairs = 0;

        selectedPhrase = null;
        selectedReference = null;

        displayMatchGame();
    }

    function displayMatchGame() {
        if (!matchPhrases || !matchReferences) return;

        matchPhrases.innerHTML = "";
        matchReferences.innerHTML = "";

        if (matchFeedback) {
            matchFeedback.textContent = "";
        }

        selectedPhrase = null;
        selectedReference = null;

        const shuffledPhrases = [...matchPairs]
            .sort(() => Math.random() - 0.5);

        const shuffledReferences = [...matchPairs]
            .sort(() => Math.random() - 0.5);

        shuffledPhrases.forEach(passage => {
            const button = document.createElement("button");
            button.textContent = passage.keyPhrase;
            button.dataset.reference = passage.reference;

            button.addEventListener("click", () => {
                if (button.disabled) return;

                selectedPhrase = button.dataset.reference;

                matchPhrases.querySelectorAll("button").forEach(
                    phraseButton => phraseButton.classList.remove("selected")
                );

                button.classList.add("selected");

                if (matchFeedback) {
                    matchFeedback.textContent =
                        "Now choose the matching scripture reference.";
                }

                checkMatch();
            });

            matchPhrases.appendChild(button);
        });

        shuffledReferences.forEach(passage => {
            const button = document.createElement("button");
            button.textContent = passage.reference;
            button.dataset.reference = passage.reference;

            button.addEventListener("click", () => {
                if (button.disabled) return;

                selectedReference = button.dataset.reference;

                matchReferences.querySelectorAll("button").forEach(
                    referenceButton => referenceButton.classList.remove("selected")
                );

                button.classList.add("selected");

                checkMatch();
            });

            matchReferences.appendChild(button);
        });
    }

    function checkMatch() {
        if (selectedPhrase === null || selectedReference === null) return;

        if (selectedPhrase === selectedReference) {
            matchedPairs++;
            totalMatchedPairs++;

            if (matchFeedback) {
                matchFeedback.textContent = "Correct! Nice work!";
            }

            matchPhrases.querySelectorAll("button").forEach(button => {
                if (button.dataset.reference === selectedPhrase) {
                    button.disabled = true;
                    button.classList.remove("selected");
                }
            });

            matchReferences.querySelectorAll("button").forEach(button => {
                if (button.dataset.reference === selectedReference) {
                    button.disabled = true;
                    button.classList.remove("selected");
                }
            });

            if (matchedPairs === matchPairs.length) {
                if (remainingMatchPairs.length > 0) {
                    if (matchFeedback) {
                        matchFeedback.textContent =
                            "Amazing! Loading the next 5 scriptures...";
                    }

                    setTimeout(loadNextMatchBatch, 1200);
                } else if (matchFeedback) {
                    matchFeedback.textContent =
                        `You matched all ${totalMatchedPairs} scriptures! Great job!`;
                }
            }
        } else {
            if (matchFeedback) {
                matchFeedback.textContent = "Not quite! Try again.";
            }

            matchPhrases.querySelectorAll("button").forEach(
                button => button.classList.remove("selected")
            );

            matchReferences.querySelectorAll("button").forEach(
                button => button.classList.remove("selected")
            );
        }

        selectedPhrase = null;
        selectedReference = null;
    }

    // =====================================
    // APPLY IT
    // =====================================

    function displayApplication() {
        const passage = availablePassages[currentApplicationIndex];

        if (!passage) return;

        if (applyReference) {
            applyReference.textContent = passage.reference;
        }

        if (applyScripture) {
            applyScripture.textContent =
                passage.fullText || passage.keyPhrase;
        }

        if (applyScenario) {
            applyScenario.textContent = "";
        }

        if (applyFeedback) {
            applyFeedback.textContent = "";
        }

        if (applyQuestion) {
            applyQuestion.textContent =
                passage.reflectionQuestion || "";
        }
    }

    // =====================================
    // REVIEW ANSWER BANK
    // =====================================

    const reviewAnswerBank = {
        "The Plan of Salvation": [
            "Heavenly Father created a plan that allows His children to receive eternal life through Jesus Christ.",
            "We lived with Heavenly Father before coming to earth, and our lives have a divine purpose.",
            "God wants His children to return to live with Him and become more like Him."
        ],

        "The Godhead": [
            "Heavenly Father, Jesus Christ, and the Holy Ghost are three separate beings who work together in perfect unity.",
            "Jesus Christ is the Son of God and the Savior of the world.",
            "The Holy Ghost helps us recognize truth and receive guidance from God."
        ],

        "Marriage and Family": [
            "Marriage and family relationships are part of Heavenly Father's plan.",
            "Husbands and wives should build unity through love, commitment, and faithfulness.",
            "Families can be strengthened through keeping covenants and following Jesus Christ."
        ],

        "Commandments": [
            "God gives commandments to help us show our love for Him and make righteous choices.",
            "Obeying the Lord helps us avoid temptation and remain spiritually clean.",
            "Keeping sacred commitments helps us draw closer to Heavenly Father."
        ],

        "Acquiring Spiritual Knowledge": [
            "We can receive spiritual guidance by seeking truth through prayer and the Holy Ghost.",
            "Faith in Jesus Christ helps us continue seeking answers when we do not understand everything.",
            "God can guide our decisions when we trust Him instead of relying only on ourselves."
        ],

        "The Atonement of Jesus Christ": [
            "Jesus Christ suffered for our sins so we can repent and receive forgiveness.",
            "The Savior understands our pain and can strengthen and comfort us through difficult experiences.",
            "Through Jesus Christ, we can overcome sin, death, and the effects of the Fall."
        ],

        "The Restoration": [
            "The Lord restored His gospel and priesthood authority in the latter days.",
            "The Book of Mormon and the Bible work together as witnesses of Jesus Christ.",
            "God's kingdom was restored and will continue to grow throughout the earth."
        ],

        "Prophets and Revelation": [
            "God calls prophets to teach His word, warn His people, and guide them.",
            "The Lord reveals His will through His chosen servants.",
            "Living prophets help us understand God's direction for His children."
        ],

        "Ordinances and Covenants": [
            "Sacred ordinances and covenants connect us with Heavenly Father and His promises.",
            "Temple work helps unite families across generations.",
            "The sealing power makes it possible for family relationships to continue beyond this life."
        ]
    };

    // =====================================
    // MASTERY TEST
    // =====================================

    function startMasteryTest() {
        masteryQuestions = [];
        currentMasteryIndex = 0;
        masteryTestScore = 0;
        masteryAnswered = false;

        const shuffledPassages = [...availablePassages]
            .sort(() => Math.random() - 0.5);

        const testPassages = shuffledPassages.slice(0, 10);

        testPassages.forEach((passage, index) => {
            const questionType = index % 3;

            if (questionType === 0) {
                masteryQuestions.push(
                    createMasteryReferenceQuestion(passage)
                );
            } else if (questionType === 1) {
                masteryQuestions.push(
                    createMasteryPhraseQuestion(passage)
                );
            } else {
                masteryQuestions.push(
                    createMasteryMeaningQuestion(passage)
                );
            }
        });

        if (masteryQuiz) masteryQuiz.hidden = false;
        if (masteryResults) masteryResults.hidden = true;

        displayMasteryQuestion();
    }

    function createMasteryReferenceQuestion(passage) {
        const wrongAnswers = availablePassages
            .filter(other => other.id !== passage.id)
            .map(other => other.reference)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        return {
            question: `Which scripture contains this key phrase?\n\n"${passage.keyPhrase}"`,
            answer: passage.reference,
            options: [passage.reference, ...wrongAnswers]
                .sort(() => Math.random() - 0.5)
        };
    }

    function createMasteryPhraseQuestion(passage) {
        const wrongAnswers = availablePassages
            .filter(other => other.id !== passage.id)
            .map(other => other.keyPhrase)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        return {
            question: `Which key phrase belongs to ${passage.reference}?`,
            answer: passage.keyPhrase,
            options: [passage.keyPhrase, ...wrongAnswers]
                .sort(() => Math.random() - 0.5)
        };
    }

    function createMasteryMeaningQuestion(passage) {
        const correctAnswer = passage.explanation;

        const relatedAnswers = availablePassages
            .filter(other =>
                other.id !== passage.id &&
                other.doctrinalTopic === passage.doctrinalTopic &&
                other.explanation
            )
            .map(other => other.explanation);

        const answerBank = reviewAnswerBank[passage.doctrinalTopic] || [];

        const wrongAnswers = [...new Set([
            ...relatedAnswers,
            ...answerBank
        ])].filter(answer => answer !== correctAnswer);

        wrongAnswers.sort(() => Math.random() - 0.5);

        return {
            question: `What does ${passage.reference} teach about ${passage.doctrinalTopic}?`,
            answer: correctAnswer,
            options: [correctAnswer, ...wrongAnswers.slice(0, 3)]
                .sort(() => Math.random() - 0.5)
        };
    }

    function displayMasteryQuestion() {
        const question = masteryQuestions[currentMasteryIndex];

        if (!question) {
            finishMasteryTest();
            return;
        }

        masteryAnswered = false;

        if (masteryQuiz) masteryQuiz.hidden = false;
        if (masteryResults) masteryResults.hidden = true;

        if (masteryCounter) {
            masteryCounter.textContent =
                `Question ${currentMasteryIndex + 1} of ${masteryQuestions.length}`;
        }

        if (masteryQuestion) {
            masteryQuestion.textContent = question.question;
        }

        if (masteryOptions) {
            masteryOptions.innerHTML = "";
        }

        if (masteryFeedback) {
            masteryFeedback.textContent = "";
        }

        if (nextMasteryQuestionButton) {
            nextMasteryQuestionButton.disabled = true;
            nextMasteryQuestionButton.textContent =
                currentMasteryIndex === masteryQuestions.length - 1
                    ? "See Results"
                    : "Next Question";
        }

        question.options.forEach(option => {
            const button = document.createElement("button");
            button.textContent = option;

            button.addEventListener("click", () => {
                if (masteryAnswered) return;

                masteryAnswered = true;

                if (option === question.answer) {
                    masteryTestScore++;

                    if (masteryFeedback) {
                        masteryFeedback.textContent = "Correct! Great job!";
                    }

                    button.classList.add("correct");
                } else {
                    if (masteryFeedback) {
                        masteryFeedback.textContent =
                            `Not quite! The correct answer is: ${question.answer}`;
                    }

                    button.classList.add("incorrect");
                }

                masteryOptions.querySelectorAll("button").forEach(
                    answerButton => {
                        answerButton.disabled = true;

                        if (answerButton.textContent === question.answer) {
                            answerButton.classList.add("correct");
                        }
                    }
                );

                if (nextMasteryQuestionButton) {
                    nextMasteryQuestionButton.disabled = false;
                }
            });

            if (masteryOptions) {
                masteryOptions.appendChild(button);
            }
        });
    }

    function finishMasteryTest() {
        if (masteryQuiz) masteryQuiz.hidden = true;
        if (masteryResults) masteryResults.hidden = false;

        const total = masteryQuestions.length;

        const percentage = total === 0
            ? 0
            : Math.round((masteryTestScore / total) * 100);

        if (!masteryScore) return;

        masteryScore.textContent =
            `You scored ${masteryTestScore} out of ${total} (${percentage}%)!`;

        if (percentage === 100) {
            masteryScore.textContent += " Perfect score! Amazing work!";
        } else if (percentage >= 80) {
            masteryScore.textContent += " Excellent job!";
        } else if (percentage >= 60) {
            masteryScore.textContent += " You're making great progress!";
        } else {
            masteryScore.textContent += " Keep studying. You'll get there!";
        }
    }

    // =====================================
    // MAIN MENU BUTTONS
    // =====================================

    if (startStudyButton) {
        startStudyButton.addEventListener("click", () => {
            displayCollections();
            showScreen(collectionMenu);
        });
    }

    if (backButton) {
        backButton.addEventListener("click", () => {
            showScreen(mainMenu);
        });
    }

    if (backToCollectionsButton) {
        backToCollectionsButton.addEventListener("click", () => {
            showScreen(collectionMenu);
        });
    }

    if (collectionSearch) {
        collectionSearch.addEventListener("input", () => {
            collectionSearchTerm = collectionSearch.value.trim().toLowerCase();
            displayCollections();
        });
    }

    if (myProgressButton) {
        myProgressButton.addEventListener("click", () => {
            displayProgress();
            showScreen(progressScreen);
        });
    }

    if (backFromProgressButton) {
        backFromProgressButton.addEventListener("click", () => {
            showScreen(mainMenu);
        });
    }

    // =====================================
    // STUDY MODE SELECTION
    // =====================================

    document.querySelectorAll("[data-mode]").forEach(button => {
        button.addEventListener("click", () => {
            const mode = button.dataset.mode;

            loadAvailablePassages();

            if (availablePassages.length === 0) {
                alert("There are no scripture passages in this collection yet!");
                return;
            }

            if (mode === "memorize") {
                currentPassageIndex = Math.min(
                    getLastPosition(),
                    availablePassages.length - 1
                );
                if (scriptureStudyCard) {
                    scriptureStudyCard.hidden = false;
                }
                if (toggleScriptureButton) {
                    toggleScriptureButton.textContent = "Hide Scripture Information";
                }
                displayScripture(availablePassages[0]);
                showScreen(studyCardScreen);

            } else if (mode === "quiz") {
                if (
                    window.ScriptureQuiz &&
                    typeof window.ScriptureQuiz.startQuiz === "function"
                ) {
                    window.ScriptureQuiz.startQuiz(availablePassages);
                } else {
                    console.error("The quiz module could not be found.");
                }

            } else if (mode === "match") {
                generateMatchPairs();
                showScreen(matchScreen);

            } else if (mode === "apply") {
                currentApplicationIndex = 0;
                displayApplication();
                showScreen(applyScreen);

            } else if (mode === "review") {
                showScreen(reviewScreen);

                if (
                    window.ScriptureReview &&
                    typeof window.ScriptureReview.startReview === "function"
                ) {
                    window.ScriptureReview.startReview(availablePassages);
                } else {
                    console.error("The review module could not be found.");
                }

            } else if (mode === "mastery") {
                showScreen(masteryScreen);
                startMasteryTest();

            } else {
                alert(`You selected ${mode} for ${selectedCollection}!`);
            }
        });
    });

    // =====================================
    // STUDY CARD BUTTONS
    // =====================================

    if (previousScriptureButton) {
        previousScriptureButton.addEventListener("click", () => {
            if (availablePassages.length === 0) return;

            currentPassageIndex--;

            if (currentPassageIndex < 0) {
                currentPassageIndex = availablePassages.length - 1;
            }

            saveLastPosition();
            displayScripture(availablePassages[currentPassageIndex]);
        });
    }

    if (nextScriptureButton) {
        nextScriptureButton.addEventListener("click", () => {
            if (availablePassages.length === 0) return;

            currentPassageIndex++;

            if (currentPassageIndex >= availablePassages.length) {
                currentPassageIndex = 0;
            }

            saveLastPosition();
            displayScripture(availablePassages[currentPassageIndex]);
        });
    }

    if (backToStudyMenuButton) {
        backToStudyMenuButton.addEventListener("click", () => {
            showScreen(studyMenu);
        });
    }

    if (markStudiedButton) {
        markStudiedButton.addEventListener("click", () => {
            const passage = availablePassages[currentPassageIndex];

            if (!passage) return;

            const alreadyStudied = window.ScriptureProgress
                ? window.ScriptureProgress.isStudied(passage.id)
                : (JSON.parse(localStorage.getItem("studiedScriptures")) || [])
                    .includes(passage.id);

            if (window.ScriptureProgress) {
                if (alreadyStudied) {
                    window.ScriptureProgress.unmarkStudied(passage.id);
                } else {
                    window.ScriptureProgress.markStudied(passage.id);
                }
            } else {
                const studied = JSON.parse(
                    localStorage.getItem("studiedScriptures")
                ) || [];

                if (alreadyStudied) {
                    const index = studied.indexOf(passage.id);
                    if (index !== -1) studied.splice(index, 1);
                } else {
                    studied.push(passage.id);
                }

                localStorage.setItem(
                    "studiedScriptures",
                    JSON.stringify(studied)
                );
            }

        });
    }

    // Keep the button label in sync after toggling the saved state.
    if (markStudiedButton) {
        markStudiedButton.addEventListener("click", () => {
            const passage = availablePassages[currentPassageIndex];
            if (!passage) return;

            const isNowStudied = window.ScriptureProgress
                ? window.ScriptureProgress.isStudied(passage.id)
                : (JSON.parse(localStorage.getItem("studiedScriptures")) || [])
                    .includes(passage.id);

            markStudiedButton.textContent = isNowStudied
                ? "Already Studied"
                : "Mark as Studied";
        });
    }

    if (randomScriptureButton) {
        randomScriptureButton.addEventListener("click", () => {
            if (availablePassages.length <= 1) return;

            let randomIndex;

            do {
                randomIndex = Math.floor(
                    Math.random() * availablePassages.length
                );
            } while (randomIndex === currentPassageIndex);

            currentPassageIndex = randomIndex;

            saveLastPosition();
            displayScripture(availablePassages[currentPassageIndex]);
        });
    }

    if (favoriteScriptureButton) {
        favoriteScriptureButton.addEventListener("click", () => {
            const passage = availablePassages[currentPassageIndex];
            if (!passage) return;

            const favorites = getFavorites();
            const favoriteIndex = favorites.indexOf(passage.id);

            if (favoriteIndex === -1) {
                favorites.push(passage.id);
            } else {
                favorites.splice(favoriteIndex, 1);
            }

            localStorage.setItem("favoriteScriptures", JSON.stringify(favorites));
            displayScripture(passage);
        });
    }

    if (toggleScriptureButton && scriptureStudyCard) {
        toggleScriptureButton.addEventListener("click", () => {
            scriptureStudyCard.hidden = !scriptureStudyCard.hidden;

            toggleScriptureButton.textContent = scriptureStudyCard.hidden
                ? "Show Scripture Information"
                : "Hide Scripture Information";
        });
    }

    // =====================================
    // MATCH GAME NAVIGATION
    // =====================================

    if (backFromMatchButton) {
        backFromMatchButton.addEventListener("click", () => {
            showScreen(studyMenu);
        });
    }

    // =====================================
    // APPLY IT BUTTONS
    // =====================================

    if (showApplicationButton) {
        showApplicationButton.addEventListener("click", () => {
            const passage = availablePassages[currentApplicationIndex];

            if (!passage || !applyFeedback) return;

            applyFeedback.textContent = passage.application ||
                "No suggested application is available yet.";
        });
    }

    if (nextApplicationButton) {
        nextApplicationButton.addEventListener("click", () => {
            currentApplicationIndex++;

            if (currentApplicationIndex >= availablePassages.length) {
                currentApplicationIndex = 0;
            }

            displayApplication();
        });
    }

    if (backFromApplyButton) {
        backFromApplyButton.addEventListener("click", () => {
            showScreen(studyMenu);
        });
    }

    // =====================================
    // MASTERY TEST BUTTONS
    // =====================================

    if (nextMasteryQuestionButton) {
        nextMasteryQuestionButton.addEventListener("click", () => {
            if (!masteryAnswered) return;

            currentMasteryIndex++;

            if (currentMasteryIndex >= masteryQuestions.length) {
                finishMasteryTest();
            } else {
                displayMasteryQuestion();
            }
        });
    }

    if (retakeMasteryTestButton) {
        retakeMasteryTestButton.addEventListener("click", () => {
            startMasteryTest();
        });
    }

    if (backFromMasteryButton) {
        backFromMasteryButton.addEventListener("click", () => {
            showScreen(studyMenu);
        });
    }

    // =====================================
    // INITIALIZE
    // =====================================

    showScreen(mainMenu);

});
