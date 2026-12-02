import { Action, Dispatch, MiddlewareAPI } from "@reduxjs/toolkit";

//Middleware sirve como un middleman 
export const localStorageMiddleware = (state: MiddlewareAPI) => {
    return (next: Dispatch ) => (action: Action) => {
        console.log({state})
    }
}