import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductAdminListContainer } from "./components/adminComponents/ProductForm/ProductAdminListContainer";
import { ProductFormContainerDual } from "./components/adminComponents/ProductForm/ProductFormContainerDual";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { PublicLayout } from "./layouts/PublicLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { Login } from "./components/Login/Login";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRout";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";


function App() {
  return (
    <>
    {/*RUTAS PUBLICAS*/}  
      <Routes>
        <Route element = {<PublicLayout />}>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/cart" element={<CartView /> } />
          {/*filtro categorias sin desarrollar:averiguar como*/}
          <Route path="/category/:category" element={<ItemListContainer />} />
          <Route path="/product/:id" element={<ItemDetailContainer />} />
        </Route>

         {/*ogin por fuera de AdminLayout para acceder si no estamos logueados*/}
         <Route path="/admin/login" element={<Login />} />
         
        <Route 
         path="/admin" element = {
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>

          {/*RUTAS ADMIN*/}     
          <Route index element={<Navigate to={"dashboard"} />}/>     
          <Route path = "dashboard" element={<Dashboard /> } />
          <Route path="products/new" element={<ProductFormContainer />} />
          <Route path="products/success/:id" element={<ProductSuccess />} />
          {/*opcionales*/}
          <Route path = "products" element={<ProductAdminListContainer />} /> 
          <Route path = "products/edit/:id" element={<ProductFormContainerDual />} />
          <Route path= "products/success/:id/edit" element={<ProductSuccess />} />
        </Route>
      </Routes>
      
    </>
  );
}

export default App;
