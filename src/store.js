import { configureStore } from "@reduxjs/toolkit";
import { addToPastes, pasteSlice, updateToPastes } from "./redux/pasteslice";

export const store = configureStore({
    reducer: {
     paste: pasteSlice.reducer
    },
})