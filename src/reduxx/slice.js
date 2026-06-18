import {createSlice} from "@reduxjs/toolkit"


const initialState1 ={
    value1:0,
    cartItem:localStorage.getItem('cartITEM') ? JSON.parse(localStorage.getItem('cartITEM')):[]
}

const addToCart=createSlice({
name:'cart1',
initialState:initialState1,
reducers:{
 addItem:(state,nx)=>{   // its Action
    // console.log('nx',state,nx)
   state.value1+=nx.payload;
 },
 addCartItem:(state,py)=>{
    console.log('py.payload',py.payload)
state.cartItem.push(py.payload)
localStorage.setItem('cartITEM',JSON.stringify(state.cartItem))
 },
 removeItemCart:(state,py)=>{
   const cartD= state.cartItem.filter(obj => obj.id != py.payload.id);
   state.cartItem=cartD;
    localStorage.setItem('cartITEM',JSON.stringify(state.cartItem))

 },
 removeItem:(state,py)=>{
if(state.value1 > 0)    
state.value1-=py.payload
 },
 removeAllItem:(states,py)=>{
   states.cartItem=[];
 }   
}
})

export const {addItem,removeItem,addCartItem,removeItemCart,removeAllItem}=addToCart.actions;
export default addToCart.reducer