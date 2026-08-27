export type Actions = "add" | "set" | "toggle";

export type Request = {
    type: "CHANGE_SPEED";
    action: Actions;
    value: number;
}

export type SuccessResponse = {
    success: true;
    newSpeed: number;
}

export type ErrorResponse = {
    success: false;
    error: string;
}

export type Response = SuccessResponse | ErrorResponse;