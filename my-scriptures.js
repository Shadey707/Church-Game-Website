
/* =========================
   MY SCRIPTURES
========================= */

document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ELEMENTS
    // =========================

    const myScripturesScreen = document.getElementById("my-scriptures-screen");
    const myScripturesList = document.getElementById("my-scriptures-list");

    const addScriptureButton = document.getElementById("add-scripture");
    const scriptureTypeInput = document.getElementById("my-scripture-type");
    const scriptureReferenceInput = document.getElementById("my-scripture-reference");
    const scriptureTextInput = document.getElementById("my-scripture-text");

    const backFromMyScripturesButton = document.getElementById("back-from-my-scriptures");

    const studyMenu = document.getElementById("study-menu");
    const mainMenu = document.getElementById("main-menu");
    const myCollectionButton = document.getElementById("my-collection");


    // =========================
    // GET SAVED SCRIPTURES
    // =========================

    function getMyScriptures() {

        try {
            return JSON.parse(
                localStorage.getItem("myScriptures")
            ) || [];
        } catch (error) {
            console.error("Could not load personal scriptures:", error);
            return [];
        }

    }


    // =========================
    // SAVE SCRIPTURES
    // =========================

    function saveMyScriptures(scriptures) {

        localStorage.setItem(
            "myScriptures",
            JSON.stringify(scriptures)
        );

    }


    // =========================
    // ADD SCRIPTURE
    // =========================

    function addMyScripture(type, reference, text) {

        type = type.trim();
        reference = reference.trim();
        text = text.trim();

        if (!type || !reference || !text) {
            alert("Please choose an item type and enter both a title/reference and its text.");
            return false;
        }

        const scriptures = getMyScriptures();

        const newScripture = {
            id: Date.now().toString(),
            contentType: type,
            reference: reference,
            fullText: text,
            keyPhrase: text,
            collection: "My Collection",
            doctrinalTopic: "Personal Scripture",
            explanation: `${type} saved in your personal collection.`,
            keyWords: [],
            application: "",
            reflectionQuestion: ""
        };

        scriptures.push(newScripture);

        saveMyScriptures(scriptures);

        displayMyScriptures();

        return true;
    }


    // =========================
    // REMOVE SCRIPTURE
    // =========================

    function removeMyScripture(scriptureId) {

        const scriptures = getMyScriptures();

        const updatedScriptures = scriptures.filter(
            scripture => scripture.id !== scriptureId
        );

        saveMyScriptures(updatedScriptures);

        displayMyScriptures();
    }

    function editMyScripture(scriptureId) {
        const scriptures = getMyScriptures();
        const scripture = scriptures.find(item => item.id === scriptureId);
        if (!scripture) return;

        const reference = prompt("Title or reference:", scripture.reference);
        if (reference === null) return;

        const text = prompt("Text:", scripture.fullText);
        if (text === null) return;

        scripture.reference = reference.trim();
        scripture.fullText = text.trim();
        scripture.keyPhrase = scripture.fullText;

        if (!scripture.reference || !scripture.fullText) {
            alert("The title/reference and text cannot be empty.");
            return;
        }

        saveMyScriptures(scriptures);
        displayMyScriptures();
    }


    // =========================
    // DISPLAY SCRIPTURES
    // =========================

    function displayMyScriptures() {

        if (!myScripturesList) return;

        const scriptures = getMyScriptures();

        myScripturesList.innerHTML = "";

        if (scriptures.length === 0) {

            myScripturesList.innerHTML = `
                <p>You haven't added any personal study items yet.</p>
                <p>Add an item above to start your collection!</p>
            `;

            return;
        }

        scriptures.forEach(scripture => {

            const card = document.createElement("div");

            card.classList.add("my-scripture-card");

            const reference = document.createElement("h3");
            reference.textContent = scripture.reference;

            const type = document.createElement("p");
            type.textContent = scripture.contentType || "Scripture";
            type.classList.add("my-scripture-type");

            const scriptureText = document.createElement("p");
            scriptureText.textContent = scripture.fullText;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove Item";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit Item";
            editButton.addEventListener("click", () => {
                editMyScripture(scripture.id);
            });

            removeButton.addEventListener("click", () => {

                const confirmed = confirm(
                    `Remove ${scripture.reference} from your collection?`
                );

                if (confirmed) {
                    removeMyScripture(scripture.id);
                }

            });

            card.appendChild(reference);
            card.appendChild(type);
            card.appendChild(scriptureText);
            card.appendChild(editButton);
            card.appendChild(removeButton);

            myScripturesList.appendChild(card);

        });

    }


    // =========================
    // SHOW MY SCRIPTURES
    // =========================

    function showMyScriptures() {

        displayMyScriptures();

        if (mainMenu) {
            mainMenu.hidden = true;
        }

        if (studyMenu) {
            studyMenu.hidden = true;
        }

        if (myScripturesScreen) {
            myScripturesScreen.hidden = false;
        }

    }


    // =========================
    // RETURN TO MAIN MENU
    // =========================

    function returnToStudyMenu() {

        if (myScripturesScreen) {
            myScripturesScreen.hidden = true;
        }

        if (studyMenu) {
            studyMenu.hidden = true;
        }

        if (mainMenu) {
            mainMenu.hidden = false;
        }

    }


    // =========================
    // BUTTON EVENTS
    // =========================

    if (addScriptureButton) {

        addScriptureButton.addEventListener("click", () => {

            if (!scriptureReferenceInput || !scriptureTextInput) {
                return;
            }

            const added = addMyScripture(
                scriptureTypeInput ? scriptureTypeInput.value : "Scripture",
                scriptureReferenceInput.value,
                scriptureTextInput.value
            );

            if (added) {
                scriptureReferenceInput.value = "";
                scriptureTextInput.value = "";
            }

        });

    }


    if (backFromMyScripturesButton) {

        backFromMyScripturesButton.addEventListener(
            "click",
            returnToStudyMenu
        );

    }

    if (myCollectionButton) {
        myCollectionButton.addEventListener("click", showMyScriptures);
    }


    // =========================
    // SHARE FUNCTIONS
    // =========================

    window.MyScriptures = {
        getMyScriptures,
        addMyScripture,
        removeMyScripture,
        editMyScripture,
        displayMyScriptures,
        showMyScriptures
    };


    // =========================
    // INITIAL DISPLAY
    // =========================

    displayMyScriptures();

});
