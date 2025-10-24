import { configureStore } from "@reduxjs/toolkit";

import cartReducer from './slice'

const store = configureStore({
    reducer:{
        cart:cartReducer // ✅ name: reducer pair
    }
})

export default store;

//configureStore - create redux strore , Adds a reducer named cart which manages the state from slice.js.
//“In my store, there is a slice called cart, and its data is controlled by cartReducer.”