import { Link } from "react-router-dom";
import "./Nav.css";
import { useCart } from "../../context/CartContext";
import { ItemFilter } from "../ItemFilter/ItemFilter";
import { House, ShoppingCart } from "lucide-react";

export const Nav = () => {
  const { getTotalItem } = useCart();
  const totalItem = getTotalItem();
 

  return (
    <nav>
      <ul className="nav-list">
        <li>
          <Link to={"/"}>
            <House className="nav-icon" />
          </Link>
        </li>
        <li>
          <ItemFilter />
        </li>
        <li>
          <Link to={"/cart"}>
            <ShoppingCart className="nav-icon"/>
            {totalItem > 0 && <span className="incart">{totalItem}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
};