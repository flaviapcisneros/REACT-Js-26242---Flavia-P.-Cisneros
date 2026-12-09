import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./CartView.css"
import { CartList }  from "./CartList";
import { CartSummary } from "./CartSummary";

export const CartView = () => {
    const { cart } = useCart();

    return (
        <section className="cart-container">
            <h1>Tu carrito de compras</h1>

            {cart.length ? (
                <>
                    <CartList/>
                    <CartSummary/> 
                </>
            ) : (
                <>
                    <p className="empty-cart">El carrito esta vacio 💔</p>
                    <Link className="btn bg-primary" to = {"/"}>
                        Volver
                    </Link>
                </>
            )}
        </section>
    );

};