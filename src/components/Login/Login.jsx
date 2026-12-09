import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";
import { useState } from "react";
import { Spinner } from "../../components/Spinner/Spinner";

export const Login = () => {
  const { login } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

    // MANEJAR EL ENVÍO DEL FORMULARIO
    const handleSubmit = async (e) => {
    e.preventDefault();

    // Activamos el estado de carga.
    setIsSubmitting(true);

    try {
        // Esperamos la respuesta de Firebase al iniciar sesión.
        await login(formData.email, formData.password);

        // Si el inicio de sesión es exitoso, navegamos al administrador.
        navigate("/admin", { replace: true });

    } catch (error) {
        // Mostramos el error en la consola para facilitar su identificación.
        console.error("Error al iniciar sesión:", error);

        // AuthContext ya se encarga de mostrar el Toastify de error.

    } finally {
        // Desactivamos la carga tanto si funciona como si falla.
        setIsSubmitting(false);
    }
};

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2>Iniciar sesión</h2>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Correo electronico"
          value={formData.email}
          onChange={handleChange}
          required
          //si quiero hacer un archivo de valider user y puedo armnar un msj personalizado creando errors 
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      {isSubmitting ? (
    <Spinner />
) : (
    <button
        className="btn bg-primary"
        type="submit"
        disabled={isSubmitting}
    >
        Ingresar
    </button>
)}
    </form>
  );
};
