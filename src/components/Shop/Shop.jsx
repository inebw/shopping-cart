import useFetchData from "../../useFetchProduct";
import ProdCard from "../Prod-card/Prod-Card";
import classes from "./Shop.module.css";

export default function Shop() {
  const { loading, data, error } = useFetchData();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <h1>Shopping Page - All Products</h1>
      <div className={classes.products}>
        {data.map((item) => (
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
