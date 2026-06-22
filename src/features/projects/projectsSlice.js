import { createSlice } from "@reduxjs/toolkit";
import {
  fetchProjectsThunk,
  createProjectThunk,
  deleteProjectThunk,
} from "./projectsThunks";

const initialState = {
  projects: [],
  activeProject: null,
  loading: false,
  error: null,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setActiveProject(state, action) {
      state.activeProject = action.payload;
    },
    clearActiveProject(state) {
      state.activeProject = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjectsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })
      .addCase(fetchProjectsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createProjectThunk.fulfilled, (state, action) => {
        state.projects.unshift(action.payload);
      })
      .addCase(deleteProjectThunk.fulfilled, (state, action) => {
        state.projects = state.projects.filter((p) => p.id !== action.payload);
      });
},
});

export const { setActiveProject, clearActiveProject } = projectsSlice.actions;
export default projectsSlice.reducer;