function loadGame(url) {
    document.querySelector(".game-frame iframe").src = url;
}

let gameFrameObserver;

function resizeGameFrame() {
    const iframe = document.querySelector(".game-frame iframe");
    const innerDocument = iframe.contentDocument;

    // Disconnect the previous observer.
    if (gameFrameObserver) {
        gameFrameObserver.disconnect();
    }

    function updateHeight() {
        // Reset height so the iframe can shrink as well as grow.
        iframe.style.height = "auto";

        const height = innerDocument.documentElement.scrollHeight;

        iframe.style.height = height + "px";
    }

    // Set the initial height.
    updateHeight();

    // Keep the height synchronized with content changes.
    gameFrameObserver = new ResizeObserver(updateHeight);
    gameFrameObserver.observe(innerDocument.documentElement);
}

const iframe = document.querySelector(".game-frame iframe");

iframe.addEventListener("load", resizeGameFrame);