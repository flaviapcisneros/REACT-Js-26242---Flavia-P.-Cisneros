import { useCart } from "../../context/CartContext"

export const CartSummary = () => {
    const { getCartTotal, checkout } = useCart ();
    const total = getCartTotal();

    return (
        <div className="cart-summary">
            <p>Total a pagar: 💵 ${total}</p>

            <button
                className="btn bg-success"
                onClick={checkout}
            >
                Finalizar Compra
            </button>
        </div>
    );
};