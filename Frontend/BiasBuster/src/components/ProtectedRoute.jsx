import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuthContext();
  if (!user && !localStorage.getItem("user")) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
