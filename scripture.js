
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ELEMENTS
    // =========================

    const mainMenu = document.getElementById("main-menu");
    const progressScreen = document.getElementById("progress-screen");
    const progressSummary = document.getElementById("progress-summary");
    const myProgressButton = document.getElementById("my-progress");
    const backFromProgressButton = document.getElementById("back-from-progress");
    const collectionMenu = document.getElementById("collection-menu");
    const studyMenu = document.getElementById("study-menu");
    const studyCardScreen = document.getElementById("study-card-screen");

    const startStudyButton = document.getElementById("start-study");
    const backButton = document.getElementById("back-to-menu");
    const backToCollectionsButton = document.getElementById("back-to-collections");

    const collectionContainer = document.getElementById("collection-options");
    const collectionTitle = document.getElementById("selected-collection-title");

    // Study card elements
    const scriptureReference = document.getElementById("scripture-reference");
    const scriptureCounter = document.getElementById("scripture-counter");
    const scriptureProgressBar = document.getElementById("scripture-progress-bar");
    const scriptureText = document.getElementById("scripture-text");
    const doctrinalTopic = document.getElementById("doctrinal-topic");
    const scriptureExplanation = document.getElementById("scripture-explanation");
    const keyWords = document.getElementById("key-words");
    const scriptureApplication = document.getElementById("scripture-application");
    const reflectionQuestion = document.getElementById("reflection-question");

    // Study card buttons
    const previousScriptureButton = document.getElementById("previous-scripture");
    const nextScriptureButton = document.getElementById("next-scripture");

    const randomScriptureButton = document.getElementById("random-scripture");

    const backToStudyMenuButton = document.getElementById("back-to-study-menu");
    const markStudiedButton = document.getElementById("mark-studied");


    const memorizationInstructions = document.getElementById("memorization-instructions");
    const memorizationChallenge = document.getElementById("memorization-challenge");
    const memorizationAnswer = document.getElementById("memorization-answer");
    const memorizationFeedback = document.getElementById("memorization-feedback");

    const checkAnswerButton = document.getElementById("check-answer");
    const getHintButton = document.getElementById("get-hint");
    const showAnswerButton = document.getElementById("show-answer");
    // =========================
    // SCRIPTURE DATA
    // =========================

    
