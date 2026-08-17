import { legacy_createStore as createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import postsReducer from "./postsSlice";

const store = createStore(
  postsReducer,
  applyMiddleware(thunk)
);

export default store;