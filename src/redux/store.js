import {createStore  } from "redux";
import  reducerFn  from "./reducerfn";
const store = createStore(reducerFn)
export default store ;