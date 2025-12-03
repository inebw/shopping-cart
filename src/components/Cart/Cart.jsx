import { useOutletContext, Link } from "react-router";
import useFetchData from "../../useFetchProduct";
import ProdCardCart from "../Prod-card-cart/Prod-Card-Cart";
import classes from "./Cart.module.css";
import Loader from "../Loader/Loader";

export default function Cart() {
  const [cartContains, setCartContains] = useOutletContext();
  const { loading, data, error } = useFetchData();

  let totalCost = 0;
  if (data)
    data.map((item) => (totalCost += cartContains[item.id] * item.price));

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

  if (loading) return <Loader />;

  if (error) return <p>{error.message}</p>;

  if (totalCost == 0)
    return (
      <div className={classes.emptyCart}>
        <h3>Your Cart is empty!</h3>
        <button className={classes.shopButton}>
          <Link to="/shop">Start Shopping</Link>
        </button>
      </div>
    );

  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Items in your Cart:</h2>
      {data.map((item) => {
        if (cartContains[item.id] > 0)
          return (
            <ProdCardCart
              id={item.id}
              key={item.id}
              name={item.title}
              price={item.price}
              imgURL={item.image}
              cartValue={cartContains[item.id]}
              addCart={addCart}
              minusCart={minusCart}
            />
          );
      })}
      <div className={classes.total}>
        <h3 className={classes.h3Title}>Total cost: ${totalCost.toFixed(2)}</h3>
        <h3 className={classes.checkOut}>
          <a href="https://youtu.be/dQw4w9WgXcQ?si=SVcff0pzF3cmtGUP">
            Checkout!
          </a>
        </h3>
      </div>
    </div>
  );
}
