import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./services/firebase";
import { setUser, clearUser } from "./features/auth/authSlice";
import { getCurrentUserData } from "./services/authService";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userData = await getCurrentUserData(firebaseUser.uid);
        dispatch(setUser(userData));
        // Redirect to dashboard if on landing page
        if (location.pathname === "/" || location.pathname === "/about" || location.pathname === "/contact") {
          navigate("/dashboard");
        }
      } else {
        dispatch(clearUser());
      }
    });

    return () => unsubscribe();
  }, [dispatch, navigate, location.pathname]);

  return <AppRoutes />;
};

export default App;