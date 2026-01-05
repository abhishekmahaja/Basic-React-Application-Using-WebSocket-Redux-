import { configureStore } from "@reduxjs/toolkit";
import salesReducer from "./salesSlice";
import floodReducer from "./floodSlice";
import serverMetricsReducer from "./serverMetricsSlice";
import floodEventsReducer from "./floodEventsSlice";

export const store = configureStore({
  reducer: {
    sales: salesReducer,
    flood: floodReducer,
    serverMetrics: serverMetricsReducer,
    floodEvents: floodEventsReducer,
  },
});
