import { configureStore} from '@reduxjs/toolkit'
import cartReducer from './slice'
import productReducer from './productSlice'
const store= configureStore({
    reducer:{
        cart2:cartReducer,
        products:productReducer
    }
})

export default store;