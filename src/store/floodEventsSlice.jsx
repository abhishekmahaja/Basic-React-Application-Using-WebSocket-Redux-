import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/**
 * Async thunk to fetch flood events
 */
export const fetchFloodEvents = createAsyncThunk(
  "floodEvents/fetchFloodEvents",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://dcosapi.systaldyn.in/backend/api/v1/alarm/flood-events"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch flood events");
      }

      const json = await response.json();
      return json;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const floodEventsSlice = createSlice({
  name: "floodEvents",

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
        state.error = action.payload;
      });
  },
});

export default floodEventsSlice.reducer;
