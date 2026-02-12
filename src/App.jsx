import { Routes, Route } from "react-router"
import Header from "./Header"
import Login from "./Login"
import Products from "./Products"
import ProductDetails from "./ProductDetails"


export default function App() {
  return (
    <>
    <Header />

    <main>
      <Routes>
        <Route index element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<h1>Profile</h1>} />
        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </main>
    </>
  )
}
