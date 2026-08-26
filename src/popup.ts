export type Actions = "add" | "set";

const setVideoSpeed = (action: Actions, value: number) => {
    const LOGGER_NAME = "[VideoControllerExtension]";
    const logger = {
        info: (msg: string, ...args: any[]) => console.info(`${LOGGER_NAME} ${msg}`, ...args),
        warn: (msg: string, ...args: any[]) => console.warn(`${LOGGER_NAME} ${msg}`, ...args),
        error: (msg: string, err?: Error) => console.error(`${LOGGER_NAME} ${msg}`, err)
    };

    const videoNodes = document.querySelectorAll("video");
    const videos = Array.from(videoNodes);
    
    if (videos.length === 0) {
        logger.warn("No video elements found on the page.");
        return;
    }

    const targetVideo = videos.find(video => !video.paused && video.readyState > 0) || videos[0];
    
    logger.info(`Current Speed: ${targetVideo.playbackRate}`);

    switch (action) {
        case "add": {
            const newRate = targetVideo.playbackRate + value;
            targetVideo.playbackRate = Math.max(1, Number.parseFloat(newRate.toFixed(1)));
            break;
        }
        case "set": {
            targetVideo.playbackRate = value;
            break;
        }
    }

    logger.info(`New speed: ${targetVideo.playbackRate}`);
};

const modifySpeed = (action: Actions, value: number) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const [currentTab] = tabs;
        if (!currentTab || currentTab.id === undefined) {
            console.error("Nenhuma aba ativa encontrada!");
            return;
        }

        chrome.scripting.executeScript({
            target: { tabId: currentTab.id },
            func: setVideoSpeed,
            args: [action, value]
        }, () => {
            if (chrome.runtime.lastError) {
                console.error("Error in injection:", new Error(chrome.runtime.lastError.message));
            } else {
                console.info("Script injected successfully.");
            }
        });
    });
};

document.getElementById("increase")?.addEventListener("click", () => modifySpeed("add", 1));
document.getElementById("decrease")?.addEventListener("click", () => modifySpeed("add", -1));
document.getElementById("reset")?.addEventListener("click", () => modifySpeed("set", 1));
document.getElementById("set3x")?.addEventListener("click", () => modifySpeed("set", 3));