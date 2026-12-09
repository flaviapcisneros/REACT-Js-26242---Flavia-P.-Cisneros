import {createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase/config";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { toast } from "react-toastify";

//creamos el contexto
export const AuthContext = createContext();

//CUSTOM HOOK PARA USAR EL CONTEXTO
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth debe estar dentro de un AuthProvider");
    }

    return context;
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firabaseUser) => {
            setUser(firabaseUser);
            setLoading(false);
        });
        return unsubscribe;
    }, []);
     
    // INICIAR SESIÓN
    const login = async (email, password) => {
    try {
        const response = await signInWithEmailAndPassword(auth, email, password);
        toast.success("¡Bienvenido a Kitsu Store! 🎌");
        return response;
        } catch (error) {
        toast.error("No se pudo iniciar sesión. Verificá tus datos.");
        throw error;
        }
    };

    // CERRAR SESIÓN
    const logout = async () => {
    try {
        await signOut(auth);
        toast.success("Sesión cerrada correctamente");
        } catch (error) {
        console.error("Error al cerrar sesión:", error);
        toast.error("No se pudo cerrar la sesión");
        throw error;
        }
    };      


    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}; 