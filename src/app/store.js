import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import projectsReducer from "../features/projects/projectsSlice";
import deliverablesReducer from "../features/deliverables/deliverablesSlice";
import revisionsReducer from "../features/revisions/revisionsSlice";
import activityReducer from "../features/activity/activitySlice";
import uiReducer from "../features/ui/uiSlice";
import versionsReducer from "../features/versions/versionsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    projects: projectsReducer,
    deliverables: deliverablesReducer,
    revisions: revisionsReducer,
    activity: activityReducer,
    ui: uiReducer,
    versions: versionsReducer,
  },
});