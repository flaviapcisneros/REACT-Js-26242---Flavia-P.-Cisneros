import { Link } from "react-router-dom";
import { useState } from "react";
import "./Dashboard.css";
import { useAuth } from "../../../context/AuthContext";
import { ProductAdminListContainer } from "../ProductForm/ProductAdminListContainer";
import { Plus } from "lucide-react"

export const Dashboard = () => {
  const { logout } = useAuth();
  // Estado que guarda la cantidad de productos recibida del listado.
  const [productsCount, setProductsCount] = useState(0);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Panel de administración</h2>

        <div className="header-actions">
          <Link className="btn btn-secondary" to="/">
            Volver a la tienda
          </Link>
          <button className="btn bg-delete primary" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Información de ayuda */}
      <section className="dashboard-help">
        <h3>Ayuda</h3>
        <p>Desde este panel podés gestionar los productos de la tienda.</p>
      </section>


      {/* Gestión de productos */}
      <section className="dashboard-products">
      <div className="dashboard-products-header">
        <div>
        <h3>Gestión de productos</h3>

        <p className="products-count">
           {productsCount} {productsCount === 1 ? "producto" : "productos"}
        </p>
        </div>

        <Link to="/admin/products/new" className="btn action-card">
        <Plus size={18} />
        Cargar producto
        </Link>
      </div>

        {/* Listado de productos */}
        <ProductAdminListContainer
          onProductsCountChange={setProductsCount}
        />
      </section>

    </div>
  );
};