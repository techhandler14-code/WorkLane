import { createSlice } from "@reduxjs/toolkit";
import {
  fetchRevisionsThunk,
  createRevisionThunk,
  markRevisionResolvedThunk,
} from "./revisionsThunks";

const initialState = {
  revisions: [],
  loading: false,
  error: null,
};

const revisionsSlice = createSlice({
  name: "revisions",
  initialState,
  reducers: {
    clearRevisions(state) {
      state.revisions = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRevisionsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRevisionsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.revisions = action.payload;
      })
      .addCase(fetchRevisionsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createRevisionThunk.fulfilled, (state, action) => {
        state.revisions.unshift(action.payload);
      })
      .addCase(markRevisionResolvedThunk.fulfilled, (state, action) => {
        const index = state.revisions.findIndex(
          (r) => r.id === action.payload.revisionId
        );
        if (index !== -1) {
          state.revisions[index].resolvedAt = action.payload.resolvedAt;
        }
      });
  },
});

export const { clearRevisions } = revisionsSlice.actions;
export default revisionsSlice.reducer;