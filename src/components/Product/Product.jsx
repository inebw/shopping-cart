import { useParams } from "react-router";
import classes from "./Product.module.css";
import useFetchData from "../../useFetchProduct";
import { useOutletContext } from "react-router";
import Loader from "../Loader/Loader";
import Star from "../Star";

export default function Product() {
  const { id } = useParams();
  const { loading, data, error } = useFetchData(id);
  const [cartContains, setCartContains] = useOutletContext();
  const cartValue = cartContains[id];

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

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div className={classes.container}>
      <div className={classes.imgBox}>
        <img className={classes.img} src={data.image} alt={data.ame} />
      </div>
      <div className={classes.info}>
        <h2 className={classes.title}>{data.title}</h2>
        <p className={classes.description}>{data.description}</p>
        <div className={classes.priceContainer}>
          <p>${data.price}</p>
          <Star rating={data.rating} />
        </div>
        <div>
          {cartValue == 0 ? (
            <button className={classes.addToCart} onClick={() => addCart(id)}>
              Add to cart
            </button>
          ) : (
            <div className={classes.cart}>
              <button
                className={classes.cartButton}
                onClick={() => addCart(id)}
              >
                +
              </button>
              <p>{cartValue}</p>
              <button
                className={classes.cartButton}
                onClick={() => minusCart(id)}
              >
                -
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
