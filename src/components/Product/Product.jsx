import { useParams } from "react-router";
import classes from "./Product.module.css";
import { useState, useEffect } from "react";

export default function Product() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products" + "/" + id);
        if (!response.ok) throw new Error("API is down");
        const result = await response.json();
        setProduct(result);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error.message}</p>
  }


  return (
    <div>
      <h2>{product.name}</h2>
      <img className={classes.img} src={product.image} alt={product.ame} />
      <p>{product.description}</p>
      <p>{product.price}</p>
      <p>Rating: {product.rating.rate}</p>
      <p>Count: {product.rating.count}</p>
    </div>
  );
}