const scripturePassages = [
    // =========================
    // OLD TESTAMENT DOCTRINAL MASTERY
    // =========================

    {
        id: "moses-1-39",
        collection: "Old Testament",
        reference: "Moses 1:39",
        keyPhrase: "This is my work and my glory—to bring to pass the immortality and eternal life of man.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "moses-7-18",
        collection: "Old Testament",
        reference: "Moses 7:18",
        keyPhrase: "The Lord called his people Zion, because they were of one heart and one mind.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "abraham-2-9-11",
        collection: "Old Testament",
        reference: "Abraham 2:9–11",
        keyPhrase: "The Lord promised Abraham that his seed would bear this ministry and Priesthood unto all nations.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "abraham-3-22-23",
        collection: "Old Testament",
        reference: "Abraham 3:22–23",
        keyPhrase: "As spirits we were organized before the world was.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "genesis-1-26-27",
        collection: "Old Testament",
        reference: "Genesis 1:26–27",
        keyPhrase: "God created man in his own image.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "genesis-2-24",
        collection: "Old Testament",
        reference: "Genesis 2:24",
        keyPhrase: "A man shall cleave unto his wife: and they shall be one.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "genesis-39-9",
        collection: "Old Testament",
        reference: "Genesis 39:9",
        keyPhrase: "How then can I do this great wickedness, and sin against God?",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "exodus-20-3-17",
        collection: "Old Testament",
        reference: "Exodus 20:3–17",
        keyPhrase: "The Ten Commandments",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "joshua-24-15",
        collection: "Old Testament",
        reference: "Joshua 24:15",
        keyPhrase: "Choose you this day whom ye will serve.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "psalm-24-3-4",
        collection: "Old Testament",
        reference: "Psalm 24:3–4",
        keyPhrase: "Who shall stand in his holy place? He that hath clean hands, and a pure heart.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "proverbs-3-5-6",
        collection: "Old Testament",
        reference: "Proverbs 3:5–6",
        keyPhrase: "Trust in the Lord with all thine heart and he shall direct thy paths.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "isaiah-1-18",
        collection: "Old Testament",
        reference: "Isaiah 1:18",
        keyPhrase: "Though your sins be as scarlet, they shall be as white as snow.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "isaiah-5-20",
        collection: "Old Testament",
        reference: "Isaiah 5:20",
        keyPhrase: "Woe unto them that call evil good, and good evil.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "isaiah-29-13-14",
        collection: "Old Testament",
        reference: "Isaiah 29:13–14",
        keyPhrase: "The restoration of the gospel is a marvellous work and a wonder.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "isaiah-53-3-5",
        collection: "Old Testament",
        reference: "Isaiah 53:3–5",
        keyPhrase: "Surely Jesus Christ hath borne our griefs, and carried our sorrows.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "isaiah-58-6-7",
        collection: "Old Testament",
        reference: "Isaiah 58:6–7",
        keyPhrase: "The blessings of a proper fast.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "isaiah-58-13-14",
        collection: "Old Testament",
        reference: "Isaiah 58:13–14",
        keyPhrase: "Turn away from doing thy pleasure on my holy day; and call the sabbath a delight.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "jeremiah-1-4-5",
        collection: "Old Testament",
        reference: "Jeremiah 1:4–5",
        keyPhrase: "Before I formed thee in the belly, I ordained thee a prophet unto the nations.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "ezekiel-3-16-17",
        collection: "Old Testament",
        reference: "Ezekiel 3:16–17",
        keyPhrase: "The prophet is a watchman unto the house of Israel.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "ezekiel-37-15-17",
        collection: "Old Testament",
        reference: "Ezekiel 37:15–17",
        keyPhrase: "The Bible and the Book of Mormon shall become one in thine hand.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "daniel-2-44-45",
        collection: "Old Testament",
        reference: "Daniel 2:44–45",
        keyPhrase: "God shall set up a kingdom, which shall never be destroyed.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "amos-3-7",
        collection: "Old Testament",
        reference: "Amos 3:7",
        keyPhrase: "The Lord God revealeth his secret unto his servants the prophets.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "malachi-3-8-10",
        collection: "Old Testament",
        reference: "Malachi 3:8–10",
        keyPhrase: "The blessings of paying tithing.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    },
    {
        id: "malachi-4-5-6",
        collection: "Old Testament",
        reference: "Malachi 4:5–6",
        keyPhrase: "Elijah shall turn the heart of the children to their fathers.",
        fullText: "",
        doctrinalTopic: "",
        explanation: "",
        keyWords: [],
        application: "",
        reflectionQuestion: ""
    }
];


    // =========================
    // COLLECTIONS
    // =========================

    const collections = [
        "Book of Mormon",
        "New Testament",
        "Old Testament",
        "Doctrine and Covenants",
        "My Collection",
        "All Collections"
    ];

    let selectedCollection = "";
    let availablePassages = [];
    let currentPassageIndex = 0;
    let selectedDifficulty = "easy";
    let hiddenWords = [];
    let shownHints = [];

    // =========================
    // DISPLAY SCRIPTURE
    // =========================

    
function displayScripture(passage) {
    scriptureReference.textContent = passage.reference;
    const studiedScriptures = JSON.parse(
        localStorage.getItem("studiedScriptures")
    ) || [];

    markStudiedButton.textContent = studiedScriptures.includes(passage.id)
        ? "✓ Already Studied"
        : "Mark as Studied";
    scriptureText.textContent =
        passage.fullText || passage.keyPhrase;

    doctrinalTopic.textContent =
        passage.doctrinalTopic || "Doctrinal Topic";

    scriptureExplanation.textContent =
        passage.explanation || "Explanation coming soon.";

    keyWords.textContent = passage.keyWords.length > 0
        ? passage.keyWords.join(", ")
        : "Key words coming soon.";

    scriptureApplication.textContent =
        passage.application || "Application coming soon.";

    reflectionQuestion.textContent =
        passage.reflectionQuestion || "Reflection question coming soon.";

    // Update scripture counter
    scriptureCounter.textContent =
        `${currentPassageIndex + 1} of ${availablePassages.length}`;

        scriptureProgressBar.style.width =
    `${((currentPassageIndex + 1) / availablePassages.length) * 100}%`;
}
// Generate a memorization challenge
function generateMemorizationChallenge(passage) {
    const scripture = passage.fullText || passage.keyPhrase;
    const words = scripture.split(/\s+/);

    hiddenWords = [];
    shownHints = [];

    let hiddenCount;

    if (selectedDifficulty === "easy") {
        hiddenCount = Math.max(1, Math.floor(words.length * 0.15));
    } else if (selectedDifficulty === "medium") {
        hiddenCount = Math.max(1, Math.floor(words.length * 0.35));
    } else if (selectedDifficulty === "hard") {
        hiddenCount = words.length;
    } else if (selectedDifficulty === "progressive") {
        hiddenCount = Math.max(1, Math.floor(words.length * 0.25));
    }

    // Choose random words to hide
    while (hiddenWords.length < hiddenCount) {
        const randomIndex = Math.floor(Math.random() * words.length);

        if (!hiddenWords.includes(randomIndex)) {
            hiddenWords.push(randomIndex);
        }
    }

    // Display the scripture with missing words
    const challengeWords = words.map((word, index) => {
        if (hiddenWords.includes(index)) {
            return "______";
        }

        return word;
    });

    memorizationChallenge.textContent = challengeWords.join(" ");
    memorizationAnswer.value = "";
    memorizationFeedback.textContent = "";

    memorizationInstructions.textContent =
        `Difficulty: ${selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}. Fill in the missing words in order.`;
}

function displayProgress() {
    const studiedScriptures = JSON.parse(
        localStorage.getItem("studiedScriptures")
    ) || [];

    const totalScriptures = scripturePassages.length;
    const studiedCount = studiedScriptures.length;
    const percentage = totalScriptures === 0
        ? 0
        : Math.round((studiedCount / totalScriptures) * 100);

    progressSummary.innerHTML = `
        <h3>${studiedCount} of ${totalScriptures} Scriptures Studied</h3>
        <p>${percentage}% Complete</p>
        <div class="progress-container">
            <div style="width: ${percentage}%; height: 100%; background: #c9a44c;"></div>
        </div>
    `;
}

    // =========================
    // SCREEN NAVIGATION
    // =========================

    const screens = [
        mainMenu,
        collectionMenu,
        studyMenu,
        studyCardScreen,
        progressScreen
    ];

    function showScreen(screen) {
        screens.forEach(currentScreen => {
            currentScreen.hidden = true;
        });

        screen.hidden = false;
    }

    // =========================
    // DISPLAY COLLECTIONS
    // =========================

    function displayCollections() {
        collectionContainer.innerHTML = "";

        collections.forEach(collection => {
            const button = document.createElement("button");

            button.textContent = collection;

            button.addEventListener("click", () => {
                selectedCollection = collection;
                collectionTitle.textContent = collection;

                showScreen(studyMenu);
            });

            collectionContainer.appendChild(button);
        });
    }

    // =========================
    // BUTTON EVENTS
    // =========================

    startStudyButton.addEventListener("click", () => {
        displayCollections();
        showScreen(collectionMenu);
    });

    backButton.addEventListener("click", () => {
        showScreen(mainMenu);
    });

    backToCollectionsButton.addEventListener("click", () => {
        showScreen(collectionMenu);
    });

    myProgressButton.addEventListener("click", () => {
    displayProgress();
    showScreen(progressScreen);
    });

    backFromProgressButton.addEventListener("click", () => {
        showScreen(mainMenu);
    });
    // =========================
    // STUDY MODE SELECTION
    // =========================

    document.querySelectorAll("[data-mode]").forEach(button => {
        button.addEventListener("click", () => {

            const mode = button.dataset.mode;

            if (mode === "memorize") {

                availablePassages = scripturePassages.filter(passage =>
                    selectedCollection === "All Collections" ||
                    passage.collection === selectedCollection
                );

                if (availablePassages.length === 0) {
                    alert("There are no scripture passages in this collection yet!");
                    return;
                }

                currentPassageIndex = 0;

                displayScripture(availablePassages[currentPassageIndex]);
                showScreen(studyCardScreen);

            } else {
                alert(`You selected ${mode} for ${selectedCollection}!`);
            }

        });
    });

    // =========================
    // STUDY CARD BUTTONS
    // =========================
    // Memorization difficulty selection
document.querySelectorAll("[data-difficulty]").forEach(button => {
    button.addEventListener("click", () => {
        selectedDifficulty = button.dataset.difficulty;

        document.querySelectorAll("[data-difficulty]").forEach(option => {
            option.classList.remove("active");
        });

        button.classList.add("active");

        const currentPassage = availablePassages[currentPassageIndex];

        if (currentPassage) {
            generateMemorizationChallenge(currentPassage);
        }
    });
});
   
    // =========================
    // STUDY CARD BUTTONS
    // =========================

    previousScriptureButton.addEventListener("click", () => {
        if (availablePassages.length === 0) return;

        currentPassageIndex--;

        if (currentPassageIndex < 0) {
            currentPassageIndex = availablePassages.length - 1;
        }

        displayScripture(availablePassages[currentPassageIndex]);
        generateMemorizationChallenge(availablePassages[currentPassageIndex]);
    });

    nextScriptureButton.addEventListener("click", () => {
    if (availablePassages.length === 0) return;

    currentPassageIndex++;

    if (currentPassageIndex >= availablePassages.length) {
        currentPassageIndex = 0;
    }

    displayScripture(availablePassages[currentPassageIndex]);
    generateMemorizationChallenge(availablePassages[currentPassageIndex]);
});

    backToStudyMenuButton.addEventListener("click", () => {
        showScreen(studyMenu);
    });

    markStudiedButton.addEventListener("click", () => {
    const currentPassage = availablePassages[currentPassageIndex];

    if (!currentPassage) return;

    let studiedScriptures = JSON.parse(
        localStorage.getItem("studiedScriptures")
    ) || [];

    if (!studiedScriptures.includes(currentPassage.id)) {
        studiedScriptures.push(currentPassage.id);
    }

    localStorage.setItem(
        "studiedScriptures",
        JSON.stringify(studiedScriptures)
    );

    alert("Scripture marked as studied!");
});

    randomScriptureButton.addEventListener("click", () => {
    if (availablePassages.length <= 1) return;

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * availablePassages.length);
    } while (randomIndex === currentPassageIndex);

    currentPassageIndex = randomIndex;

    displayScripture(availablePassages[currentPassageIndex]);
    generateMemorizationChallenge(availablePassages[currentPassageIndex]);
});

    // =========================
    // INITIALIZE
    // =========================
