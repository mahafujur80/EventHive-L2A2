export type ResType <T> = {
    statusCode: number,
    success: boolean,
    message: string,
    data?: T,
    error?: any
};


export type Roles = "attendee" | "organizer"

export const userRole = {
    attendee: "attendee",
    organizer: "organizer"
} as const;