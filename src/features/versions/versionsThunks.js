import { createAsyncThunk } from "@reduxjs/toolkit";
import { getVersions, uploadVersion } from "../../services/versionService";
import { updateDeliverableVersion } from "../../services/deliverableService";

export const fetchVersionsThunk = createAsyncThunk(
  "versions/fetchAll",
  async (deliverableId, { rejectWithValue }) => {
    try {
      return await getVersions(deliverableId);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const uploadVersionThunk = createAsyncThunk(
  "versions/upload",
  async ({ deliverableId, fileURL, fileName, currentVersion, note }, { rejectWithValue }) => {
    try {
      const versionNumber = currentVersion + 1;
      const version = await uploadVersion({
        deliverableId,
        fileURL,
        fileName,
        versionNumber,
        note,
      });
      await updateDeliverableVersion(deliverableId, versionNumber);
      return version;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);