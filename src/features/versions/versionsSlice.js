import { createSlice } from "@reduxjs/toolkit";
import { fetchVersionsThunk, uploadVersionThunk } from "./versionsThunks";

const initialState = {
  versions: [],
  loading: false,
  uploading: false,
  error: null,
};

const versionsSlice = createSlice({
  name: "versions",
  initialState,
  reducers: {
    clearVersions(state) {
      state.versions = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVersionsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVersionsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.versions = action.payload;
      })
      .addCase(fetchVersionsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(uploadVersionThunk.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadVersionThunk.fulfilled, (state, action) => {
        state.uploading = false;
        state.versions.unshift(action.payload);
      })
      .addCase(uploadVersionThunk.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload;
      });
  },
});

export const { clearVersions } = versionsSlice.actions;
export default versionsSlice.reducer;