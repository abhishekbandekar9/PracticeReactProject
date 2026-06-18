import  { createSlice } from "@reduxjs/toolkit";
const {createAsyncThunk} =require("@reduxjs/toolkit");
export const fetchProducts= createAsyncThunk('products',async()=>{
    const res=await fetch('https://dummyjson.com/products');
    const  jsonRes= await res.json();
    return jsonRes.products;
})

const initialState={
    items:[],
    status:'',
    error:null
}

const productSlice=createSlice(
    {
     name:'productsSlice',
     initialState,
     extraReducers:(data)=>{
        console.log('datas',data)
         data.addCase(fetchProducts.fulfilled,(state,action)=>{
            console.log('action',state,action)
            state.status='successed';
            state.items=action.payload
         })
     }
    }
)

export default productSlice.reducer
