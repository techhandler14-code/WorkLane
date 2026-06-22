import { createSlice } from "@reduxjs/toolkit";
import {
  fetchDeliverablesThunk,
  createDeliverableThunk,
  updateDeliverableStatusThunk,
  fetchDeliverableByIdThunk,
  deleteDeliverableThunk,
} from "./deliverablesThunks";

const initialState = {
  deliverables: [],
  activeDeliverable: null,
  loading: false,
  error: null,
};

const deliverablesSlice = createSlice({
  name: "deliverables",
  initialState,
  reducers: {
    clearDeliverables(state) {
      state.deliverables = [];
      state.activeDeliverable = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeliverablesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDeliverablesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.deliverables = action.payload;
      })
      .addCase(fetchDeliverablesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createDeliverableThunk.fulfilled, (state, action) => {
        state.deliverables.push(action.payload);
      })
      .addCase(fetchDeliverableByIdThunk.fulfilled, (state, action) => {
        state.activeDeliverable = action.payload;
      })
      .addCase(updateDeliverableStatusThunk.fulfilled, (state, action) => {
        const { deliverableId, status } = action.payload;
        if (state.activeDeliverable?.id === deliverableId) {
          state.activeDeliverable.status = status;
        }
        const index = state.deliverables.findIndex((d) => d.id === deliverableId);
        if (index !== -1) state.deliverables[index].status = status;
      })
      .addCase(deleteDeliverableThunk.fulfilled, (state, action) => {
        state.deliverables = state.deliverables.filter((d) => d.id !== action.payload);
      });
  },
});

export const { clearDeliverables } = deliverablesSlice.actions;
export default deliverablesSlice.reducer;