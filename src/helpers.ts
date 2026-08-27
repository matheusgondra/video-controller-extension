import { ErrorResponse, SuccessResponse } from "./types";

export const fail = (message: string): ErrorResponse => {
    return {
        success: false,
        error: message
    };
};

export const success = (newSpeed: number): SuccessResponse => {
    return {
        success: true,
        newSpeed
    };
}