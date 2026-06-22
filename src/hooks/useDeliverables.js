import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeliverablesThunk } from "../features/deliverables/deliverablesThunks";
import { clearDeliverables } from "../features/deliverables/deliverablesSlice";

const useDeliverables = (projectId) => {
  const dispatch = useDispatch();
  const { deliverables, loading, error } = useSelector(
    (state) => state.deliverables
  );

  useEffect(() => {
    if (projectId) {
      dispatch(fetchDeliverablesThunk(projectId));
    }
    return () => {
      dispatch(clearDeliverables());
    };
  }, [projectId, dispatch]);

  return { deliverables, loading, error };
};

export default useDeliverables;