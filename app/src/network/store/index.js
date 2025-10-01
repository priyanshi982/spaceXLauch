import { configureStore } from "@reduxjs/toolkit";
import missionsReducer from "../reducer";
import rootSaga from "../saga"; // This is the correct way to import

const createSagaMiddleware = require("redux-saga");
const sagaMiddleware = createSagaMiddleware.default();

const store = configureStore({
  reducer: {
    missionsReducer: missionsReducer,
  },
  // disable the default thunk (optional) and add saga middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
  devTools: true,
});

// run the root saga
sagaMiddleware.run(rootSaga);

export default store;
