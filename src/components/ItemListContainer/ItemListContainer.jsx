import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemList } from "../ItemList/ItemList";
import { getByCategory } from "../../services/productsServices";
import { Spinner } from "../Spinner/Spinner";

export const ItemListContainer = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]); /* para guardar los productos que vienen de la promesa */
  const [errors, setErrors] = useState(null); /* si algo sucede en la promesa, se guarda el error en este estado */
  const [loading, setLoading] = useState(true); /* para mostrar un mensaje de carga mientras se resuelve la promesa */
  
 
  useEffect(() => {
    setLoading(true);
    setErrors(null);

    getByCategory(category)
      .then(data=> setProducts(data)) /*al agregar el filtro por categoria se elimina porque se estan guardando los productos con : setProducts(filteredProducts); /* si la promesa se resuelve, se guardan los productos en el estado */
      .catch((error) => setErrors(error.message)) /* si la promesa falla, se guarda el error en el estado */
      .finally(() => setLoading(false)); /* finalmente, se cambia el estado de loading a false para que deje de mostrar el mensaje de carga */
  }, [category]);

  if (loading) return <Spinner />; /* mientras se resuelve la promesa, se muestra un mensaje de carga */
  if (errors) return <p>{errors}</p>; /* si hay un error, se muestra el mensaje de error*/ 

  return (
    <section>
      <h1>{category ? `${category}` : "Productos"}</h1>
      <ItemList products={products} />
    </section>
  //se repite porque uno es el nombre del prop y el otro es el nombre del estado que contiene los productos. Se podría cambiar el nombre del prop a "items" o "productos" para evitar confusión.
  );

 };
