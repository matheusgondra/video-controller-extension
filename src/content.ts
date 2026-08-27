import { fail, success } from "./helpers";
import { logger } from "./logger";
import { Actions, Request, Response } from "./types";

const changeSpeed = (action: Actions, value: number): Response => {
    const videoNodes = document.querySelectorAll("video");
    const videos = Array.from(videoNodes);
    
    if (videos.length === 0) {
        const message = "No video elements found on the page.";
        logger.warn(message);

        return fail(message);
    }

    const targetVideo = videos.find(video => !video.paused && video.readyState > 0) || videos[0];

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
        case "toggle": {
            targetVideo.playbackRate = targetVideo.playbackRate === value ? 1 : value;
            break;
        }
        default: {
            const message = `Invalid action: ${action}`;
            logger.error(message);

            return fail(message);
        }
    }

    logger.info(`New speed: ${targetVideo.playbackRate}x`);

    return success(targetVideo.playbackRate);
};

window.addEventListener("keydown", (event) => {
    const activeElement = document.activeElement as HTMLElement;
    const isTyping = activeElement && (
        activeElement.tagName === "INPUT" || 
        activeElement.tagName === "TEXTAREA" || 
        activeElement.isContentEditable
    );
    if (isTyping) {
        return;
    }

    const key = event.key.toLowerCase();

    switch (key) {
        case "d":
            changeSpeed("add", 1);
            break;
        case "s":
            changeSpeed("add", -1);
            break;
        case "r":
            changeSpeed("toggle", 3);
            break;
    }
});

chrome.runtime.onMessage.addListener(({ type, value, action }: Request, _sender, sendResponse) => {
    if (type === "CHANGE_SPEED") {
        logger.info(`Received request to change speed: action=${action}, value=${value}`);

        const result = changeSpeed(action, value);

        sendResponse(result);
    }
});