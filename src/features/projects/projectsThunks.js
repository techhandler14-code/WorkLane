import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getProjects,
  createProject,
} from "../../services/projectService";

import { deleteProject } from "../../services/projectService";

export const fetchProjectsThunk = createAsyncThunk(
  "projects/fetchAll",
  async (freelancerId, { rejectWithValue }) => {
    try {
      return await getProjects(freelancerId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createProjectThunk = createAsyncThunk(
  "projects/create",
  async (projectData, { rejectWithValue }) => {
    try {
      return await createProject(projectData);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteProjectThunk = createAsyncThunk(
  "projects/delete",
  async (projectId, { rejectWithValue }) => {
    try {
      await deleteProject(projectId);
      return projectId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);