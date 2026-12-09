import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
import "./ItemList.css";

export const ItemList = ({ products }) => {
  if (!products.length) {
    return <p>No hay productos disponibles</p>;
  }

  return (
    <div className="products-list-container">
      {products.map((product) => (
        <Link to={`/product/${product.id}`} key={product.id}>
          <Item {...product} />
        </Link> /* usamos el link antes para después poder hacer click en el item y que nos lleve a la página del producto */
      ))}
    </div>
  );
};
