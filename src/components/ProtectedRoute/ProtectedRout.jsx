import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const ProtectedRoute = ({ children }) => {
    const {user, loading} = useAuth();

    if (loading) return <p>Cargando...</p>; // esperamos a saber si hay usuario autenticado antes de redirigir  IMPORTANTE NO OLVIDAD
    
    if (!user) return <Navigate to="/admin/login" />;
  
    return children;
};