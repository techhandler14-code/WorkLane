import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRevisionsThunk } from "../features/revisions/revisionsThunks";
import { clearRevisions } from "../features/revisions/revisionsSlice";

const useRevisions = (deliverableId) => {
  const dispatch = useDispatch();
  const { revisions, loading, error } = useSelector(
    (state) => state.revisions
  );

  useEffect(() => {
    if (deliverableId) {
      dispatch(fetchRevisionsThunk(deliverableId));
    }
    return () => {
      dispatch(clearRevisions());
    };
  }, [deliverableId, dispatch]);

  return { revisions, loading, error };
};

export default useRevisions;