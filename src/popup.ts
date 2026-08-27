import { logger } from "./logger";
import { Actions, Request, Response } from "./types";

const modifySpeed = (action: Actions, value: number) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const [currentTab] = tabs;
        if (!currentTab || currentTab.id === undefined) {
            logger.error("Nenhuma aba ativa encontrada!");
            return;
        }

        const request: Request = {
            type: "CHANGE_SPEED",
            action,
            value
        }
        chrome.tabs.sendMessage(currentTab.id, request, (response: Response) => {
            if (chrome.runtime.lastError) {
                logger.error("Error sending message to content script:", chrome.runtime.lastError);
                return;
            }
            
            if (response.success) {
                logger.info(`Playback speed changed successfully to ${response.newSpeed}x`);
                return;
            }

            logger.error(`Failed to change playback speed: ${response.error}`);
        });
    });
};

document.getElementById("increase")?.addEventListener("click", () => modifySpeed("add", 1));
document.getElementById("decrease")?.addEventListener("click", () => modifySpeed("add", -1));
document.getElementById("reset")?.addEventListener("click", () => modifySpeed("set", 1));
document.getElementById("set3x")?.addEventListener("click", () => modifySpeed("set", 3));