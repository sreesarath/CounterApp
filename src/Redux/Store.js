import { configureStore } from "@reduxjs/toolkit";
import counterSliceReducer from './Slice/CounterSlice'

const store=configureStore({
   reducer:{
    counter:counterSliceReducer,
   }

})

export default store;