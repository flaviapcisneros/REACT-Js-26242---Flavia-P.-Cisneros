import { createContext , useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

/*---------------------------------------  */
/*           creamos contexto              */
/*---------------------------------------  */

const CartContext = createContext();

/*---------------------------------------  */
/*           CUSTOM HOOK              */
/*---------------------------------------  */

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart debe usarse dentro de un CartProvider")   
    }
    return context;
};

/*---------------------------------------  */
/*           proveedor              */
/*---------------------------------------  */

export const CartProvider = ({ children }) => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    const isInCart = (item) => {
        const inCart = cart.some((element) => element.id === item.id);
        return inCart;
    };

    const addItem = (item) => {
        if (isInCart(item)) {
           toast.info("El producto ya existe el en carrito ");
            return;
        }

        //Forma funcional "prev"
        // setCart(prev => [...prev,item])
        //puedo usar Sweet alert, se ve toptify
        //setCart ([...cart, item]);
        setCart((prev) => [...prev, item]);
        toast.success("El producto agregado al carrito 🛒🤍");
    };

    //Eliminar del carrito
    const removeItem = (id) => {
        const updatedCart = cart.filter ((element) => element.id !== id);
        setCart(updatedCart);
        toast.success("Producto eliminado 🗑 ✔")

         //Forma funcional "prev"
         // setCart((prev) => prev.filter((element) => element.id !== id))   
    };

    //Vacia e carrito
    const clearCart = () => {
        setCart([]);
    };

    //Total de items en carrito (para este caso)
    const getTotalItem = () => {
        return cart.length;
        };  
    
    //Total pagar
    const getCartTotal = () => {
        return cart.reduce ((acc, element) => acc + element.price, 0);
    };

    //Check Out
    const checkout = () => {
        toast.success("Su compra ha sido realizada 🧧💸");
        clearCart();
        navigate("/");
    };

    const values = {
        cart,
        addItem,
        clearCart,
        removeItem,
        getCartTotal,
        getTotalItem,
        checkout,
    };


    return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};
