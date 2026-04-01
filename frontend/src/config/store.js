import { createSlice } from "@reduxjs/toolkit";
import authReducer from "@/config/redux/reducer/authReducer";
import {configureStore} from "@reduxjs/toolkit";
/** 
 * steps for state management
 * submit action
 * handle action  in it's reducer
 * registerhere -> reducer
 */


export const store = configureStore({
    reducer: {
        auth : authReducer,
    }
})
