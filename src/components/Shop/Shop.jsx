import { useEffect, useState } from "react";
import ProdCard from "../Prod-card/Prod-Card";
import classes from "./Shop.module.css";

export default function Shop() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("API is down");
        const result = await response.json();
        setProducts(result);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <h1>Shopping Page - All Products</h1>
      <div className={classes.products}>
        {products.map((item) => (
          <ProdCard
            id={item.id}
            key={item.id}
            name={item.title}
            price={item.price}
            rating={item.rating}
            imgURL={item.image}
          />
        ))}
      </div>
    </div>
  );
}
