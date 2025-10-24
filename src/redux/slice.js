import { createSlice } from "@reduxjs/toolkit"

const initialState={
    value:0
};


const addtocart=createSlice({
    name:'cart',
    initialState,
    reducers:{
        additem:(state)=>{
            state.value+=1;

        }
    }

})

export const {additem}=addtocart.actions
export default addtocart.reducer

//slice= reducer(state manager)+Action(what instruction to give )