import { Actions } from "./popup";

const LOGGER_NAME = "[VideoControllerExtension - Keyboard]";
const logger = {
    info: (msg: string, ...args: any[]) => console.info(`${LOGGER_NAME} ${msg}`, ...args),
    warn: (msg: string, ...args: any[]) => console.warn(`${LOGGER_NAME} ${msg}`, ...args)
};

const changeSpeed = (action: Actions, value: number) => {
    const videoNodes = document.querySelectorAll("video");
    const videos = Array.from(videoNodes);
    
    if (videos.length === 0) {
        return;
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
    }

    logger.info(`Nova velocidade via teclado: ${targetVideo.playbackRate}x`);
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
            changeSpeed("set", 3);
            break;
    }
});