// Check memorization answer
checkAnswerButton.addEventListener("click", () => {
    const currentPassage = availablePassages[currentPassageIndex];

    if (!currentPassage) return;

    const scripture = currentPassage.fullText || currentPassage.keyPhrase;
    const words = scripture.split(/\s+/);
    const userAnswers = memorizationAnswer.value.trim().split(/\s+/);

    let correct = 0;
    let total = hiddenWords.length;

    hiddenWords.forEach((wordIndex, answerIndex) => {
        const userWord = userAnswers[answerIndex] || "";
        const correctWord = words[wordIndex];

        const cleanUserWord = userWord.replace(/[.,!?;:'"]/g, "").toLowerCase();
        const cleanCorrectWord = correctWord.replace(/[.,!?;:'"]/g, "").toLowerCase();

        if (cleanUserWord === cleanCorrectWord) {
            correct++;
        }
    });

    if (correct === total) {
        memorizationFeedback.textContent = "Perfect! You got every missing word correct!";
    } else {
        memorizationFeedback.textContent =
            `You got ${correct} out of ${total} missing words correct. Try again!`;
    }
});

// Give a memorization hint
getHintButton.addEventListener("click", () => {
    const currentPassage = availablePassages[currentPassageIndex];

    if (!currentPassage) return;

    const scripture = currentPassage.fullText || currentPassage.keyPhrase;
    const words = scripture.split(/\s+/);

    if (hiddenWords.length === 0) {
        memorizationFeedback.textContent = "Choose a difficulty first!";
        return;
    }

    const remainingHints = hiddenWords.filter(index =>
        !shownHints.includes(index)
    );

    if (remainingHints.length === 0) {
        memorizationFeedback.textContent = "You've received all the hints!";
        return;
    }

    const randomPosition = Math.floor(Math.random() * remainingHints.length);
    const randomHiddenIndex = remainingHints[randomPosition];

    shownHints.push(randomHiddenIndex);

    memorizationFeedback.textContent =
        `Hint: Missing word ${hiddenWords.indexOf(randomHiddenIndex) + 1} starts with "${words[randomHiddenIndex][0]}".`;
});
    showScreen(mainMenu);

});
