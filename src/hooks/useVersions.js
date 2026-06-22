import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchVersionsThunk } from "../features/versions/versionsThunks";
import { clearVersions } from "../features/versions/versionsSlice";

const useVersions = (deliverableId) => {
  const dispatch = useDispatch();
  const { versions, loading, uploading, error } = useSelector(
    (state) => state.versions
  );

  useEffect(() => {
    if (deliverableId) {
      dispatch(fetchVersionsThunk(deliverableId));
    }
    return () => {
      dispatch(clearVersions());
    };
  }, [deliverableId, dispatch]);

  return { versions, loading, uploading, error };
};

export default useVersions;