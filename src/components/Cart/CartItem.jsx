import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export const CartItem = ({ item }) => {
  const { removeItem } = useCart();

  return (
    <article className="cart-item">

      {/* Al hacer clic en esta sección, vamos al detalle del producto */}
      <Link to={`/product/${item.id}`} className="cart-item-link">

        {/* Imagen del producto */}
        <img src={item.image} alt={item.name} />

        {/* Información del producto */}
        <div className="cart-item-info">
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <strong>${item.price}</strong>
        </div>

      </Link>

      {/* Este botón queda fuera del Link para evitar la navegación */}
      <button
        className="btn bg-primary"
        onClick={() => removeItem(item.id)}
      >
        Eliminar
      </button>

    </article>
  );
};