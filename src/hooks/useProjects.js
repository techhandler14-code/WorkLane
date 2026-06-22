import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjectsThunk } from "../features/projects/projectsThunks";
import useAuth from "./useAuth";

const useProjects = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { projects, loading, error } = useSelector((state) => state.projects);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchProjectsThunk(user.uid));
    }
  }, [user?.uid, dispatch]);

  return { projects, loading, error };
};

export default useProjects;