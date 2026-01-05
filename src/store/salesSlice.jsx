import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Initial HTTP fetch (snapshot)
export const fetchSales = createAsyncThunk("sales/fetchSales", async () => {
  const response = await fetch(
    "https://dcos.systaldyn.in/oasis/api/facility/allocation-trends"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch sales data");
  }

  return response.json();
});

const salesSlice = createSlice({
  name: "sales",
  initialState: {
    data: null,
    status: "idle",
    error: null,
    socketStatus: "disconnected",
  },

  reducers: {
    // ✅ IMMUTABLE update → REQUIRED for Highcharts animation
    updateSalesLive(state, action) {
      const { month, value } = action.payload;
      if (!state.data?.data) return;

      state.data = {
        ...state.data,
        data: {
          ...state.data.data,
          [month]: value,
        },
      };
    },

    setSocketStatus(state, action) {
      state.socketStatus = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchSales.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSales.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchSales.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { updateSalesLive, setSocketStatus } = salesSlice.actions;
export default salesSlice.reducer;
