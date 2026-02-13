import { useEffect, useState } from "react";
import { useParams } from "react-router"
import { API, ENDPOINT } from "./api";

export default function ProductDetails() {
  const {productId} = useParams();
  const [singleProduct, setSingleProduct] = useState({});

  useEffect(() => {
      const getProduct = async () => {
        try {
  
          const response = await fetch(API + ENDPOINT + "/" + productId);
          const product = await response.json();

          setSingleProduct(product);
  
        } catch (e) {
          console.error(e);
        }
      }
      getProduct();
    }, []);

  return (
    <section className="product-details">
      <h1>{singleProduct.title}</h1>
      <p>{singleProduct.description}</p>
      {singleProduct.images && <img src={singleProduct.images[0]}/>}

    </section>
  )
}

