import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export const ProtectedRoute = ({children}) =>{
    const {token} = useAuth();

    if(!token) {
        return <Navigate to="/login" />;
    }
    return children;
}