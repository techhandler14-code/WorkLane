import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getDeliverables,
  createDeliverable,
  getDeliverableById,
  updateDeliverableStatus,
} from "../../services/deliverableService";
import { generateShareLink } from "../../services/deliverableService";

import { deleteDeliverable } from "../../services/deliverableService";

export const fetchDeliverablesThunk = createAsyncThunk(
  "deliverables/fetchAll",
  async (projectId, { rejectWithValue }) => {
    try {
      return await getDeliverables(projectId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createDeliverableThunk = createAsyncThunk(
  "deliverables/create",
  async (data, { rejectWithValue }) => {
    try {
      return await createDeliverable(data);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchDeliverableByIdThunk = createAsyncThunk(
  "deliverables/fetchById",
  async (deliverableId, { rejectWithValue }) => {
    try {
      return await getDeliverableById(deliverableId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateDeliverableStatusThunk = createAsyncThunk(
  "deliverables/updateStatus",
  async ({ deliverableId, status }, { rejectWithValue }) => {
    try {
      await updateDeliverableStatus(deliverableId, status);
      return { deliverableId, status };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const generateShareLinkThunk = createAsyncThunk(
  "deliverables/generateShareLink",
  async ({ deliverableId, expiryDays }, { rejectWithValue }) => {
    try {
      const { shareToken, tokenExpiresAt } = await generateShareLink(
        deliverableId,
        expiryDays
      );
      return { shareToken, tokenExpiresAt };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteDeliverableThunk = createAsyncThunk(
  "deliverables/delete",
  async ({ deliverableId, projectId }, { rejectWithValue }) => {
    try {
      await deleteDeliverable(deliverableId, projectId);
      return deliverableId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);