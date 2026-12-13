
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
name:'cart',
initialState:{
    items:[],
},
reducers:{
addItem:(state,action)=>{
state.items.push(action.payload)
},
removeItem:(state,action)=>{ // we can remove the action when it is not needed
    state.items.pop() ; 

},
clearCart:(state,action)=>{
    state.items.length = 0
}
}
})

export const {addItem,removeItem,clearCart} = cartSlice.actions;
export default cartSlice.reducer;


