import {configureStore} from '@reduxjs/toolkit'
import userSlice from './userslice.js'

const store = configureStore({
    reducer:{
      user : userSlice
    }
})

export default store