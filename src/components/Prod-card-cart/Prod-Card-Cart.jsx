import classes from "./Prod-card-cart.module.css";
import { useNavigate } from "react-router";

export default function ProdCardCart({
  id,
  name,
  price,
  imgURL,
  cartValue,
  addCart,
  minusCart,
}) {
  const navigate = useNavigate();
  const clickhandler = () => {
    navigate(`/product/${id}`);
  };
  return (
    <div className={classes.prodCard} data-testid="prod-card">
      <div className={classes.imgContainer} title={name}>
        <img className={classes.img} src={imgURL} alt={name} />
      </div>
      <div className={classes.subInfo}>
        <div title={name}>
          <h2 className={classes.title} onClick={clickhandler}>
            {name}
          </h2>
        </div>
        <div className={classes.priceContainer}>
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
          <div className={classes.priceBox} >
            <p className={classes.price}>Cost: ${price}</p>
            <p className={classes.price}>Total: ${(cartValue * price).toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
