import { useSelector } from "react-redux";

const useAuth = () => {
  const { user, role, loading, error, initialized } = useSelector(
    (state) => state.auth
  );
  return { user, role, loading, error, initialized };
};

export default useAuth;