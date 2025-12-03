import { useOutletContext } from "react-router";
import useFetchData from "../../useFetchProduct";
import ProdCard from "../Prod-card/Prod-Card";
import classes from "./Shop.module.css";
import Loader from "../Loader/Loader";

export default function Shop() {
  const { loading, data, error } = useFetchData();
  const [cartContains, setCartContains] = useOutletContext();

  const addCart = (id) => {
    const newCartContains = { ...cartContains };
    newCartContains[id] += 1;
    setCartContains(newCartContains);
  };

  const minusCart = (id) => {
    const newCartContains = { ...cartContains };
    newCartContains[id] -= 1;
    setCartContains(newCartContains);
  };

  if (loading) return <Loader/>

  if (error) return <p>{error.message}</p>;

  return (
    <div className={classes.shop}>
      <h2 className={classes.title}>All Products</h2>
      <div className={classes.products}>
        {data.map((item) => (
          <ProdCard
            id={item.id}
            key={item.id}
            name={item.title}
            price={item.price}
            rating={item.rating}
            imgURL={item.image}
            cartValue={cartContains[item.id]}
            addCart={addCart}
            minusCart={minusCart}
          />
        ))}
      </div>
    </div>
  );
}
