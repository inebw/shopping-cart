import classes from "./Prod-card.module.css";
import { useNavigate } from "react-router";
import Star from "../Star";

export default function ProdCard({
  id,
  name,
  price,
  imgURL,
  rating,
  cartValue,
  addCart,
  minusCart,
}) {
  const navigate = useNavigate();
  const clickhandler = () => {
    navigate(`/product/${id}`);
  };
  return (
    <div className={classes.card} data-testid="prod-card">
      <div onClick={clickhandler} className={classes.prodInfo}>
        <h3 className={classes.title} title={name}>
          {name}
        </h3>
        <div className={classes.imgContainer} title={name}>
          <img className={classes.img} src={imgURL} alt={name} />
        </div>
      </div>
      <div className={classes.priceContainer}>
        <p>${price}</p>
        <Star rating={rating} />
      </div>
      <div>
        {cartValue == 0 ? (
          <button className={classes.addToCart} onClick={() => addCart(id)}>
            Add to cart
          </button>
        ) : (
          <div className={classes.cart}>
            <button className={classes.cartButton} onClick={() => addCart(id)}>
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
  );
}
