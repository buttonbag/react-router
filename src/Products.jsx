import { useEffect, useState } from "react"
import { API, LIMIT } from './api';

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      try {

        const response = await fetch(API + LIMIT);
        const allProducts = await response.json();
        console.log(products);
        setProducts(allProducts);

      } catch (e) {
        console.error(e);
      }
    }
    getProducts();
  }, []);


  return (
    <ul>
      {
        products.map((singleProduct) => {
          console.log(singleProduct)
          return (
            <li key={singleProduct.id} className="single-product">
              {singleProduct.title}
              <img src={singleProduct.images[0]} />
            </li>
          )
        })
      }
    </ul>
  )
}

