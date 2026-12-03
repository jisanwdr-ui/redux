import {createSlice} from "@reduxjs/toolkit"

const counterSlice = createSlice({
    name :"counter",
    initialState: 0,

    reducers :{
        increament: (state) => state +1,
        decreament: (state) => state -1,
        reset :() => 0
    }
})

export const {increament,decreament,reset}= counterSlice.actions
export default counterSlice.reducer