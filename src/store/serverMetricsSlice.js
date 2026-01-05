import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/**
 * Async thunk to fetch server temperature & humidity
 */
export const fetchServerMetrics = createAsyncThunk(
  "serverMetrics/fetchServerMetrics",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://meta.systaldyn.xyz/api/server/metrics/server-temperature?range=yesterday"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch server metrics");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const serverMetricsSlice = createSlice({
  name: "serverMetrics",

  initialState: {
    data: null, // API response
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },

  reducers: {
    // Optional: manual reset if needed later
    resetServerMetrics(state) {
      state.data = null;
      state.status = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchServerMetrics.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchServerMetrics.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchServerMetrics.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { resetServerMetrics } = serverMetricsSlice.actions;

export default serverMetricsSlice.reducer;
