import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch API
export const fetchFloodEvents = createAsyncThunk(
  "flood/fetchFloodEvents",
  async () => {
    const res = await fetch(
      "https://dcosapi.systaldyn.in/backend/api/v1/alarm/flood-events"
    );

    if (!res.ok) {
      throw new Error("Failed to fetch flood events");
    }

    return res.json();
  }
);

const floodSlice = createSlice({
  name: "flood",
  initialState: {
    data: null,
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFloodEvents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchFloodEvents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchFloodEvents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default floodSlice.reducer;
