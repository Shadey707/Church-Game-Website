function loadGame(url) {
    document.querySelector(".game-frame iframe").src = url;
}

function resizeGameFrame() {
    const iframe = document.querySelector(".game-frame iframe");

    const innerDocument = iframe.contentDocument;

    function updateHeight() {
        iframe.style.height =
            innerDocument.documentElement.scrollHeight + "px";
    }

    // Set the initial height.
    updateHeight();

    // Keep the height synchronized with content changes.
    const observer = new ResizeObserver(updateHeight);
    observer.observe(innerDocument.documentElement);
}

const iframe = document.querySelector(".game-frame iframe");

iframe.addEventListener("load", resizeGameFrame);