import { ERROR_MESSAGES } from "./error.msg.js";

export function sayHello(name: unknown): string {
    if(typeof name !== "string"){
        throw new Error(ERROR_MESSAGES.stringError)
    }
    return `Hello ${name.toUpperCase()}`;
}

console.log(sayHello("Cindy"));
