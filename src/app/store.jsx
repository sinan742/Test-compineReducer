import { createStore, combineReducers } from "redux";
import counterReducer from "../counterReducer";
import todoReducer from "../todoReducer";

const rootReducer = combineReducers({
  counter: counterReducer,
  todo: todoReducer,
});

const store = createStore(rootReducer);

export default store;
