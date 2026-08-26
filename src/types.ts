export type Actions = "add" | "set";

export type Request = {
    type: "CHANGE_SPEED";
    action: Actions;
    value: number;
}

type SuccessResponse = {
    success: true;
    newSpeed: number;
}

type ErrorResponse = {
    success: false;
    error: string;
}

export type Response = SuccessResponse | ErrorResponse;