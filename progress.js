
/* =========================
   SCRIPTURE PROGRESS
========================= */

document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ELEMENTS
    // =========================

    const progressSummary = document.getElementById("progress-summary");

    const myProgressButton = document.getElementById("my-progress");

    const backFromProgressButton = document.getElementById("back-from-progress");
    const resetProgressButton = document.getElementById("reset-progress");

    const mainMenu = document.getElementById("main-menu");
    const progressScreen = document.getElementById("progress-screen");


    // =========================
    // GET STUDIED SCRIPTURES
    // =========================

    function getStudiedScriptures() {
        return JSON.parse(
            localStorage.getItem("studiedScriptures")
        ) || [];
    }


    // =========================
    // MARK SCRIPTURE AS STUDIED
    // =========================

    function markStudied(scriptureId) {
        const studiedScriptures = getStudiedScriptures();

        if (!studiedScriptures.includes(scriptureId)) {
            studiedScriptures.push(scriptureId);

            localStorage.setItem(
                "studiedScriptures",
                JSON.stringify(studiedScriptures)
            );
        }
    }

    function unmarkStudied(scriptureId) {
        const studiedScriptures = getStudiedScriptures().filter(
            id => id !== scriptureId
        );

        localStorage.setItem(
            "studiedScriptures",
            JSON.stringify(studiedScriptures)
        );
    }


    // =========================
    // CHECK IF SCRIPTURE IS STUDIED
    // =========================

    function isStudied(scriptureId) {
        const studiedScriptures = getStudiedScriptures();

        return studiedScriptures.includes(scriptureId);
    }


    // =========================
    // DISPLAY PROGRESS
    // =========================

    function displayProgress() {
        if (!progressSummary) return;

        const studiedScriptures = getStudiedScriptures();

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

        if (studiedCount >= totalScriptures && totalScriptures > 0) {
            progressSummary.innerHTML +=
                "<p class=\"completion-message\">You studied the entire collection!</p>";
        }
    }

    function resetProgress() {
        if (!confirm("Reset all studied scripture progress? This cannot be undone.")) {
            return;
        }

        localStorage.removeItem("studiedScriptures");
        displayProgress();
    }


    // =========================
    // SHOW PROGRESS SCREEN
    // =========================

    function showProgressScreen() {
        displayProgress();

        if (mainMenu) {
            mainMenu.hidden = true;
        }

        if (progressScreen) {
            progressScreen.hidden = false;
        }
    }


    // =========================
    // RETURN TO MAIN MENU
    // =========================

    function returnToMainMenu() {
        if (progressScreen) {
            progressScreen.hidden = true;
        }

        if (mainMenu) {
            mainMenu.hidden = false;
        }
    }


    // =========================
    // BUTTON EVENTS
    // =========================

    if (myProgressButton) {
        myProgressButton.addEventListener("click", showProgressScreen);
    }

    if (backFromProgressButton) {
        backFromProgressButton.addEventListener("click", returnToMainMenu);
    }

    if (resetProgressButton) {
        resetProgressButton.addEventListener("click", resetProgress);
    }


    // =========================
    // SHARE FUNCTIONS
    // =========================

    window.ScriptureProgress = {
        getStudiedScriptures,
        markStudied,
        unmarkStudied,
        isStudied,
        displayProgress
    };

});
