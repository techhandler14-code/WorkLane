import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getRevisions,
  createRevisionRequest,
  markRevisionResolved,
} from "../../services/revisionService";

export const fetchRevisionsThunk = createAsyncThunk(
  "revisions/fetchAll",
  async (deliverableId, { rejectWithValue }) => {
    try {
      return await getRevisions(deliverableId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createRevisionThunk = createAsyncThunk(
  "revisions/create",
  async (data, { rejectWithValue }) => {
    try {
      return await createRevisionRequest(data);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const markRevisionResolvedThunk = createAsyncThunk(
  "revisions/markResolved",
  async ({ revisionId }, { rejectWithValue }) => {
    try {
      await markRevisionResolved(revisionId);
      return { revisionId, resolvedAt: new Date().toISOString() };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);